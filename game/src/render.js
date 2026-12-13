// Emberfall Deck renderer: turns engine state into screens.
// Screenshots must read at a glance: deck, hand, Energy, intents, map.
import { G, cardDef, cardText, availableNodes, isAvailable, nodeKey, deckCounts, restHealAmount, FLOORS } from "./engine.js";
import { CARD_BY_ID } from "./data-cards.js";
import { NODE_KINDS, relicById, potionById } from "./data-world.js";
import { heroArt, enemyArt, intentIcon, intentText } from "./art.js";

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch]));
}
export function renderTopStats() {
  const el = document.getElementById("run-stats");
  const deckCount = document.getElementById("deck-count");
  if (deckCount) deckCount.textContent = G.deck.length || 10;
  if (G.screen === "title") {
    el.innerHTML = `<span class="stat-chip"><span class="stat-label">BEST</span> slay the Colossus</span>`;
    return;
  }
  el.innerHTML = `
    <span class="stat-chip hp"><span class="stat-label">HP</span> ❤️ ${G.hp}/${G.maxHp}</span>
    <span class="stat-chip gold"><span class="stat-label">GOLD</span> 🪙 ${G.gold}</span>
    <span class="stat-chip floor"><span class="stat-label">FLOOR</span> ${Math.max(1, G.floor)}/${FLOORS}</span>
    <span class="stat-chip seed" title="Run seed">seed ${esc(G.seed)}</span>`;
}
export function relicStripHtml() {
  if (!G.relics.length) {
    return `<div class="relic-strip"><span class="potion-chip empty">No relics yet — elites and treasure hold them</span></div>`;
  }
  const chips = G.relics.map((id) => {
    const relic = relicById(id);
    return `<span class="relic-chip" title="${esc(relic.text)}"><span class="relic-icon">${relic.icon}</span>${esc(relic.name)}</span>`;
  }).join("");
  return `<div class="relic-strip">${chips}</div>`;
}
export function potionStripHtml(inBattle) {
  const chips = [];
  for (let i = 0; i < 3; i++) {
    const id = G.potions[i];
    if (!id) {
      chips.push(`<span class="potion-chip empty">🧪 empty slot</span>`);
    } else {
      const potion = potionById(id);
      chips.push(`<button type="button" class="potion-chip" data-act="potion" data-idx="${i}"
        ${inBattle ? "" : "disabled"} title="${esc(potion.text)}">${potion.icon} ${esc(potion.name)}</button>`);
    }
  }
  return `<div class="relic-strip">${chips.join("")}</div>`;
}
export function cardHtml(inst, opts) {
  const o = opts || {};
  const def = cardDef(inst);
  const classes = [
    "play-card", `type-${def.type}`, `rarity-${def.rarity}`,
    o.selected ? "selected" : "",
    o.unaffordable ? "unaffordable" : "",
  ].join(" ");
  const style = o.style ? ` style="${o.style}"` : "";
  const act = o.act ? ` data-act="${o.act}" data-uid="${inst.uid}" data-card="${inst.id}"` : "";
  const key = o.key ? `<span class="card-key">[${o.key}]</span>` : "";
  const price = o.price !== undefined
    ? `<div class="price-tag ${o.cannotAfford ? "cannot" : ""}">🪙 ${o.price}</div>` : "";
  return `<div class="card-slot">${o.wrapStart || ""}
    <button type="button" class="${classes}"${style}${act} ${o.disabled ? "disabled" : ""}
      title="${esc(def.name)} — ${esc(def.type)}, ${esc(def.rarity)}">
      <span class="card-cost">${def.cost}</span>${key}
      <div class="card-name">${esc(def.name)}${inst.up ? '<span class="upgraded-mark">+</span>' : ""}</div>
      <div class="card-art">${def.icon}</div>
      <div class="card-type">${def.type} · ${def.rarity}</div>
      <div class="card-text">${cardText(inst)}</div>
    </button>${price}${o.wrapEnd || ""}</div>`;
}
export function looseCardHtml(cardId, opts) {
  return cardHtml({ uid: 0, id: cardId, up: false }, opts);
}
function statusChips(status, isHero) {
  const chips = [];
  if (status.block > 0) chips.push(`<span class="status-chip block">🛡️ Block ${status.block}</span>`);
  if (status.poison > 0) chips.push(`<span class="status-chip poison">🧪 Poison ${status.poison}</span>`);
  if (status.weak > 0) chips.push(`<span class="status-chip weak">🌫️ Weak ${status.weak}</span>`);
  if (status.vuln > 0) chips.push(`<span class="status-chip vuln">💥 Vulnerable ${status.vuln}</span>`);
  if (status.strength > 0) chips.push(`<span class="status-chip strength">💪 Strength +${status.strength}</span>`);
  if (isHero && status.thorns > 0) chips.push(`<span class="status-chip thorns">🌵 Thorns ${status.thorns}</span>`);
  if (isHero && status.regen > 0) chips.push(`<span class="status-chip regen">🌿 Regen ${status.regen}</span>`);
  return `<div class="status-row">${chips.join("")}</div>`;
}
function hpBar(hp, maxHp, hero) {
  const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  return `<div class="hpbar"><div class="hpbar-fill ${hero ? "hero-fill" : ""}" style="width:${pct}%"></div>
    <div class="hpbar-text">❤️ ${hp} / ${maxHp}</div></div>`;
}
export function titleHtml() {
  return `<section class="title-wrap">
    <div class="title-kicker">A ROGUELIKE DECKBUILDER</div>
    <h1 class="title-name">EMBERFALL<br>DECK</h1>
    <p class="title-tag">Climb a <strong>branching map of 13 floors</strong>, draft from <strong>36 cards</strong>,
      collect <strong>12 relics</strong>, read every enemy <strong>intent</strong> before it lands —
      and bring down <strong>The Ashen Colossus</strong> at the summit.</p>
    <div class="title-counts">
      <div class="count-card"><div class="count-num">36</div><div class="count-label">Cards to draft</div></div>
      <div class="count-card"><div class="count-num">12</div><div class="count-label">Relics</div></div>
      <div class="count-card"><div class="count-num">13</div><div class="count-label">Map floors</div></div>
      <div class="count-card"><div class="count-num">11</div><div class="count-label">Foe kinds + elites</div></div>
      <div class="count-card"><div class="count-num">6</div><div class="count-label">Events</div></div>
    </div>
    <div class="title-actions">
      <button type="button" class="big-btn" data-act="start">▶ &nbsp;BEGIN THE CLIMB</button>
      <button type="button" class="ghost-btn" data-act="help">How to play</button>
    </div>
    <div class="seed-row">
      <label for="seed-input">Run seed</label>
      <input id="seed-input" value="${esc(G.seed)}" maxlength="24" spellcheck="false">
      <button type="button" class="ghost-btn" data-act="random-seed">🎲 Random</button>
      <span>Same seed, same map, same foes.</span>
    </div>
    <div class="title-how">
      <div class="how-card"><h3>🗺️ Choose the road</h3>
        <p>Every floor branches: battles, elites, shops, rest sites, events and treasure.
        The boss waits at the top — plan your route around your deck and your HP.</p></div>
      <div class="how-card"><h3>🃏 Build the deck</h3>
        <p>Win a fight, draft 1 of 3 cards. Poison stacks, Weak blunts, Vulnerable amplifies,
        Block absorbs. Upgrade cards at rest sites; burn the weak ones.</p></div>
      <div class="how-card"><h3>👁️ Read the intent</h3>
        <p>The badge above each foe is honest: attack, block, buff, hex or poison, with exact
        numbers. Spend your 3 Energy to answer it before you end the turn.</p></div>
    </div>
  </section>`;
}
export function mapHtml() {
  const rows = G.map.rows;
  const avail = new Set(availableNodes().map(nodeKey));
  let lines = "";
  for (const row of rows) {
    for (const node of row) {
      for (const nextIdx of node.next) {
        const target = rows[node.row + 1][nextIdx];
        const taken = G.visited.has(nodeKey(node)) && G.visited.has(nodeKey(target));
        const open = G.pos && G.pos.row === node.row && G.pos.idx === node.idx && avail.has(nodeKey(target));
        const cls = taken ? "map-edge taken" : open ? "map-edge open" : "map-edge";
        lines += `<line class="${cls}" x1="${node.x * 100}%" y1="${(1 - node.y) * 86 + 7}%"
          x2="${target.x * 100}%" y2="${(1 - target.y) * 86 + 7}%"/>`;
      }
    }
  }
  let nodes = "";
  for (const row of rows) {
    for (const node of row) {
      const kind = NODE_KINDS[node.kind];
      const isAvail = avail.has(nodeKey(node));
      const isCurrent = G.pos && G.pos.row === node.row && G.pos.idx === node.idx;
      const done = G.visited.has(nodeKey(node)) && !isCurrent;
      const cls = ["map-node", `kind-${node.kind}`,
        isAvail ? "available" : "", isCurrent ? "current" : "",
        done ? "done" : "", !isAvail && !done && !isCurrent ? "locked" : ""].join(" ");
      const left = node.x * 100;
      const top = (1 - node.y) * 86 + 7;
      nodes += `<button type="button" class="${cls}" style="left:${left}%;top:${top}%"
        data-act="node" data-row="${node.row}" data-idx="${node.idx}" ${isAvail ? "" : "disabled"}
        title="Floor ${node.row + 1}: ${kind.label} — ${esc(kind.hint)}">${kind.icon}
        <span class="node-floor">${node.kind === "boss" ? "BOSS" : `F${node.row + 1}`}</span></button>`;
    }
  }
  const legend = Object.entries(NODE_KINDS).map(([key, kind]) => `
    <div class="legend-row"><span class="legend-icon">${kind.icon}</span>
      <span><strong>${kind.label}</strong> — ${esc(kind.hint)}</span></div>`).join("");
  const counts = deckCounts();
  return `<h2 class="screen-title">🗺️ The Ember Road</h2>
    <p class="screen-sub">${esc(G.log)} Glowing rooms are open — click one to enter.</p>
    <div class="map-layout">
      <div class="map-board">
        <svg class="map-lines" preserveAspectRatio="none">${lines}</svg>
        ${nodes}
      </div>
      <aside class="map-side">
        <div class="side-panel"><h3>Your climb</h3>
          <p>❤️ <strong>${G.hp}/${G.maxHp} HP</strong> · 🪙 <strong>${G.gold} gold</strong> ·
          🃏 <strong>${G.deck.length} cards</strong> (${counts.attack} attacks, ${counts.skill} skills,
          ${counts.power} powers, ${counts.upgraded} upgraded)</p>
          <p style="margin-top:8px">Floor <strong>${Math.max(1, G.floor)} of ${FLOORS}</strong>.
          The Colossus crowns the map; the floor below it is your last chance to rest or shop.</p>
        </div>
        <div class="side-panel"><h3>Relics</h3>${relicStripHtml()}
          <h3 style="margin-top:14px">Potions</h3>${potionStripHtml(false)}</div>
        <div class="side-panel"><h3>Legend</h3>${legend}</div>
      </aside>
    </div>`;
}
export function battleHtml() {
  const b = G.battle;
  const targeting = G.selectedUid !== null;
  const enemies = b.enemies.map((enemy, idx) => {
    const dead = enemy.hp <= 0;
    const intent = dead ? "" : `<div><span class="intent-badge ${enemy.intent.kind}">
      <span class="intent-icon">${intentIcon(enemy.intent.kind)}</span>${esc(intentText(enemy))}</span></div>`;
    return `<div class="enemy-box ${dead ? "dead" : ""} ${targeting && !dead ? "targetable" : ""}"
        data-act="enemy" data-idx="${idx}" data-name="${esc(enemy.name)}" title="${esc(enemy.blurb)}">
      ${intent}
      <div class="enemy-art ${enemy.boss ? "boss-art" : ""}">${enemyArt(enemy, enemy.boss)}</div>
      <div class="enemy-name">${enemy.elite ? "💀 " : ""}${esc(enemy.name)}</div>
      ${hpBar(enemy.hp, enemy.maxHp, false)}
      ${statusChips({ ...enemy.status, block: enemy.block }, false)}
    </div>`;
  }).join("");
  const handCount = b.hand.length;
  const hand = b.hand.map((inst, i) => {
    const def = cardDef(inst);
    const mid = (handCount - 1) / 2;
    const angle = (i - mid) * 4.2;
    const lift = Math.abs(i - mid) * 5;
    return cardHtml(inst, {
      act: "card",
      key: i + 1,
      selected: G.selectedUid === inst.uid,
      unaffordable: def.cost > b.energy,
      disabled: def.cost > b.energy,
      style: `transform: rotate(${angle}deg) translateY(${lift}px); z-index:${i + 1}`,
    });
  }).join("");
  const kindLabel = b.kind === "boss" ? "👹 BOSS FIGHT" : b.kind === "elite" ? "💀 ELITE FIGHT" : "⚔️ BATTLE";
  return `<div class="battle-top">
      <div class="battle-title"><span class="floor-tag">Floor ${G.floor}</span> · ${kindLabel}</div>
      <span class="turn-tag">TURN ${b.turn}</span>
      <span class="turn-tag">🃏 Deck ${G.deck.length} cards</span>
      <div style="margin-left:auto">${relicStripHtml()}</div>
    </div>
    <div class="arena" id="arena">
      <div class="combatants">
        <div class="hero-box" data-name="hero">
          <div class="hero-art">${heroArt()}</div>
          <div class="hero-name">The Ember Warden</div>
          <div class="hero-role">You · deckbuilder</div>
          ${hpBar(G.hp, G.maxHp, true)}
          ${statusChips({ ...b.heroStatus, block: b.heroBlock }, true)}
        </div>
        <div class="enemy-row">${enemies}</div>
      </div>
      <div class="hand-zone">
        <div class="energy-orb-wrap">
          <div class="energy-orb"><div><div class="energy-num">${b.energy}/${b.maxEnergy}</div>
            <div class="energy-label">ENERGY</div></div></div>
          <div class="pile-row">
            <span>🂠 Draw <span class="pile-num">${b.drawPile.length}</span></span>
            <span>♻️ Discard <span class="pile-num">${b.discard.length}</span></span>
          </div>
          <div style="margin-top:9px">${potionStripHtml(true)}</div>
        </div>
        <div class="hand" aria-label="Your hand of cards">${hand || '<p class="screen-sub">Hand empty — end the turn.</p>'}</div>
        <div class="end-turn-wrap">
          <button type="button" class="end-turn-btn" data-act="end-turn">END TURN ⏭</button>
          <div class="end-turn-note">${targeting
            ? "🎯 Now click a glowing enemy to strike it. Esc cancels."
            : "Click a card to play it.<br>Intents resolve after you end."}</div>
        </div>
      </div>
    </div>
    <div class="battle-log">📜 ${esc(G.log)}</div>`;
}
export function rewardHtml() {
  const r = G.reward;
  const title = r.kind === "treasure" ? "🎁 Treasure!" : r.kind === "elite" ? "💀 Elite Slain!" : "🏆 Victory!";
  let extras = `<span class="gold-gain">+${r.gold} gold</span>`;
  if (r.relic) extras += ` · Relic gained: <strong>${r.relic.icon} ${esc(r.relic.name)}</strong> (${esc(r.relic.text)})`;
  if (r.potion) extras += ` · Potion found: <strong>${r.potion.icon} ${esc(r.potion.name)}</strong>`;
  const cards = (r.cards || []).map((card) => looseCardHtml(card.id, { act: "reward-card" })).join("");
  const draft = cards
    ? `<p class="screen-sub">Draft <strong>one card</strong> into your deck (${G.deck.length} cards now) — or skip to stay lean.</p>
       <div class="choice-row">${cards}</div>
       <div class="center-actions"><button type="button" class="ghost-btn" data-act="reward-skip">Skip — keep the deck lean</button></div>`
    : `<div class="center-actions"><button type="button" class="big-btn" data-act="reward-skip">Back to the map 🗺️</button></div>`;
  return `<h2 class="screen-title">${title}</h2>
    <p class="reward-banner">${extras}</p>
    <p class="screen-sub">❤️ ${G.hp}/${G.maxHp} HP · 🪙 ${G.gold} gold · Floor ${G.floor} cleared</p>
    ${draft}
    <div style="max-width:760px;margin:24px auto 0">${relicStripHtml()}</div>`;
}
export function shopHtml() {
  const shop = G.shop;
  const items = shop.cards.map((item, i) => {
    const card = CARD_BY_ID[item.cardId];
    return `<div class="shop-item ${item.sold ? "sold" : ""}">
      ${looseCardHtml(item.cardId, {
        act: "shop-card", price: item.sold ? "SOLD" : item.price,
        cannotAfford: G.gold < item.price, disabled: item.sold || G.gold < item.price,
      })}
      <div class="screen-sub" style="margin:4px 0 0">${esc(card.rarity)} ${esc(card.type)}</div>
    </div>`;
  }).join("");
  const relic = shop.relic ? relicById(shop.relic.id) : null;
  const potion = potionById(shop.potion.id);
  const shelf = `
    <button type="button" class="shelf-item" data-act="shop-relic"
      ${!relic || shop.relic.sold || G.gold < shop.relic.price ? "disabled" : ""}>
      <div class="shelf-icon">${relic ? relic.icon : "✨"}</div>
      <div class="shelf-name">${relic ? esc(relic.name) : "Relic shelf empty"}</div>
      <div class="shelf-text">${relic ? esc(relic.text) : "You own every relic Mabel stocks."}</div>
      <div class="shelf-price">${relic ? (shop.relic.sold ? "SOLD" : `🪙 ${shop.relic.price}`) : "—"}</div>
    </button>
    <button type="button" class="shelf-item" data-act="shop-potion"
      ${shop.potion.sold || G.gold < shop.potion.price ? "disabled" : ""}>
      <div class="shelf-icon">${potion.icon}</div>
      <div class="shelf-name">${esc(potion.name)}</div>
      <div class="shelf-text">${esc(potion.text)}</div>
      <div class="shelf-price">${shop.potion.sold ? "SOLD" : `🪙 ${shop.potion.price}`}</div>
    </button>
    <button type="button" class="shelf-item" data-act="shop-remove-mode"
      ${shop.removed || G.gold < shop.removePrice ? "disabled" : ""}>
      <div class="shelf-icon">🔥</div>
      <div class="shelf-name">Card Removal</div>
      <div class="shelf-text">Mabel burns one card from your deck. A lean deck draws its best cards.</div>
      <div class="shelf-price">${shop.removed ? "USED" : `🪙 ${shop.removePrice}`}</div>
    </button>`;
  const removeGrid = G.shopRemoveMode
    ? `<h3 class="screen-title" style="font-size:24px">Choose a card to burn</h3>
       <div class="upgrade-grid">${G.deck.map((inst) => cardHtml(inst, { act: "shop-remove-card" })).join("")}</div>
       <div class="center-actions"><button type="button" class="ghost-btn" data-act="shop-remove-cancel">Never mind</button></div>`
    : "";
  return `<h2 class="screen-title">🛒 Mabel's Ash-Market</h2>
    <p class="merchant-line"><span class="merchant-name">Mabel:</span> “Cards, relics, potions, questionable soup.
      You have <strong>🪙 ${G.gold} gold</strong>, love. The Colossus does not haggle, but I do.”</p>
    <div class="shop-grid">${items}</div>
    <div class="shop-shelf">${shelf}</div>
    ${removeGrid}
    <div class="battle-log" style="max-width:1020px;margin:18px auto 0">📜 ${esc(G.log)}</div>
    <div class="center-actions"><button type="button" class="big-btn" data-act="leave-shop">Leave the shop 🗺️</button></div>`;
}
export function restHtml() {
  if (G.restMode === "upgrade" || G.restMode === "remove") {
    const upgrading = G.restMode === "upgrade";
    const pool = upgrading ? G.deck.filter((inst) => !inst.up) : G.deck;
    return `<h2 class="screen-title">🏕️ ${upgrading ? "Upgrade a card" : "Burn a card"}</h2>
      <p class="screen-sub">${upgrading
        ? "The campfire reforges one card forever. Choose wisely."
        : "Feed one card to the fire. A leaner deck draws sharper."}</p>
      <div class="upgrade-grid">${pool.map((inst) => cardHtml(inst, {
        act: upgrading ? "rest-upgrade-card" : "rest-remove-card",
      })).join("")}</div>
      <div class="center-actions"><button type="button" class="ghost-btn" data-act="rest-back">Back to the fire</button></div>`;
  }
  return `<h2 class="screen-title">🏕️ Rest Site</h2>
    <p class="screen-sub">Warm stone, low fire, no teeth in the dark. ❤️ ${G.hp}/${G.maxHp} HP · 🃏 ${G.deck.length} cards</p>
    <div class="event-art">🔥</div>
    <div class="rest-options">
      <button type="button" class="big-choice" data-act="rest-heal">
        <div class="choice-icon">🛌</div><h3>Rest</h3>
        <p>Heal <strong>${restHealAmount()} HP</strong> (30% of max). Wake ready for the next floor.</p>
      </button>
      <button type="button" class="big-choice" data-act="rest-upgrade-mode">
        <div class="choice-icon">⚒️</div><h3>Upgrade</h3>
        <p>Reforge one card into its stronger <strong>+</strong> form, forever.</p>
      </button>
      <button type="button" class="big-choice" data-act="rest-remove-mode">
        <div class="choice-icon">🃏</div><h3>Thin the deck</h3>
        <p>Burn one weak card. Smaller decks draw their best cards more often.</p>
      </button>
    </div>
    <div class="center-actions">
      <button type="button" class="ghost-btn" data-act="rest-forge">🧘 Meditate instead: +7 Max HP</button>
    </div>`;
}
export function eventHtml() {
  const event = G.event;
  if (G.eventResult) {
    return `<h2 class="screen-title">${event.icon} ${esc(event.title)}</h2>
      <div class="event-art">${event.icon}</div>
      <div class="event-story">${esc(G.eventResult)}</div>
      <p class="screen-sub" style="margin-top:14px">❤️ ${G.hp}/${G.maxHp} HP · 🪙 ${G.gold} gold · 🃏 ${G.deck.length} cards</p>
      <div class="center-actions"><button type="button" class="big-btn" data-act="leave-event">Onward 🗺️</button></div>`;
  }
  const choices = event.choices.map((choice, i) => `
    <button type="button" class="big-choice" data-act="event-choice" data-idx="${i}">
      <h3>${esc(choice.label)}</h3><p>${esc(choice.detail)}</p>
    </button>`).join("");
  return `<h2 class="screen-title">${event.icon} ${esc(event.title)}</h2>
    <div class="event-art">${event.icon}</div>
    <div class="event-story">${esc(event.story)}</div>
    <div class="event-options">${choices}</div>`;
}
export function endHtml(won) {
  const s = G.stats;
  const counts = deckCounts();
  return `<section class="end-wrap">
    <div class="end-icon">${won ? "👑" : "💀"}</div>
    <h2 class="end-title ${won ? "win" : "lose"}">${won ? "THE COLOSSUS FALLS" : "THE EMBER DIES"}</h2>
    <p class="end-story">${won
      ? "Ash settles like first snow. Below you, the whole branching road glows — every shop, shrine and scar of the climb. The deck you built did this. Seed " + esc(G.seed) + " is conquered."
      : `Your deck scatters on floor ${G.floor}. The Colossus keeps the summit, for now. Draft leaner, read the intents, and climb again — seed ${esc(G.seed)} remembers you.`}</p>
    <div class="run-summary">
      <div class="count-card"><div class="count-num">${G.floor}/${FLOORS}</div><div class="count-label">Floors climbed</div></div>
      <div class="count-card"><div class="count-num">${G.deck.length}</div><div class="count-label">Cards in deck</div></div>
      <div class="count-card"><div class="count-num">${G.relics.length}</div><div class="count-label">Relics held</div></div>
      <div class="count-card"><div class="count-num">${s.battles}</div><div class="count-label">Battles fought</div></div>
      <div class="count-card"><div class="count-num">${s.damageDealt}</div><div class="count-label">Damage dealt</div></div>
      <div class="count-card"><div class="count-num">${counts.upgraded}</div><div class="count-label">Cards upgraded</div></div>
    </div>
    <div style="max-width:760px;margin:10px auto">${relicStripHtml()}</div>
    <div class="center-actions">
      <button type="button" class="big-btn" data-act="start">↻ &nbsp;CLIMB AGAIN</button>
      <button type="button" class="ghost-btn" data-act="deck">View final deck</button>
      <button type="button" class="ghost-btn" data-act="to-title">Title screen</button>
    </div>
  </section>`;
}
export function deckOverlayHtml() {
  const counts = deckCounts();
  const sorted = [...G.deck].sort((a, b) => {
    const da = CARD_BY_ID[a.id];
    const db = CARD_BY_ID[b.id];
    return da.cost - db.cost || da.name.localeCompare(db.name);
  });
  return `<div class="overlay-panel" role="dialog" aria-label="Your deck">
    <div class="overlay-head"><h2>🃏 Your Deck — ${G.deck.length} cards</h2>
      <button type="button" class="overlay-close" data-act="close-overlay" aria-label="Close">✕</button></div>
    <p class="deck-summary">${counts.attack} attacks · ${counts.skill} skills · ${counts.power} powers ·
      ${counts.upgraded} upgraded · ❤️ ${G.hp}/${G.maxHp} · 🪙 ${G.gold} gold</p>
    <div style="margin-top:10px">${relicStripHtml()}</div>
    <div class="deck-grid">${sorted.map((inst) => cardHtml(inst, {})).join("")}</div>
  </div>`;
}
export function helpOverlayHtml() {
  return `<div class="overlay-panel" role="dialog" aria-label="How to play">
    <div class="overlay-head"><h2>📖 How to play Emberfall Deck</h2>
      <button type="button" class="overlay-close" data-act="close-overlay" aria-label="Close">✕</button></div>
    <div class="help-cols">
      <div>
        <h3>The climb</h3>
        <ul>
          <li>Pick a glowing room on the map. Roads only go up; the boss crowns floor 13.</li>
          <li>⚔️ Battle: draft a card. 💀 Elite: draft + a relic. 🎁 Treasure: gold + relic.</li>
          <li>🛒 Shop: cards, a relic, a potion, card removal. 🏕️ Rest: heal, upgrade or thin.</li>
          <li>❓ Events are gambles with honest labels. Read the fine print.</li>
        </ul>
        <h3 style="margin-top:14px">Statuses</h3>
        <ul>
          <li>🧪 <strong>Poison</strong> ticks at the owner's turn start, then fades by 1.</li>
          <li>🌫️ <strong>Weak</strong> deals 25% less attack damage. 💥 <strong>Vulnerable</strong> takes 50% more.</li>
          <li>🛡️ <strong>Block</strong> absorbs damage and expires at your next turn.</li>
          <li>💪 <strong>Strength</strong> adds to every hit. 🌵 <strong>Thorns</strong> bite attackers back.</li>
        </ul>
      </div>
      <div>
        <h3>Combat</h3>
        <ul>
          <li>You have <strong>3 Energy</strong> and draw 5 cards each turn.</li>
          <li>The badge above a foe is its <strong>intent</strong> — exact move, exact numbers.</li>
          <li>Click a card; if it needs a target, click a glowing enemy. Esc cancels.</li>
          <li>Keys <kbd>1</kbd>–<kbd>9</kbd> play cards, <kbd>E</kbd> ends the turn, <kbd>D</kbd> deck, <kbd>M</kbd> map.</li>
          <li>Potions (max 3) are free actions — drink them before ending the turn.</li>
        </ul>
        <h3 style="margin-top:14px">Deckbuilding</h3>
        <ul>
          <li>36 cards, 12 relics, 6 potions, 6 events, 11 foe kinds, 3 elites, 1 colossus.</li>
          <li>Skipping a draft is a real choice: lean decks draw their best cards.</li>
          <li>Upgrades are permanent. Removal is power. Poison loves long fights.</li>
          <li>Same seed = same map and foes. Share a seed, share a road.</li>
        </ul>
      </div>
    </div>
  </div>`;
}
export function screenHtml() {
  switch (G.screen) {
    case "title": return titleHtml();
    case "map": return mapHtml();
    case "battle": return battleHtml();
    case "reward": return rewardHtml();
    case "shop": return shopHtml();
    case "rest": return restHtml();
    case "event": return eventHtml();
    case "win": return endHtml(true);
    case "lose": return endHtml(false);
    default: return titleHtml();
  }
}
