// Emberfall Deck card catalogue: 36 original cards.
// fx keys: dmg, hits, all, block, draw, energy, poison, weak, vuln,
// strength, heal, thorns, regen, exhaust, self, gold, discardDraw.
// fxUp replaces fx when the card is upgraded at a rest site or by an event.
export const CARDS = [
  {
    id: "ember-strike", name: "Ember Strike", cost: 1, type: "attack", rarity: "starter",
    icon: "🗡️", text: "Deal <b>6</b> damage.", upText: "Deal <b>9</b> damage.",
    fx: { dmg: 6 }, fxUp: { dmg: 9 },
  },
  {
    id: "ash-guard", name: "Ash Guard", cost: 1, type: "skill", rarity: "starter",
    icon: "🛡️", text: "Gain <b>5</b> Block.", upText: "Gain <b>8</b> Block.",
    fx: { block: 5 }, fxUp: { block: 8 },
  },
  {
    id: "cinder-lash", name: "Cinder Lash", cost: 1, type: "attack", rarity: "common",
    icon: "🔥", text: "Deal <b>4</b> damage twice.", upText: "Deal <b>6</b> damage twice.",
    fx: { dmg: 4, hits: 2 }, fxUp: { dmg: 6, hits: 2 },
  },
  {
    id: "smoke-step", name: "Smoke Step", cost: 1, type: "skill", rarity: "common",
    icon: "💨", text: "Gain <b>4</b> Block. Draw <b>1</b> card.",
    upText: "Gain <b>6</b> Block. Draw <b>1</b> card.",
    fx: { block: 4, draw: 1 }, fxUp: { block: 6, draw: 1 },
  },
  {
    id: "kindle", name: "Kindle", cost: 0, type: "skill", rarity: "common",
    icon: "✨", text: "Gain <b>1</b> Energy. Exhaust.",
    upText: "Gain <b>2</b> Energy. Exhaust.",
    fx: { energy: 1, exhaust: true }, fxUp: { energy: 2, exhaust: true },
  },
  {
    id: "venom-tip", name: "Venom Tip", cost: 1, type: "attack", rarity: "common",
    icon: "🧪", text: "Deal <b>3</b> damage. Apply <b>3</b> Poison.",
    upText: "Deal <b>5</b> damage. Apply <b>5</b> Poison.",
    fx: { dmg: 3, poison: 3 }, fxUp: { dmg: 5, poison: 5 },
  },
  {
    id: "sapping-hex", name: "Sapping Hex", cost: 1, type: "skill", rarity: "common",
    icon: "🌫️", text: "Apply <b>2</b> Weak. Draw <b>1</b> card.",
    upText: "Apply <b>3</b> Weak. Draw <b>1</b> card.",
    fx: { weak: 2, draw: 1 }, fxUp: { weak: 3, draw: 1 },
  },
  {
    id: "crack-armor", name: "Crack Armor", cost: 1, type: "attack", rarity: "common",
    icon: "⛏️", text: "Deal <b>7</b> damage. Apply <b>1</b> Vulnerable.",
    upText: "Deal <b>10</b> damage. Apply <b>2</b> Vulnerable.",
    fx: { dmg: 7, vuln: 1 }, fxUp: { dmg: 10, vuln: 2 },
  },
  {
    id: "iron-stance", name: "Iron Stance", cost: 2, type: "skill", rarity: "common",
    icon: "🏰", text: "Gain <b>13</b> Block.", upText: "Gain <b>18</b> Block.",
    fx: { block: 13 }, fxUp: { block: 18 },
  },
  {
    id: "quick-jab", name: "Quick Jab", cost: 0, type: "attack", rarity: "common",
    icon: "👊", text: "Deal <b>3</b> damage. Draw <b>1</b> card.",
    upText: "Deal <b>5</b> damage. Draw <b>1</b> card.",
    fx: { dmg: 3, draw: 1 }, fxUp: { dmg: 5, draw: 1 },
  },
  {
    id: "ember-wave", name: "Ember Wave", cost: 2, type: "attack", rarity: "uncommon",
    icon: "🌊", text: "Deal <b>9</b> damage to <b>ALL</b> enemies.",
    upText: "Deal <b>13</b> damage to <b>ALL</b> enemies.",
    fx: { dmg: 9, all: true }, fxUp: { dmg: 13, all: true },
  },
  {
    id: "blood-pact", name: "Blood Pact", cost: 1, type: "skill", rarity: "uncommon",
    icon: "🩸", text: "Lose <b>3</b> HP. Draw <b>3</b> cards.",
    upText: "Lose <b>2</b> HP. Draw <b>4</b> cards.",
    fx: { self: 3, draw: 3 }, fxUp: { self: 2, draw: 4 },
  },
  {
    id: "forge-heart", name: "Forge Heart", cost: 1, type: "power", rarity: "uncommon",
    icon: "❤️‍🔥", text: "Gain <b>2</b> Strength.", upText: "Gain <b>3</b> Strength.",
    fx: { strength: 2 }, fxUp: { strength: 3 },
  },
  {
    id: "briar-coat", name: "Briar Coat", cost: 1, type: "power", rarity: "uncommon",
    icon: "🌵", text: "Gain <b>3</b> Thorns. Attackers take damage back.",
    upText: "Gain <b>5</b> Thorns. Attackers take damage back.",
    fx: { thorns: 3 }, fxUp: { thorns: 5 },
  },
  {
    id: "second-wind", name: "Second Wind", cost: 1, type: "skill", rarity: "uncommon",
    icon: "🍃", text: "Heal <b>6</b> HP. Exhaust.", upText: "Heal <b>10</b> HP. Exhaust.",
    fx: { heal: 6, exhaust: true }, fxUp: { heal: 10, exhaust: true },
  },
  {
    id: "twin-fangs", name: "Twin Fangs", cost: 1, type: "attack", rarity: "uncommon",
    icon: "🐺", text: "Deal <b>5</b> damage twice. Apply <b>1</b> Weak.",
    upText: "Deal <b>7</b> damage twice. Apply <b>2</b> Weak.",
    fx: { dmg: 5, hits: 2, weak: 1 }, fxUp: { dmg: 7, hits: 2, weak: 2 },
  },
  {
    id: "glass-cannon", name: "Glass Cannon", cost: 2, type: "attack", rarity: "uncommon",
    icon: "💎", text: "Deal <b>20</b> damage. Lose <b>4</b> HP.",
    upText: "Deal <b>28</b> damage. Lose <b>3</b> HP.",
    fx: { dmg: 20, self: 4 }, fxUp: { dmg: 28, self: 3 },
  },
  {
    id: "stone-skin", name: "Stone Skin", cost: 2, type: "power", rarity: "uncommon",
    icon: "🪨", text: "Gain <b>4</b> Regen. Heal at each turn start.",
    upText: "Gain <b>6</b> Regen. Heal at each turn start.",
    fx: { regen: 4 }, fxUp: { regen: 6 },
  },
  {
    id: "plague-cloud", name: "Plague Cloud", cost: 2, type: "skill", rarity: "uncommon",
    icon: "☠️", text: "Apply <b>5</b> Poison to <b>ALL</b> enemies.",
    upText: "Apply <b>8</b> Poison to <b>ALL</b> enemies.",
    fx: { poison: 5, all: true }, fxUp: { poison: 8, all: true },
  },
  {
    id: "rally-cry", name: "Rally Cry", cost: 1, type: "skill", rarity: "common",
    icon: "📣", text: "Gain <b>1</b> Energy. Draw <b>2</b> cards. Exhaust.",
    upText: "Gain <b>1</b> Energy. Draw <b>3</b> cards. Exhaust.",
    fx: { energy: 1, draw: 2, exhaust: true }, fxUp: { energy: 1, draw: 3, exhaust: true },
  },
  {
    id: "shield-bash", name: "Shield Bash", cost: 1, type: "attack", rarity: "uncommon",
    icon: "🛡️", text: "Deal damage equal to your <b>Block</b>.",
    upText: "Gain <b>5</b> Block. Deal damage equal to your <b>Block</b>.",
    fx: { blockBash: true }, fxUp: { block: 5, blockBash: true },
  },
  {
    id: "ember-dance", name: "Ember Dance", cost: 1, type: "attack", rarity: "rare",
    icon: "💃", text: "Deal <b>3</b> damage <b>4</b> times.",
    upText: "Deal <b>4</b> damage <b>5</b> times.",
    fx: { dmg: 3, hits: 4 }, fxUp: { dmg: 4, hits: 5 },
  },
  {
    id: "colossus-slayer", name: "Colossus Slayer", cost: 3, type: "attack", rarity: "rare",
    icon: "⚔️", text: "Deal <b>34</b> damage.", upText: "Deal <b>46</b> damage.",
    fx: { dmg: 34 }, fxUp: { dmg: 46 },
  },
  {
    id: "phoenix-feather", name: "Phoenix Feather", cost: 2, type: "skill", rarity: "rare",
    icon: "🪶", text: "Heal <b>14</b> HP. Gain <b>8</b> Block. Exhaust.",
    upText: "Heal <b>20</b> HP. Gain <b>12</b> Block. Exhaust.",
    fx: { heal: 14, block: 8, exhaust: true }, fxUp: { heal: 20, block: 12, exhaust: true },
  },
  {
    id: "inferno", name: "Inferno", cost: 3, type: "attack", rarity: "rare",
    icon: "🌋", text: "Deal <b>18</b> damage to <b>ALL</b> enemies. Apply <b>2</b> Vulnerable to ALL.",
    upText: "Deal <b>24</b> damage to <b>ALL</b> enemies. Apply <b>3</b> Vulnerable to ALL.",
    fx: { dmg: 18, all: true, vuln: 2 }, fxUp: { dmg: 24, all: true, vuln: 3 },
  },
  {
    id: "adrenal-surge", name: "Adrenal Surge", cost: 0, type: "skill", rarity: "rare",
    icon: "⚡", text: "Gain <b>2</b> Energy. Draw <b>2</b> cards. Exhaust.",
    upText: "Gain <b>3</b> Energy. Draw <b>2</b> cards. Exhaust.",
    fx: { energy: 2, draw: 2, exhaust: true }, fxUp: { energy: 3, draw: 2, exhaust: true },
  },
  {
    id: "doom-brand", name: "Doom Brand", cost: 2, type: "skill", rarity: "rare",
    icon: "🔱", text: "Apply <b>10</b> Poison and <b>2</b> Vulnerable.",
    upText: "Apply <b>15</b> Poison and <b>3</b> Vulnerable.",
    fx: { poison: 10, vuln: 2 }, fxUp: { poison: 15, vuln: 3 },
  },
  {
    id: "aegis-of-dawn", name: "Aegis of Dawn", cost: 2, type: "skill", rarity: "rare",
    icon: "🌅", text: "Gain <b>16</b> Block. Draw <b>2</b> cards.",
    upText: "Gain <b>22</b> Block. Draw <b>2</b> cards.",
    fx: { block: 16, draw: 2 }, fxUp: { block: 22, draw: 2 },
  },
  {
    id: "grave-robber", name: "Grave Robber", cost: 1, type: "attack", rarity: "uncommon",
    icon: "💰", text: "Deal <b>8</b> damage. Gain <b>12</b> gold.",
    upText: "Deal <b>11</b> damage. Gain <b>20</b> gold.",
    fx: { dmg: 8, gold: 12 }, fxUp: { dmg: 11, gold: 20 },
  },
  {
    id: "mirror-guard", name: "Mirror Guard", cost: 1, type: "skill", rarity: "uncommon",
    icon: "🪞", text: "Gain <b>7</b> Block and <b>2</b> Thorns.",
    upText: "Gain <b>10</b> Block and <b>3</b> Thorns.",
    fx: { block: 7, thorns: 2 }, fxUp: { block: 10, thorns: 3 },
  },
  {
    id: "frenzy", name: "Frenzy", cost: 2, type: "power", rarity: "rare",
    icon: "🦁", text: "Gain <b>4</b> Strength. Lose <b>5</b> HP.",
    upText: "Gain <b>6</b> Strength. Lose <b>3</b> HP.",
    fx: { strength: 4, self: 5 }, fxUp: { strength: 6, self: 3 },
  },
  {
    id: "ashen-rain", name: "Ashen Rain", cost: 1, type: "attack", rarity: "common",
    icon: "🌧️", text: "Deal <b>5</b> damage to <b>ALL</b> enemies.",
    upText: "Deal <b>8</b> damage to <b>ALL</b> enemies.",
    fx: { dmg: 5, all: true }, fxUp: { dmg: 8, all: true },
  },
  {
    id: "tacticians-eye", name: "Tactician's Eye", cost: 1, type: "skill", rarity: "common",
    icon: "👁️", text: "Draw <b>3</b> cards.", upText: "Draw <b>4</b> cards.",
    fx: { draw: 3 }, fxUp: { draw: 4 },
  },
  {
    id: "sunder", name: "Sunder", cost: 2, type: "attack", rarity: "uncommon",
    icon: "🪓", text: "Deal <b>16</b> damage. Apply <b>2</b> Weak.",
    upText: "Deal <b>22</b> damage. Apply <b>3</b> Weak.",
    fx: { dmg: 16, weak: 2 }, fxUp: { dmg: 22, weak: 3 },
  },
  {
    id: "warding-chant", name: "Warding Chant", cost: 1, type: "skill", rarity: "common",
    icon: "🔔", text: "Gain <b>6</b> Block. Apply <b>1</b> Weak to ALL enemies.",
    upText: "Gain <b>9</b> Block. Apply <b>2</b> Weak to ALL enemies.",
    fx: { block: 6, weak: 1, all: true }, fxUp: { block: 9, weak: 2, all: true },
  },
  {
    id: "final-ember", name: "Final Ember", cost: 1, type: "attack", rarity: "rare",
    icon: "🌟", text: "Deal <b>10</b> damage. If this kills, gain <b>2</b> Energy and draw <b>2</b>.",
    upText: "Deal <b>14</b> damage. If this kills, gain <b>2</b> Energy and draw <b>2</b>.",
    fx: { dmg: 10, killBonus: true }, fxUp: { dmg: 14, killBonus: true },
  },
];
export const CARD_BY_ID = Object.fromEntries(CARDS.map((card) => [card.id, card]));
export function starterDeckIds() {
  return [
    "ember-strike", "ember-strike", "ember-strike", "ember-strike", "ember-strike",
    "ash-guard", "ash-guard", "ash-guard", "ash-guard",
    "cinder-lash",
  ];
}
export function draftableCards() {
  return CARDS.filter((card) => card.rarity !== "starter");
}
export function cardPrice(card) {
  if (card.rarity === "rare") return 150;
  if (card.rarity === "uncommon") return 95;
  return 55;
}
export function rarityWeight(rarity, elite) {
  if (rarity === "rare") return elite ? 16 : 7;
  if (rarity === "uncommon") return elite ? 44 : 34;
  return elite ? 40 : 59;
}
