// Data kosakata (Arab, Indonesia, emoji)
const SHELVES=[
 {id:"milk",ar:"حَلِيبٌ",id_:"Susu",x:22,y:42,items:[["حَلِيبٌ","Susu","🥛"],["عَصِيرٌ","Jus","🧃"],["زُبْدَةٌ","Mentega","🧈"]]},
 {id:"fruit",ar:"فَوَاكِهُ",id_:"Buah",x:50,y:42,items:[["تُفَّاحٌ","Apel","🍎"],["مَوْزٌ","Pisang","🍌"],["بُرْتُقَالٌ","Jeruk","🍊"]]},
 {id:"bread",ar:"خُبْزٌ",id_:"Roti",x:36,y:72,items:[["خُبْزٌ","Roti","🍞"],["كُرُوَاسَان","Croissant","🥐"],["بَيْضٌ","Telur","🥚"]]}
];
const ALL=SHELVES.flatMap(s=>s.items);
const DIALOG=[
 ["s","السَّلَامُ عَلَيْكُمْ، تَفَضَّلْ، مَاذَا تُرِيدُ؟","Silakan, apa yang kamu inginkan?"],
 ["b","أُرِيدُ تُفَّاحًا مِنْ فَضْلِكَ.","Saya mau apel, tolong."],
 ["s","كَمْ تُرِيدُ؟","Berapa banyak yang kamu mau?"],
 ["b","كِيلُو وَاحِدٌ، كَمِ الثَّمَنُ؟","Satu kilo. Berapa harganya?"],
 ["s","خَمْسَةُ رِيَالَاتٍ.","Lima riyal."],
 ["b","شُكْرًا جَزِيلًا.","Terima kasih banyak."]
];
const $=s=>document.querySelector(s);
let stars=0,cart=[],pos={x:12,y:85},target=null,near=null;

// Karakter 2D (SVG)
const CHAR=`<svg viewBox="0 0 56 84" xmlns="http://www.w3.org/2000/svg">
<ellipse cx="28" cy="82" rx="18" ry="3" fill="#0003"/>
<rect x="16" y="60" width="9" height="20" rx="4" fill="#243b6b"/><rect x="31" y="60" width="9" height="20" rx="4" fill="#243b6b"/>
<rect x="12" y="32" width="32" height="32" rx="10" fill="#e0a82e"/>
<rect x="6" y="34" width="9" height="24" rx="4" fill="#e0a82e"/><rect x="41" y="34" width="9" height="24" rx="4" fill="#e0a82e"/>
<circle cx="28" cy="20" r="15" fill="#f1c9a5"/>
<path d="M12 18a16 14 0 0 1 32 0v-4a16 14 0 0 0-32 0z" fill="#fff"/><path d="M11 20a17 15 0 0 1 34 0l-4-2a13 11 0 0 0-26 0z" fill="#fff"/>
<rect x="11" y="9" width="34" height="8" rx="4" fill="#fff"/><rect x="11" y="15" width="34" height="3" fill="#174b3d"/>
<circle cx="22" cy="23" r="2" fill="#222"/><circle cx="34" cy="23" r="2" fill="#222"/>
<path d="M23 30q5 4 10 0" stroke="#222" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>`;
$("#sprite").innerHTML=CHAR; $("#heroChar").innerHTML=CHAR;

// Rak
const store=$("#store"),player=$("#player"),bubble=$("#bubble");
SHELVES.forEach(s=>{const d=document.createElement("div");d.className="shelf";d.id="sh-"+s.id;
 d.style.left=s.x+"%";d.style.top=s.y+"%";
 d.innerHTML=`<b lang="ar">${s.ar}</b><small>${s.id_}</small><br><i>${s.items.map(i=>i[2]).join("")}</i>`;
 $("#shelves").append(d)});

