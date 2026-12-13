// Emberfall Deck engine: run state, map generation, combat, rewards.
// Pure logic, no DOM. The renderer reads G and calls these verbs.
import { CARDS, CARD_BY_ID, starterDeckIds, draftableCards, cardPrice, rarityWeight } from "./data-cards.js";
import { ENEMIES, ELITES, BOSS, RELICS, POTIONS, EVENTS, relicById, potionById } from "./data-world.js";
import { Rng } from "./rng.js";

export const FLOORS = 13;
let uidCounter = 1;
export const G = {
  screen: "title",
  seed: "ember-1234",
  rng: null,
  hp: 72,
  maxHp: 72,
  gold: 99,
  deck: [],
  relics: [],
  potions: [],
  map: null,
  pos: null,
  visited: new Set(),
  floor: 0,
  battle: null,
  reward: null,
  shop: null,
  event: null,
  eventResult: "",
  restMode: "choose",
  selectedUid: null,
  log: "",
  floats: [],
  phoenixUsed: false,
  stats: { battles: 0, elites: 0, cardsPlayed: 0, damageDealt: 0, goldEarned: 0, turns: 0 },
};
export function makeCardInstance(id, up) {
  return { uid: uidCounter++, id, up: Boolean(up) };
}
export function cardDef(inst) {
  return CARD_BY_ID[inst.id];
}
export function cardFx(inst) {
  const def = cardDef(inst);
  return inst.up ? def.fxUp : def.fx;
}
export function cardText(inst) {
  const def = cardDef(inst);
  return inst.up ? def.upText : def.text;
}
export function hasRelic(id) {
  return G.relics.includes(id);
}
export function newRun(seed) {
  G.seed = seed;
  G.rng = new Rng(seed);
  G.hp = 80;
  G.maxHp = 80;
  G.gold = 99;
  G.deck = starterDeckIds().map((id) => makeCardInstance(id));
  G.relics = [];
  G.potions = ["fire-flask"];
  G.pos = null;
  G.visited = new Set();
  G.floor = 0;
  G.battle = null;
  G.reward = null;
  G.shop = null;
  G.event = null;
  G.selectedUid = null;
  G.phoenixUsed = false;
  G.stats = { battles: 0, elites: 0, cardsPlayed: 0, damageDealt: 0, goldEarned: 0, turns: 0 };
  G.map = generateMap(G.rng);
  G.screen = "map";
  G.log = "Choose your first road. Every path climbs toward the Colossus.";
  return G;
}
function pickNodeKind(rng, row) {
  if (row === 0) return "battle";
  if (row === FLOORS - 1) return "boss";
  if (row === FLOORS - 2) return rng.weighted([
    { value: "rest", weight: 46 }, { value: "shop", weight: 30 },
    { value: "event", weight: 24 },
  ]);
  if (row === 5) return rng.weighted([
    { value: "treasure", weight: 30 }, { value: "event", weight: 30 },
    { value: "shop", weight: 20 }, { value: "battle", weight: 20 },
  ]);
  return rng.weighted([
    { value: "battle", weight: 46 },
    { value: "elite", weight: row >= 3 ? 13 : 4 },
    { value: "event", weight: 15 },
    { value: "shop", weight: 10 },
    { value: "rest", weight: 11 },
    { value: "treasure", weight: 5 },
  ]);
}
export function generateMap(rng) {
  const rows = [];
  for (let row = 0; row < FLOORS; row++) {
    let count = row === FLOORS - 1 ? 1 : rng.int(3, 4);
    if (row === 0) count = 3;
    const nodes = [];
    for (let i = 0; i < count; i++) {
      const spread = count === 1 ? 0.5 : 0.14 + (0.72 * i) / (count - 1);
      nodes.push({
        row,
        idx: i,
        kind: pickNodeKind(rng, row),
        x: Math.min(0.93, Math.max(0.07, spread + (row === FLOORS - 1 ? 0 : rng.next() * 0.05 - 0.025))),
        y: row / (FLOORS - 1),
        next: [],
      });
    }
    rows.push(nodes);
  }
  for (let row = 0; row < FLOORS - 1; row++) {
    const here = rows[row];
    const above = rows[row + 1];
    for (const node of here) {
      const sorted = [...above].sort((a, b) => Math.abs(a.x - node.x) - Math.abs(b.x - node.x));
      node.next.push(sorted[0].idx);
      if (sorted[1] && rng.chance(0.55)) node.next.push(sorted[1].idx);
      node.next = [...new Set(node.next)].sort((a, b) => a - b);
    }
    for (const target of above) {
      const hasIncoming = here.some((node) => node.next.includes(target.idx));
      if (!hasIncoming) {
        const nearest = [...here].sort((a, b) => Math.abs(a.x - target.x) - Math.abs(b.x - target.x))[0];
        nearest.next = [...new Set([...nearest.next, target.idx])].sort((a, b) => a - b);
      }
    }
  }
  return { rows };
}
export function nodeKey(node) {
  return `${node.row}:${node.idx}`;
}
export function availableNodes() {
  if (!G.map) return [];
  if (!G.pos) return G.map.rows[0];
  const current = G.map.rows[G.pos.row][G.pos.idx];
  if (current.row >= FLOORS - 1) return [];
  return current.next.map((idx) => G.map.rows[current.row + 1][idx]);
}
export function isAvailable(node) {
  return availableNodes().some((n) => n.row === node.row && n.idx === node.idx);
}
export function enterNode(node) {
  if (!isAvailable(node)) return false;
  G.pos = { row: node.row, idx: node.idx };
  G.visited.add(nodeKey(node));
  G.floor = node.row + 1;
  G.selectedUid = null;
  if (node.kind === "battle" || node.kind === "elite" || node.kind === "boss") {
    startBattle(node.kind);
  } else if (node.kind === "shop") {
    G.shop = generateShop();
    G.screen = "shop";
    G.log = "Mabel the ash-merchant polishes a card on her sleeve.";
  } else if (node.kind === "rest") {
    G.restMode = "choose";
    G.screen = "rest";
    G.log = "A campfire in a hollow of warm stone. Breathe.";
  } else if (node.kind === "event") {
    G.event = G.rng.pick(EVENTS);
    G.eventResult = "";
    G.screen = "event";
  } else if (node.kind === "treasure") {
    openTreasure();
  }
  return true;
}
function openTreasure() {
  const gold = G.rng.int(55, 95);
  gainGold(gold);
  const relic = grantRandomRelic();
  G.reward = { kind: "treasure", gold, relic, cards: [], potion: null };
  G.screen = "reward";
  G.log = "The chest sighs open. No teeth. This time.";
}
export function gainGold(amount) {
  G.gold += amount;
  G.stats.goldEarned += amount;
}
export function healHero(amount) {
  const before = G.hp;
  G.hp = Math.min(G.maxHp, G.hp + amount);
  return G.hp - before;
}
export function grantRandomRelic() {
  const pool = RELICS.filter((relic) => !G.relics.includes(relic.id));
  if (!pool.length) {
    gainGold(60);
    return null;
  }
  const relic = G.rng.pick(pool);
  G.relics.push(relic.id);
  return relic;
}
export function grantPotion(id) {
  if (G.potions.length >= 3) return false;
  G.potions.push(id);
  return true;
}
function rollCardReward(elite) {
  const pool = draftableCards();
  const rarity = G.rng.weighted(["common", "uncommon", "rare"].map((r) => ({
    value: r, weight: rarityWeight(r, elite),
  })));
  return G.rng.pick(pool.filter((card) => card.rarity === rarity));
}
export function rollCardChoices(count, elite) {
  const chosen = [];
  let guard = 0;
  while (chosen.length < count && guard++ < 60) {
    const card = rollCardReward(elite);
    if (!chosen.some((c) => c.id === card.id)) chosen.push(card);
  }
  return chosen;
}
function encounterFor(kind) {
  const floor = G.floor;
  if (kind === "boss") return [BOSS];
  if (kind === "elite") return [G.rng.pick(ELITES)];
  const tier = floor <= 4 ? 1 : floor <= 9 ? 2 : 3;
  const pool = ENEMIES.filter((enemy) => enemy.tier <= tier);
  const count = floor <= 8 ? G.rng.int(1, 2) : G.rng.int(2, 3);
  const foes = [];
  for (let i = 0; i < count; i++) foes.push(G.rng.pick(pool));
  if (count === 3 && foes.every((f) => f.tier === 3)) foes[2] = G.rng.pick(ENEMIES.filter((e) => e.tier === 1));
  return foes;
}
function spawnEnemy(def) {
  const hp = G.rng.int(def.hp[0], def.hp[1]);
  const scale = def.boss ? 1 : 1 + Math.max(0, G.floor - 6) * 0.04;
  const maxHp = Math.round(hp * scale);
  return {
    defId: def.id, name: def.name, shape: def.shape, hue: def.hue, blurb: def.blurb,
    elite: Boolean(def.elite), boss: Boolean(def.boss),
    hp: maxHp, maxHp, block: 0,
    status: { poison: 0, weak: 0, vuln: 0, strength: 0 },
    intent: null, lastMove: -1,
  };
}
export function startBattle(kind) {
  const foes = encounterFor(kind).map(spawnEnemy);
  G.battle = {
    kind,
    enemies: foes,
    hand: [],
    drawPile: G.rng.shuffle(G.deck.map((inst) => ({ ...inst }))),
    discard: [],
    exhaust: [],
    energy: 3,
    maxEnergy: 3,
    turn: 1,
    heroBlock: 0,
    heroStatus: { strength: 0, thorns: 0, regen: 0, weak: 0, vuln: 0, poison: 0 },
    firstAttackUsed: false,
    over: false,
    busy: false,
  };
  if (hasRelic("iron-bell")) G.battle.heroBlock += 8;
  if (hasRelic("war-drum")) G.battle.heroStatus.strength += 1;
  if (hasRelic("thorn-crown")) G.battle.heroStatus.thorns += 2;
  if (hasRelic("ember-locket")) G.battle.energy += 1;
  for (const enemy of foes) {
    if (hasRelic("venom-vial")) enemy.status.poison += 3;
    if (hasRelic("frost-shard")) enemy.status.weak += 1;
    chooseIntent(enemy);
  }
  drawCards(5 + (hasRelic("scholar-lens") ? 1 : 0));
  G.screen = "battle";
  G.stats.battles += 1;
  if (kind === "elite") G.stats.elites += 1;
  G.log = kind === "boss"
    ? "The Ashen Colossus rises. Read its intent. Spend every ember wisely."
    : `Turn 1 — ${foes.map((f) => f.name).join(" and ")} block the road. Intents are shown above each foe.`;
}
function chooseIntent(enemy) {
  const def = [...ENEMIES, ...ELITES, BOSS].find((e) => e.id === enemy.defId);
  let idx = G.rng.int(0, def.moves.length - 1);
  if (def.moves.length > 1 && idx === enemy.lastMove && G.rng.chance(0.75)) {
    idx = (idx + 1) % def.moves.length;
  }
  enemy.lastMove = idx;
  enemy.intent = { ...def.moves[idx] };
  if (!def.boss && enemy.intent.kind === "attack") {
    const earlyEase = Math.min(1, 0.8 + G.floor * 0.025);
    enemy.intent.amt = Math.max(3, Math.round(enemy.intent.amt * earlyEase));
  }
}
export function drawCards(count) {
  const b = G.battle;
  for (let i = 0; i < count; i++) {
    if (b.hand.length >= 10) return;
    if (!b.drawPile.length) {
      if (!b.discard.length) return;
      b.drawPile = G.rng.shuffle(b.discard);
      b.discard = [];
    }
    b.hand.push(b.drawPile.pop());
  }
}
export function aliveEnemies() {
  return G.battle ? G.battle.enemies.filter((enemy) => enemy.hp > 0) : [];
}
export function needsTarget(inst) {
  const fx = cardFx(inst);
  if (fx.all) return false;
  return Boolean(fx.dmg || fx.blockBash || fx.poison || fx.weak || fx.vuln);
}
function addFloat(target, text, cls) {
  G.floats.push({ target, text, cls, id: uidCounter++ });
}
export function damageEnemy(enemy, raw, source) {
  if (enemy.hp <= 0) return 0;
  let amount = raw;
  if (source === "card") {
    amount += G.battle.heroStatus.strength;
    if (G.battle.heroStatus.weak > 0) amount = Math.floor(amount * 0.75);
    if (!G.battle.firstAttackUsed && hasRelic("brass-knuckles")) {
      amount += 4;
      G.battle.firstAttackUsed = true;
    }
  }
  if (enemy.status.vuln > 0 && source !== "poison") amount = Math.floor(amount * 1.5);
  amount = Math.max(0, amount);
  const blocked = Math.min(enemy.block, amount);
  enemy.block -= blocked;
  const dealt = amount - blocked;
  enemy.hp = Math.max(0, enemy.hp - dealt);
  G.stats.damageDealt += dealt;
  if (dealt > 0) addFloat(enemy.name, `-${dealt}`, source === "poison" ? "poisoned" : "hurt");
  else if (blocked > 0) addFloat(enemy.name, "Blocked", "blocked");
  return dealt;
}
export function damageHero(raw, attacker) {
  const b = G.battle;
  let amount = raw;
  if (attacker && attacker.status.weak > 0) amount = Math.floor(amount * 0.75);
  if (attacker) amount += attacker.status.strength;
  if (b.heroStatus.vuln > 0) amount = Math.floor(amount * 1.5);
  amount = Math.max(0, amount);
  const blocked = Math.min(b.heroBlock, amount);
  b.heroBlock -= blocked;
  const dealt = amount - blocked;
  G.hp -= dealt;
  if (dealt > 0) addFloat("hero", `-${dealt}`, "hurt");
  else if (blocked > 0) addFloat("hero", "Blocked", "blocked");
  if (attacker && b.heroStatus.thorns > 0 && attacker.hp > 0) {
    damageEnemy(attacker, b.heroStatus.thorns, "thorns");
  }
  checkHeroDeath();
  return dealt;
}
function checkHeroDeath() {
  if (G.hp > 0) return false;
  if (hasRelic("phoenix-egg") && !G.phoenixUsed) {
    G.phoenixUsed = true;
    G.hp = 12;
    G.log = "The Phoenix Egg cracks open — you rise at 12 HP, wreathed in friendly fire.";
    addFloat("hero", "+12", "heal");
    return false;
  }
  G.hp = 0;
  if (G.battle) G.battle.over = true;
  G.screen = "lose";
  return true;
}
export function playCard(uid, targetIdx) {
  const b = G.battle;
  if (!b || b.over || b.busy) return { ok: false, why: "No battle." };
  const handIdx = b.hand.findIndex((inst) => inst.uid === uid);
  if (handIdx < 0) return { ok: false, why: "That card is not in hand." };
  const inst = b.hand[handIdx];
  const def = cardDef(inst);
  if (def.cost > b.energy) return { ok: false, why: `Not enough Energy for ${def.name}.` };
  const fx = cardFx(inst);
  let targets = [];
  if (fx.all) targets = aliveEnemies();
  else if (needsTarget(inst)) {
    const target = b.enemies[targetIdx] && b.enemies[targetIdx].hp > 0
      ? b.enemies[targetIdx] : aliveEnemies()[0];
    if (!target) return { ok: false, why: "No living target." };
    targets = [target];
  }
  b.energy -= def.cost;
  b.hand.splice(handIdx, 1);
  G.selectedUid = null;
  G.stats.cardsPlayed += 1;
  const hpBefore = targets.map((t) => t.hp);
  if (fx.block) {
    b.heroBlock += fx.block;
    addFloat("hero", `+${fx.block} Block`, "blocked");
  }
  if (fx.strength) b.heroStatus.strength += fx.strength;
  if (fx.thorns) b.heroStatus.thorns += fx.thorns;
  if (fx.regen) b.heroStatus.regen += fx.regen;
  if (fx.energy) b.energy += fx.energy;
  if (fx.heal) {
    const healed = healHero(fx.heal);
    addFloat("hero", `+${healed}`, "heal");
  }
  if (fx.gold) gainGold(fx.gold);
  if (fx.self) {
    G.hp -= fx.self;
    addFloat("hero", `-${fx.self}`, "hurt");
    if (checkHeroDeath()) return { ok: true, died: true };
  }
  for (const target of targets) {
    if (fx.poison) target.status.poison += fx.poison;
    if (fx.weak) target.status.weak += fx.weak;
    if (fx.vuln) target.status.vuln += fx.vuln;
  }
  if (fx.blockBash) {
    for (const target of targets) damageEnemy(target, b.heroBlock, "card");
  }
  if (fx.dmg) {
    const hits = fx.hits || 1;
    for (let h = 0; h < hits; h++) {
      for (const target of targets) damageEnemy(target, fx.dmg, "card");
    }
  }
  if (fx.draw) drawCards(fx.draw);
  const killed = targets.some((t, i) => hpBefore[i] > 0 && t.hp <= 0);
  if (fx.killBonus && killed) {
    b.energy += 2;
    drawCards(2);
    G.log = `${def.name} finishes the job — +2 Energy, draw 2.`;
  } else {
    G.log = `You play ${def.name}${inst.up ? "+" : ""}.`;
  }
  if (fx.exhaust || def.type === "power") b.exhaust.push(inst);
  else b.discard.push(inst);
  checkBattleEnd();
  return { ok: true, killed };
}
export function usePotion(index) {
  const b = G.battle;
  if (!b || b.over) return { ok: false, why: "Potions are for battle." };
  const id = G.potions[index];
  if (!id) return { ok: false, why: "No potion there." };
  G.potions.splice(index, 1);
  if (id === "fire-flask") {
    const target = G.rng.pick(aliveEnemies());
    if (target) damageEnemy(target, 14, "potion");
    G.log = `Fire Flask shatters on ${target ? target.name : "the road"}.`;
  } else if (id === "iron-tonic") {
    b.heroBlock += 14;
    G.log = "Iron Tonic: +14 Block.";
  } else if (id === "swift-elixir") {
    b.energy += 2;
    drawCards(2);
    G.log = "Swift Elixir: +2 Energy, draw 2.";
  } else if (id === "healing-draught") {
    const healed = healHero(16);
    addFloat("hero", `+${healed}`, "heal");
    G.log = `Healing Draught restores ${healed} HP.`;
  } else if (id === "venom-bomb") {
    for (const enemy of aliveEnemies()) enemy.status.poison += 8;
    G.log = "Venom Bomb: 8 Poison on every foe.";
  } else if (id === "giant-serum") {
    b.heroStatus.strength += 3;
    G.log = "Giant Serum: +3 Strength.";
  }
  checkBattleEnd();
  return { ok: true };
}
export function endTurn() {
  const b = G.battle;
  if (!b || b.over || b.busy) return false;
  b.discard.push(...b.hand);
  b.hand = [];
  G.selectedUid = null;
  G.stats.turns += 1;
  enemyPhase();
  return true;
}
function tickPoisonOnEnemy(enemy) {
  if (enemy.status.poison <= 0 || enemy.hp <= 0) return;
  damageEnemy(enemy, enemy.status.poison, "poison");
  enemy.status.poison = Math.max(0, enemy.status.poison - 1);
}
function enemyPhase() {
  const b = G.battle;
  const lines = [];
  for (const enemy of b.enemies) {
    if (enemy.hp <= 0) continue;
    tickPoisonOnEnemy(enemy);
    if (enemy.hp <= 0) {
      lines.push(`${enemy.name} melts from poison.`);
      continue;
    }
    enemy.block = 0;
    const move = enemy.intent;
    if (move.kind === "attack") {
      const hits = move.hits || 1;
      for (let h = 0; h < hits; h++) {
        if (G.hp <= 0) break;
        damageHero(move.amt, enemy);
      }
      lines.push(`${enemy.name} uses ${move.label}.`);
    } else if (move.kind === "defend") {
      enemy.block += move.amt;
      lines.push(`${enemy.name} gains ${move.amt} Block.`);
    } else if (move.kind === "buff") {
      enemy.status.strength += move.amt;
      lines.push(`${enemy.name} gains ${move.amt} Strength.`);
    } else if (move.kind === "debuff") {
      b.heroStatus.weak += move.amt;
      b.heroStatus.vuln += 1;
      lines.push(`${enemy.name} hexes you: Weak and Vulnerable.`);
    } else if (move.kind === "poison") {
      b.heroStatus.poison += move.amt;
      lines.push(`${enemy.name} poisons you for ${move.amt}.`);
    }
    if (enemy.status.weak > 0) enemy.status.weak -= 1;
    if (enemy.status.vuln > 0) enemy.status.vuln -= 1;
    if (G.hp <= 0) return;
    chooseIntent(enemy);
  }
  if (checkBattleEnd()) return;
  startHeroTurn(lines);
}
function startHeroTurn(lines) {
  const b = G.battle;
  b.turn += 1;
  b.heroBlock = 0;
  b.energy = b.maxEnergy;
  if (b.heroStatus.poison > 0) {
    G.hp -= b.heroStatus.poison;
    addFloat("hero", `-${b.heroStatus.poison}`, "poisoned");
    b.heroStatus.poison = Math.max(0, b.heroStatus.poison - 1);
    if (checkHeroDeath()) return;
  }
  if (b.heroStatus.regen > 0) {
    const healed = healHero(b.heroStatus.regen);
    if (healed) addFloat("hero", `+${healed}`, "heal");
  }
  if (b.heroStatus.weak > 0) b.heroStatus.weak -= 1;
  if (b.heroStatus.vuln > 0) b.heroStatus.vuln -= 1;
  drawCards(5);
  G.log = `${lines.join(" ")} Turn ${b.turn}: Energy refilled, hand redrawn.`;
}
export function checkBattleEnd() {
  const b = G.battle;
  if (!b || b.over) return false;
  if (aliveEnemies().length > 0) return false;
  b.over = true;
  if (b.kind === "boss") {
    G.screen = "win";
    G.log = "The Colossus kneels, then crumbles into warm gravel.";
    return true;
  }
  let gold = b.kind === "elite" ? G.rng.int(55, 85) : G.rng.int(18, 38);
  if (hasRelic("coin-purse")) gold = Math.round(gold * 1.3);
  gainGold(gold);
  healHero(2);
  if (hasRelic("moss-amulet")) healHero(4);
  const relic = b.kind === "elite" ? grantRandomRelic() : null;
  let potion = null;
  if (G.rng.chance(0.38) && G.potions.length < 3) {
    potion = G.rng.pick(POTIONS);
    G.potions.push(potion.id);
  }
  G.reward = {
    kind: b.kind, gold, relic, potion,
    cards: rollCardChoices(3, b.kind === "elite"),
  };
  G.screen = "reward";
  G.log = "Victory. Draft one card into your deck, or skip to keep it lean.";
  return true;
}
export function takeRewardCard(cardId) {
  if (!G.reward) return;
  if (cardId) G.deck.push(makeCardInstance(cardId));
  G.reward = null;
  G.screen = "map";
  G.log = cardId
    ? `${CARD_BY_ID[cardId].name} joins your deck (${G.deck.length} cards). Choose the next road.`
    : "You skip the draft. A lean deck draws its best cards more often.";
}
export function generateShop() {
  const discount = hasRelic("golden-compass") ? 0.8 : 1;
  const cards = rollCardChoices(3, false).map((card) => ({
    cardId: card.id,
    price: Math.round(cardPrice(card) * discount),
    sold: false,
  }));
  const relicPool = RELICS.filter((relic) => !G.relics.includes(relic.id));
  const relic = relicPool.length ? G.rng.pick(relicPool) : null;
  const potion = G.rng.pick(POTIONS);
  return {
    cards,
    relic: relic ? { id: relic.id, price: Math.round(165 * discount), sold: false } : null,
    potion: { id: potion.id, price: Math.round(potion.price * discount), sold: false },
    removePrice: Math.round(75 * discount),
    removed: false,
  };
}
export function buyShopCard(index) {
  const item = G.shop && G.shop.cards[index];
  if (!item || item.sold) return { ok: false, why: "Already sold." };
  if (G.gold < item.price) return { ok: false, why: "Not enough gold." };
  G.gold -= item.price;
  item.sold = true;
  G.deck.push(makeCardInstance(item.cardId));
  G.log = `${CARD_BY_ID[item.cardId].name} added to your deck.`;
  return { ok: true };
}
export function buyShopRelic() {
  const item = G.shop && G.shop.relic;
  if (!item || item.sold) return { ok: false, why: "Already sold." };
  if (G.gold < item.price) return { ok: false, why: "Not enough gold." };
  G.gold -= item.price;
  item.sold = true;
  G.relics.push(item.id);
  G.log = `${relicById(item.id).name} is yours.`;
  return { ok: true, relic: true };
}
export function buyShopPotion() {
  const item = G.shop && G.shop.potion;
  if (!item || item.sold) return { ok: false, why: "Already sold." };
  if (G.gold < item.price) return { ok: false, why: "Not enough gold." };
  if (G.potions.length >= 3) return { ok: false, why: "Potion belt is full (3)." };
  G.gold -= item.price;
  item.sold = true;
  G.potions.push(item.id);
  G.log = `${potionById(item.id).name} tucked into your belt.`;
  return { ok: true };
}
export function shopRemoveCard(uid) {
  if (!G.shop || G.shop.removed) return { ok: false, why: "Removal already used." };
  if (G.gold < G.shop.removePrice) return { ok: false, why: "Not enough gold." };
  const idx = G.deck.findIndex((inst) => inst.uid === uid);
  if (idx < 0) return { ok: false, why: "Card not found." };
  G.gold -= G.shop.removePrice;
  G.shop.removed = true;
  const [gone] = G.deck.splice(idx, 1);
  G.log = `${CARD_BY_ID[gone.id].name} burned in Mabel's stove. Deck: ${G.deck.length} cards.`;
  return { ok: true };
}
export function restHealAmount() {
  return Math.round(G.maxHp * 0.3) + (hasRelic("golden-compass") ? 10 : 0);
}
export function restHeal() {
  const healed = healHero(restHealAmount());
  G.screen = "map";
  G.log = `You rest and recover ${healed} HP. The Colossus waits above.`;
  return healed;
}
export function restUpgrade(uid) {
  const inst = G.deck.find((card) => card.uid === uid);
  if (!inst || inst.up) return false;
  inst.up = true;
  G.screen = "map";
  G.log = `${CARD_BY_ID[inst.id].name}+ reforged. It will hit harder from now on.`;
  return true;
}
export function restRemove(uid) {
  const idx = G.deck.findIndex((card) => card.uid === uid);
  if (idx < 0 || G.deck.length <= 5) return false;
  const [gone] = G.deck.splice(idx, 1);
  G.screen = "map";
  G.log = `You feed ${CARD_BY_ID[gone.id].name} to the campfire. Leaner deck, sharper draws.`;
  return true;
}
export function restForge() {
  G.maxHp += 7;
  healHero(7);
  G.screen = "map";
  G.log = "You temper your resolve: +7 Max HP.";
}
function upgradeRandomCard() {
  const pool = G.deck.filter((inst) => !inst.up);
  if (!pool.length) return "Every card is already upgraded.";
  const inst = G.rng.pick(pool);
  inst.up = true;
  return `${CARD_BY_ID[inst.id].name} was upgraded to ${CARD_BY_ID[inst.id].name}+.`;
}
export function resolveEvent(choiceIdx) {
  const event = G.event;
  if (!event || G.eventResult) return "";
  let result = "";
  if (event.id === "wandering-smith") {
    if (choiceIdx === 0) result = `The smith laughs at your story and works for free. ${upgradeRandomCard()}`;
    else if (choiceIdx === 1) { gainGold(70); result = "She pays 70 gold for the tale and hums it as she leaves."; }
    else result = "You walk on. Her hammer-song fades behind you.";
  } else if (event.id === "shrine-of-ash") {
    if (choiceIdx === 0) {
      if (G.gold < 40) result = "Your purse is too light. The shrine stays silent.";
      else { G.gold -= 40; result = `Warmth returns to your limbs. Healed ${healHero(22)} HP.`; }
    } else if (choiceIdx === 1) {
      G.hp -= 8;
      const relic = grantRandomRelic();
      result = relic ? `Blood on grey stone. You gain the ${relic.name}.` : "Blood on grey stone. Gold spills from the bowl instead.";
      if (checkHeroDeath()) return result;
    } else result = `A petal lands on your deck. ${upgradeRandomCard()}`;
  } else if (event.id === "gambling-goblin") {
    if (choiceIdx === 0) {
      if (G.gold < 50) result = "The goblin sniffs your empty purse and shrugs.";
      else if (G.rng.chance(0.5)) { G.gold += 80; G.stats.goldEarned += 130; result = "Snake eyes, somehow in your favour. You win 130 gold."; }
      else { G.gold -= 50; result = "The dice land on a tiny painted skull. You lose 50 gold."; }
    } else if (choiceIdx === 1) {
      if (G.gold < 30) result = "Not enough gold for the mystery bottle.";
      else {
        G.gold -= 30;
        const potion = G.rng.pick(POTIONS);
        result = grantPotion(potion.id) ? `It is a ${potion.name}. Probably.` : "Your belt is full, so he drinks it himself.";
      }
    } else result = "The goblin bows so low his hat falls off. Twice.";
  } else if (event.id === "cursed-library") {
    if (choiceIdx === 0) {
      G.hp -= 6;
      const rare = G.rng.pick(CARDS.filter((card) => card.rarity === "rare"));
      G.deck.push(makeCardInstance(rare.id));
      result = `${rare.name} slides into your deck. The whispering stops. (-6 HP)`;
      if (checkHeroDeath()) return result;
    } else if (choiceIdx === 1) result = `Margin notes, in your own handwriting. ${upgradeRandomCard()}`;
    else { gainGold(60); G.hp -= 4; result = "The shelf burns blue. You salvage 60 gold of brass fittings. (-4 HP)"; if (checkHeroDeath()) return result; }
  } else if (event.id === "lost-caravan") {
    if (choiceIdx === 0) { gainGold(90); result = "An easy escort. They pay 90 gold and a song about you."; }
    else if (choiceIdx === 1) {
      if (G.gold < 35) result = "You cannot afford their supplies.";
      else {
        G.gold -= 35;
        const healed = healHero(18);
        const potion = G.rng.pick(POTIONS);
        grantPotion(potion.id);
        result = `Hot soup and a ${potion.name}. Healed ${healed} HP.`;
      }
    } else { gainGold(25); result = "They pay 25 gold and march off in the wrong direction, confidently."; }
  } else if (event.id === "mirror-pool") {
    if (choiceIdx === 0) {
      const starterIdx = G.deck.findIndex((inst) => CARD_BY_ID[inst.id].rarity === "starter");
      if (starterIdx >= 0) G.deck.splice(starterIdx, 1);
      const uncommon = G.rng.pick(CARDS.filter((card) => card.rarity === "uncommon"));
      G.deck.push(makeCardInstance(uncommon.id));
      result = `Your reflection trades fairly: ${uncommon.name} for a starter card.`;
    } else if (choiceIdx === 1) result = `The water tastes of rain on hot stone. Healed ${healHero(14)} HP.`;
    else { gainGold(45); result = "Shards of mirror, sold later for 45 gold. Seven years of luck, pending."; }
  }
  G.eventResult = result;
  G.log = result;
  return result;
}
export function leaveToMap(message) {
  G.screen = "map";
  G.shop = null;
  G.event = null;
  G.eventResult = "";
  if (message) G.log = message;
}
export function deckCounts() {
  const counts = { attack: 0, skill: 0, power: 0, upgraded: 0 };
  for (const inst of G.deck) {
    counts[CARD_BY_ID[inst.id].type] += 1;
    if (inst.up) counts.upgraded += 1;
  }
  return counts;
}
