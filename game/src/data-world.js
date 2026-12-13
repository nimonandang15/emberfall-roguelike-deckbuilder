// Emberfall Deck world catalogue: foes, relics, potions and events.
// Enemy moves are intents: the badge above a foe always tells the truth.
export const ENEMIES = [
  {
    id: "cinder-imp", name: "Cinder Imp", hp: [24, 30], tier: 1, hue: 18, shape: "imp",
    blurb: "A giggling spark with stolen cutlery.",
    moves: [
      { kind: "attack", amt: 6, label: "Stab" },
      { kind: "attack", amt: 8, label: "Lunge" },
      { kind: "defend", amt: 6, label: "Cower" },
    ],
  },
  {
    id: "ash-wolf", name: "Ash Wolf", hp: [30, 38], tier: 1, hue: 32, shape: "wolf",
    blurb: "It hunts by the smell of warm cards.",
    moves: [
      { kind: "attack", amt: 7, label: "Bite" },
      { kind: "buff", amt: 2, label: "Howl" },
      { kind: "attack", amt: 10, label: "Maul" },
    ],
  },
  {
    id: "bog-toad", name: "Bog Toad", hp: [36, 44], tier: 1, hue: 96, shape: "toad",
    blurb: "Every croak smells of swamp poison.",
    moves: [
      { kind: "poison", amt: 3, label: "Spit Venom" },
      { kind: "attack", amt: 6, label: "Tongue Lash" },
      { kind: "defend", amt: 9, label: "Bloat" },
    ],
  },
  {
    id: "rust-sentry", name: "Rust Sentry", hp: [42, 50], tier: 1, hue: 210, shape: "sentry",
    blurb: "An old gate-golem that never got the order to stop.",
    moves: [
      { kind: "attack", amt: 9, label: "Slam" },
      { kind: "defend", amt: 12, label: "Lock Shield" },
      { kind: "attack", amt: 7, label: "Sweep", hits: 2 },
    ],
  },
  {
    id: "hex-weaver", name: "Hex Weaver", hp: [34, 42], tier: 2, hue: 272, shape: "weaver",
    blurb: "She knits curses out of your discarded plans.",
    moves: [
      { kind: "debuff", amt: 2, label: "Weaken" },
      { kind: "attack", amt: 9, label: "Needle Rain" },
      { kind: "buff", amt: 3, label: "Dark Thread" },
    ],
  },
  {
    id: "magma-brute", name: "Magma Brute", hp: [58, 70], tier: 2, hue: 8, shape: "brute",
    blurb: "A walking furnace with a grudge.",
    moves: [
      { kind: "attack", amt: 13, label: "Crush" },
      { kind: "attack", amt: 8, label: "Eruption", hits: 2 },
      { kind: "buff", amt: 3, label: "Stoke" },
    ],
  },
  {
    id: "thorn-dryad", name: "Thorn Dryad", hp: [46, 56], tier: 2, hue: 132, shape: "dryad",
    blurb: "The burned forest sent its gardener.",
    moves: [
      { kind: "poison", amt: 4, label: "Thorn Barbs" },
      { kind: "attack", amt: 11, label: "Vine Whip" },
      { kind: "defend", amt: 14, label: "Bark Skin" },
    ],
  },
  {
    id: "glass-wraith", name: "Glass Wraith", hp: [40, 48], tier: 2, hue: 190, shape: "wraith",
    blurb: "It reflects the last thing you feared.",
    moves: [
      { kind: "attack", amt: 12, label: "Shard Cut" },
      { kind: "debuff", amt: 2, label: "Chill" },
      { kind: "attack", amt: 6, label: "Mirror Flurry", hits: 3 },
    ],
  },
  {
    id: "siege-tortoise", name: "Siege Tortoise", hp: [72, 86], tier: 3, hue: 58, shape: "tortoise",
    blurb: "Its shell carries a tiny, furious castle.",
    moves: [
      { kind: "defend", amt: 18, label: "Shell Wall" },
      { kind: "attack", amt: 15, label: "Ram" },
      { kind: "attack", amt: 9, label: "Catapult", hits: 2 },
    ],
  },
  {
    id: "ember-knight", name: "Ember Knight", hp: [64, 76], tier: 3, hue: 24, shape: "knight",
    blurb: "Sworn to a king who burned his own throne.",
    moves: [
      { kind: "attack", amt: 14, label: "Flamebrand" },
      { kind: "buff", amt: 3, label: "Oath of Ash" },
      { kind: "attack", amt: 10, label: "Twin Arc", hits: 2 },
      { kind: "defend", amt: 15, label: "Raise Aegis" },
    ],
  },
  {
    id: "void-acolyte", name: "Void Acolyte", hp: [52, 62], tier: 3, hue: 258, shape: "acolyte",
    blurb: "It prays to the space between stars.",
    moves: [
      { kind: "debuff", amt: 3, label: "Unmake" },
      { kind: "attack", amt: 16, label: "Void Bolt" },
      { kind: "poison", amt: 5, label: "Star Rot" },
    ],
  },
];
export const ELITES = [
  {
    id: "pyre-ogre", name: "Pyre Ogre", hp: [96, 110], tier: 3, hue: 14, shape: "brute", elite: true,
    blurb: "It warms its hands over villages.",
    moves: [
      { kind: "attack", amt: 16, label: "Bonfire Smash" },
      { kind: "attack", amt: 10, label: "Ember Fists", hits: 2 },
      { kind: "buff", amt: 4, label: "Feed the Pyre" },
    ],
  },
  {
    id: "gilded-revenant", name: "Gilded Revenant", hp: [88, 100], tier: 3, hue: 46, shape: "wraith", elite: true,
    blurb: "A rich ghost, still collecting debts.",
    moves: [
      { kind: "attack", amt: 15, label: "Coin Shards" },
      { kind: "debuff", amt: 3, label: "Debt Curse" },
      { kind: "defend", amt: 20, label: "Vault Skin" },
    ],
  },
  {
    id: "storm-herald", name: "Storm Herald", hp: [92, 104], tier: 3, hue: 205, shape: "weaver", elite: true,
    blurb: "Thunder arrives a breath after she speaks.",
    moves: [
      { kind: "attack", amt: 9, label: "Lightning Chain", hits: 3 },
      { kind: "buff", amt: 4, label: "Gather Storm" },
      { kind: "attack", amt: 19, label: "Skyfall" },
    ],
  },
];
export const BOSS = {
  id: "ashen-colossus", name: "The Ashen Colossus", hp: [210, 210], tier: 4, hue: 16,
  shape: "colossus", boss: true,
  blurb: "The mountain that learned to hate. Every road on the map ends here.",
  moves: [
    { kind: "attack", amt: 18, label: "Mountain Fist" },
    { kind: "attack", amt: 11, label: "Ashen Barrage", hits: 3 },
    { kind: "buff", amt: 4, label: "Heart of the Forge" },
    { kind: "defend", amt: 26, label: "Obsidian Skin" },
    { kind: "attack", amt: 26, label: "Worldbreaker" },
  ],
};
export const RELICS = [
  { id: "ember-locket", name: "Ember Locket", icon: "🔥", text: "Start each battle with 1 extra Energy on turn 1." },
  { id: "brass-knuckles", name: "Brass Knuckles", icon: "🥊", text: "Your first attack each battle deals +4 damage." },
  { id: "moss-amulet", name: "Moss Amulet", icon: "🌿", text: "Heal 4 HP after every battle." },
  { id: "coin-purse", name: "Coin Purse", icon: "👛", text: "Gain 30% more gold from battles." },
  { id: "iron-bell", name: "Iron Bell", icon: "🔔", text: "Start each battle with 8 Block." },
  { id: "venom-vial", name: "Venom Vial", icon: "🧪", text: "Enemies start each battle with 3 Poison." },
  { id: "scholar-lens", name: "Scholar's Lens", icon: "🔍", text: "Draw 1 extra card on turn 1 of each battle." },
  { id: "thorn-crown", name: "Thorn Crown", icon: "👑", text: "Start each battle with 2 Thorns." },
  { id: "phoenix-egg", name: "Phoenix Egg", icon: "🥚", text: "Once per run, survive a killing blow at 12 HP." },
  { id: "war-drum", name: "War Drum", icon: "🥁", text: "Start each battle with 1 Strength." },
  { id: "frost-shard", name: "Frost Shard", icon: "❄️", text: "Enemies start each battle with 1 Weak." },
  { id: "golden-compass", name: "Golden Compass", icon: "🧭", text: "Shops cost 20% less. Rest sites heal 10 more." },
];
export const POTIONS = [
  { id: "fire-flask", name: "Fire Flask", icon: "🍾", text: "Deal 14 damage to a random enemy.", price: 45 },
  { id: "iron-tonic", name: "Iron Tonic", icon: "🧴", text: "Gain 14 Block.", price: 40 },
  { id: "swift-elixir", name: "Swift Elixir", icon: "⚗️", text: "Gain 2 Energy and draw 2 cards.", price: 55 },
  { id: "healing-draught", name: "Healing Draught", icon: "💗", text: "Heal 16 HP.", price: 50 },
  { id: "venom-bomb", name: "Venom Bomb", icon: "💣", text: "Apply 8 Poison to ALL enemies.", price: 55 },
  { id: "giant-serum", name: "Giant Serum", icon: "🧬", text: "Gain 3 Strength this battle.", price: 60 },
];
export const EVENTS = [
  {
    id: "wandering-smith", icon: "⚒️", title: "The Wandering Smith",
    story: "A smith with ember-bright eyes offers to reforge one of your cards at her travelling anvil. \"No coin,\" she says. \"Only a story I have not heard.\"",
    choices: [
      { label: "Tell the story", detail: "Upgrade a random card in your deck." },
      { label: "Trade a tale for coin", detail: "Gain 70 gold." },
      { label: "Walk on", detail: "Nothing happens. The road is long." },
    ],
  },
  {
    id: "shrine-of-ash", icon: "⛩️", title: "Shrine of Ash",
    story: "Grey petals drift around a shrine to the First Ember. An offering bowl waits, and something old is listening.",
    choices: [
      { label: "Offer 40 gold", detail: "Heal 22 HP." },
      { label: "Offer blood", detail: "Lose 8 HP. Gain a random relic." },
      { label: "Pray quietly", detail: "Upgrade a random card." },
    ],
  },
  {
    id: "gambling-goblin", icon: "🎲", title: "The Gambling Goblin",
    story: "A goblin in a waistcoat of playing cards grins. \"Double or nothing, tall one? The dice are only slightly haunted.\"",
    choices: [
      { label: "Bet 50 gold", detail: "50% chance to win 130 gold." },
      { label: "Buy a mystery potion", detail: "Pay 30 gold. Gain a random potion." },
      { label: "Decline politely", detail: "The goblin bows and vanishes." },
    ],
  },
  {
    id: "cursed-library", icon: "📚", title: "The Cursed Library",
    story: "Books whisper your name in alphabetical order. One volume glows with a card-shaped light between its pages.",
    choices: [
      { label: "Read the glowing book", detail: "Gain a random rare card. Lose 6 HP." },
      { label: "Study the margins", detail: "Upgrade a random card." },
      { label: "Burn a shelf", detail: "Gain 60 gold. Lose 4 HP." },
    ],
  },
  {
    id: "lost-caravan", icon: "🐪", title: "The Lost Caravan",
    story: "A merchant caravan lost its road and its nerve. They will trade almost anything for an escort through the ash fields.",
    choices: [
      { label: "Escort them", detail: "Gain 90 gold." },
      { label: "Trade supplies", detail: "Pay 35 gold. Heal 18 HP and gain a potion." },
      { label: "Point at the map", detail: "Gain 25 gold for directions." },
    ],
  },
  {
    id: "mirror-pool", icon: "🪞", title: "The Mirror Pool",
    story: "Your reflection holds a deck of cards you do not own, and smiles like it knows the Colossus personally.",
    choices: [
      { label: "Reach through", detail: "Remove a random starter card. Gain a random uncommon card." },
      { label: "Drink deep", detail: "Heal 14 HP." },
      { label: "Shatter the surface", detail: "Gain 45 gold." },
    ],
  },
];
export const NODE_KINDS = {
  battle: { icon: "⚔️", label: "Battle", hint: "Fight foes. Win gold and draft a card." },
  elite: { icon: "💀", label: "Elite", hint: "A brutal foe guarding a relic." },
  shop: { icon: "🛒", label: "Shop", hint: "Spend gold on cards, relics and potions." },
  rest: { icon: "🏕️", label: "Rest site", hint: "Heal, or upgrade a card forever." },
  event: { icon: "❓", label: "Event", hint: "A strange choice with strange rewards." },
  treasure: { icon: "🎁", label: "Treasure", hint: "A chest: gold and a relic, no fight." },
  boss: { icon: "👹", label: "The Colossus", hint: "The final fight. Every road ends here." },
};
export function enemyById(id) {
  return [...ENEMIES, ...ELITES, BOSS].find((enemy) => enemy.id === id);
}
export function relicById(id) {
  return RELICS.find((relic) => relic.id === id);
}
export function potionById(id) {
  return POTIONS.find((potion) => potion.id === id);
}