function say(t,ms=2200){bubble.textContent=t;bubble.classList.add("on");clearTimeout(say.t);say.t=setTimeout(()=>bubble.classList.remove("on"),ms)}
function speak(t){try{const u=new SpeechSynthesisUtterance(t);u.lang="ar-SA";u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function addStar(n=1){stars+=n;$("#stars").textContent=stars}

function render(){
 player.style.left=pos.x+"%";player.style.top=pos.y+"%";
 let best=null,bd=1e9;
 SHELVES.forEach(s=>{const w=store.clientWidth/store.clientHeight;
  const d=Math.hypot((s.x-pos.x)*w,(s.y+8-pos.y)*1);if(d<bd){bd=d;best=s}});
 const n=bd<26?best:null;
 if(n!==near){near=n;SHELVES.forEach(s=>$("#sh-"+s.id).classList.toggle("near",s===n));
  if(n){say("أَهْلًا! "+n.ar);speak(n.ar)}showShelf()}
}
function showShelf(){
 const p=$("#shelfPanel");
 if(!near){p.innerHTML="<h3>🛍️ Rak</h3><p>Dekati rak untuk melihat produk.</p>";return}
 p.innerHTML=`<h3>🛍️ Rak ${near.id_}</h3>`+near.items.map((i,k)=>
  `<div class="prod"><span>${i[2]} <b lang="ar">${i[0]}</b> · ${i[1]}</span><button data-k="${k}" aria-label="Tambah ${i[1]}">+</button></div>`).join("");
 p.querySelectorAll("button").forEach(b=>b.onclick=()=>addCart(near.items[b.dataset.k]));
}
function addCart(i){cart.push(i);drawCart();speak(i[0]);say(i[2]+" "+i[0]);checkMission()}
function drawCart(){
 $("#cartCount").textContent=cart.length+" produk";
 $("#cart").innerHTML=cart.length?cart.map(i=>`<li>${i[2]} <span lang="ar">${i[0]}</span> · ${i[1]}</li>`).join(""):"<li>Keranjangmu masih kosong.</li>";
}
$("#clearCart").onclick=()=>{cart=[];drawCart();checkMission()};

// Gerak: klik, keyboard, tombol
store.addEventListener("click",e=>{const r=store.getBoundingClientRect();
 target={x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100};store.focus()});
const keys={};
addEventListener("keydown",e=>{const k=e.key.toLowerCase();
 if("wasd".includes(k)&&k.length===1||k.startsWith("arrow")){keys[k]=1;target=null;e.preventDefault()}});
addEventListener("keyup",e=>delete keys[e.key.toLowerCase()]);
document.querySelectorAll(".dpad button").forEach(b=>{const m={up:"w",down:"s",left:"a",right:"d"}[b.dataset.d];
 const on=e=>{keys[m]=1;target=null;e.preventDefault()},off=()=>delete keys[m];
 b.addEventListener("pointerdown",on);["pointerup","pointerleave"].forEach(ev=>b.addEventListener(ev,off))});
function loop(){
 let dx=0,dy=0;const sp=.5;
 if(keys.a||keys.arrowleft)dx-=sp;if(keys.d||keys.arrowright)dx+=sp;
 if(keys.w||keys.arrowup)dy-=sp*1.3;if(keys.s||keys.arrowdown)dy+=sp*1.3;
 if(target){const vx=target.x-pos.x,vy=target.y-pos.y,L=Math.hypot(vx,vy);
  if(L<1)target=null;else{dx=vx/L*sp;dy=vy/L*sp*1.3}}
 if(dx||dy){pos.x=Math.min(96,Math.max(4,pos.x+dx));pos.y=Math.min(95,Math.max(22,pos.y+dy));
  if(dx)player.classList.toggle("flip",dx<0);player.classList.add("walk");render()}
 else player.classList.remove("walk");
 requestAnimationFrame(loop)}
render();drawCart();loop();say("أَهْلًا! Ayo mulai belanja!",3000);

// Misi
let mission=[];
function newMission(){mission=[...ALL].sort(()=>Math.random()-.5).slice(0,3);cart=[];drawCart();drawMission()}
function drawMission(){
 $("#missionText").textContent="Temukan dan masukkan produk ini ke keranjang:";
 $("#missionList").innerHTML=mission.map(i=>{const ok=cart.some(c=>c[0]===i[0]);
  return `<li class="${ok?"done":""}">${i[2]} <b lang="ar">${i[0]}</b> — ${i[1]} ${ok?"✅":""}</li>`}).join("")}
let rewarded=false;
function checkMission(){drawMission();
 const all=mission.every(i=>cart.some(c=>c[0]===i[0]));
 if(all&&!rewarded){rewarded=true;addStar(10);say("أَحْسَنْتَ! +10 ⭐",3000)}if(!all)rewarded=false}
$("#newMission").onclick=()=>{rewarded=false;newMission()};
newMission();

// Dialog
let di=0;
function drawDialog(){
 $("#dialogBox").innerHTML=DIALOG.slice(0,di+1).map(d=>
  `<p class="${d[0]}"><b>${d[0]=="s"?"Penjual":"Pembeli"}</b><span lang="ar" dir="rtl">${d[1]}</span>${d[2]}</p>`).join("")}
$("#nextDialog").onclick=()=>{di=(di+1)%DIALOG.length;drawDialog();speak(DIALOG[di][1])};
$("#speakDialog").onclick=()=>speak(DIALOG[di][1]);
drawDialog();

// Latihan
function quiz(){
 const a=ALL[Math.floor(Math.random()*ALL.length)];
 const opts=[a,...ALL.filter(x=>x!==a).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
 $("#quiz").innerHTML=`<p>Apa arti kata ini?</p><div class="q-ar" lang="ar">${a[0]}</div>
 <button class="btn ghost" id="say">🔊 Dengarkan</button><div class="opts">${opts.map((o,k)=>`<button data-k="${k}">${o[2]} ${o[1]}</button>`).join("")}</div>`;
 $("#say").onclick=()=>speak(a[0]);speak(a[0]);
 document.querySelectorAll("#quiz .opts button").forEach(b=>b.onclick=()=>{
  const ok=opts[b.dataset.k]===a;b.classList.add(ok?"ok":"no");
  if(ok){addStar(2);setTimeout(quiz,900)}})
}
quiz();
