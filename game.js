// กติกาเกม ด่าน ร้านอัปเกรด และหน้าจอทั้งหมด
const G = (() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const I = Art.icon, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), pick = a => a[Math.random() * a.length | 0];

  /* ---------- ภาษา: ข้อความเป็นคู่ [ไทย, อังกฤษ] เสมอ ---------- */
  const tr = (th, en) => S.lang == 'en' ? en : th, N = p => tr(p[0], p[1]);
  const both = p => `data-th="${p[0]}" data-en="${p[1]}">${N(p)}`;            // ใช้ในแท็ก: เปลี่ยนภาษาระหว่างเล่นได้
  const aria = p => `data-lth="${p[0]}" data-len="${p[1]}" aria-label="${N(p)}"`;

  /* ---------- ข้อมูลเกม: แก้ราคา เวลา และด่านที่ปลดล็อกได้ที่นี่ ---------- */
  const TAP = ['แตะเสิร์ฟได้ทันที', 'Tap to serve right away'];
  const FOOD = {
    rice: { n: ['ข้าวเหนียว', 'Sticky rice'], s: ['ข้าวเหนียว', 'Rice'], p: 10, lv: 1, how: TAP },
    chicken: { n: ['ไก่ย่าง', 'Grilled chicken'], s: ['ไก่ย่าง', 'Chicken'], p: 35, lv: 1, grill: 5, how: ['วางบนเตา รอสุก แล้วแตะเสิร์ฟ', 'Grill it, wait, then tap to serve'] },
    tam: { n: ['ส้มตำ', 'Som tam'], p: 30, lv: 2, how: ['แตะครกรัวๆ จนเสร็จ', 'Tap the mortar fast until done'] },
    soda: { n: ['น้ำแดงมะนาว', 'Red lime soda'], s: ['น้ำแดง', 'Red soda'], p: 15, lv: 4, how: TAP },
    moo: { n: ['หมูปิ้ง', 'Pork skewers'], s: ['หมูปิ้ง', 'Pork'], p: 25, lv: 5, grill: 3.5, how: ['สุกเร็ว ระวังไหม้', 'Cooks fast, so watch it'] },
    larb: { n: ['ลาบหมู', 'Pork larb'], s: ['ลาบหมู', 'Larb'], p: 40, lv: 7, cook: 5, how: ['แตะกระทะเพื่อเริ่มคั่ว', 'Tap the wok to start'] },
    tea: { n: ['ชาไทย', 'Thai tea'], p: 25, lv: 8, auto: 5, how: ['เครื่องชงเองทีละแก้ว', 'Brews itself, one glass at a time'] },
    sausage: { n: ['ไส้กรอกอีสาน', 'Isan sausage'], s: ['ไส้กรอก', 'Sausage'], p: 32, lv: 10, grill: 4.5, how: ['ย่างบนเตา', 'Cook it on the grill'] },
    tom: { n: ['ต้มแซ่บ', 'Tom saap soup'], s: ['ต้มแซ่บ', 'Tom saap'], p: 50, lv: 13, cook: 8, how: ['ต้มหนึ่งหม้อได้ 2 ชาม', 'One pot makes 2 bowls'] },
    ice: { n: ['ไอติมกะทิ', 'Coconut ice cream'], s: ['ไอติมกะทิ', 'Ice cream'], p: 30, lv: 16, auto: 6.5, how: ['ถังปั่นเองทีละถ้วย', 'Churns itself, one cup at a time'] },
    fish: { n: ['ปลาเผา', 'Grilled fish'], s: ['ปลาเผา', 'Fish'], p: 65, lv: 19, grill: 8, how: ['ย่างนานแต่ราคาดี', 'Slow to grill, but pays well'] }
  };
  const short = k => FOOD[k].s || FOOD[k].n;
  // แต่ละที่มี 3 ด่าน ด่านที่ 3 คือบอส (ภาพ boss0-7 ตามลำดับนี้)
  const PLACES = [
    { n: ['ทะเลบัวแดง อุดรธานี', 'Red Lotus Lake, Udon Thani'], k: 'lotus', song: 'isan', say: ['แซ่บหลายเด้อ!', 'แซ่บอีหลี!', 'คักแท้!'], boss: ['กรรมการประกวดส้มตำ', 'Som Tam Judge'], q: ['ครกนี้จะแซ่บสมคำร่ำลือไหม', 'Is your mortar as good as they say?'] },
    { n: ['ปราสาทพนมรุ้ง บุรีรัมย์', 'Phanom Rung, Buriram'], k: 'khmer', song: 'isan', say: ['แซ่บคักๆ!', 'แซ่บหลาย!', 'นัวอีหลี!'], boss: ['หัวหน้าไกด์ปราสาทหิน', 'Chief Temple Guide'], q: ['เดินขึ้นเขามาทั้งเช้า หิวมาก!', 'I climbed all morning. Feed me!'] },
    { n: ['วัดไชยวัฒนาราม อยุธยา', 'Wat Chaiwatthanaram, Ayutthaya'], k: 'ayut', song: 'central', say: ['อร่อยมาก!', 'รสเด็ด!', 'ถูกปากเลย!'], boss: ['แชมป์กินจุรุ่นเยาว์', 'Junior Eating Champ'], q: ['ผมกินได้อีกสิบจานครับ!', 'I can eat ten more plates!'] },
    { n: ['วัดอรุณ กรุงเทพฯ', 'Wat Arun, Bangkok'], k: 'arun', song: 'central', say: ['เริ่ดมาก!', 'อร่อยสุดๆ!', 'ติดใจแล้ว!'], boss: ['เชฟดังรายการทีวี', 'Celebrity TV Chef'], q: ['ทุกจานต้องเป๊ะ กล้องกำลังถ่าย', 'Every plate must be perfect. We are rolling.'] },
    { n: ['ตลาดน้ำดำเนินสะดวก ราชบุรี', 'Damnoen Saduak, Ratchaburi'], k: 'float', song: 'central', say: ['อร่อยเหาะ!', 'ติดใจแล้ว!', 'ขอชื่นใจ!'], boss: ['เจ้าแม่ตลาดน้ำ', 'Floating Market Queen'], q: ['ถ้าอร่อยจริง ป้ายกท่าเรือให้เลย', 'Impress me and the pier is yours.'] },
    { n: ['พระธาตุดอยสุเทพ เชียงใหม่', 'Doi Suthep, Chiang Mai'], k: 'doi', song: 'north', say: ['ลำขนาด!', 'ลำแต๊ๆ!', 'ลำแต้เจ้า!'], boss: ['หัวหน้าทีมเดินป่า', 'Trek Leader'], q: ['ทั้งทีมฝากท้องไว้ที่นี่นะ', 'My whole team is counting on you.'] },
    { n: ['เมืองเก่าภูเก็ต', 'Phuket Old Town'], k: 'phuket', song: 'south', say: ['หรอยจังฮู้!', 'หรอยแรง!', 'หรอยหนัดเหนียน!'], boss: ['ผู้กำกับหนังดัง', 'Famous Film Director'], q: ['แสงกำลังสวย อาหารต้องมาเดี๋ยวนี้!', 'The light is perfect. Food, now!'] },
    { n: ['เขาตะปู พังงา', 'Khao Ta-pu, Phang Nga'], k: 'sea', song: 'south', say: ['หรอยจังฮู้!', 'หรอยแรง!', 'หรอยอย่างแรง!'], boss: ['กัปตันเรือเกาะ', 'Island Boat Captain'], q: ['เรือจะออกแล้ว เร็วหน่อย!', 'The boat is leaving. Hurry!'] }
  ];
  const YUM = ['Zaab!', 'Delicious!', 'So good!', 'Yum!'];
  // ลูกค้าพิเศษ: pat = ความอดทน, pay = ค่าอาหาร, tip = ทิป
  const KIND = {
    rev: { from: 4, pat: .6, pay: 3, tip: 1, tag: ['จ่าย x3', 'Pays x3'], msg: ['นักรีวิวมาแล้ว! ใจร้อนแต่จ่าย 3 เท่า', 'A food reviewer! Impatient, but pays x3'] },
    old: { from: 4, pat: 1.7, pay: 1, tip: 3, tag: ['ทิป x3', 'Tips x3'], msg: ['คุณตาใจดีมาแล้ว รอได้นาน ทิป 3 เท่า', 'Kind grandpa is here. Patient, and tips x3'] },
    tour: { from: 7, pat: 1.15, pay: 1, tip: 1, tag: ['ทัวร์', 'Tour'], msg: ['กรุ๊ปทัวร์ลง! สั่งเหมือนกันทั้งโต๊ะ', 'Tour group! Everyone wants the same dish'] }
  };
  const EVENT = {
    cat: { from: 2, msg: ['แมวมาขโมยของย่าง! แตะไล่เร็ว', 'A cat is after your grill! Tap it away'] },
    rain: { from: 4, msg: ['ฝนตก ไฟอ่อนลง แตะของบนเตาเพื่อพัดไฟ', 'Rain! The fire is weak. Tap raw food to fan it'] },
    truck: { from: 5, msg: ['รถแห่มาแล้ว! ลูกค้าแน่นร้าน จ่ายเพิ่ม 50%', 'Party truck! More customers, paying 50% extra'] }
  };
  const UPS = {
    slots: { n: ['เตาใหญ่ขึ้น', 'Bigger grill'], max: 4, base: 400, d: l => tr(`ย่างพร้อมกันได้ ${2 + l} ช่อง`, `Grill ${2 + l} items at once`) },
    fire: { n: ['ถ่านไฟแรง', 'Hot charcoal'], max: 6, base: 260, d: l => tr(`ของย่างสุกเร็วขึ้น ${l * 9}%`, `Grill ${l * 9}% faster`) },
    mortar: { n: ['ครกคู่ใจ', 'Trusty mortar'], max: 3, base: 280, d: l => tr(`ตำ ${5 - l} ครั้งต่อจาน`, `${5 - l} taps per som tam`) },
    pot: { n: ['กระทะและหม้อ', 'Wok and pot'], max: 6, base: 360, d: l => tr(`ลาบและต้มแซ่บเร็วขึ้น ${l * 9}%`, `Larb and soup ${l * 9}% faster`) },
    cold: { n: ['เครื่องชาและไอติม', 'Tea and ice cream'], max: 4, base: 420, d: l => tr(`สำรองได้ ${2 + l} ที่ และทำเร็วขึ้น`, `Holds ${2 + l}, and works faster`) },
    price: { n: ['วัตถุดิบพรีเมียม', 'Premium produce'], max: 10, base: 500, d: l => tr(`ขายได้ราคาเพิ่ม ${l * 5}%`, `Earn ${l * 5}% more per dish`) },
    fan: { n: ['พัดลมเย็นๆ', 'Cool fan'], max: 6, base: 300, d: l => tr(`ลูกค้ารอนานขึ้น ${l * 6}%`, `Customers wait ${l * 6}% longer`) }
  };
  const cost = k => Math.round(UPS[k].base * 1.9 ** S.up[k] / 10) * 10;
  const GRILL = Object.keys(FOOD).filter(k => FOOD[k].grill), HOLD = 7, ALL = Object.keys(FOOD);
  // ด่าน n (ไม่จำกัด): ความยากไต่ถึงเพดานแถวด่าน 40 แล้วเป้าหมายค่อยๆ เพิ่มตามราคาอาหารที่อัปเกรด
  const PER = 3, ROUND = PLACES.length * PER;
  const level = n => {
    const menu = ALL.filter(k => FOOD[k].lv <= n), avg = menu.reduce((a, k) => a + FOOD[k].p, 0) / menu.length, pi = Math.floor((n - 1) / PER) % PLACES.length;
    const time = Math.min(60 + n * 3, 120), gap = Math.max(2.7, 7 - n * .13), seats = n < 3 ? 2 : n < 8 ? 3 : 4;
    const size = n < 2 ? 1.35 : Math.min(2.3, 1.5 + n * .03), hard = .85 + Math.min(.13, n * .005) + clamp((n - 40) * .0012, 0, .12);
    const ease = n < 3 ? 1.25 : 1.5 - clamp((n - 14) * .032, 0, .6); // ชดเชยเหรียญจากลูกค้าพิเศษ เหตุการณ์ และโหมดแซ่บเวอร์
    const g = Math.round(time / gap * size * avg * hard * ease / 10) * 10;
    const L = { n, menu, time, gap, seats, size, goals: [g, Math.round(g * .135) * 10, Math.round(g * .175) * 10], pat: Math.max(13, 30 - n * .4), place: PLACES[pi], pi, fresh: menu.filter(k => FOOD[k].lv == n) };
    if (n % PER == 0) Object.assign(L, { boss: 'boss' + pi, waves: Math.min(8, 3 + Math.ceil(n / 6)), seats: n < 6 ? 2 : 3, gap: Math.max(5.5, 10 - n * .12), wpat: Math.max(1, 13 - n * .4), prize: 100 + n * 20 });
    return L;
  };
  // จำนวนจานในชุดที่ w ของบอส (เริ่มนับจาก 0)
  const waveSize = (L, w) => Math.min(4, 2 + (w >= L.waves / 2 ? 1 : 0) + (L.n > 9 && w >= L.waves - 2 ? 1 : 0));

  /* ---------- บันทึกความคืบหน้า: ในเครื่องทันที และในบัญชีของผู้เล่นถ้าใช้ได้ ---------- */
  const KEY = 'zaab-save-1', fresh = () => ({ rev: 0, lv: 1, coins: 0, stars: {}, up: Object.fromEntries(Object.keys(UPS).map(k => [k, 0])), music: true, fx: true, lang: 'th' });
  const clean = o => { const s = fresh(), num = (v, a, b) => clamp(Math.floor(+v) || 0, a, b); if (!o || typeof o != 'object') return s; s.rev = num(o.rev, 0, 1e9); s.lv = num(o.lv, 1, 1e5); s.coins = num(o.coins, 0, 1e9); for (const k in UPS) s.up[k] = num(o.up?.[k], 0, UPS[k].max); for (const k in o.stars || {}) if (+k > 0) s.stars[+k] = num(o.stars[k], 0, 3); s.music = o.music !== false; s.fx = o.fx !== false; s.lang = o.lang == 'en' ? 'en' : 'th'; return s; };
  let S = fresh(), cloud = null, writing = false, dirty = false;
  try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { }
  const local = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  const save = () => { S.rev++; local(); push(); };
  async function push() {
    if (!cloud) return; if (writing) { dirty = true; return; }
    writing = true; try { await cloud.set(JSON.parse(JSON.stringify(S))); } catch (e) { } writing = false;
    if (dirty) { dirty = false; push(); }
  }
  async function connect() {
    try {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); if (!db || !user) return;
      const ref = db.doc(`data/users/${await user.id()}/progress`), snap = await ref.get();
      if (snap.metadata?.fromCache) return;
      if (snap.exists) { const r = clean(snap.data()); if (r.rev > S.rev) { S = r; local(); Sound.set('music', S.music); Sound.set('fx', S.fx); setLang(); } }
      cloud = ref; if (!snap.exists ? S.rev : S.rev > snap.data().rev) push();
    } catch (e) { }
  }

  /* ---------- หน้าจอ ---------- */
  let screen = 'title', round = 0, R = null;
  const show = id => { screen = id; $$('.screen').forEach(e => e.classList.toggle('on', e.id == id)); };
  const starRow = (n) => [0, 1, 2].map(i => i < n ? I.star : I.star.replace('<svg', '<svg class="z"')).join('');
  const money = n => n.toLocaleString('th-TH');
  let redo = null; // วาดหน้าต่างเดิมซ้ำเมื่อเปลี่ยนภาษา
  function modal(f) { redo = f; $('#card').innerHTML = f(); $('#modal').classList.add('on'); $('#card').scrollTop = 0; $('#card').querySelector('button')?.focus({ preventScroll: true }); }
  const close = () => { $('#modal').classList.remove('on'); redo = null; };
  function setLang() {
    document.documentElement.lang = S.lang; document.title = tr('แซ่บทั่วไทย', 'Zaab Thailand');
    $$('[data-th]').forEach(e => e.textContent = e.dataset[S.lang]); $$('[data-lth]').forEach(e => e.setAttribute('aria-label', e.dataset['l' + S.lang]));
    $('#bStart').textContent = S.lv > 1 ? tr(`เล่นต่อ ด่าน ${S.lv}`, `Continue, level ${S.lv}`) : tr('เริ่มเล่น', 'Play');
    if (R) { R.hk = null; $('#hLv').textContent = tr('ด่าน ', 'Level ') + R.L.n; hud(); }
    if (redo) $('#card').innerHTML = redo(); paint();
  }
  const langBtn = () => `<div class="lang" role="group" aria-label="ภาษา / Language"><button data-lang="th" aria-pressed="${S.lang == 'th'}">ไทย</button><button data-lang="en" aria-pressed="${S.lang == 'en'}">English</button></div>`;
  const setRow = () => `<div class="row">${langBtn()}<button class="ib tMusic" ${aria(['เปิดปิดเพลง', 'Music on or off'])}></button><button class="ib tFx" ${aria(['เปิดปิดเสียงเอฟเฟกต์', 'Sound effects on or off'])}></button></div>`;
  function paint() {
    $$('.coins').forEach(e => e.innerHTML = I.coin + money(S.coins));
    $$('.tMusic').forEach(e => { e.innerHTML = I.note; e.classList.toggle('mute', !S.music); });
    $$('.tFx').forEach(e => { e.innerHTML = I.vol; e.classList.toggle('mute', !S.fx); });
    $$('.langs').forEach(e => e.innerHTML = langBtn());
    if (screen == 'map') map();
  }
  function map() {
    const rounds = Math.floor((S.lv - 1) / ROUND); round = clamp(round, 0, rounds);
    const node = (n, i) => {
      const open = n <= S.lv, boss = n % PER == 0;
      return `<button class="node ${n == S.lv ? 'cur' : ''} ${boss ? 'bn' : ''}" data-n="${n}" ${open ? '' : 'disabled'} aria-label="${tr('ด่าน', 'Level')} ${n}${boss ? ' ' + N(PLACES[i].boss) : ''}"><b>${boss ? Art.face('boss' + i) : open ? n : I.lock}</b>${boss ? `<em>${tr('บอส', 'Boss')} ${n}</em>` : ''}<span class="st">${S.stars[n] || open && n < S.lv ? starRow(S.stars[n] || 0) : ''}</span></button>`;
    };
    $('#places').innerHTML = (rounds ? `<div class="round"><button class="ib" data-r="-1" aria-label="${tr('รอบก่อนหน้า', 'Previous round')}" ${round ? '' : 'disabled style="opacity:.35"'}>${I.back}</button>${tr('รอบที่', 'Round')} ${round + 1}<button class="ib" data-r="1" aria-label="${tr('รอบถัดไป', 'Next round')}" style="rotate:180deg;${round < rounds ? '' : 'opacity:.35'}" ${round < rounds ? '' : 'disabled'}>${I.back}</button></div>` : '') +
      PLACES.map((p, i) => { const f = round * ROUND + i * PER + 1; return `<div class="place ${S.lv < f ? 'lock' : ''}" data-first="${f}">${Art.thumb(p.k)}<h3>${N(p.n)}</h3><div class="nodes">${[0, 1, 2].map(j => node(f + j, i)).join('')}</div></div>`; }).join('');
  }
  function goMap() { R = null; close(); show('map'); round = Math.floor((S.lv - 1) / ROUND); paint(); Sound.rate(1); Sound.duck(0); $('.node.cur')?.closest('.place').scrollIntoView({ block: 'center' }); }
  function brief(n) {
    const L = level(n); Sound.rate(1); Sound.song(L.boss ? 'boss' : L.place.song); Sound.fx(L.boss ? 'gong' : 'tap');
    Art.load(L.boss ? [L.boss] : [...n >= 4 ? ['rev', 'old'] : [], ...n >= 7 ? ['tour0', 'tour1', 'tour2', 'tour3'] : []]);
    const fresh = () => L.fresh.length ? `<p>${tr('เมนูใหม่', 'New on the menu')}</p><div class="new">${L.fresh.map(k => `<div>${Art.food[k]()}<b>${N(FOOD[k].n)}</b><br>${N(FOOD[k].how)}</div>`).join('')}</div>` : '';
    const btns = () => `<div class="row"><button class="big" data-do="go" data-n="${n}">${L.boss ? tr('ท้าบอส', 'Face the boss') : tr('เปิดร้าน', 'Open shop')}</button><button class="big alt" data-do="map">${tr('เลือกด่าน', 'Levels')}</button></div>`;
    if (L.boss) modal(() => `<div class="hero vs">${Art.thumb(L.place.k)}${Art.pic(L.boss + '-0')}</div><h2>${tr('ด่านบอส', 'Boss level')} ${n}</h2><p><b>${N(L.place.boss)}</b><br>“${N(L.place.q)}”</p><p class="rule">${tr(`เสิร์ฟให้ครบ ${L.waves} ชุดก่อนบอสหมดความอดทน พลาดได้ 2 ครั้ง ครั้งที่ 3 แพ้`, `Serve all ${L.waves} orders before the boss loses patience. You can miss 2. A third miss ends it.`)}</p>${fresh()}${btns()}`);
    else modal(() => `<div class="hero">${Art.thumb(L.place.k)}</div><h2>${tr('ด่าน', 'Level')} ${n}</h2><p>${N(L.place.n)}<br>${tr(`เก็บให้ถึง <b>${money(L.goals[0])}</b> เหรียญใน ${L.time} วินาที`, `Earn <b>${money(L.goals[0])}</b> coins in ${L.time} seconds`)}</p>${fresh()}${btns()}`);
  }
  const settings = () => modal(() => `<h2>${tr('ตั้งค่า', 'Settings')}</h2>${setRow()}<div class="row"><button class="big" data-do="close">${tr('เสร็จแล้ว', 'Done')}</button></div>`);
  let shopBack = null;
  function shop(back) {
    shopBack = back || (() => { close(); paint(); });
    const y = $('#card').scrollTop, was = $('.shop');
    modal(() => `<h2>${tr('อัปเกรดครัว', 'Kitchen upgrades')}</h2><div class="row"><span class="pill">${I.coin}${money(S.coins)}</span></div><div class="shop">${Object.keys(UPS).map(k => { const u = UPS[k], l = S.up[k], full = l >= u.max; return `<div class="up">${Art.upIcon[k]()}<div><b>${N(u.n)}</b><small>${full ? u.d(l) : l || k == 'slots' || k == 'mortar' || k == 'cold' ? `${u.d(l)}<br>${tr('ต่อไป', 'Next')}: ${u.d(l + 1)}` : u.d(1)}</small><span class="lvl">${Array.from({ length: u.max }, (_, i) => `<i class="${i < l ? 'f' : ''}"></i>`).join('')}</span></div><button class="buy" data-buy="${k}" ${full || S.coins < cost(k) ? 'disabled' : ''} aria-label="${tr('ซื้อ', 'Buy')} ${N(u.n)}">${full ? tr('เต็มแล้ว', 'Max') : I.coin + money(cost(k))}</button></div>`; }).join('')}</div><div class="row"><button class="big" data-do="shopback">${tr('เสร็จแล้ว', 'Done')}</button></div>`);
    if (was) $('#card').scrollTop = y;
  }

  /* ---------- ครัว ---------- */
  const tapHits = () => R.fever ? 1 : 5 - S.up.mortar, grillT = k => FOOD[k].grill * (1 - S.up.fire * .09), cookT = k => FOOD[k].cook * (1 - S.up.pot * .09), autoT = k => FOOD[k].auto * (1 - S.up.cold * .12), autoCap = () => 2 + S.up.cold;
  const meter = '<span class="meter"><i></i></span>';
  const locked = k => `${I.lock}<em ${both(['ด่าน ' + FOOD[k].lv, 'Lv ' + FOOD[k].lv])}</em>`, TRAY = ['ถาดพัก', 'Tray'];
  function station(k, gear, keep) {
    const area = k == 'tam' ? 'mor' : k == 'larb' ? 'lar' : k;
    if (!R.L.menu.includes(k)) return `<div class="s shut" style="grid-area:${area}">${locked(k)}</div>`;
    return `<button class="s ${keep ? 'keep' : ''}" data-s="${k}" style="grid-area:${area}" ${aria(FOOD[k].n)}><span class="a"><span class="gear">${gear}</span><span class="dish">${Art.food[k]()}</span></span><span class="cnt"></span>${meter}<em ${both(short(k))}</em></button>`;
  }
  function kitchen() {
    const T = Art.tool, n = 2 + S.up.slots;
    $('#kitchen').innerHTML = station('tam', T.mortar()) + station('larb', T.wok()) + station('tom', T.pot()) +
      `<div id="gri"><div class="fire">${Array.from({ length: 6 }, (_, i) => i < n ? `<button class="g" data-g="${i}" ${aria(['ช่องเตา ' + (i + 1), 'Grill spot ' + (i + 1)])}><span class="f"></span>${meter}</button>` : `<div class="g no">${I.lock}</div>`).join('')}</div><div class="shelf">${[0, 1].map(i => `<button class="tray" data-t="${i}" ${aria(['ถาดพัก ' + (i + 1), 'Tray ' + (i + 1)])}><span ${both(TRAY)}</span></button>`).join('')}</div></div>` +
      `<div id="raw">${GRILL.map(k => R.L.menu.includes(k) ? `<button class="r" data-raw="${k}" ${aria(['ย่าง' + FOOD[k].n[0], 'Grill: ' + FOOD[k].n[1]])}>${Art.grill(k, 'raw')}<em ${both(short(k))}</em></button>` : `<div class="r shut">${locked(k)}</div>`).join('')}</div>` +
      station('rice', '') + station('soda', '') + station('tea', T.teaM(), 1) + station('ice', T.iceM(), 1);
    R.el = {}; $$('#kitchen [data-s]').forEach(e => { R.el[e.dataset.s] = e; e.m = e.querySelector('.meter i'); e.c = e.querySelector('.cnt'); });
    R.ge = $$('[data-g]'); R.ge.forEach(e => { e.m = e.querySelector('.meter i'); e.f = e.querySelector('.f'); }); R.te = $$('[data-t]');
    ['rice', 'soda'].forEach(k => R.el[k]?.classList.add('ready', 'always'));
    for (const k in R.el) sync(k);
  }
  const sync = k => { const e = R.el[k], s = R.st[k]; if (!s) return; e.classList.toggle('ready', s.n > 0); e.classList.toggle('busy', s.on); e.c.textContent = s.n > 1 ? s.n : ''; };
  const setBar = (el, v) => el.style.transform = `scaleX(${clamp(v, 0, 1)})`;

  // เหตุการณ์กลางด่าน: เลือก 1-2 อย่างที่ปลดล็อกแล้ว ไม่ซ้ำกัน
  function plan(L) {
    if (L.boss) return []; const can = Object.keys(EVENT).filter(k => EVENT[k].from <= L.n).sort(() => Math.random() - .5);
    const now = Object.keys(EVENT).find(k => EVENT[k].from == L.n); if (now) can.sort((a, b) => (b == now) - (a == now));
    return can.slice(0, L.n < 8 ? 1 : 2).map((k, i, a) => ({ k, at: L.time * (1 - (a.length == 1 ? .4 : .28 + i * .36)) }));
  }
  function start(n) {
    Sound.unlock(); close();
    const L = level(n);
    R = { L, t: L.time, coins: 0, seats: Array(L.seats).fill(null), wait: L.boss ? 4 : .4, grill: Array(2 + S.up.slots).fill(null), tray: [null, null], st: {}, combo: 0, comboT: 0, best: 0, served: 0, lost: 0, burnt: 0, idle: 0, last: -1, paused: false, over: false, ev: plan(L), rain: 0, truck: 0, cat: null, gauge: 0, fever: 0, special: 12, wave: 0, lives: 3 };
    L.menu.forEach(k => { const f = FOOD[k]; if (k == 'tam') R.st[k] = { n: 0, hit: 0, on: false }; else if (f.cook) R.st[k] = { n: 0, t: 0, on: false }; else if (f.auto) R.st[k] = { n: 1, t: 0, on: true }; });
    show('play'); kitchen();
    $('#bg').innerHTML = Art.scene(L.place.k); $('#truck').innerHTML = ''; $('#play').classList.remove('rainy', 'hotmode'); $('#ban').textContent = ''; $('#tip').textContent = '';
    $('#lane').style.gridTemplateColumns = L.boss ? `1.6fr repeat(${L.seats - 1},1fr)` : `repeat(${L.seats},1fr)`; $('#lane').innerHTML = '<div class="seat"></div>'.repeat(L.seats);
    $('#hLv').textContent = tr('ด่าน ', 'Level ') + n; $('#fx').innerHTML = '';
    const m = L.goals[2]; $('#goal .gs').innerHTML = L.boss ? '' : L.goals.map(g => `<span style="left:${g / m * 100}%">${I.star.replace('<svg', '<svg class="z"')}</span>`).join('');
    hud(); gauge(0); Sound.rate(1); Sound.song(L.boss ? 'boss' : L.place.song); Sound.duck(0);
    if (L.boss) bossIn();
  }
  function hud() {
    if (R.L.boss) {
      const key = R.wave + '|' + R.lives + '|' + R.coins; if (R.hk == key) return; R.hk = key;
      $('#hTime').className = 'pill hearts'; $('#hTime').innerHTML = [0, 1, 2].map(i => i < R.lives ? I.heart : I.heart.replace('<svg', '<svg class="z"')).join('');
      $('#goal i').style.transform = `scaleX(${R.wave / R.L.waves})`; $('#goal b').textContent = tr(`เสิร์ฟบอส ${R.wave}/${R.L.waves} ชุด`, `Boss orders ${R.wave}/${R.L.waves}`); return;
    }
    const t = Math.max(0, Math.ceil(R.t)), key = t + '|' + R.coins; if (R.hk == key) return; R.hk = key;
    $('#hTime').className = 'pill'; $('#hTime').innerHTML = I.clock + (t ? `${t / 60 | 0}:${String(t % 60).padStart(2, '0')}` : tr('ปิดรับ', 'Closed')); $('#hTime').classList.toggle('hot', t <= 10 && t > 0);
    const G3 = R.L.goals; $('#goal i').style.transform = `scaleX(${clamp(R.coins / G3[2], 0, 1)})`; $('#goal b').textContent = `${money(R.coins)} / ${money(G3.find(g => g > R.coins) || G3[2])}`;
    $$('#goal .gs svg').forEach((s, i) => { const ok = R.coins >= G3[i]; if (ok && s.classList.contains('z')) Sound.fx('star'); s.classList.toggle('z', !ok); });
  }
  let banT; const banner = p => { const e = $('#ban'); e.textContent = N(p); e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); clearTimeout(banT); banT = setTimeout(() => e.textContent = '', 3200); };

  /* ---------- โหมดแซ่บเวอร์ ---------- */
  const FEVER = 8;
  function gauge(add) {
    if (!R.fever) { const was = R.gauge; R.gauge = clamp(R.gauge + add, 0, 1); if (R.gauge == 1 && was < 1) Sound.fx('star'); }
    const v = R.fever ? R.fever / FEVER : R.gauge, e = $('#bFever'); e.querySelector('i').style.transform = `scaleX(${v})`;
    e.classList.toggle('full', !R.fever && R.gauge == 1); const x = R.fever ? 2 : R.gauge == 1 ? 1 : 0;
    if (e.dataset.x != x || add === 0) { e.dataset.x = x; const b = e.querySelector('b'), p = [['เกจแซ่บเวอร์', 'Zaab gauge'], ['แตะเลย! แซ่บเวอร์', 'Tap! Zaab fever'], ['แซ่บเวอร์! สุกทันที', 'Zaab fever! Instant cooking']][x]; b.dataset.th = p[0]; b.dataset.en = p[1]; b.textContent = N(p); }
  }
  function fever() { if (R.fever || R.gauge < 1) return say(tr('เสิร์ฟให้เกจเต็มก่อน', 'Serve dishes to fill the gauge')); R.gauge = 0; R.fever = FEVER; $('#play').classList.add('hotmode'); Sound.fx('fever'); Sound.rate(1.25); gauge(0); }
  function cool() { R.fever = 0; $('#play').classList.remove('hotmode'); Sound.rate(1); gauge(0); }

  /* ---------- ลูกค้า ---------- */
  function seat(i, who, want, max, x = {}) {
    const el = document.createElement('div'); el.className = 'cust in ' + (x.boss ? 'boss' : ''); el.innerHTML = `<div class="order"></div>${Art.person(who)}`;
    $('#lane').children[i].append(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('in')));
    const c = R.seats[i] = { p: who, el, ...x }; ask(c, want, max); return c;
  }
  // ใส่ออเดอร์ใหม่ให้ลูกค้า (บอสสั่งหลายชุด สั่งจานซ้ำได้)
  function ask(c, want, max) {
    const n = want.length, o = c.el.querySelector('.order'); c.el.dataset.m = 0; o.style.visibility = '';
    o.innerHTML = `${c.kind ? `<span class="tag ${c.kind}" ${both(KIND[c.kind].tag)}</span>` : ''}<div class="items ${['', 'one', 'two', '', ''][n]}">${want.map(k => `<span data-k="${k}">${Art.food[k]()}</span>`).join('')}</div><div class="pt"><i></i></div>`;
    const s = o.querySelectorAll('[data-k]'); Object.assign(c, { want: want.map((k, j) => ({ k, ok: false, el: s[j] })), max, t: max, bar: o.querySelector('.pt i'), sum: 0, gone: false });
  }
  function arrive(i) {
    const L = R.L, fan = 1 + S.up.fan * .06, free = R.seats.map((c, j) => c ? -1 : j).filter(j => j >= 0);
    if (!L.boss && --R.special < 9 && Math.random() < .18) {
      const can = Object.keys(KIND).filter(k => KIND[k].from <= L.n && (k != 'tour' || free.length > 1));
      if (can.length) { R.special = 12; const kind = pick(can), K = KIND[kind]; banner(K.msg); Sound.fx('special');
        if (kind == 'tour') { const k = pick(L.menu.filter(k => !FOOD[k].auto && !FOOD[k].cook)), g = { n: free.length, ok: 0 }; free.forEach((j, q) => seat(j, 'tour' + q, [k], (L.pat + 7) * K.pat * fan, { kind, g })); return; }
        return seat(i, kind, order(L), (L.pat + 8) * K.pat * fan, { kind }); }
    }
    const taken = R.seats.map(c => c?.p), type = p => p < 12 ? p % 4 : p; let p, tries = 0;
    do p = Math.random() * Art.PEOPLE | 0; while (taken.includes(p) || p == R.last || tries++ < 9 && taken.some(q => typeof q == 'number' && type(q) == type(p))); R.last = p;
    const want = order(L); seat(i, p, want, (L.pat + want.length * 5) * fan * (L.boss ? 1.3 : 1));
  }
  function order(L) {
    const n = clamp(Math.floor((L.boss ? 1.4 : L.size) + Math.random()), 1, Math.min(3, L.menu.length)), want = [];
    if (L.fresh.length && Math.random() < .4) want.push(pick(L.fresh));
    while (want.length < n) { const k = pick(L.menu); if (!want.includes(k)) want.push(k); }
    return want;
  }
  function leave(i, cls) { const c = R.seats[i]; c.gone = true; c.el.querySelector('.order').style.visibility = 'hidden'; const s = R; setTimeout(() => c.el.classList.add(cls), cls == 'outl' ? 420 : 60); setTimeout(() => { c.el.remove(); if (R == s) R.seats[i] = null; }, 850); }

  /* ---------- บอส ---------- */
  function wave() {
    const L = R.L, n = waveSize(L, R.wave), w = []; while (w.length < n) { const k = pick(L.menu); if (w.filter(x => x == k).length < 2) w.push(k); }
    return [w, (L.wpat + n * 2.7) * (1 + S.up.fan * .06)];
  }
  function bossIn() { seat(0, R.L.boss, ...wave(), { boss: true, next: 0 }); banner(R.L.place.q); }
  function bossDone(c, ok) { // จบออเดอร์หนึ่งชุด: สำเร็จหรือหมดเวลา
    c.gone = true; c.el.querySelector('.order').style.visibility = 'hidden'; c.next = 1.5;
    if (ok) { R.wave++; c.el.dataset.m = 0; if (R.wave < R.L.waves) banner([`เหลืออีก ${R.L.waves - R.wave} ชุด`, `${R.L.waves - R.wave} more to go`]); }
    else { R.lives--; c.el.dataset.m = 2; Sound.fx('angry'); if (R.lives) banner([`บอสไม่พอใจ! พลาดได้อีก ${R.lives - 1} ครั้ง`, R.lives == 2 ? 'The boss is upset! You can miss 1 more' : 'The boss is upset! No more misses']); }
  }
  const seeker = k => { let b = -1; R.seats.forEach((c, i) => { if (c && !c.gone && c.want.some(w => w.k == k && !w.ok) && (b < 0 || c.t < R.seats[b].t)) b = i; }); return b; };
  const at = (el) => { const a = el.getBoundingClientRect(), b = $('#app').getBoundingClientRect(); return [a.left - b.left + a.width / 2, a.top - b.top + a.height / 2]; };
  function fly(html, cls, from, to, ms, end) { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; $('#fx').append(e); const T = ([x, y], s) => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`; const a = e.animate([{ transform: T(from, 1) }, { transform: T([(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 30], 1.15), offset: .5 }, { transform: T(to, .8), opacity: end || 1 }], { duration: ms, easing: 'ease-in-out' }); a.onfinish = a.oncancel = () => e.remove(); }
  const pop = (txt, x, y) => fly(txt, 'pop', [x, y], [x, y - 44], 900, .01);
  function serve(k, from) {
    const i = seeker(k); if (i < 0) return false;
    const c = R.seats[i], w = c.want.find(w => w.k == k && !w.ok), slot = w.el, K = KIND[c.kind]; w.ok = true; slot.classList.add('ok');
    fly(Art.food[k](), 'fly', at(from), at(slot), 260); Sound.fx('coin');
    const mul = (R.fever ? 1.5 : 1) * (R.truck > 0 ? 1.5 : 1) * (c.boss ? 1.5 : 1) * (K?.pay || 1);
    const v = Math.round(FOOD[k].p * (1 + S.up.price * .05) * mul); c.sum += v; c.t = Math.min(c.max, c.t + (c.boss ? 1 : 3));
    R.combo = R.comboT > 0 ? R.combo + 1 : 1; R.comboT = 4.5; R.best = Math.max(R.best, R.combo); gauge(R.combo > 2 ? .07 : .05);
    const bonus = R.combo > 2 ? Math.min(10, (R.combo - 2) * 2) : 0; R.coins += v + bonus;
    if (bonus) { const e = $('#combo'); e.textContent = `${tr('คอมโบ', 'Combo')} x${R.combo}  +${bonus}`; e.animate([{ opacity: 1, transform: 'scale(1.35)' }, { opacity: 1, transform: 'scale(1)', offset: .25 }, { opacity: 1, offset: .75 }, { opacity: 0 }], 1100); }
    const [x, y] = at(slot);
    if (c.want.every(w => w.ok)) {
      let tip = Math.round(c.sum * .3 * c.t / c.max * (K?.tip || 1)); if (c.g && ++c.g.ok == c.g.n) { tip += c.g.n * 15; banner([`ทัวร์อิ่มทั้งกรุ๊ป! โบนัส +${c.g.n * 15}`, `The whole tour is happy! +${c.g.n * 15}`]); }
      R.coins += tip; R.served++; c.el.dataset.m = 0; c.el.classList.remove('yum'); void c.el.offsetWidth; c.el.classList.add('yum'); Sound.fx('done'); pop(tr(pick(R.L.place.say), pick(YUM)), x, y - 26); pop('+' + (v + tip), x, y + 22);
      c.boss ? bossDone(c, true) : leave(i, 'outl');
    } else pop('+' + v, x, y);
    return true;
  }

  /* ---------- การแตะ ---------- */
  const nope = (el, msg) => { Sound.fx('no'); el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); if (msg) say(msg); };
  let tipT; const say = m => { $('#tip').textContent = m; clearTimeout(tipT); tipT = setTimeout(() => { const e = $('#tip'); if (e) e.textContent = ''; }, 1500); };
  const NOONE = ['ยังไม่มีใครสั่ง', 'Nobody ordered this yet'];
  function tap(el) {
    if (!R || R.paused || R.over) return; R.idle = 0; const d = el.dataset; if (el.id == 'bFever') return fever();
    if (d.raw) { const i = R.grill.indexOf(null); if (i < 0) return nope(el, tr('เตาเต็มแล้ว', 'The grill is full')); R.grill[i] = { k: d.raw, t: 0, st: 'raw' }; drawG(i); Sound.fx('sizzle'); }
    else if (d.g) {
      const i = +d.g, g = R.grill[i]; if (R.cat?.i == i) return shoo(el); if (!g) return say(tr('แตะของสดเพื่อย่าง', 'Tap raw food to grill it'));
      if (g.st == 'raw') { if (!(R.rain > 0)) return nope(el, tr('ยังไม่สุก', 'Not cooked yet')); g.t += .6; Sound.fx('sizzle'); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); return; }
      if (g.st == 'burnt') { R.grill[i] = null; Sound.fx('tap'); }
      else if (serve(g.k, el)) R.grill[i] = null;
      else { const t = R.tray.indexOf(null); if (t < 0) return nope(el, tr('ถาดพักเต็มแล้ว', 'The trays are full')); R.tray[t] = g.k; R.grill[i] = null; drawT(t); Sound.fx('tap'); }
      drawG(i);
    } else if (d.t) { const i = +d.t, k = R.tray[i]; if (!k) return say(tr('พักของย่างสุกไว้ที่นี่ ไม่ไหม้', 'Keep cooked food here so it won’t burn')); if (serve(k, el)) { R.tray[i] = null; drawT(i); } else nope(el, N(NOONE)); }
    else if (d.s) {
      const k = d.s, s = R.st[k];
      if (!s) return serve(k, el) || nope(el, N(NOONE));
      if (k == 'tam') {
        if (s.n) { if (serve(k, el)) s.n = 0; else return nope(el, N(NOONE)); }
        else { s.hit++; s.on = true; Sound.fx('pound'); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); setBar(el.m, s.hit / tapHits()); if (s.hit >= tapHits()) { s.n = 1; s.hit = 0; s.on = false; setBar(el.m, 0); Sound.fx('ready'); } }
      } else if (s.n) { if (serve(k, el)) s.n--; else return nope(el, N(NOONE)); }
      else if (FOOD[k].cook) { if (s.on) return nope(el, tr('รอสักครู่', 'Almost ready')); s.on = true; s.t = 0; Sound.fx('sizzle'); }
      else return nope(el, tr('กำลังทำอยู่', 'Still making it'));
      sync(k);
    }
  }
  const drawG = i => { const e = R.ge[i], g = R.grill[i]; e.classList.toggle('ok', g?.st == 'ok'); e.classList.toggle('burnt', g?.st == 'burnt'); e.classList.toggle('busy', !!g && g.st != 'burnt'); e.classList.toggle('catty', R.cat?.i == i); e.f.innerHTML = (g ? Art.grill(g.k, g.st) : '') + (R.cat?.i == i ? Art.pic('cat', 'cat') : ''); };
  function shoo(el) { const i = R.cat.i; R.cat = null; R.coins += 10; drawG(i); Sound.fx('meow'); const [x, y] = at(el); pop('+10', x, y); }
  const drawT = i => { const e = R.te[i], k = R.tray[i]; e.classList.toggle('has', !!k); e.innerHTML = k ? Art.food[k]() : `<span ${both(TRAY)}</span>`; };

  // ปุ่มที่ควรแตะต่อไป ใช้ทำคำใบ้ในด่านแรกๆ
  function advice() {
    if (R.cat) return R.ge[R.cat.i]; if (R.gauge == 1 && !R.fever && R.seats.some(c => c && !c.gone)) return $('#bFever');
    const need = {}; R.seats.filter(c => c && !c.gone).sort((a, b) => a.t - b.t).forEach(c => c.want.forEach(w => { if (!w.ok) need[w.k] = (need[w.k] || 0) + 1; }));
    for (const k in need) {
      let i = R.tray.indexOf(k); if (i >= 0) return R.te[i];
      if (FOOD[k].grill) { i = R.grill.findIndex(g => g?.k == k && g.st == 'ok'); if (i >= 0) return R.ge[i]; }
      else if (!R.st[k] || R.st[k].n) return R.el[k];
    }
    let i = R.grill.findIndex(g => g?.st == 'burnt'); if (i >= 0) return R.ge[i];
    i = R.grill.findIndex(g => g?.st == 'ok' && g.t > grillT(g.k) + HOLD * .5); if (i >= 0 && R.tray.includes(null)) return R.ge[i];
    for (const k in need) {
      if (FOOD[k].grill) { if (R.grill.filter(g => g?.k == k).length < need[k] && R.grill.includes(null)) return $(`[data-raw="${k}"]`); }
      else if (k == 'tam' || FOOD[k].cook && !R.st[k].on) return R.el[k];
    }
    return null;
  }

  /* ---------- เดินเวลา ---------- */
  function events(dt) {
    if (R.ev.length && R.t <= R.ev[0].at && R.t > 6) {
      const k = R.ev[0].k, i = k == 'cat' ? R.grill.findIndex(g => g && g.st != 'burnt') : 0;
      if (i >= 0 && !R.fever) {
        R.ev.shift(); banner(EVENT[k].msg);
        if (k == 'cat') { R.cat = { i, t: 3.4 }; drawG(i); Sound.fx('meow'); }
        else if (k == 'rain') { R.rain = 12; $('#play').classList.add('rainy'); Sound.fx('rain'); }
        else { R.truck = 12; R.wait = Math.min(R.wait, .8); $('#truck').innerHTML = Art.pic('truck'); Sound.fx('horn'); Sound.rate(1.12); }
      }
    }
    if (R.cat && (R.cat.t -= dt) <= 0) { const i = R.cat.i; R.cat = null; R.grill[i] = null; drawG(i); Sound.fx('meow'); say(tr('แมวคาบไปแล้ว!', 'The cat got it!')); }
    if (R.rain > 0 && (R.rain -= dt) <= 0) $('#play').classList.remove('rainy');
    if (R.truck > 0 && (R.truck -= dt) <= 0) { $('#truck').innerHTML = ''; if (!R.fever) Sound.rate(1); }
  }
  function tick(dt) {
    if (!R || R.paused || R.over) return;
    const B = R.L.boss, hot = R.fever > 0;
    if (!B) R.t -= dt; R.idle += dt; if (R.comboT > 0) R.comboT -= dt;
    if (hot) { R.fever -= dt; if (R.fever <= 0) cool(); else gauge(); }
    const open = B ? R.wave < R.L.waves && R.lives > 0 : R.t > 0; R.wait -= dt;
    events(dt);
    if (open && R.wait <= 0) { const f = R.seats.map((c, i) => c || B && !i ? -1 : i).filter(i => i >= 0); if (f.length) { arrive(pick(f)); R.wait = R.L.gap * (.75 + Math.random() * .5) * (!B && f.length == R.L.seats ? .6 : 1) * (R.truck > 0 ? .5 : 1); } }
    R.seats.forEach((c, i) => {
      if (!c) return;
      if (c.boss && c.gone) { c.next -= dt; if (c.next <= 0) { if (!open) finish(); else ask(c, ...wave()); } return; }
      if (c.gone) return; if (!hot) c.t -= dt; const v = c.t / c.max; c.bar.style.transform = `scaleY(${clamp(v, 0, 1)})`; c.bar.style.background = v > .5 ? '#6cc22f' : v > .25 ? '#ffb52e' : '#e8321c';
      const m = v > .5 ? 0 : v > .25 ? 1 : 2; if (c.el.dataset.m != m) c.el.dataset.m = m;
      if (c.t <= 0) { R.combo = 0; if (c.boss) return bossDone(c, false); R.lost++; Sound.fx('angry'); leave(i, 'out'); }
    });
    if (R.over) return;
    R.grill.forEach((g, i) => {
      if (!g || g.st == 'burnt' || R.cat?.i == i) return; const T = grillT(g.k); g.t += g.st == 'raw' && R.rain > 0 ? dt * .5 : dt;
      if (g.st == 'raw') { if (hot) g.t = Math.max(g.t, T); setBar(R.ge[i].m, g.t / T); if (g.t >= T) { g.t = T; g.st = 'ok'; drawG(i); Sound.fx('ready'); } }
      else { if (hot) g.t = T; setBar(R.ge[i].m, 1 - (g.t - T) / HOLD); if (g.t > T + HOLD) { g.st = 'burnt'; R.burnt++; drawG(i); Sound.fx('burn'); } }
    });
    for (const k in R.st) {
      const s = R.st[k], f = FOOD[k]; if (k == 'tam') continue;
      if (f.cook && s.on) { s.t += hot ? 99 : dt; setBar(R.el[k].m, s.t / cookT(k)); if (s.t >= cookT(k)) { s.on = false; s.n = k == 'tom' ? 2 : 1; sync(k); Sound.fx('ready'); } }
      else if (f.auto) { const on = s.n < autoCap(); if (on != s.on) { s.on = on; s.t = 0; sync(k); } if (on) { s.t += hot ? 99 : dt; setBar(R.el[k].m, s.t / autoT(k)); if (s.t >= autoT(k)) { s.t = 0; s.n++; sync(k); } } }
    }
    const h = R.L.n == 1 || R.L.n < 4 && R.idle > 3 || R.idle > 7 ? advice() : null; if (h != R.hint) { R.hint?.classList.remove('hint'); h?.classList.add('hint'); R.hint = h; }
    hud();
    if (!B && !open && R.seats.every(c => !c)) finish();
  }
  function finish() {
    if (R.fever) cool(); R.over = true; $('#play').classList.remove('rainy'); Sound.rate(1);
    const { L } = R, B = L.boss, n = L.n, s = B ? R.wave >= L.waves ? R.lives : 0 : L.goals.filter(g => R.coins >= g).length, first = !S.stars[n], prize = B && s && first ? L.prize : 0, coins = R.coins + prize;
    S.coins += coins; S.stars[n] = Math.max(S.stars[n] || 0, s); if (s && n == S.lv) S.lv++; save();
    Sound.duck(1); setTimeout(() => Sound.duck(0), 2200); Sound.fx(s ? 'win' : 'lose');
    const nl = level(n + 1), moved = s && first && B, R0 = R;
    R.end = () => modal(() => {
      const up = Object.keys(UPS).some(k => S.up[k] < UPS[k].max && S.coins >= cost(k)), line = (a, b) => `<span>${a}</span><b>${b}</b>`;
      const head = B ? s ? tr('ชนะบอสแล้ว!', 'Boss beaten!') : tr('บอสยังไม่ประทับใจ', 'The boss walked out') : s ? tr(['', 'ผ่านด่าน!', 'เก่งมาก!', 'แซ่บสุดๆ!'][s], ['', 'Level clear!', 'Great job!', 'Super zaab!'][s]) : tr('อีกนิดเดียว', 'So close');
      const fail = B ? tr('อัปเกรดครัวแล้วเก็บเกจแซ่บเวอร์ไว้ใช้ตอนชุดใหญ่', 'Upgrade your kitchen, and save the Zaab gauge for the big orders') : tr(`ต้องได้ ${money(L.goals[0])} เหรียญ ลองอัปเกรดครัวแล้วเปิดร้านใหม่`, `You need ${money(L.goals[0])} coins. Upgrade your kitchen and try again.`);
      return `${B ? `<div class="bossend">${Art.pic(B + (s ? '-0' : '-2'))}</div>` : ''}<h2>${head}</h2><div class="stars">${starRow(s)}</div>${s ? '' : `<p>${fail}</p>`}${moved ? `<div class="hero">${Art.thumb(nl.place.k)}</div><p>${tr('ร้านต่อไป', 'Next stop')}: <b>${N(nl.place.n)}</b></p>` : ''}<div class="sum">${line(tr('รายได้', 'Earned'), money(R0.coins))}${prize ? line(tr('รางวัลชนะบอส', 'Boss prize'), '+' + money(prize)) : ''}${line(tr('ลูกค้าอิ่มอร่อย', 'Happy customers'), R0.served)}${R0.lost ? line(tr('ลูกค้ารอไม่ไหว', 'Gave up waiting'), R0.lost) : ''}${line(tr('คอมโบสูงสุด', 'Best combo'), 'x' + R0.best)}${line(tr('เหรียญสะสม', 'Total coins'), money(S.coins))}</div><div class="row"><button class="big" data-do="brief" data-n="${s ? n + 1 : n}">${s ? nl.boss ? tr('ไปเจอบอส', 'Meet the boss') : tr('ด่านต่อไป', 'Next level') : tr('ลองอีกครั้ง', 'Try again')}</button><button class="big alt" data-do="shop2">${up ? tr('อัปเกรดได้แล้ว', 'Upgrade ready') : tr('อัปเกรดครัว', 'Upgrades')}</button><button class="big alt" data-do="map">${tr('เลือกด่าน', 'Levels')}</button></div>`;
    });
    R.end();
  }
  function pause() {
    if (!R || R.over || R.paused) return; R.paused = true; Sound.duck(1); const n = R.L.n;
    modal(() => `<h2>${tr('พักก่อน', 'Paused')}</h2>${setRow()}<div class="row"><button class="big" data-do="resume">${tr('เล่นต่อ', 'Resume')}</button></div><div class="row"><button class="big alt" data-do="brief" data-n="${n}">${tr('เริ่มด่านใหม่', 'Restart')}</button><button class="big alt" data-do="map">${tr('เลือกด่าน', 'Levels')}</button></div>`); paint();
  }

  /* ---------- เชื่อมปุ่ม ---------- */
  const DO = {
    go: n => start(n), map: goMap, brief: n => { R = null; brief(n); }, resume: () => { close(); R.paused = false; Sound.duck(0); },
    close: () => { close(); paint(); }, shopback: () => shopBack(), shop2: () => { const r = R; shop(() => r.end()); }
  };
  addEventListener('click', e => {
    Sound.unlock(); const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
    if (b.closest('#kitchen,#feverbar')) { if (e.detail == 0) tap(b); return; }
    if (d.do) { Sound.fx('tap'); DO[d.do](+d.n); }
    else if (d.buy) { const k = d.buy, c = cost(k); if (S.coins >= c && S.up[k] < UPS[k].max) { S.coins -= c; S.up[k]++; save(); Sound.fx('buy'); shop(shopBack); } }
    else if (d.lang) { S.lang = d.lang; save(); Sound.fx('tap'); setLang(); }
    else if (d.r) { round += +d.r; map(); }
    else if (b.classList.contains('node')) brief(+d.n);
    else if (b.classList.contains('tMusic')) { S.music = !S.music; Sound.set('music', S.music); save(); paint(); }
    else if (b.classList.contains('tFx')) { S.fx = !S.fx; Sound.set('fx', S.fx); save(); paint(); Sound.fx('tap'); }
    else if (b.id == 'bStart') { Sound.song('isan'); Sound.fx('done'); goMap(); if (S.lv == 1 && !S.stars[1]) brief(1); }
    else if (b.id == 'bSet') { Sound.fx('tap'); settings(); paint(); }
    else if (b.id == 'bShop') { Sound.fx('tap'); shop(); }
    else if (b.id == 'bPause') pause();
  });
  $('#play').addEventListener('pointerdown', e => { const b = e.target.closest('#kitchen button,#bFever'); if (b) tap(b); });
  addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => { if (e.key == 'Escape') R?.paused ? DO.resume() : pause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); Sound.sleep(document.hidden); });

  function boot(d) {
    if (d && d.rev > S.rev) S = clean(d);
    Sound.on.music = S.music; Sound.on.fx = S.fx;
    $('#titlePic').innerHTML = Art.scene('arun'); $('#titleCrowd').innerHTML = [12, 1, 14, 3, 13].map(i => Art.person(i)).join('');
    $('#bPause').innerHTML = I.pause; $('#bShop').innerHTML = I.shop; $('#bSet').innerHTML = I.gear; setLang();
    Art.preload(); let last = 0; const loop = t => { tick(Math.min(.1, (t - last) / 1000)); last = t; requestAnimationFrame(loop); }; if (!window.__manual) requestAnimationFrame(loop);
    if (window.claude?.use) connect();
  }
  const hot = window.claude?.hot; hot?.snapshot?.(() => S); hot?.ready ? hot.ready(boot) : boot(hot?.data);
  return { get S() { return S; }, get R() { return R; }, start, tick, tap, advice, level, UPS, cost, goMap, brief, shop, settings, pause, FOOD, PLACES, EVENT, KIND };
})();
