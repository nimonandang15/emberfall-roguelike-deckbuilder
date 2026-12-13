// Original creature art: layered inline SVG silhouettes, tinted per foe.
// No image files, no borrowed art — every shape below is drawn in code.
function eyes(x1, x2, y, r, color) {
  return `<circle cx="${x1}" cy="${y}" r="${r}" fill="${color}"/>
    <circle cx="${x2}" cy="${y}" r="${r}" fill="${color}"/>
    <circle cx="${x1}" cy="${y}" r="${r * 0.45}" fill="#160b05"/>
    <circle cx="${x2}" cy="${y}" r="${r * 0.45}" fill="#160b05"/>`;
}
function fangs(cx, y, w, n, color) {
  let out = "";
  for (let i = 0; i < n; i++) {
    const x = cx - w / 2 + (w * i) / Math.max(1, n - 1);
    out += `<path d="M ${x - 4} ${y} L ${x + 4} ${y} L ${x} ${y + 13} Z" fill="${color}"/>`;
  }
  return out;
}
export function heroArt() {
  return `<svg viewBox="0 0 200 210" width="168" height="176" role="img" aria-label="The Ember Warden">
    <defs>
      <linearGradient id="hero-cloak" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#a83a12"/><stop offset="1" stop-color="#4a1708"/>
      </linearGradient>
      <linearGradient id="hero-blade" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe9b0"/><stop offset="1" stop-color="#ff6b35"/>
      </linearGradient>
    </defs>
    <path d="M100 26 C58 44 46 96 52 196 L148 196 C154 96 142 44 100 26 Z" fill="url(#hero-cloak)"/>
    <path d="M100 26 C74 40 66 76 70 118 L130 118 C134 76 126 40 100 26 Z" fill="#2b1a12"/>
    <circle cx="100" cy="74" r="27" fill="#e8b98a"/>
    <path d="M73 70 C74 44 126 44 127 70 C116 56 84 56 73 70 Z" fill="#3a2113"/>
    ${eyes(90, 110, 76, 4.4, "#ffd166")}
    <path d="M90 92 Q100 98 110 92" stroke="#7a3b1e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M76 116 L124 116 L118 168 L82 168 Z" fill="#6b4423"/>
    <path d="M76 116 L124 116 L121 134 L79 134 Z" fill="#e0a83c"/>
    <circle cx="100" cy="146" r="10" fill="#ff6b35"/>
    <circle cx="100" cy="146" r="5" fill="#ffd166"/>
    <path d="M128 128 L182 52 L190 58 L142 142 Z" fill="url(#hero-blade)"/>
    <rect x="122" y="132" width="24" height="8" rx="3" transform="rotate(-52 134 136)" fill="#8a5a2b"/>
    <path d="M52 132 C34 142 30 168 42 190 L66 182 C58 164 58 148 64 138 Z" fill="#1f4d5a"/>
    <path d="M42 190 L66 182 L60 150 L44 158 Z" fill="#2e7285"/>
    <circle cx="54" cy="162" r="6" fill="#ffd166"/>
  </svg>`;
}
const SHAPES = {
  imp: (c, d, a) => `
    <path d="M62 58 L34 18 L78 40 Z" fill="${d}"/><path d="M138 58 L166 18 L122 40 Z" fill="${d}"/>
    <ellipse cx="100" cy="112" rx="52" ry="62" fill="${c}"/>
    <ellipse cx="100" cy="132" rx="32" ry="38" fill="${a}" opacity="0.55"/>
    <path d="M52 118 C28 128 22 152 34 168 L56 156 Z" fill="${d}"/>
    <path d="M148 118 C172 128 178 152 166 168 L144 156 Z" fill="${d}"/>
    <path d="M142 150 Q178 168 168 196" stroke="${d}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M168 196 L156 182 L180 180 Z" fill="${a}"/>
    ${eyes(82, 118, 96, 8, "#ffd166")}
    <path d="M76 126 Q100 142 124 126" stroke="#160b05" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${fangs(100, 130, 34, 3, "#fff6e8")}`,
  wolf: (c, d, a) => `
    <path d="M46 74 L34 26 L76 52 Z" fill="${d}"/><path d="M154 74 L166 26 L124 52 Z" fill="${d}"/>
    <path d="M100 44 C142 44 162 84 154 128 L124 178 L76 178 L46 128 C38 84 58 44 100 44 Z" fill="${c}"/>
    <path d="M76 128 L124 128 L112 178 L88 178 Z" fill="${a}" opacity="0.6"/>
    <ellipse cx="100" cy="146" rx="13" ry="9" fill="#160b05"/>
    ${eyes(74, 126, 96, 7.5, "#ffb347")}
    <path d="M58 78 L88 90 M142 78 L112 90" stroke="${d}" stroke-width="7" stroke-linecap="round"/>
    ${fangs(100, 158, 40, 4, "#fff6e8")}
    <path d="M40 150 L18 196 L52 188 Z" fill="${d}"/><path d="M160 150 L182 196 L148 188 Z" fill="${d}"/>`,
  toad: (c, d, a) => `
    <ellipse cx="100" cy="132" rx="72" ry="56" fill="${c}"/>
    <ellipse cx="100" cy="148" rx="44" ry="36" fill="${a}" opacity="0.55"/>
    <circle cx="62" cy="78" r="21" fill="${c}"/><circle cx="138" cy="78" r="21" fill="${c}"/>
    <circle cx="62" cy="76" r="12" fill="#ffd166"/><circle cx="138" cy="76" r="12" fill="#ffd166"/>
    <circle cx="62" cy="76" r="5.5" fill="#160b05"/><circle cx="138" cy="76" r="5.5" fill="#160b05"/>
    <path d="M48 128 Q100 158 152 128" stroke="#160b05" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="70" cy="112" r="7" fill="${d}"/><circle cx="128" cy="104" r="9" fill="${d}"/>
    <circle cx="104" cy="92" r="6" fill="${d}"/><circle cx="44" cy="146" r="8" fill="${d}"/>
    <ellipse cx="34" cy="182" rx="24" ry="12" fill="${d}"/><ellipse cx="166" cy="182" rx="24" ry="12" fill="${d}"/>`,
  sentry: (c, d, a) => `
    <rect x="58" y="52" width="84" height="76" rx="14" fill="${c}"/>
    <rect x="44" y="122" width="112" height="66" rx="12" fill="${d}"/>
    <rect x="86" y="22" width="28" height="34" rx="6" fill="${d}"/>
    <circle cx="100" cy="18" r="8" fill="${a}"/>
    <rect x="70" y="80" width="60" height="12" rx="6" fill="#160b05"/>
    <circle cx="86" cy="86" r="5" fill="#ff6b35"/><circle cx="114" cy="86" r="5" fill="#ff6b35"/>
    <path d="M74 108 L126 108" stroke="${a}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="100" cy="152" r="17" fill="${a}"/><circle cx="100" cy="152" r="8" fill="#ff6b35"/>
    <rect x="14" y="112" width="34" height="78" rx="10" fill="${c}"/>
    <rect x="152" y="112" width="34" height="78" rx="10" fill="${c}"/>`,
  weaver: (c, d, a) => `
    <path d="M100 20 C64 34 52 78 60 128 L48 196 L76 178 L92 198 L106 178 L126 198 L140 178 L154 196 L142 128 C150 78 136 34 100 20 Z" fill="${d}"/>
    <circle cx="100" cy="72" r="30" fill="${c}"/>
    ${eyes(88, 112, 70, 6, "#e2c6ff")}
    <path d="M88 90 Q100 84 112 90" stroke="#160b05" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M62 118 C34 104 20 78 28 52 M138 118 C166 104 180 78 172 52" stroke="${a}" stroke-width="5" fill="none"/>
    <circle cx="28" cy="48" r="7" fill="${a}"/><circle cx="172" cy="48" r="7" fill="${a}"/>
    <path d="M84 128 L116 128 L108 166 L92 166 Z" fill="${a}" opacity="0.75"/>`,
  brute: (c, d, a) => `
    <path d="M100 34 C150 34 172 78 166 132 L152 196 L48 196 L34 132 C28 78 50 34 100 34 Z" fill="${c}"/>
    <path d="M52 96 L84 118 L64 148 L96 166 M148 88 L118 116 L142 146" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="148" r="20" fill="${a}"/><circle cx="100" cy="148" r="10" fill="#ffd166"/>
    ${eyes(78, 122, 82, 8, "#ffd166")}
    <path d="M70 108 Q100 96 130 108 L122 124 Q100 114 78 124 Z" fill="#160b05"/>
    ${fangs(100, 112, 44, 4, "#fff6e8")}
    <path d="M36 120 C12 132 8 164 24 186 L50 172 Z" fill="${d}"/>
    <path d="M164 120 C188 132 192 164 176 186 L150 172 Z" fill="${d}"/>`,
  dryad: (c, d, a) => `
    <path d="M100 196 C92 150 88 118 92 84 L108 84 C112 118 108 150 100 196 Z" fill="${d}"/>
    <path d="M94 104 C62 92 42 64 44 34 C70 44 88 66 94 88 Z" fill="${c}"/>
    <path d="M106 104 C138 92 158 64 156 34 C130 44 112 66 106 88 Z" fill="${c}"/>
    <circle cx="100" cy="58" r="27" fill="${a}"/>
    ${eyes(90, 110, 56, 5, "#2b4d1e")}
    <path d="M90 72 Q100 78 110 72" stroke="#2b4d1e" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M76 30 C84 12 116 12 124 30 C110 22 90 22 76 30 Z" fill="${c}"/>
    <path d="M92 138 C58 140 36 162 34 190 M108 138 C142 140 164 162 166 190" stroke="${d}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="52" cy="70" r="6" fill="#ff9db0"/><circle cx="148" cy="70" r="6" fill="#ff9db0"/>
    <circle cx="100" cy="118" r="8" fill="#ffd166"/>`,
  wraith: (c, d, a) => `
    <path d="M100 18 C140 18 160 58 156 108 L146 178 L128 152 L112 186 L96 154 L78 186 L64 152 L48 178 L44 108 C40 58 60 18 100 18 Z" fill="${c}" opacity="0.94"/>
    <path d="M100 18 C126 18 144 44 150 78 C128 58 72 58 50 78 C56 44 74 18 100 18 Z" fill="${a}" opacity="0.7"/>
    ${eyes(80, 120, 84, 9, "#bfe6f2")}
    <ellipse cx="100" cy="120" rx="13" ry="19" fill="#160b05"/>
    <path d="M50 122 C26 116 14 96 20 74 M150 122 C174 116 186 96 180 74" stroke="${d}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M70 150 L86 138 L96 156 L112 140 L126 154" stroke="${a}" stroke-width="5" fill="none"/>`,
  tortoise: (c, d, a) => `
    <path d="M22 168 C22 96 58 58 100 58 C142 58 178 96 178 168 Z" fill="${c}"/>
    <path d="M22 168 L178 168 L166 190 L34 190 Z" fill="${d}"/>
    <path d="M64 74 L92 104 L64 140 L38 112 Z M136 74 L108 104 L136 140 L162 112 Z M100 62 L124 92 L100 122 L76 92 Z" fill="${a}" opacity="0.5"/>
    <rect x="84" y="18" width="32" height="42" rx="6" fill="${d}"/>
    <path d="M78 20 L100 4 L122 20 Z" fill="${a}"/>
    <circle cx="100" cy="40" r="8" fill="#ffd166"/>
    <circle cx="176" cy="146" r="19" fill="${a}"/>
    <circle cx="182" cy="142" r="4.5" fill="#160b05"/>
    <path d="M168 156 Q180 162 190 156" stroke="#160b05" stroke-width="3.5" fill="none"/>
    <ellipse cx="52" cy="192" rx="20" ry="10" fill="${d}"/><ellipse cx="132" cy="192" rx="20" ry="10" fill="${d}"/>`,
  knight: (c, d, a) => `
    <path d="M100 14 L126 40 L122 92 L78 92 L74 40 Z" fill="${c}"/>
    <path d="M100 14 C112 2 132 4 142 18 C128 20 114 26 106 36 Z" fill="${a}"/>
    <rect x="80" y="58" width="40" height="9" rx="4.5" fill="#160b05"/>
    <circle cx="92" cy="62" r="3.6" fill="#ffd166"/><circle cx="108" cy="62" r="3.6" fill="#ffd166"/>
    <path d="M66 100 L134 100 L142 196 L58 196 Z" fill="${d}"/>
    <path d="M66 100 L134 100 L137 128 L63 128 Z" fill="${c}"/>
    <circle cx="100" cy="152" r="15" fill="${a}"/><circle cx="100" cy="152" r="7" fill="#ffd166"/>
    <path d="M138 104 L186 34 L194 40 L152 118 Z" fill="#e8dcc4"/>
    <path d="M42 108 C24 118 20 152 34 182 L62 172 C54 148 54 126 60 114 Z" fill="${c}"/>
    <circle cx="46" cy="140" r="7" fill="${a}"/>`,
  acolyte: (c, d, a) => `
    <path d="M100 16 C62 30 48 78 56 128 L44 196 L156 196 L144 128 C152 78 138 30 100 16 Z" fill="${d}"/>
    <circle cx="100" cy="70" r="28" fill="#171126"/>
    ${eyes(89, 111, 68, 6, "#c9b8ff")}
    <path d="M100 34 L106 50 L122 50 L110 60 L114 76 L100 66 L86 76 L90 60 L78 50 L94 50 Z" fill="${a}" opacity="0.9"/>
    <path d="M78 122 L122 122 L114 172 L86 172 Z" fill="${c}"/>
    <circle cx="100" cy="146" r="11" fill="#0b0716"/>
    <circle cx="100" cy="146" r="11" fill="none" stroke="${a}" stroke-width="3"/>
    <path d="M58 128 C34 120 22 98 28 76 M142 128 C166 120 178 98 172 76" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  colossus: (c, d, a) => `
    <path d="M100 8 C158 8 186 58 180 124 L166 202 L34 202 L20 124 C14 58 42 8 100 8 Z" fill="${c}"/>
    <path d="M38 44 L70 78 L48 118 L84 140 M162 40 L130 76 L154 116 L118 140" stroke="#ff9a3c" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.85"/>
    <circle cx="100" cy="152" r="23" fill="#c73e1d"/>
    <circle cx="100" cy="152" r="13" fill="#ffd166"/>
    <circle cx="100" cy="150" r="7" fill="#fff6e8"/>
    ${eyes(72, 128, 74, 10, "#ffd166")}
    <path d="M58 104 Q100 88 142 104 L132 126 Q100 112 68 126 Z" fill="#160b05"/>
    ${fangs(100, 110, 58, 5, "#fff6e8")}
    <path d="M24 112 C2 128 0 166 18 192 L48 176 Z" fill="${d}"/>
    <path d="M176 112 C198 128 200 166 182 192 L152 176 Z" fill="${d}"/>
    <path d="M64 26 L84 4 L96 28 M136 26 L116 4 L104 28" stroke="${d}" stroke-width="10" fill="none" stroke-linecap="round"/>`,
};
export function enemyArt(enemy, big) {
  const hue = enemy.hue;
  const body = `hsl(${hue} 52% 38%)`;
  const dark = `hsl(${hue} 58% 22%)`;
  const accent = `hsl(${(hue + 38) % 360} 82% 58%)`;
  const shape = SHAPES[enemy.shape] || SHAPES.imp;
  const size = big ? 216 : 172;
  return `<svg viewBox="0 0 200 205" width="${size}" height="${Math.round(size * 1.02)}" role="img" aria-label="${enemy.name}">
    <ellipse cx="100" cy="194" rx="66" ry="11" fill="rgba(0,0,0,0.5)"/>
    ${shape(body, dark, accent)}
  </svg>`;
}
export function intentIcon(kind) {
  return { attack: "⚔️", defend: "🛡️", buff: "⬆️", debuff: "🌀", poison: "🧪" }[kind] || "❓";
}
export function intentText(enemy) {
  const move = enemy.intent;
  if (!move) return "";
  if (move.kind === "attack") {
    let amt = move.amt + enemy.status.strength;
    if (enemy.status.weak > 0) amt = Math.floor(amt * 0.75);
    return `${move.label} · ${amt}${move.hits ? ` ×${move.hits}` : ""} dmg`;
  }
  if (move.kind === "defend") return `${move.label} · +${move.amt} Block`;
  if (move.kind === "buff") return `${move.label} · +${move.amt} Strength`;
  if (move.kind === "debuff") return `${move.label} · Weak ${move.amt} + Vuln`;
  if (move.kind === "poison") return `${move.label} · ${move.amt} Poison`;
  return move.label;
}
