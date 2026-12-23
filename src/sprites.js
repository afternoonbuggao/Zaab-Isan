// วาดสไปรต์ทั้งหมดจาก shapes.js ผ่านฟิลเตอร์สีน้ำ: node sprites.js <playwright> <โฟลเดอร์ png>
const {chromium}=require(process.argv[2]),out=process.argv[3];
(async()=>{const b=await chromium.launch({executablePath:process.env.CH});
const p0=await b.newPage();await p0.goto('file://'+__dirname+'/sheet.html');
const jobs=await p0.evaluate(()=>{const J=[],vb=s=>s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),add=(n,s,h)=>{const v=vb(s);J.push([n,s,Math.round(v[2]/v[3]*h),h])};
for(const k in Art.food)add('food-'+k,Art.food[k](),200);for(const k of['chicken','moo','sausage','fish'])for(const s of['raw','ok','burnt'])add(`grill-${k}-${s}`,Art.grill(k,s),200);
const m=Art.tool.mortar().split('</svg>');add('mortar',m[0]+'</svg>',300);add('pestle',m[1]+'</svg>',300);for(const k of['wok','pot','teaM','iceM'])add(k,Art.tool[k](),260);for(const k in Art.upIcon)add('up-'+k,Art.upIcon[k](),170);
Art.people.forEach((p,i)=>{for(const m of[0,1,2])add(`p${i}-${m}`,Art.person(p).replace('<defs>',`<style>.m0,.m1,.m2{display:none}.m${m}{display:inline}</style><defs>`),440)});return J});
await p0.close();let i=0;
await Promise.all([1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:900,height:600}});await p.goto('file://'+__dirname+'/sheet.html');while(i<jobs.length){const [n,s,w,h]=jobs[i++];await p.evaluate(([s,w,h])=>{const o=document.getElementById('o');o.innerHTML=s;const e=o.firstChild;e.setAttribute('width',w);e.setAttribute('height',h);e.style.filter='url(#ink)'},[s,w,h]);await p.screenshot({path:`${out}/${n}.png`,omitBackground:true,clip:{x:0,y:0,width:w,height:h}})}}));
console.log(jobs.length);await b.close()})()
