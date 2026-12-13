// Emberfall Deck boot + input: mouse, keyboard, toasts, floating numbers,
// and ?shot= setups so screenshots are real renders of real game states.
import {
  G, newRun, enterNode, playCard, endTurn, usePotion, needsTarget, cardDef,
  takeRewardCard, buyShopCard, buyShopRelic, buyShopPotion, shopRemoveCard,
  restHeal, restUpgrade, restRemove, restForge, resolveEvent, leaveToMap,
  makeCardInstance, startBattle, generateShop, aliveEnemies,
} from "./engine.js";
import { screenHtml, renderTopStats, deckOverlayHtml, helpOverlayHtml } from "./render.js";
import { sfx, setSoundEnabled, soundEnabled } from "./audio.js";
import { randomSeedLabel } from "./rng.js";

const stage = document.getElementById("stage");
const overlay = document.getElementById("overlay");
const toastEl = document.getElementById("toast");
let toastTimer = null;
export function toast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
}
export function render() {
  stage.innerHTML = screenHtml();
  renderTopStats();
  placeFloats();
}
function placeFloats() {
  if (!G.floats.length) return;
  const arena = document.getElementById("arena");
  const floats = G.floats.splice(0, G.floats.length);
  if (!arena) return;
  for (const item of floats) {
    const anchor = arena.querySelector(`[data-name="${CSS.escape(item.target)}"]`);
    if (!anchor) continue;
    const arenaRect = arena.getBoundingClientRect();
    const rect = anchor.getBoundingClientRect();
    const el = document.createElement("div");
    el.className = `float-num ${item.cls}`;
    el.textContent = item.text;
    el.style.left = `${rect.left - arenaRect.left + rect.width / 2 - 24}px`;
    el.style.top = `${rect.top - arenaRect.top + 46}px`;
    arena.appendChild(el);
    anchor.classList.add("shake");
    setTimeout(() => el.remove(), 1150);
  }
}
function openOverlay(html) {
  overlay.innerHTML = html;
  overlay.hidden = false;
}
function closeOverlay() {
  overlay.hidden = true;
  overlay.innerHTML = "";
}
function startFromTitle() {
  const input = document.getElementById("seed-input");
  const seed = (input && input.value.trim()) || G.seed || randomSeedLabel();
  newRun(seed);
  closeOverlay();
  sfx.turn();
  render();
  toast(`Seed ${seed} — choose your first road.`);
}
function handleCardClick(uid) {
  const b = G.battle;
  if (!b) return;
  const inst = b.hand.find((card) => card.uid === uid);
  if (!inst) return;
  const def = cardDef(inst);
  if (def.cost > b.energy) {
    toast(`Not enough Energy for ${def.name} (needs ${def.cost}).`);
    return;
  }
  if (needsTarget(inst) && aliveEnemies().length > 1) {
    G.selectedUid = G.selectedUid === uid ? null : uid;
    sfx.click();
    render();
    return;
  }
  const targetIdx = b.enemies.findIndex((enemy) => enemy.hp > 0);
  resolvePlay(uid, targetIdx);
}
function resolvePlay(uid, targetIdx) {
  const before = G.screen;
  const result = playCard(uid, targetIdx);
  if (!result.ok) {
    toast(result.why);
    return;
  }
  sfx.card();
  if (result.killed) sfx.hit();
  if (G.screen === "win") sfx.victory();
  if (G.screen === "lose") sfx.defeat();
  if (before === "battle" && G.screen === "reward") sfx.coin();
  render();
}
function doEndTurn() {
  if (G.screen !== "battle") return;
  const hpBefore = G.hp;
  if (!endTurn()) return;
  if (G.hp < hpBefore) sfx.hurt();
  else sfx.turn();
  if (G.screen === "lose") sfx.defeat();
  if (G.screen === "reward") sfx.coin();
  render();
}
const ACTIONS = {
  "start": () => startFromTitle(),
  "random-seed": () => {
    const input = document.getElementById("seed-input");
    if (input) input.value = randomSeedLabel();
    sfx.click();
  },
  "to-title": () => { G.screen = "title"; render(); },
  "help": () => openOverlay(helpOverlayHtml()),
  "deck": () => {
    if (G.screen === "title") { toast("Start a run first — your deck awaits."); return; }
    openOverlay(deckOverlayHtml());
  },
  "close-overlay": () => closeOverlay(),
  "mapview": () => {
    if (G.screen === "map") { toast("You are looking at the map."); return; }
    if (G.screen === "title" || G.screen === "battle") {
      toast(G.screen === "battle" ? "No map mid-battle. Finish the fight." : "Start a run to see the map.");
      return;
    }
    toast("Finish here first, then the road opens again.");
  },
  "sound": (el) => {
    const on = setSoundEnabled(!soundEnabled());
    el.textContent = on ? "Sound on" : "Sound off";
    if (on) sfx.click();
    toast(on ? "Sound on." : "Sound off.");
  },
  "abandon": () => {
    if (G.screen === "title") return;
    G.screen = "title";
    closeOverlay();
    render();
    toast("Run abandoned. The ember cools.");
  },
  "node": (el) => {
    const row = Number(el.dataset.row);
    const idx = Number(el.dataset.idx);
    const node = G.map.rows[row][idx];
    if (enterNode(node)) {
      sfx.click();
      render();
    }
  },
  "card": (el) => handleCardClick(Number(el.dataset.uid)),
  "enemy": (el) => {
    if (G.selectedUid === null) return;
    resolvePlay(G.selectedUid, Number(el.dataset.idx));
  },
  "end-turn": () => doEndTurn(),
  "potion": (el) => {
    const result = usePotion(Number(el.dataset.idx));
    if (!result.ok) { toast(result.why); return; }
    sfx.heal();
    if (G.screen === "reward") sfx.coin();
    if (G.screen === "win") sfx.victory();
    render();
  },
  "reward-card": (el) => {
    takeRewardCard(el.dataset.card);
    sfx.relic();
    render();
  },
  "reward-skip": () => { takeRewardCard(null); sfx.click(); render(); },
  "shop-card": (el) => {
    const idx = G.shop.cards.findIndex((item) => item.cardId === el.dataset.card && !item.sold);
    const result = buyShopCard(idx);
    if (!result.ok) { toast(result.why); return; }
    sfx.coin();
    render();
  },
  "shop-relic": () => {
    const result = buyShopRelic();
    if (!result.ok) { toast(result.why); return; }
    sfx.relic();
    render();
  },
  "shop-potion": () => {
    const result = buyShopPotion();
    if (!result.ok) { toast(result.why); return; }
    sfx.coin();
    render();
  },
  "shop-remove-mode": () => { G.shopRemoveMode = true; render(); },
  "shop-remove-cancel": () => { G.shopRemoveMode = false; render(); },
  "shop-remove-card": (el) => {
    const result = shopRemoveCard(Number(el.dataset.uid));
    if (!result.ok) { toast(result.why); return; }
    G.shopRemoveMode = false;
    sfx.hit();
    render();
  },
  "leave-shop": () => { G.shopRemoveMode = false; leaveToMap("Mabel waves. “Give the Colossus my regards.”"); render(); },
  "rest-heal": () => { restHeal(); sfx.heal(); render(); },
  "rest-forge": () => { restForge(); sfx.relic(); render(); },
  "rest-upgrade-mode": () => { G.restMode = "upgrade"; render(); },
  "rest-remove-mode": () => { G.restMode = "remove"; render(); },
  "rest-back": () => { G.restMode = "choose"; render(); },
  "rest-upgrade-card": (el) => { if (restUpgrade(Number(el.dataset.uid))) { sfx.relic(); render(); } },
  "rest-remove-card": (el) => { if (restRemove(Number(el.dataset.uid))) { sfx.hit(); render(); } },
  "event-choice": (el) => {
    resolveEvent(Number(el.dataset.idx));
    if (G.screen === "lose") sfx.defeat();
    else sfx.click();
    render();
  },
  "leave-event": () => { leaveToMap("The road climbs on. Choose the next room."); render(); },
};
document.addEventListener("click", (event) => {
  const el = event.target.closest("[data-act]");
  if (event.target === overlay) { closeOverlay(); return; }
  if (!el) return;
  const action = ACTIONS[el.dataset.act];
  if (action) action(el, event);
});
document.addEventListener("keydown", (event) => {
  if (event.target && event.target.tagName === "INPUT") {
    if (event.key === "Enter") startFromTitle();
    return;
  }
  const key = event.key.toLowerCase();
  if (key === "escape") {
    if (!overlay.hidden) closeOverlay();
    else if (G.selectedUid !== null) { G.selectedUid = null; render(); }
    return;
  }
  if (key === "d") { ACTIONS.deck(); return; }
  if (key === "h") { openOverlay(helpOverlayHtml()); return; }
  if (key === "m") { ACTIONS.mapview(); return; }
  if (G.screen === "title" && (key === "enter" || key === " ")) {
    event.preventDefault();
    startFromTitle();
    return;
  }
  if (G.screen !== "battle") return;
  if (key === "e" || key === " ") {
    event.preventDefault();
    doEndTurn();
    return;
  }
  const num = Number(key);
  if (num >= 1 && num <= 9 && G.battle.hand[num - 1]) {
    handleCardClick(G.battle.hand[num - 1].uid);
  }
});
function enrichRunForShot() {
  G.hp = 54;
  G.gold = 286;
  G.relics = ["ember-locket", "venom-vial", "moss-amulet", "war-drum"];
  G.potions = ["fire-flask", "swift-elixir", "healing-draught"];
  for (const id of ["ember-wave", "venom-tip", "forge-heart", "twin-fangs", "aegis-of-dawn", "plague-cloud"]) {
    G.deck.push(makeCardInstance(id));
  }
  const strike = G.deck.find((inst) => inst.id === "ember-strike");
  if (strike) strike.up = true;
}
function markPathTo(row, idx) {
  let current = { row: 0, idx: 0 };
  G.visited.add(`${current.row}:${current.idx}`);
  while (current.row < row) {
    const node = G.map.rows[current.row][current.idx];
    const nextIdx = node.next.includes(idx) && current.row === row - 1
      ? idx : node.next[Math.floor(node.next.length / 2)];
    current = { row: current.row + 1, idx: nextIdx };
    G.visited.add(`${current.row}:${current.idx}`);
  }
  G.pos = current;
  G.floor = current.row + 1;
}
function setupShot(name, seed) {
  newRun(seed);
  enrichRunForShot();
  if (name === "map") {
    markPathTo(5, 1);
    G.screen = "map";
    G.log = "Floor 6 cleared. Elites guard relics; the rest site below the boss is your last breath.";
  } else if (name === "shop") {
    markPathTo(6, 1);
    G.floor = 7;
    G.shop = generateShop();
    G.screen = "shop";
    G.log = "Mabel eyes your 286 gold the way wolves eye weather.";
  } else if (name === "boss") {
    markPathTo(11, 0);
    G.floor = 13;
    G.hp = 61;
    startBattle("boss");
    const b = G.battle;
    b.hand = ["colossus-slayer", "ember-dance", "aegis-of-dawn", "doom-brand", "kindle"]
      .map((id) => makeCardInstance(id));
    b.energy = 3;
    b.heroBlock = 9;
    b.heroStatus.strength = 2;
    b.enemies[0].hp = 168;
    b.enemies[0].status.poison = 6;
    b.enemies[0].status.vuln = 2;
    G.log = "Turn 4 — the Colossus telegraphs a mountain of damage. Block, poison and strike in the right order.";
    b.turn = 4;
  } else if (name === "reward") {
    markPathTo(4, 1);
    G.floor = 5;
    G.reward = {
      kind: "elite", gold: 72,
      relic: { icon: "👑", name: "Thorn Crown", text: "Start each battle with 2 Thorns." },
      potion: { icon: "⚗️", name: "Swift Elixir" },
      cards: ["inferno", "ember-dance", "phoenix-feather"].map((id) => ({ id })),
    };
    G.screen = "reward";
  } else {
    markPathTo(3, 1);
    G.floor = 4;
    startBattle("battle");
    const b = G.battle;
    b.hand = ["ember-dance", "venom-tip", "ash-guard", "ember-wave", "kindle"]
      .map((id, i) => makeCardInstance(id, i === 2));
    b.energy = 3;
    b.heroBlock = 7;
    b.heroStatus.strength = 1;
    b.enemies.forEach((enemy, i) => {
      enemy.hp = Math.max(9, enemy.hp - 11 - i * 5);
      if (i === 0) { enemy.status.poison = 4; enemy.status.vuln = 1; }
      if (i === 1) { enemy.block = 6; enemy.status.weak = 1; }
    });
    b.turn = 3;
    G.log = "Turn 3 — poison is ticking, one foe is Vulnerable, the other is Weak. Spend 3 Energy well.";
  }
}
const params = new URLSearchParams(window.location.search);
const shot = params.get("shot");
const seedParam = params.get("seed") || "ember-1234";
G.seed = seedParam;
if (shot) setupShot(shot, seedParam);
else G.screen = "title";
render();
window.__emberfall = { G, newRun, render, setupShot };
