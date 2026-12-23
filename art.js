// ภาพทั้งหมดในเกมเป็นไฟล์ใน img/ (ต้นฉบับและสคริปต์สร้างภาพเก็บไว้นอกหน้าเกม)
const Art = (() => {
  const img = (n, cls = '') => `<img src="img/${n}.webp" alt="" draggable="false"${cls ? ` class="${cls}"` : ''}>`;
  const foods = ['rice', 'chicken', 'moo', 'sausage', 'fish', 'tam', 'larb', 'tom', 'soda', 'tea', 'ice'], PEOPLE = 20;
  const tool = Object.fromEntries(['mortar', 'wok', 'pot', 'teaM', 'iceM'].map(k => [k, () => img(k)]));
  const upIcon = { slots: 'grill-moo-ok', fire: 'up-fire', mortar: 'mortar', pot: 'pot', cold: 'food-tea', price: 'up-price', fan: 'up-fan' };
  const ic = (b, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${b}</svg>`;
  const L = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const icon = {
    coin: ic('<circle cx="12" cy="12" r="10.6" fill="#ffc52e" stroke="#9a5a08" stroke-width="1.8"/><circle cx="12" cy="12" r="7" fill="#ffdf73" stroke="#e39a12" stroke-width="1.4"/><path d="M12 7c3 3 3 7 0 10-3-3-3-7 0-10z" fill="#e39a12"/>'),
    star: ic('<path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.8l-6.3 3.4L7 14.1 1.8 9.2l7.1-.9z" fill="var(--sf,#ffc52e)" stroke="var(--ss,#9a5a08)" stroke-width="1.7" stroke-linejoin="round"/>'),
    heart: ic('<path d="M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z" fill="var(--hf,#e2694f)" stroke="#5a3826" stroke-width="1.7" stroke-linejoin="round"/>'),
    gear: ic(`<circle cx="12" cy="12" r="3.300" ${L}/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100" ${L}/><circle cx="12" cy="12" r="6.500" ${L}/>`),
    lock: ic('<path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4.5" y="10.5" width="15" height="11" rx="3" fill="currentColor"/>'),
    pause: ic('<rect x="5" y="4" width="5" height="16" rx="1.8" fill="currentColor"/><rect x="14" y="4" width="5" height="16" rx="1.8" fill="currentColor"/>'),
    note: ic(`<path d="M9 18V5l11-2v13" ${L}/><circle cx="6.3" cy="18" r="2.8" fill="currentColor"/><circle cx="17.3" cy="16" r="2.8" fill="currentColor"/><path class="off" d="M3 3l18 18" ${L}/>`),
    vol: ic(`<path d="M4 9.5v5h3.5L13 19V5L7.500 9.500z" fill="currentColor"/><path class="on" d="M16.500 8.500a5 5 0 0 1 0 7M19 5.500a9 9 0 0 1 0 13" ${L}/><path class="off" d="M17 9l5 6M22 9l-5 6" ${L}/>`),
    shop: ic(`<path d="M4 9h16l-1.200 11H5.200z" fill="currentColor"/><path d="M8 9V7.500a4 4 0 0 1 8 0V9" ${L}/>`),
    back: ic(`<path d="M15 4l-8 8 8 8" ${L}/>`),
    clock: ic(`<circle cx="12" cy="13" r="8.500" fill="#fff8e6" stroke="currentColor" stroke-width="2.200"/><path d="M12 8.500V13l3 2M10 2h4" ${L}/>`)
  };
  // โหลดรูปที่ใช้ระหว่างเล่นไว้ก่อน จะได้ไม่กะพริบ
  const keep = {};
  const fetchPic = n => { if (!keep[n]) (keep[n] = new Image()).src = `img/${n}.webp`; };
  const load = who => who.forEach(w => [0, 1, 2].forEach(m => fetchPic(`${w}-${m}`)));
  const preload = () => { foods.forEach(k => fetchPic('food-' + k)); for (const k of ['chicken', 'moo', 'sausage', 'fish']) for (const s of ['raw', 'ok', 'burnt']) fetchPic(`grill-${k}-${s}`); ['mortar', 'wok', 'pot', 'teaM', 'iceM', 'cat', 'truck'].forEach(fetchPic); load(Array.from({ length: PEOPLE }, (_, i) => 'p' + i)); };
  return {
    food: Object.fromEntries(foods.map(k => [k, () => img('food-' + k)])), grill: (k, st) => img(`grill-${k}-${st}`), tool, icon, preload, load, PEOPLE, pic: img,
    upIcon: Object.fromEntries(Object.entries(upIcon).map(([k, n]) => [k, () => img(n)])),
    // i = เลขลูกค้าทั่วไป หรือชื่อภาพ เช่น 'boss0', 'rev'
    person: i => `<span class="who">${[0, 1, 2].map(m => img(`${typeof i == 'number' ? 'p' + i : i}-${m}`, 'm' + m)).join('')}</span>`,
    face: n => `<span class="face">${img(n + '-0')}</span>`,
    scene: k => img('bg-' + k), thumb: k => img('th-' + k)
  };
})();
