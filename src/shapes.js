// ภาพทั้งหมดในเกม วาดเป็น SVG ด้วยโค้ด: อาหาร อุปกรณ์ ลูกค้า ฉากสถานที่
const Art = (() => {
  let uid = 0, defs = [];
  const O = '#6b4530';                       // สีเส้นขอบ
  const S = (w = 2) => `stroke="${O}" stroke-width="${(w * .66).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"`;
  const grad = (stops, horiz) => {
    const id = 'g' + (uid++);
    defs.push(`<linearGradient id="${id}" x1="0" y1="0" x2="${horiz ? 1 : 0}" y2="${horiz ? 0 : 1}">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`);
    return `url(#${id})`;
  };
  const glow = (c) => {
    const id = 'g' + (uid++);
    defs.push(`<radialGradient id="${id}"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`);
    return `url(#${id})`;
  };
  const svg = (vb, fn, attr = '') => {
    defs = [];
    const body = fn();
    return `<svg viewBox="${vb}" aria-hidden="true" ${attr}><defs>${defs.join('')}</defs>${body}</svg>`;
  };
  const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  /* ---------- อาหาร (กรอบ 100x80) ---------- */
  const plate = () => `<ellipse cx="50" cy="59" rx="46" ry="19" fill="#0003"/><ellipse cx="50" cy="54" rx="46" ry="20" fill="#fff" ${S()}/><ellipse cx="50" cy="52" rx="36" ry="14" fill="#e9edf2"/>`;
  const leaf = () => `<path d="M10 55 22 41 46 37 80 40 92 52 78 65 50 69 24 66Z" fill="#6f9447" ${S(1.8)}/><path d="M14 54 88 52" stroke="#a9c274" stroke-width="2" fill="none"/>${rep(9, i => `<path d="M${22 + i * 7.5} 53l5-${10 - Math.abs(i - 4)}M${22 + i * 7.5} 53l4 ${10 - Math.abs(i - 4)}" stroke="#567a35" stroke-width=".8"/>`)}`;
  const mint = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-14-2-17-10-15-15-7-15 0-9 0 0ZM0 0C14-2 17-10 15-15 7-15 0-9 0 0ZM0 1C-6-8-5-17 0-22 5-17 6-8 0 1Z" fill="#4db63f" ${S(1.5)}/><path d="M0-2V-16" stroke="#b7ea8b" stroke-width="1.2"/></g>`;
  const chili = (x, y, r = 0, s = 1, c = '#e5281e') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0-3C8-6 18-3 24 5 15 5 5 7 0 3Z" fill="${c}" ${S(1.3)}/><path d="M0 0-5-3" stroke="#3f8f2e" stroke-width="3" stroke-linecap="round"/></g>`;
  const tone = { raw: ['#f7b3a2', '#e98f80', '#fbd3c6'], ok: ['#d9762a', '#a84a17', '#f6ae55'], burnt: ['#3f2c26', '#251815', '#6b5048'] };

  const grillFood = {
    chicken(st) {
      const [a, b, c] = tone[st];
      return `<path d="M14 40C10 22 28 10 48 14 66 17 72 30 66 42 60 55 40 62 26 56 18 53 15 47 14 40Z" fill="${a}" ${S(2.2)}/>
      <path d="M64 38C72 42 78 47 84 53" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M62 37C72 42 78 47 83 52" stroke="${a}" stroke-width="9" stroke-linecap="round"/>
      <path d="M82 52 90 58" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M82 52 90 58" stroke="#fff4dc" stroke-width="5" stroke-linecap="round"/>
      <path d="M20 48C32 58 52 54 63 42 58 56 38 62 26 56Z" fill="${b}" opacity=".65"/>
      <path d="M24 28C30 20 42 18 50 21" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"/>
      ${st == 'raw' ? '' : `<path d="M28 34 44 26M34 44 58 31M46 48 63 38" stroke="${st == 'ok' ? '#6d2b0c' : '#120b09'}" stroke-width="3" stroke-linecap="round"/>`}`;
    },
    moo(st) {
      const [a, b, c] = tone[st];
      const stick = (y) => `<g transform="translate(0 ${y})"><path d="M3 24 97 6" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M3 24 97 6" stroke="#e8c284" stroke-width="2.6" stroke-linecap="round"/>
      ${rep(4, i => `<g transform="translate(${26 + i * 15} ${19.5 - i * 2.9}) rotate(-11)"><rect x="-9" y="-9" width="18" height="18" rx="6" fill="${a}" ${S(2)}/><path d="M-6 5H6" stroke="${b}" stroke-width="4" stroke-linecap="round"/><path d="M-5-4H3" stroke="${c}" stroke-width="3" stroke-linecap="round"/></g>`)}</g>`;
      return stick(8) + stick(32);
    },
    sausage(st) {
      const [a, b, c, d] = { raw: ['#eeb0a0', '#d98c7e', '#fbdcd0', '#c77466'], ok: ['#b5532f', '#8a3a20', '#e9a06a', '#5e2413'], burnt: ['#3a2a26', '#241815', '#6b5048', '#120b09'] }[st];
      const ball = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="13" ry="11.500" fill="${a}" ${S(2)}/><path d="M-11 5Q0 14 11 5 8 11.500 0 11.500T-11 5Z" fill="${b}"/><path d="M-8-5Q-3-9 4-7.500" stroke="${c}" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="6" cy="-3" r="1.200" fill="${c}"/>${st == 'raw' ? '' : `<path d="M-4 0Q0 3 6 1M-7 3Q-4 6 0 6" stroke="${d}" stroke-width="1.700" stroke-linecap="round" fill="none"/>`}</g>`;
      return `<path d="M10 30Q3 26 5 20M90 24Q97 20 95 14M8 60Q2 58 3 52M91 53Q97 49 95 43" stroke="#d9b27c" stroke-width="2" fill="none" stroke-linecap="round"/>` + ball(21, 30, 10) + ball(45, 33, -4) + ball(68, 29, -12) + ball(88, 22, -20).replace('88', '86') + ball(20, 60, 12) + ball(44, 64, -2) + ball(67, 60, -10) + ball(86, 51, -24);
    },
    fish(st) {
      const [a, b, c, d] = { raw: ['#8fa3a8', '#64797f', '#d5dfdc', '#54666c'], ok: ['#e9d9b8', '#c69d63', '#fdf5e2', '#a9743c'], burnt: ['#3a2a26', '#241815', '#6b5048', '#120b09'] }[st];
      return `<path d="M73 40Q84 30 96 20 91 32 92 41 93 52 98 62 85 54 73 44Z" fill="${b}" ${S(2)}/><path d="M82 34 93 26M82 40 90 40M83 47 93 56" stroke="${d}" stroke-width="1.200"/><path d="M34 20Q48 8 62 24ZM40 60Q48 70 58 58Z" fill="${b}" ${S(1.800)}/>
      <path d="M4 42Q18 18 46 19 66 22 78 41 64 60 44 62 18 62 4 42Z" fill="${a}" ${S(2.200)}/><path d="M8 47Q24 62 46 60 64 57 76 42 60 52 42 52 22 53 8 47Z" fill="${c}"/><path d="M10 36Q24 22 46 22 62 24 73 37" stroke="${b}" stroke-width="4" fill="none" opacity=".55"/>
      ${rep(5, r => rep(6 - (r % 2), i => `<path d="M${32 + i * 7 + (r % 2) * 3.500} ${29 + r * 5.500}q3 2.500 0 5.500" stroke="${d}" stroke-width=".9" fill="none" opacity=".6"/>`))}${st == 'raw' ? '' : `<path d="M40 27 45 52M50 26 54 51M60 29 62 47" stroke="${d}" stroke-width="2.600" stroke-linecap="round"/>`}
      <path d="M26 26Q34 40 26 57" stroke="${O}" stroke-width="1.500" fill="none"/><circle cx="17" cy="38" r="4" fill="#fffdf4" ${S(1.500)}/><circle cx="17" cy="38" r="2" fill="#2a1a14"/><path d="M5 43Q10 46 14 45" stroke="${O}" stroke-width="1.400" fill="none"/>`;
    }
  };
  const onPlate = (k, extra = '') => plate() + leaf() + `<g transform="translate(11 6) scale(.78)">${grillFood[k]('ok')}</g>` + extra;
  const minced = (c1, c2, seed, big) => {
    const r = rng(seed);
    return `<path d="M17 52C20 34 38 26 52 27 68 28 82 38 83 52 78 62 24 62 17 52Z" fill="${c1}" ${S()}/>` +
      rep(big ? 15 : 30, () => { const a = r() * 6.28, d = Math.sqrt(r()), x = 50 + Math.cos(a) * d * 28, y = 45 + Math.sin(a) * d * 11; return big ? `<path transform="translate(${x} ${y}) rotate(${r() * 180})" d="M-9-3Q0-8 9-3 10 3 5 4-3 5-9 3Z" fill="${r() > .5 ? c1 : c2}" ${S(1.3)}/>` : `<circle cx="${x}" cy="${y}" r="${2 + r() * 2.4}" fill="${r() > .5 ? c2 : '#f8dcae'}" stroke="${O}" stroke-width=".7"/>`; }) +
      rep(9, () => `<path transform="translate(${26 + r() * 48} ${36 + r() * 19}) rotate(${r() * 90})" d="M0-3V3" stroke="${r() > .45 ? '#4fae3b' : '#d8321f'}" stroke-width="3" stroke-linecap="round"/>`);
  };
  const bowl = (c, y = 44) => `<path d="M10 ${y}C12 ${y + 26} 28 76 50 76S88 ${y + 26} 90 ${y}Z" fill="${c}" ${S()}/><path d="M18 ${y + 9}C22 ${y + 24} 36 71 50 71" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".5"/>`;
  const cup = (a, b, top) => `<path d="M30 20H70L64 76H36Z" fill="#ffffffb0" ${S()}/><path d="M32 30H68L63 74H37Z" fill="${grad([a, b])}"/>${top || ''}<g fill="#fff8" stroke="#fff" stroke-width="1"><rect x="38" y="32" width="10" height="10" rx="2" transform="rotate(-14 43 37)"/><rect x="51" y="36" width="10" height="10" rx="2" transform="rotate(12 56 41)"/><rect x="42" y="47" width="9" height="9" rx="2"/></g><path d="M37 34 41 68" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/><rect x="27" y="15" width="46" height="7" rx="3.5" fill="#fff" ${S()}/>`;
  const straw = (c) => `<path d="M52 18 57 3 70 0" stroke="${O}" stroke-width="6.5" fill="none" stroke-linejoin="round"/><path d="M52 18 57 3 70 0" stroke="${c}" stroke-width="3.6" fill="none" stroke-linejoin="round"/>`;

  const food = {
    rice: () => `<ellipse cx="50" cy="73" rx="27" ry="6" fill="#0003"/><path d="M27 34C22 50 28 58 33 60L30 74H70L67 60C72 58 78 50 73 34Z" fill="#d79a4c" ${S()}/><path d="M29 44H71M28 52H71M33 66H67M36 36 40 74M47 36 48 74M58 36 57 74M67 36 62 74" stroke="#9c6426" stroke-width="1.6"/><path d="M26 34C24 14 38 8 50 8S76 14 74 34C66 40 34 40 26 34Z" fill="#fffdf4" ${S()}/>${rep(12, i => `<ellipse cx="${34 + (i * 13) % 34}" cy="${17 + (i * 7) % 17}" rx="4" ry="2.2" transform="rotate(${i * 40} ${34 + (i * 13) % 34} ${17 + (i * 7) % 17})" fill="#fff" stroke="#d9d2bd" stroke-width="1"/>`)}<path d="M25 33C36 41 64 41 75 33" stroke="${O}" stroke-width="5" fill="none"/><path d="M25 33C36 41 64 41 75 33" stroke="#f0bf73" stroke-width="2.4" fill="none"/>`,
    chicken: () => onPlate('chicken', `<ellipse cx="77" cy="58" rx="12" ry="7.5" fill="#fff" ${S(1.6)}/><ellipse cx="77" cy="57" rx="8.5" ry="4.6" fill="#8d2414"/><circle cx="75" cy="56" r="1.1" fill="#f8c33f"/><circle cx="80" cy="58" r="1.1" fill="#f8c33f"/>`),
    moo: () => onPlate('moo'),
    sausage: () => onPlate('sausage', `<path d="M34 64q8-8 16 0z" fill="#c9e59a" ${S(1.4)}/>` + chili(60, 62, 5, .7)),
    fish: () => onPlate('fish', `<circle cx="74" cy="60" r="7" fill="#c8e86a" ${S(1.5)}/><path d="M74 54V66M68 60H80" stroke="#fff" stroke-width="1.4"/>`),
    tam: () => {
      const r = rng(77);
      return plate() + leaf() + `<path d="M18 54C22 32 40 22 52 23 68 24 80 38 82 54 74 64 26 64 18 54Z" fill="#d5e6a0" ${S()}/>` +
        rep(38, () => { const x = 28 + r() * 40, y = 30 + r() * 26; return `<path d="M${x} ${y}q${8 - r() * 16} ${-7 + r() * 6} ${15 - r() * 30} ${8 - r() * 12}" stroke="${['#f4f7d4', '#c4dd84', '#e6efb4', '#ffb45c'][r() * 4 | 0]}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`; }) +
        [[33, 48], [60, 36], [66, 52]].map(([x, y]) => `<path d="M${x - 7} ${y}a7 7 0 0 1 14 0z" fill="#ef3e2b" ${S(1.4)}/><path d="M${x - 3} ${y - 2}h6" stroke="#ffb199" stroke-width="2"/>`).join('') +
        chili(40, 34, -20, .8) + `<path d="M46 52q9-5 16 1" stroke="#3f9b3a" stroke-width="3.4" fill="none" stroke-linecap="round"/>` + rep(5, i => `<ellipse cx="${38 + i * 7}" cy="${42 + (i % 2) * 11}" rx="3" ry="2.2" fill="#e9b872" stroke="${O}" stroke-width=".9"/>`);
    },
    larb: () => plate() + minced('#cf9360', '#a96a3c', 21) + mint(36, 40, .8) + mint(66, 42, .7) + chili(48, 34, 10, .8, '#c2261a'),
    tom: () => bowl('#2f7fb5') + `<ellipse cx="50" cy="44" rx="40" ry="14" fill="#fff" ${S()}/><ellipse cx="50" cy="45" rx="34" ry="10.5" fill="#dc6b26"/><path d="M24 45C32 39 44 37 56 38" stroke="#ffb04d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M30 44q8-10 18-3 2 8-7 9-9 0-11-6Z" fill="#b5673b" ${S(1.4)}/><circle cx="35" cy="42" r="3" fill="#fff4dc" ${S(1)}/><path d="M52 47q8-9 17-2 1 6-8 7-7 0-9-5Z" fill="#a4552e" ${S(1.4)}/>` + mint(52, 42, .6) + chili(62, 40, -8, .65) + `<path d="M36 28C30 20 42 16 36 7M56 26C50 18 62 13 56 4" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".75"/>`,
    soda: () => straw('#fff') + cup('#ff5a5f', '#c4122f') + `<circle cx="66" cy="20" r="8" fill="#c8e86a" ${S(1.5)}/><path d="M66 13V27M59 20H73" stroke="#fff" stroke-width="1.4"/>`,
    tea: () => straw('#2f9e8f') + cup('#fff1da', '#ef7d22', `<path d="M32 30H68L66 45Q58 40 50 46T34 44Z" fill="#fff3e0"/>`),
    ice: () => `<path d="M20 44C18 28 30 20 38 23 42 10 62 10 64 23 76 22 84 34 79 44Z" fill="#fffdf6" ${S()}/><path d="M28 40C28 32 33 29 38 30M44 28C45 21 52 18 57 20" stroke="#e6dcc8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M70 20 82 4" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M70 20 82 4" stroke="#e8c284" stroke-width="4.6" stroke-linecap="round"/>` + [[36, 30], [47, 22], [56, 30], [66, 33], [44, 36]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="2.3" transform="rotate(${i * 35} ${x} ${y})" fill="${i % 2 ? '#c98238' : '#f2c14e'}" stroke="${O}" stroke-width="1"/>`).join('') + `<path d="M12 42C14 64 28 76 50 76S86 64 88 42Q70 50 50 49T12 42Z" fill="#8a4f2a" ${S()}/><path d="M22 54C28 66 38 71 50 71" stroke="#c98a57" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M12 42Q30 50 50 49T88 42" stroke="#fff8ea" stroke-width="4" fill="none"/>`
  };

  /* ---------- อุปกรณ์ครัว ---------- */
  const tool = {
    mortar: () => svg('0 0 120 120', () => `<ellipse cx="60" cy="110" rx="42" ry="8" fill="#0004"/><path d="M14 46C16 78 30 92 40 96L36 110H84L80 96C90 92 104 78 106 46Z" fill="${grad(['#d9774a', '#8d3f22'], 1)}" ${S(2.5)}/><path d="M24 58C27 76 36 86 46 91" stroke="#f3a67c" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="60" cy="46" rx="46" ry="14" fill="#b75a34" ${S(2.5)}/><ellipse cx="60" cy="47" rx="37" ry="9.5" fill="#5f2814"/><g class="inmortar"><path d="M28 48C36 38 84 38 92 48 82 57 38 57 28 48Z" fill="#dbe9a5"/><path d="M36 48q8-7 14-1M50 50q9-8 16-1M66 49q8-6 16-1M44 45q10-4 18 0" stroke="#a9c65c" stroke-width="2.4" fill="none"/><circle cx="46" cy="50" r="4" fill="#ef3e2b"/><circle cx="74" cy="47" r="4" fill="#ef3e2b"/></g>`) +
      svg('0 0 60 120', () => `<path d="M24 6C18 6 18 20 23 26L21 82C17 98 24 112 31 112S44 98 40 82L36 26C41 20 40 6 34 6Z" fill="${grad(['#efc083', '#a9692f'], 1)}" ${S(2.5)}/><path d="M27 32 26 92" stroke="#ffe3b4" stroke-width="4" stroke-linecap="round" opacity=".8"/>`, 'class="pestle"'),
    wok: () => svg('0 0 120 90', () => `<ellipse cx="54" cy="80" rx="40" ry="7" fill="#0004"/><path d="M96 40 118 30" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M96 40 117 31" stroke="#b9793d" stroke-width="8" stroke-linecap="round"/><path d="M6 38C10 66 30 80 54 80S98 66 102 38Z" fill="${grad(['#6b7480', '#2e343c'])}" ${S(2.5)}/><ellipse cx="54" cy="38" rx="48" ry="15" fill="#8d97a3" ${S(2.5)}/><ellipse cx="54" cy="39" rx="41" ry="11" fill="#3a414a"/><path d="M16 52C22 66 34 73 46 75" stroke="#aeb8c2" stroke-width="4" fill="none" stroke-linecap="round"/>`),
    pot: () => svg('0 0 120 90', () => `<ellipse cx="60" cy="82" rx="42" ry="7" fill="#0004"/><path d="M8 40H22M98 40H112" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M8 40H22M98 40H112" stroke="#c3ccd4" stroke-width="7" stroke-linecap="round"/><path d="M18 30V72C20 86 100 86 102 72V30Z" fill="${grad(['#f7fafc', '#9ba8b3'], 1)}" ${S(2.5)}/><path d="M19 52C40 62 80 62 101 52" stroke="#e23f2d" stroke-width="7" fill="none"/><ellipse cx="60" cy="30" rx="42" ry="13" fill="#dbe3ea" ${S(2.5)}/><ellipse cx="60" cy="31" rx="35" ry="9.5" fill="#6d7883"/>`),
    teaM: () => svg('0 0 120 120', () => `<ellipse cx="60" cy="112" rx="42" ry="6" fill="#0004"/><rect x="22" y="104" width="76" height="9" rx="4" fill="#59636e" ${S(2.4)}/><rect x="70" y="50" width="24" height="56" rx="4" fill="#7b8793" ${S(2.4)}/><rect x="22" y="14" width="76" height="46" rx="7" fill="#fff9" ${S(2.4)}/><path d="M26 28H94V54Q94 57 90 57H30Q26 57 26 54Z" fill="${grad(['#ffab4f', '#e56a14'])}"/><path d="M32 20V50" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><rect x="18" y="6" width="84" height="11" rx="5" fill="#c23a24" ${S(2.4)}/><path d="M46 60V70M40 66H52" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`),
    iceM: () => svg('0 0 120 120', () => `<ellipse cx="60" cy="112" rx="46" ry="6" fill="#0004"/><path d="M16 48V98C20 116 100 116 104 98V48Z" fill="${grad(['#f5fafc', '#94a5b1'], 1)}" ${S(2.5)}/><path d="M17 70C40 82 80 82 103 70" stroke="#ef8fae" stroke-width="8" fill="none"/><ellipse cx="60" cy="48" rx="44" ry="14" fill="#dfe8ee" ${S(2.5)}/><ellipse cx="60" cy="49" rx="35" ry="9.5" fill="#fffaf0"/><path d="M36 47q12-8 24 0t24 0" stroke="#e8dcc3" stroke-width="4" fill="none"/><g transform="rotate(-16 74 26)"><ellipse cx="74" cy="28" rx="38" ry="10" fill="#c9d5dd" ${S(2.5)}/><ellipse cx="74" cy="24" rx="30" ry="6" fill="#eef4f7"/><circle cx="74" cy="16" r="6" fill="#5e6a75" ${S(2)}/></g>`)
  };

  /* ---------- ลูกค้า ---------- */
  const people = [
    { n: 'office', skin: '#ffd9b8', hair: '#3a2620', hs: 'bob', top: '#f7f3ea', x: 'collar' },
    { n: 'student', skin: '#f3c398', hair: '#241b1a', hs: 'short', top: '#f4f3ee', x: 'bag' },
    { n: 'tourist', skin: '#ffd8bd', hair: '#d6a65a', hs: 'wave', top: '#cf6250', x: 'hawaii' },
    { n: 'grandpa', skin: '#efbd93', hair: '#d8d8d6', hs: 'bald', top: '#ead7a0', x: 'collar', old: 1 },
    { n: 'aunty', skin: '#f2c096', hair: '#4b2c22', hs: 'curl', top: '#9a6a9c', x: 'dots' },
    { n: 'farmer', skin: '#cf9060', hair: '#241b1a', hs: 'hat', top: '#4d6f94', x: 'khaoma' },
    { n: 'girl', skin: '#ffd9b8', hair: '#5b3423', hs: 'tails', top: '#eeb964', x: 'heart' },
    { n: 'driver', skin: '#d89c6c', hair: '#241b1a', hs: 'cap', top: '#dd8a4c', x: 'vest' },
    { n: 'muslim', skin: '#f3c79f', hair: '#6fa79c', hs: 'hijab', top: '#4f8479', x: '' },
    { n: 'hipster', skin: '#c98f63', hair: '#2a1d19', hs: 'bun', top: '#7f9566', x: 'glasses' },
    { n: 'backpack', skin: '#8f5b3c', hair: '#221611', hs: 'afro', top: '#fff2cf', x: 'bag2' }
  ];
  const person = (p) => svg('0 0 120 150', () => {
    const h = p.hair, bk = {
      bob: `<path d="M20 60C16 18 40 8 60 8S104 18 100 60L102 92C92 98 84 96 80 90H40C36 96 28 98 18 92Z" fill="${h}" ${S(2.4)}/>`,
      tails: `<path d="M24 42C4 38 0 66 8 84 20 82 28 64 26 48ZM96 42C116 38 120 66 112 84 100 82 92 64 94 48Z" fill="${h}" ${S(2.4)}/>`,
      curl: `<g fill="${h}" ${S(2.4)}>${[[26, 34, 15], [44, 18, 16], [68, 16, 17], [90, 30, 16], [98, 54, 13], [21, 56, 13]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}"/>`).join('')}</g>`,
      afro: `<circle cx="60" cy="42" r="45" fill="${h}" ${S(2.4)}/>`,
      hijab: `<path d="M16 60C14 18 38 6 60 6S106 18 104 60C106 90 108 104 96 116H24C12 104 14 90 16 60Z" fill="${h}" ${S(2.4)}/>`,
      bun: `<circle cx="60" cy="10" r="12" fill="${h}" ${S(2.4)}/>`
    }[p.hs] || '';
    const fr = {
      bob: `<path d="M23 58C22 26 40 16 60 16S98 26 97 58C90 50 84 42 82 32 70 44 44 46 34 44 28 48 25 52 23 58Z" fill="${h}" ${S(2.2)}/><path d="M40 24C48 19 58 18 66 20" stroke="#fff" stroke-width="4" opacity=".25" stroke-linecap="round" fill="none"/>`,
      tails: `<path d="M23 56C22 24 42 14 60 14S98 24 97 56C92 44 80 36 60 22 44 36 30 42 23 56Z" fill="${h}" ${S(2.2)}/><circle cx="24" cy="44" r="6" fill="#ef4c7f" ${S(1.8)}/><circle cx="96" cy="44" r="6" fill="#ef4c7f" ${S(1.8)}/>`,
      short: `<path d="M23 54C16 22 40 10 62 12 86 10 104 26 97 54 93 46 91 42 89 38 78 42 70 34 66 38 56 42 46 34 34 40 28 42 26 48 23 54Z" fill="${h}" ${S(2.2)}/>`,
      wave: `<path d="M23 54C14 26 34 14 46 14 54 4 80 6 88 18 102 24 102 42 97 54 94 44 90 40 86 34 72 40 56 32 48 28 40 38 28 40 23 54Z" fill="${h}" ${S(2.2)}/><path d="M50 18C60 14 72 16 80 24" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round" fill="none"/>`,
      bald: `<path d="M22 60C14 48 18 34 28 32 27 42 27 50 26 60ZM98 60C106 48 102 34 92 32 93 42 93 50 94 60Z" fill="${h}" ${S(2.2)}/><path d="M44 27C52 22 66 22 74 26" stroke="#fff" stroke-width="4" opacity=".5" stroke-linecap="round" fill="none"/>`,
      curl: `<g fill="${h}" ${S(2)}><circle cx="36" cy="30" r="11"/><circle cx="54" cy="23" r="12"/><circle cx="74" cy="25" r="12"/><circle cx="88" cy="38" r="9"/></g>`,
      afro: `<path d="M25 50C26 26 44 20 60 20S94 26 95 50C84 36 74 34 60 34S36 36 25 50Z" fill="${h}"/>`,
      hijab: `<path fill-rule="evenodd" d="M18 60C18 22 40 10 60 10S102 22 102 60C102 86 84 106 60 106S18 86 18 60ZM60 25C40 25 28 40 28 60S42 97 60 97 92 80 92 60 80 25 60 25Z" fill="${h}" ${S(2)}/><path d="M34 26C42 18 54 15 64 16" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round" fill="none"/>`,
      hat: `<path d="M26 42C24 12 44 4 60 4S96 12 94 42Z" fill="#f0cf86" ${S(2.4)}/><path d="M25 34C44 42 76 42 95 34L95 42H25Z" fill="#c23a24" ${S(1.8)}/><ellipse cx="60" cy="42" rx="57" ry="11" fill="#f7dc9a" ${S(2.4)}/><path d="M12 42C40 50 80 50 108 42M34 14 36 30M52 7V32M70 7 69 32" stroke="#c99a4a" stroke-width="1.6" fill="none"/>`,
      cap: `<path d="M22 44C20 14 42 8 60 8S100 14 98 44Z" fill="#2466b0" ${S(2.4)}/><path d="M20 44C40 34 80 34 100 44 108 50 100 56 92 52 74 46 46 46 28 52 20 56 12 50 20 44Z" fill="#1b4c87" ${S(2.4)}/><circle cx="60" cy="24" r="8" fill="#ffd34d" ${S(1.6)}/>`,
      bun: `<path d="M23 56C20 24 42 16 60 16S100 24 97 56C94 40 80 30 60 30S26 40 23 56Z" fill="${h}" ${S(2.2)}/><path d="M28 70C30 100 46 104 60 104S90 100 92 70C86 84 76 82 60 82S34 84 28 70Z" fill="${h}" ${S(2.2)}/>`
    }[p.hs];
    const bx = {
      collar: `<path d="M46 104 60 118 74 104 82 112 66 126 60 118 54 126 38 112Z" fill="#fff" ${S(2)}/><path d="M60 122V150" ${S(1.6)}/>`,
      bag: `<path d="M46 104 60 118 74 104 80 112 66 124 60 118 54 124 40 112Z" fill="#fff" ${S(2)}/><path d="M32 112V150M88 112V150" stroke="${O}" stroke-width="13"/><path d="M32 112V150M88 112V150" stroke="#2c4470" stroke-width="8"/>`,
      bag2: `<path d="M32 112V150M88 112V150" stroke="${O}" stroke-width="13"/><path d="M32 112V150M88 112V150" stroke="#d6472e" stroke-width="8"/>`,
      hawaii: `<path d="M48 106 60 150 72 106Z" fill="#fff" ${S(1.8)}/>` + [[28, 124], [38, 142], [88, 122], [84, 142], [99, 138], [20, 143]].map(([x, y]) => `<g transform="translate(${x} ${y})">${rep(5, i => `<circle cx="${Math.cos(i * 1.256) * 4}" cy="${Math.sin(i * 1.256) * 4}" r="3" fill="#ffd64f"/>`)}<circle r="2" fill="#fff"/></g>`).join(''),
      dots: rep(12, i => `<circle cx="${20 + (i * 29) % 82}" cy="${118 + (i * 11) % 32}" r="3.4" fill="#ffd6f1"/>`) + `<path d="M42 106Q60 124 78 106" stroke="#ffd34d" stroke-width="4" fill="none"/>`,
      khaoma: `<path d="M36 106C48 122 72 122 84 106L94 113C82 134 38 134 26 113Z" fill="#e33f35" ${S(2)}/><path d="M34 114C48 130 72 130 86 114" stroke="#fff" stroke-width="3" stroke-dasharray="6 5" fill="none"/>`,
      heart: `<path d="M60 142C46 132 50 122 60 128 70 122 74 132 60 142Z" fill="#fff" ${S(1.6)}/>`,
      vest: `<path d="M48 106 60 126 72 106" fill="#fff" ${S(2)}/><path d="M60 126V150" ${S(1.6)}/><path d="M22 132H50M70 132H98" stroke="#ffe56b" stroke-width="7"/>`,
      glasses: `<path d="M48 107Q60 118 72 107" fill="none" ${S(2)}/>`
    }[p.x] || '';
    const iris = p.n == 'tourist' ? '#4d86a8' : '#4a2c1e', W = p.girl ? 1 : 0;
    const eye = (x, f) => `<path d="M${x - 6.5} 65Q${x} 55 ${x + 6.5} 65 ${x + 5} 73 ${x} 73.500 ${x - 5} 73 ${x - 6.500} 65Z" fill="#fffdf8"/><ellipse cx="${x}" cy="66.500" rx="4.300" ry="6" fill="${iris}"/><ellipse cx="${x}" cy="67" rx="2.200" ry="3.600" fill="#20120c"/><circle cx="${x - 1.500}" cy="63.800" r="1.700" fill="#fff"/><path d="M${x - 7.300} 65.500Q${x} 55.500 ${x + 7.300} 65.500" fill="none" stroke="#3a221a" stroke-width="2.100" stroke-linecap="round"/>${['office', 'girl', 'muslim', 'aunty', 'backpack'].includes(p.n) ? `<path d="M${x + f * 7} 65 ${x + f * 9.500} 62.500" stroke="#3a221a" stroke-width="1.500" stroke-linecap="round"/>` : ''}<path d="M${x - 4} 74.500Q${x} 76 ${x + 4} 74.500" fill="none" stroke="#3a221a" stroke-width=".7" opacity=".5"/>`;
    const id = 'c' + (uid++);
    defs.push(`<clipPath id="${id}"><path d="M25 54C25 28 40 20 60 20S95 28 95 54C95 78 80 96 67 101Q60 104 53 101C40 96 25 78 25 54Z"/></clipPath>`);
    return `<path d="M8 150C8 126 24 113 46 109H74C96 113 112 126 112 150Z" fill="${p.top}" ${S(2.2)}/><path d="M84 111C98 115 112 126 112 150H92C94 134 92 120 84 111Z" fill="#46305a" opacity=".16"/><path d="M26 150Q26 138 30 132M94 150Q95 140 91 132M52 126Q56 134 54 142" stroke="${O}" stroke-width="1" fill="none" opacity=".5"/>
    <path d="M50 92V110Q60 119 70 110V92Z" fill="${p.skin}" ${S(1.8)}/><path d="M50 97Q60 107 70 97V92H50Z" fill="#a8503c" opacity=".35"/>${bx}
    <g transform="translate(60 104) scale(.9) translate(-60 -104)">${bk}
    <path d="M27 60C17 56 16 74 28 76ZM93 60C103 56 104 74 92 76Z" fill="${p.skin}" ${S(1.8)}/>
    <path d="M25 54C25 28 40 20 60 20S95 28 95 54C95 78 80 96 67 101Q60 104 53 101C40 96 25 78 25 54Z" fill="${p.skin}" ${S(2)}/>
    <g clip-path="url(#${id})"><path d="M20 20H100V50C84 44 76 56 60 50S36 56 20 56Z" fill="#a8503c" opacity=".22"/><path d="M84 40C92 60 84 88 62 104L100 104V40Z" fill="#a8503c" opacity=".16"/></g>
    <g fill="#f0705a" opacity=".3"><ellipse cx="36" cy="80" rx="8" ry="4.500"/><ellipse cx="84" cy="80" rx="8" ry="4.500"/></g><path d="M33 81 35 78M37 82 39 79M81 82 83 79M85 81 87 78" stroke="#c9523f" stroke-width=".9" stroke-linecap="round" opacity=".7"/>
    ${eye(44, -1)}${eye(76, 1)}
    <path d="M60 76Q62.500 78 60 79.500" fill="none" stroke="#9a5440" stroke-width="1.500" stroke-linecap="round"/>
    ${fr}${p.hs == 'hijab' || p.hs == 'hat' || p.hs == 'cap' ? '' : `<path d="M36 36Q32 42 30 50M46 26Q40 34 40 42M74 26Q82 32 84 40M60 22Q62 28 60 33" stroke="#1a0f0c" stroke-width="1.100" fill="none" opacity="${p.hs == 'bald' ? 0 : .35}" stroke-linecap="round"/>`}
    <g class="m0" fill="none" ${S(2.600)}><path d="M37 52Q44 48 50 51M70 51Q76 48 83 52"/><path d="M51 85Q60 88 69 85 67 95 60 95.500 53 95 51 85Z" fill="#b8453a"/><path d="M55 92Q60 89 65 92 62 95 60 95 57 95 55 92Z" fill="#f08a80" stroke="none"/></g>
    <g class="m1" fill="none" ${S(2.600)}><path d="M37 51Q44 49 50 52M70 52Q76 49 83 51M55 89Q60 87 65 89"/></g>
    <g class="m2" fill="none" ${S(3)}><path d="M37 49 51 55M83 49 69 55M53 92Q60 85 67 92M92 38Q96 44 92 47 87 45 92 38Z"/></g>
    ${p.old ? `<path d="M46 84C52 79 58 80 60 82 62 80 68 79 74 84 67 87 62 85 60 85S53 87 46 84Z" fill="#f4f1ea" ${S(1.500)}/><path d="M34 72Q36 75 40 76M86 72Q84 75 80 76" stroke="${O}" stroke-width=".9" fill="none" opacity=".6"/>` : ''}
    ${p.x == 'glasses' ? `<g fill="#ffffff28" ${S(2.200)}><circle cx="44" cy="66" r="11.500"/><circle cx="76" cy="66" r="11.500"/><path d="M55.500 65Q60 62 64.500 65"/></g>` : ''}</g>`;
  }, 'preserveAspectRatio="xMidYMax meet"');

  /* ---------- ฉาก (800x500 จุดสนใจอยู่กลางค่อนบน) ---------- */
  const cloud = (x, y, s, c = '#fff', o = .9) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-26 0-26-24-4-24-2-46 32-50 42-30 60-44 86-30 78-14 98-12 94 0 80 0Z" fill="${c}" opacity="${o}"/>`;
  const palm = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-6 0C-2-60 4-110 22-160L30-158C16-108 10-60 10 0Z" fill="#a5713f" ${S(2)}/>${rep(8, i => `<path d="M-4-${18 + i * 17}q6 4 14 0" transform="translate(${i * i * .33 + 2} 0)" stroke="#6b4223" stroke-width="2" fill="none"/>`)}${[[-80, -20], [-70, 26], [-34, 56], [84, -18], [74, 28], [40, 58], [-40, -48], [46, -46]].map(([a, b], i) => `<path d="M26-160Q${26 + a * .5} ${-160 + b - 42} ${26 + a} ${-160 + b}Q${26 + a * .5} ${-160 + b - 14} 26-160Z" fill="${i % 2 ? '#2f8f43' : '#4db04a'}" ${S(1.6)}/>`).join('')}<circle cx="22" cy="-150" r="7" fill="#8a5a2b" ${S(1.5)}/><circle cx="34" cy="-149" r="7" fill="#a06a35" ${S(1.5)}/></g>`;
  const tree = (x, y, s, c = '#3f8f45', d = '#2d6f3a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0V-40H6V0Z" fill="#7c5230"/><path d="M-46-34C-60-66-34-88-20-84-14-112 26-110 28-86 52-88 60-52 42-34Z" fill="${c}"/><path d="M-46-34C-30-44 20-34 46-60 54-46 50-38 42-34Z" fill="${d}"/></g>`;
  const boat = (x, y, s, c = '#a5602f', inner = '') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="24" rx="112" ry="8" fill="#0002"/>${inner}<path d="M-120-14C-80 6 70 6 128-26 116 12 84 26 50 26H-60C-92 24-112 6-120-14Z" fill="${c}" ${S(2.5)}/><path d="M-112-6C-70 14 70 12 122-16" stroke="#fff" stroke-width="4" opacity=".45" fill="none"/></g>`;
  const rower = (x, c = '#d8442f') => `<g transform="translate(${x} 0)"><path d="M-15 0C-15-28-10-34 0-34S15-28 15 0Z" fill="${c}" ${S(2)}/><circle cy="-42" r="11" fill="#e2a878" ${S(2)}/><path d="M-26-44C-14-62 14-62 26-44Z" fill="#f3d183" ${S(2)}/></g>`;
  // ปรางค์: ซ้อนชั้นตามเส้นโค้งฝักข้าวโพด
  const prang = (x, y, w, h, c, d, l, n = 11, fin = 1) => {
    const prof = t => t < .36 ? 1 - t * 1.42 : .49 * Math.sqrt(Math.max(0, 1 - ((t - .36) / .66) ** 3));
    return `<g transform="translate(${x} ${y})">${rep(n, i => { const t = i / n, W = w * prof(t), H = h / n; return `<path d="M${-W / 2} ${-t * h}L${-W / 2 + 2} ${-t * h - H}H${W / 2 - 2}L${W / 2} ${-t * h}Z" fill="${c}"/><path d="M${W * .14} ${-t * h}V${-t * h - H}H${W / 2 - 2}L${W / 2} ${-t * h}Z" fill="${d}"/><path d="M${-W / 2 - 2} ${-t * h}H${W / 2 + 2}" stroke="${l}" stroke-width="${Math.max(1.6, w * .018)}"/>${W > 26 ? rep(3, k => `<path d="M${(k - 1) * W * .28 - W * .06} ${-t * h - 2}v${-H * .5}q${W * .06} ${-H * .4} ${W * .12} 0v${H * .5}Z" fill="${l}" opacity=".55"/>`) : ''}`; })}<path d="M${-w * .1} ${-h + 1}Q0 ${-h * 1.07} ${w * .1} ${-h + 1}Z" fill="${c}"/><path opacity="${fin}" transform="translate(0 ${-h * 1.03}) scale(${w / 230})" d="M0 0V-46M0-6C-16-8-18-20-13-32M0-6C16-8 18-20 13-32M0-18C-9-20-10-28-7-38M0-18C9-20 10-28 7-38" stroke="${l}" stroke-width="4.500" stroke-linecap="round" fill="none"/></g>`;
  };
  const chedi = (x, y, s, c, d, l) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0V-18H70V0ZM-60-18V-36H60V-18ZM-50-36V-52H50V-36Z" fill="${c}"/><path d="M14 0V-52H50V-36H60V-18H70V0Z" fill="${d}"/><path d="M-70-18H70M-60-36H60M-50-52H50" stroke="${l}" stroke-width="4"/><path d="M-44-52C-42-70-34-78-32-98-30-120-16-126 0-126S30-120 32-98C34-78 42-70 44-52Z" fill="${c}"/><path d="M12-52C16-80 16-110 8-126 24-124 31-118 32-98 34-78 42-70 44-52Z" fill="${d}"/><path d="M-16-126H16V-138H-16Z" fill="${d}"/><path d="M-13-138 0-232 13-138Z" fill="${c}"/><path d="M2-138 0-232 13-138Z" fill="${d}"/><path d="M-12-148H12M-10-162H10M-8-176H8M-6-190H6" stroke="${l}" stroke-width="3"/></g>`;

  const hut = (x, y, s, f, roof, aw) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M0 0V-104H190V0Z" fill="#b97a45" ${S(2)}/><path d="M0-84H190M0-62H190M0-40H190M0-18H190" stroke="#8d5629" stroke-width="2.5"/><path d="M-14-102 40-166H170L206-102Z" fill="${roof}" ${S(2)}/><path d="M0-120H198M18-140H186" stroke="#0002" stroke-width="5"/><rect x="24" y="-88" width="46" height="46" fill="#5b321c" ${S(2)}/><rect x="110" y="-88" width="56" height="46" fill="#5b321c" ${S(2)}/><circle cx="138" cy="-58" r="10" fill="#e2a878"/><path d="M124-46Q138-60 152-46V-42H124Z" fill="#e2476b"/><path d="M-6-96H196L210-68H-20Z" fill="${aw}" ${S(2)}/>${rep(5, i => `<path d="M${14 + i * 40}-96h18l2 28h-24z" fill="#fff"/>`)}<path d="M12 0V46M96 0V46M178 0V46" stroke="#6b4223" stroke-width="9"/><rect x="-10" y="-4" width="212" height="12" fill="#d79a5c" ${S(2)}/>${rep(8, i => `<circle cx="${12 + i * 23}" cy="-12" r="10" fill="${['#ffb52e', '#e8432e', '#8bc53f', '#ff8a2b'][i % 4]}" ${S(1.5)}/>`)}</g>`;
  const cols0 = [['#ffd257', '#fff'], ['#f58a9b', '#fff'], ['#5cc5c0', '#fff4d6'], ['#fff0cf', '#3b86c4'], ['#8fb9f0', '#fff'], ['#f79a55', '#fff']];
      const house = (x, i) => { const [c, t] = cols0[i], W = 134, top = 96 + (i % 2) * 22; return `<g transform="translate(${x} 0)"><rect y="${top}" width="${W}" height="${340 - top}" fill="${c}" ${S(2)}/><path d="M-3 ${top}H${W + 3}V${top - 12}H${W * .72}Q${W / 2} ${top - 46} ${W * .28} ${top - 12}H-3Z" fill="${t}" ${S(2)}/><circle cx="${W / 2}" cy="${top - 18}" r="7" fill="${c}" ${S(1.5)}/><path d="M0 ${top + 14}H${W}M0 222H${W}" stroke="${t}" stroke-width="7"/>${rep(3, k => `<g transform="translate(${13 + k * 38} ${top + 32})"><path d="M0 ${188 - top - 14}V16Q16-8 32 16V${188 - top - 14}Z" fill="#2f6f7f" stroke="${t}" stroke-width="5"/><path d="M16 4V${188 - top - 14}M2 ${(188 - top) / 2}H30" stroke="${t}" stroke-width="2.6"/></g>`)}<path d="M12 340V264Q${W / 4 + 4} 222 ${W / 2 - 5} 264V340ZM${W / 2 + 5} 340V264Q${W * .75 - 4} 222 ${W - 12} 264V340Z" fill="#6b3e35" stroke="${t}" stroke-width="5"/><path d="M26 340V282H48V340M${W / 2 + 20} 340V282H${W / 2 + 42}V340" fill="#f3c169" ${S(1.5)}/></g>`; };
  const scenes = {
    lotus: () => {
      const r = rng(5);
      const fl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="8" rx="34" ry="8" fill="#2e8a58"/><path d="M4 8 34 5" stroke="#1d6b45" stroke-width="2"/><path d="M0 6C-30 4-34-12-32-18-18-16-8-8 0 6ZM0 6C30 4 34-12 32-18 18-16 8-8 0 6Z" fill="#e0457f"/><path d="M0 6C-22-2-22-22-18-30-6-22 0-10 0 6ZM0 6C22-2 22-22 18-30 6-22 0-10 0 6Z" fill="#f26a9d"/><path d="M0 6C-12-8-9-28 0-38 9-28 12-8 0 6Z" fill="#ff9dc0"/><circle cy="0" r="4" fill="#ffd34d"/></g>`;
      return `<rect width="800" height="500" fill="${grad(['#6fb7e6', '#ffd0c4', '#ffe6a8'])}"/><circle cx="560" cy="190" r="150" fill="${glow('#fff3b8')}"/><circle cx="560" cy="190" r="38" fill="#fff6d2"/>${cloud(120, 90, 1.2, '#fff', .8)}${cloud(640, 80, .9, '#fff', .7)}
      <path d="M0 226Q100 196 210 218T430 212 620 216 800 204V260H0Z" fill="#8db9a6"/><path d="M0 238C40 220 60 232 90 222S150 234 190 226 260 236 300 226 380 238 430 226 520 236 560 228 650 234 700 224 770 234 800 226V262H0Z" fill="#4b8f68"/>
      <rect y="246" width="800" height="254" fill="${grad(['#f8c3c0', '#7fb6d0', '#3d88ab'])}"/><path d="M520 262H602M500 276H622M530 290H592" stroke="#fff6d2" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      ${rep(90, i => { const t = i / 90, y = 254 + t * t * 240; return fl(r() * 800, y, .12 + t * .75); })}${boat(290, 300, .78, '#a5602f', rower(-50) + rower(30, '#2d6fb5') + `<path d="M62-70 96 20" stroke="${O}" stroke-width="5"/>`)}`;
    },
    khmer: () => `<rect width="800" height="500" fill="${grad(['#54306f', '#e2574c', '#ffb14e', '#ffe08a'])}"/><circle cx="400" cy="215" r="210" fill="${glow('#fff0a0')}"/><circle cx="400" cy="205" r="62" fill="#fff3b4"/>${cloud(90, 110, 1.3, '#ff9d7a', .7)}${cloud(610, 90, 1.4, '#ff8f7a', .6)}
      <path d="M0 290Q160 240 300 280T560 270 800 262V400H0Z" fill="#a0474f"/>${tree(60, 330, 1.5, '#6b3a4a', '#4f2a3c')}${tree(740, 330, 1.6, '#6b3a4a', '#4f2a3c')}
      <path d="M110 330V262H690V330Z" fill="#b5694a"/><path d="M104 262Q400 236 696 262V270H104Z" fill="#8a4838"/>${rep(16, i => i > 5 && i < 10 ? '' : `<rect x="${126 + i * 35}" y="280" width="16" height="42" rx="2" fill="#5b2c2c"/>`)}
      ${prang(400, 322, 210, 270, '#d68a5a', '#9f553d', '#f6bd7c')}${prang(255, 322, 92, 118, '#c97c52', '#94503b', '#eab077', 8)}${prang(545, 322, 92, 118, '#c97c52', '#94503b', '#eab077', 8)}
      <path d="M346 330V262L400 226 454 262V330Z" fill="#c67850"/><path d="M340 264 400 222 460 264" stroke="#f6bd7c" stroke-width="8" fill="none"/><path d="M378 330V280H422V330Z" fill="#43202a"/>
      <path d="M0 330H800V500H0Z" fill="${grad(['#8a4a3c', '#5b2e30'])}"/><path d="M350 330H450L520 500H280Z" fill="#c98660"/>${rep(8, i => `<path d="M${347 - i * 9} ${340 + i * 20}H${453 + i * 9}" stroke="#7c4236" stroke-width="5"/>`)}${[1, -1].map(f => `<g transform="translate(400 336) scale(${f} 1)"><path d="M64 6C60-26 66-44 84-46 104-44 106-24 98 6L176 160H142Z" fill="#a85f46" ${S(2)}/><path d="M72-20H96M70-8H98" stroke="#f6bd7c" stroke-width="4"/></g>`).join('')}`,
    ayut: () => `<rect width="800" height="500" fill="${grad(['#3f9ee0', '#a9dcf3', '#fff0cf'])}"/>${cloud(60, 120, 1.5)}${cloud(600, 90, 1.7)}${cloud(330, 60, .9, '#fff', .7)}
      ${tree(40, 316, 1.4, '#6fb26a', '#4f9455')}${tree(760, 316, 1.5, '#6fb26a', '#4f9455')}${tree(150, 312, .9, '#83bf77', '#5fa362')}${tree(655, 312, .9, '#83bf77', '#5fa362')}
      ${prang(400, 316, 150, 262, '#d9774b', '#a94f31', '#f7b380', 12)}${prang(290, 318, 74, 152, '#d3703f', '#a14a2c', '#f2a874', 9)}${prang(510, 318, 74, 152, '#d3703f', '#a14a2c', '#f2a874', 9)}
      ${chedi(180, 322, .72, '#dd8352', '#ac5535', '#f7b987')}${chedi(622, 322, .72, '#dd8352', '#ac5535', '#f7b987')}
      <path d="M220 322V292H580V322Z" fill="#bb5f3b"/>${rep(12, i => `<rect x="${234 + i * 29}" y="300" width="12" height="20" fill="#7c3420"/>`)}
      <rect y="318" width="800" height="182" fill="${grad(['#8cc457', '#4d9440'])}"/><path d="M340 318H460L620 500H180Z" fill="#e8c08a"/><path d="M340 318 180 500M460 318 620 500" stroke="#c7925a" stroke-width="6"/>${[[90, 380, 1], [700, 384, 1], [180, 352, .6], [612, 352, .6]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 0V-22H46V0ZM-34-22V-40H34V-22Z" fill="#c86c43" ${S(2)}/><path d="M-22-40C-26-70-12-76-12-86-14-106 14-106 12-86 12-76 26-70 22-40Z" fill="#b9b2a4" ${S(2)}/><path d="M-26-56C-8-44 10-44 26-58L24-46C10-36-10-36-24-44Z" fill="#f6a21e"/></g>`).join('')}`,
    arun: () => {
      const r = rng(9);
      return `<rect width="800" height="500" fill="${grad(['#1b1b55', '#5b3590', '#e2688f', '#ffb27a'])}"/>${rep(50, () => `<circle cx="${r() * 800}" cy="${r() * 170}" r="${.8 + r() * 1.5}" fill="#fff" opacity="${.4 + r() * .6}"/>`)}<circle cx="630" cy="86" r="30" fill="#fff4cf"/><circle cx="643" cy="78" r="26" fill="#3b2a72"/>${cloud(110, 190, 1.3, '#b45a9a', .5)}${cloud(620, 200, 1.4, '#c76295', .5)}
      <circle cx="400" cy="230" r="230" fill="${glow('#ffd98a')}" opacity=".75"/>${rep(22, i => `<rect x="${i * 38}" y="${292 - r() * 44}" width="34" height="80" fill="#4a2c6d"/>`)}
      ${prang(400, 318, 176, 286, '#fff1d0', '#dcab72', '#f0a63c', 14)}${prang(272, 318, 62, 142, '#fbe6bf', '#d19c68', '#eda23a', 9)}${prang(528, 318, 62, 142, '#fbe6bf', '#d19c68', '#eda23a', 9)}
      ${[165, 635].map(x => `<g transform="translate(${x} 318)"><path d="M-54 0V-36H54V0Z" fill="#fff1d6"/><path d="M-68-34 0-88 68-34Z" fill="#d8502f"/><path d="M-56-40 0-84 56-40" stroke="#2f9b62" stroke-width="7" fill="none"/><path d="M-70-34 0-90 70-34M0-90V-106" stroke="#ffd34d" stroke-width="5" fill="none"/><path d="M-10 0V-24H10V0Z" fill="#7a2f22"/></g>`).join('')}
      <rect y="314" width="800" height="12" fill="#6b3a63"/>${rep(27, i => `<circle cx="${15 + i * 30}" cy="318" r="3.4" fill="#ffe28a"/>`)}
      <rect y="326" width="800" height="174" fill="${grad(['#a94f86', '#3a2a72', '#1c1c50'])}"/>${rep(40, () => { const y = 332 + r() * 150, x = 400 + (r() - .5) * 320; return `<path d="M${x} ${y}h${18 + r() * 50}" stroke="#ffd68a" stroke-width="4" stroke-linecap="round" opacity="${.3 + r() * .45}"/>`; })}
      ${boat(190, 384, .8, '#8b3f2a', `<path d="M-66 0V-40M46 0V-40" ${S(4)}/><path d="M-80-38C-40-54 20-54 62-38Z" fill="#e65a3a" ${S(2)}/>${rep(5, i => `<circle cx="${-58 + i * 25}" cy="-32" r="4" fill="#ffe28a"/>`)}`)}`;
    },
    float: () => {
      return `<rect width="800" height="500" fill="${grad(['#58b8ea', '#d8f2f2'])}"/>${cloud(330, 90, 1.2)}${cloud(560, 60, .8)}<path d="M200 260C230 200 290 220 330 206 370 190 430 190 470 208 520 196 590 214 610 262Z" fill="#6db36a"/>
      ${palm(286, 268, .74)}${palm(522, 268, .8, -1)}${palm(424, 262, .46)}<path d="M0 262H800V500H0Z" fill="${grad(['#8fd0b4', '#3f9c8c', '#2b7772'])}"/>
      ${hut(230, 272, .55, 1, '#c5583a', '#2f8fc4')}${hut(590, 272, .55, -1, '#8b5a3a', '#e25a3d')}${hut(-10, 312, 1.05, 1, '#a94a32', '#e8632f')}${hut(812, 312, 1.05, -1, '#7d5236', '#2f9b62')}
      ${rep(16, i => `<path d="M${210 + (i * 97) % 380} ${290 + i * 12}h${20 + i * 3}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`)}
      ${boat(400, 306, .62, '#8e5228', rower(-60, '#2d6fb5') + rep(6, i => `<circle cx="${-22 + i * 17}" cy="-6" r="12" fill="${['#ffb52e', '#e8432e', '#8bc53f'][i % 3]}" ${S(2)}/>`))}${boat(330, 372, .95, '#a5602f', rower(-70, '#c13f86') + `<path d="M-34 0C-20-26 60-26 78 0Z" fill="#4db04a" ${S(2)}/>` + rep(7, i => `<circle cx="${-26 + i * 16}" cy="${-10 - (i % 2) * 8}" r="10" fill="${['#ffd34d', '#ff7a3a', '#f05a8c'][i % 3]}" ${S(2)}/>`))}`;
    },
    doi: () => `<rect width="800" height="500" fill="${grad(['#4f8fd0', '#bcdcf0', '#ffeccb'])}"/><circle cx="180" cy="120" r="130" fill="${glow('#fff3c0')}"/><circle cx="180" cy="120" r="32" fill="#fff8dc"/>
      <path d="M0 250 90 180 170 220 290 130 400 210 520 140 640 215 730 170 800 210V400H0Z" fill="#93b8d6"/><path d="M0 290 110 226 240 280 370 200 500 270 640 210 800 280V420H0Z" fill="#6a9dae"/>${cloud(20, 272, 2.6, '#fff', .75)}${cloud(480, 276, 3, '#fff', .75)}<path d="M0 330C160 280 280 300 400 296S660 280 800 326V500H0Z" fill="#4d8f5a"/>
      ${rep(12, i => { const x = i < 6 ? 14 + i * 34 : 594 + (i - 6) * 38, s = .8 + (i * 37 % 10) / 20; return `<g transform="translate(${x} ${334 + (i % 3) * 8}) scale(${s})"><path d="M0-120-26-66H-14L-34-28H-18L-42 6H42L18-28H34L14-66H26Z" fill="${i % 2 ? '#2c6b48' : '#347a50'}"/></g>`; })}
      ${[250, 550].map((x, i) => `<g transform="translate(${x} 330)"><path d="M-62 0V-46H62V0Z" fill="#a43a2a"/><path d="M-84-40Q-40-62 0-112 40-62 84-40Z" fill="#b8472e"/><path d="M-60-58Q-30-78 0-132 30-78 60-58Z" fill="#cf5a38"/><path d="M-88-38Q-40-62 0-114 40-62 88-38M-62-58Q-30-78 0-134 30-78 62-58M0-134V-152" stroke="#ffd34d" stroke-width="5" fill="none"/><path d="M-14 0V-32Q0-46 14-32V0Z" fill="#ffd34d"/><path d="M-46-34H-28V0M46-34H28V0" stroke="#ffd34d" stroke-width="4" fill="none"/></g>`).join('')}
      <circle cx="400" cy="180" r="170" fill="${glow('#ffeb9a')}"/>${chedi(400, 340, .98, '#ffcb3d', '#dc921c', '#fff0a6')}${[312, 488].map(x => `<path d="M${x} 342V206" stroke="#b87716" stroke-width="5"/><path d="M${x - 30} 214Q${x} 170 ${x + 30} 214Z" fill="#ffd34d" stroke="#b87716" stroke-width="2.5"/><path d="M${x - 19} 192Q${x} 158 ${x + 19} 192Z" fill="#ffe27d" stroke="#b87716" stroke-width="2.5"/>`).join('')}
      <path d="M0 340H800V500H0Z" fill="${grad(['#f3e4c8', '#c9a77e'])}"/><path d="M0 344H800" stroke="#a43a2a" stroke-width="8"/>${rep(9, i => `<path d="M${400 + (i - 4) * 60} 348 ${400 + (i - 4) * 170} 500" stroke="#b8936a" stroke-width="3"/>`)}<path d="M0 384H800M0 432H800" stroke="#b8936a" stroke-width="3"/>`,
    phuket: () => {
      return `<rect width="800" height="500" fill="${grad(['#2f9fe8', '#b7e6fa'])}"/>${cloud(90, 70, 1.1)}${cloud(480, 60, 1.4)}${rep(6, i => house(-2 + i * 134, i))}
      ${[0, 1].map(k => rep(3, i => `<path d="M${i * 270 - 5} ${84 + k * 30}Q${i * 270 + 130} ${124 + k * 30} ${i * 270 + 265} ${84 + k * 30}" stroke="#7a3a2a" stroke-width="2.5" fill="none"/>` + rep(4, j => { const t = (j + .7) / 4.4; return `<g transform="translate(${i * 270 + t * 270} ${84 + k * 30 + 4 * 20 * t * (1 - t)})"><ellipse cy="13" rx="11" ry="12" fill="#ee3b2d" ${S(1.6)}/><path d="M-5 2H5M-5 24H5M0 25V33" stroke="#ffd34d" stroke-width="4"/></g>`; }))).join('')}
      <rect y="338" width="800" height="26" fill="#e9d8bf" ${S(1.5)}/><rect y="364" width="800" height="136" fill="#8b909c"/>${rep(8, i => `<rect x="${i * 100}" y="356" width="50" height="9" fill="#e0402e"/>`)}
      <g transform="translate(120 372) scale(.95)"><circle cx="-46" r="17" fill="#333" ${S(3)}/><circle cx="56" r="17" fill="#333" ${S(3)}/><path d="M-78-6V-44L-58-88H66L82-44V-6Z" fill="#d6402c" ${S(2.5)}/><path d="M-60-46-46-80H-8V-46ZM4-80H58L68-46H4Z" fill="#bfe8f2" ${S(2)}/><path d="M-78-30H82" stroke="#ffd34d" stroke-width="6"/></g>`;
    },
    sea: () => {
      const isl = (p, c, d, g) => `<path d="${p}" fill="${c}"/><g opacity=".9">${g}</g>`;
      return `<rect width="800" height="500" fill="${grad(['#1f9be6', '#9fe0f5', '#e8fbf4'])}"/>${cloud(80, 100, 1.5)}${cloud(560, 80, 1.8)}
      <path d="M0 268C20 200 60 190 90 210 110 150 160 160 180 220 210 230 226 250 236 268ZM560 268C580 196 610 206 630 190 660 140 700 150 720 200 760 190 780 230 800 240V268Z" fill="#8cc3cf"/><rect y="264" width="800" height="236" fill="${grad(['#5fd6d6', '#1fb0bd', '#0c86a5'])}"/>
      <path d="M20 306C10 230 40 200 58 150 80 96 128 100 142 150 170 160 176 210 190 236 214 252 220 290 222 306Z" fill="#c9b79b"/><path d="M58 150C80 96 128 100 142 150 158 156 166 176 172 196 150 180 140 206 120 190 104 210 84 180 66 206 46 220 40 210 38 220 40 196 50 172 58 150Z" fill="#3f9450"/><path d="M80 210 74 290M120 204 124 296M160 220 172 298" stroke="#94806a" stroke-width="6" stroke-linecap="round"/>
      <path d="M350 300C356 270 344 250 338 214 330 170 334 120 352 92 372 62 424 62 446 92 468 122 466 170 456 214 446 252 434 270 440 300Z" fill="#d8c4a4"/><path d="M412 300C412 250 430 180 420 74 432 78 440 84 446 92 468 122 466 170 456 214 446 252 434 270 440 300Z" fill="#a98f72"/><path d="M340 128C340 80 370 56 400 54S462 78 462 132C450 114 440 130 428 112 414 128 400 106 386 122 370 108 356 132 340 128Z" fill="#3f9450"/><path d="M352 100C366 66 400 56 420 62" stroke="#74c069" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M362 150 370 230M392 140 396 262M440 150 428 236" stroke="#8f775d" stroke-width="5" stroke-linecap="round"/><ellipse cx="395" cy="302" rx="66" ry="7" fill="#fff" opacity=".7"/><ellipse cx="121" cy="308" rx="112" ry="7" fill="#fff" opacity=".6"/>
      ${rep(18, i => `<path d="M${(i * 173) % 780} ${286 + i * 7}q12-7 24 0t24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`)}
      ${boat(590, 330, .9, '#a5602f', `<path d="M-74 0V-46M44 0V-46" ${S(4)}/><path d="M-90-44C-40-60 20-60 62-44Z" fill="#fff0cf" ${S(2)}/>` + rower(-10, '#2d6fb5') + `<path d="M118-26C126-6 116 8 122 24M124-26C134-8 126 6 132 20" stroke="#ef4c7f" stroke-width="6" fill="none"/><path d="M121-24C120-4 128 8 126 22" stroke="#ffd34d" stroke-width="4" fill="none"/>`)}
      <path d="M0 420Q200 376 420 404T800 390V500H0Z" fill="#fff" opacity=".7"/><path d="M0 432Q200 388 420 416T800 402V500H0Z" fill="${grad(['#ffe9b8', '#e9bf7c'])}"/>${palm(730, 440, 1.75, -1)}${palm(36, 450, 1.5)}`;
    }
  };
  const scene = (k) => svg('0 0 800 500', scenes[k], 'preserveAspectRatio="xMidYMid slice"');

  const ic = (b, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${b}</svg>`;
  const L = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const icon = {
    coin: ic('<circle cx="12" cy="12" r="10.6" fill="#ffc52e" stroke="#9a5a08" stroke-width="1.8"/><circle cx="12" cy="12" r="7" fill="#ffdf73" stroke="#e39a12" stroke-width="1.4"/><path d="M12 7c3 3 3 7 0 10-3-3-3-7 0-10z" fill="#e39a12"/>'),
    star: ic('<path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.8l-6.3 3.4L7 14.1 1.8 9.2l7.1-.9z" fill="var(--sf,#ffc52e)" stroke="var(--ss,#9a5a08)" stroke-width="1.7" stroke-linejoin="round"/>'),
    lock: ic('<path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4.5" y="10.5" width="15" height="11" rx="3" fill="currentColor"/>'),
    pause: ic('<rect x="5" y="4" width="5" height="16" rx="1.8" fill="currentColor"/><rect x="14" y="4" width="5" height="16" rx="1.8" fill="currentColor"/>'),
    note: ic(`<path d="M9 18V5l11-2v13" ${L}/><circle cx="6.3" cy="18" r="2.8" fill="currentColor"/><circle cx="17.3" cy="16" r="2.8" fill="currentColor"/><path class="off" d="M3 3l18 18" ${L}/>`),
    vol: ic(`<path d="M4 9.5v5h3.5L13 19V5L7.500 9.500z" fill="currentColor"/><path class="on" d="M16.500 8.500a5 5 0 0 1 0 7M19 5.500a9 9 0 0 1 0 13" ${L}/><path class="off" d="M17 9l5 6M22 9l-5 6" ${L}/>`),
    shop: ic(`<path d="M4 9h16l-1.200 11H5.200z" fill="currentColor"/><path d="M8 9V7.500a4 4 0 0 1 8 0V9" ${L}/>`),
    back: ic(`<path d="M15 4l-8 8 8 8" ${L}/>`),
    clock: ic(`<circle cx="12" cy="13" r="8.500" fill="#fff" stroke="currentColor" stroke-width="2.200"/><path d="M12 8.500V13l3 2M10 2h4" ${L}/>`)
  };
  const upIcon = {
    slots: () => svg('0 0 100 80', () => `<path d="M12 40H88L82 68H18Z" fill="#59636e" ${S(2.5)}/><path d="M18 46H82" stroke="#ff7a2b" stroke-width="7"/><ellipse cx="50" cy="36" rx="42" ry="12" fill="#39424c" ${S(2.5)}/>${rep(6, i => `<path d="M${20 + i * 12} 30V43" stroke="#aab5bf" stroke-width="3"/>`)}`),
    fire: () => svg('0 0 100 80', () => `<path d="M50 4C56 22 78 30 76 52 75 68 62 76 50 76S25 68 24 52C23 38 34 34 36 20 44 26 48 18 50 4Z" fill="#ff6a21" ${S(2.5)}/><path d="M51 34C54 44 65 48 63 59 62 68 56 71 50 71S38 68 38 59C38 51 47 48 51 34Z" fill="#ffd34d"/>`),
    mortar: () => svg('0 0 100 80', () => `<path d="M60 40 82 4" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M60 40 82 5" stroke="#e8b878" stroke-width="7.500" stroke-linecap="round"/><path d="M16 34C18 58 32 66 38 68V76H66V68C72 66 86 58 88 34Z" fill="#b75a34" ${S(2.5)}/><ellipse cx="52" cy="34" rx="36" ry="9" fill="#5f2814" ${S(2.5)}/>`),
    pot: () => svg('10 6 100 86', () => `<path d="M22 34V74C24 86 96 86 98 74V34Z" fill="#dbe3ea" ${S(2.5)}/><ellipse cx="60" cy="34" rx="38" ry="11" fill="#dc6b26" ${S(2.5)}/><path d="M22 56C42 66 78 66 98 56" stroke="#e23f2d" stroke-width="6" fill="none"/><path d="M12 44H22M98 44H108" ${S(7)}/>`),
    cold: () => svg('0 0 100 80', food.tea),
    price: () => svg('0 0 100 80', () => `<path d="M50 74C22 70 18 40 22 18 40 22 48 36 50 74ZM50 74C78 70 82 40 78 18 60 22 52 36 50 74Z" fill="#4db63f" ${S(2.5)}/><path d="M50 76C36 52 38 24 50 6 62 24 64 52 50 76Z" fill="#7fd05e" ${S(2.5)}/>`),
    fan: () => svg('0 0 100 80', () => `<path d="M50 40V70M34 74H66" ${S(6)}/><circle cx="50" cy="34" r="31" fill="#e5f5fa" ${S(2.5)}/>${rep(4, i => `<path transform="rotate(${i * 90 + 20} 50 34)" d="M50 34C40 22 44 10 54 9 62 12 60 26 50 34Z" fill="#3b9fd0" ${S(2)}/>`)}<circle cx="50" cy="34" r="5" fill="#ffc52e" ${S(2)}/>`)
  };
  return { parts: { cols0, svg, prang, chedi, palm, boat, rower, hut, house, grad, S, O, rep, rng }, food: Object.fromEntries(Object.entries(food).map(([k, f]) => [k, () => svg('0 0 100 80', f)])), grill: (k, st) => svg('0 0 100 80', () => grillFood[k](st)), tool, people, person, scene, icon, upIcon };
})();
