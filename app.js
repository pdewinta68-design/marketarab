const $=id=>document.getElementById(id);
const P=[["🍎","تُفَّاحٌ","apel",5],["🍌","مَوْزٌ","pisang",4],["🥛","حَلِيبٌ","susu",7],["🍞","خُبْزٌ","roti",3],["🥚","بَيْضٌ","telur",10],["🍚","أَرُزٌّ","beras",12],["🐟","سَمَكٌ","ikan",20],["🍗","دَجَاجٌ","ayam",25],["💧","مَاءٌ","air",2],["🧃","عَصِيرٌ","jus",6],["🧀","جُبْنٌ","keju",9],["🍅","طَمَاطِمُ","tomat",5]].map((a,i)=>({i,e:a[0],ar:a[1],id:a[2],p:a[3]}));
let cart={},coins=100,stars=0,paid=0,mission=[],cur=null,sw=null;
const strip=s=>s.replace(/[\u064B-\u0652\u0670\u0640]/g,"").trim();
const sh=a=>[...a].sort(()=>Math.random()-.5);
function speak(t){try{const u=new SpeechSynthesisUtterance(t);u.lang="ar-SA";u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function hud(){$("coins").textContent=coins;$("stars").textContent=stars}
const V=[["home","🏠 Beranda"],["shop","🏪 Pasar"],["mission","📝 Misi"],["cashier","💵 Kasir"],["talk","💬 Dialog"],["practice","🎧 Latihan"]];
$("nav").innerHTML=V.map(v=>`<button data-v="${v[0]}" onclick="go('${v[0]}')">${v[1]}</button>`).join("");
function go(v){document.querySelectorAll(".view").forEach(e=>e.classList.toggle("on",e.id==v));document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.v==v));
 if(v=="cashier")renderBill();if(v=="talk")scene(0);if(v=="practice"){listen(1);nextSW()}if(v=="mission"&&!mission.length)newMission();scrollTo(0,0)}
$("chars").innerHTML=["🧒","👧","🧕","👦"].map((c,i)=>`<button class="${i?"":"on"}" onclick="pick(this,'${c}')">${c}</button>`).join("");
function pick(b,c){document.querySelectorAll("#chars button").forEach(x=>x.classList.remove("on"));b.classList.add("on");$("avatar").textContent=c;speak("أَهْلًا وَسَهْلًا")}
$("grid").innerHTML=P.map(p=>`<button class="prod" onclick="add(${p.i})"><div class="e">${p.e}</div><span class="ar">${p.ar}</span><small>${p.id}</small><span class="price">${p.p} ريال</span></button>`).join("");
function add(i){cart[i]=(cart[i]||0)+1;speak(P[i].ar);renderCart()}
function chg(i,d){cart[i]=(cart[i]||0)+d;if(cart[i]<=0)delete cart[i];renderCart()}
const total=()=>Object.entries(cart).reduce((s,[i,q])=>s+P[i].p*q,0);
function renderCart(){const k=Object.keys(cart);$("cart").innerHTML=(k.length?k.map(i=>`<div class="row"><span>${P[i].e} <span class="ar">${P[i].ar}</span> ×${cart[i]}</span><span><button onclick="chg(${i},-1)">−</button><button onclick="chg(${i},1)">+</button></span></div>`).join(""):"<p class='hint'>Keranjang kosong</p>")+`<p><b>Total: ${total()} ريال</b></p>`}
renderCart();
function newMission(){mission=sh(P).slice(0,3).map(p=>({p,q:1+Math.floor(Math.random()*3)}));$("mmsg").textContent="";$("mlist").innerHTML="<p>Belilah barang berikut:</p>"+mission.map(m=>`<div class="bubble"><span class="ar">${m.p.e} أُرِيدُ ${m.q} × ${m.p.ar}</span><small>${m.q} ${m.p.id}</small></div>`).join("")}
function checkMission(){const ok=mission.every(m=>cart[m.p.i]==m.q)&&Object.keys(cart).length==mission.length;
 $("mmsg").innerHTML=ok?'<span class="ok">أَحْسَنْتَ! Benar semua! +3 ⭐</span>':'<span class="no">Belum tepat. Cek jenis &amp; jumlah barang di keranjang.</span>';if(ok){stars+=3;hud();speak("أَحْسَنْتَ")}}
function renderBill(){const k=Object.keys(cart);paid=0;$("paid").textContent=0;$("pmsg").textContent="";
 $("bill").innerHTML=k.length?k.map(i=>`<div class="row"><span>${P[i].e} ${P[i].ar} ×${cart[i]}</span><span>${P[i].p*cart[i]}</span></div>`).join("")+`<h3>Total: ${total()} ريال</h3>`:"<p>Keranjang kosong. Belanja dulu di Pasar 🏪</p>";
 $("bills").innerHTML=[1,5,10,20,50,100].map(v=>`<button onclick="paid+=${v};$('paid').textContent=paid">${v}</button>`).join("")}
function pay(){const t=total();if(!t){$("pmsg").textContent="Keranjang kosong.";return}
 if(paid<t){$("pmsg").innerHTML=`<span class="no">Uang kurang ${t-paid} ريال. (لَا يَكْفِي)</span>`;return}
 const c=paid-t;if(+$("chg").value!==c){$("pmsg").innerHTML=`<span class="no">Kembalian belum tepat. Coba hitung lagi: ${paid} − ${t}</span>`;return}
 if(coins<t){$("pmsg").textContent="Saldo simulasi tidak cukup.";return}
 coins-=t;stars+=2;hud();cart={};renderCart();$("chg").value="";$("pmsg").innerHTML='<span class="ok">شُكْرًا! Transaksi berhasil +2 ⭐</span>';speak("شُكْرًا جَزِيلًا")}
const S=[{s:"أَهْلًا وَسَهْلًا! مَاذَا تُرِيدُ؟",t:"Selamat datang! Kamu mau apa?",o:[["أُرِيدُ حَلِيبًا مِنْ فَضْلِكَ",1],["مَعَ السَّلَامَةِ",0],["أَنَا طَالِبٌ",0]]},
{s:"تَفَضَّلْ. هَذَا لَذِيذٌ!",t:"Silakan. Ini enak!",o:[["كَمْ ثَمَنُهُ؟",1],["أَيْنَ المَدْرَسَةُ؟",0],["صَبَاحُ الخَيْرِ",0]]},
{s:"ثَمَنُهُ سَبْعَةُ رِيَالَاتٍ.",t:"Harganya tujuh riyal.",o:[["غَالٍ! هَلْ يُمْكِنُ التَّخْفِيضُ؟",1],["أَنَا جَائِعٌ",0],["هَذَا قَلَمٌ",0]]},
{s:"حَسَنًا، سِتَّةُ رِيَالَاتٍ فَقَطْ.",t:"Baik, enam riyal saja.",o:[["اِتَّفَقْنَا، شُكْرًا!",1],["لَا أَفْهَمُ",0],["إِلَى اللِّقَاءِ",0]]}];
function scene(n){if(n>=S.length){$("scene").innerHTML='<p class="ok">أَحْسَنْتَ! Dialog selesai +2 ⭐</p><button class="btn" onclick="stars+=2;hud();scene(0)">Ulangi</button>';return}
 const d=S[n];$("scene").innerHTML=`<div class="bubble">🧑‍🍳 <span class="ar">${d.s}</span><small>${d.t}</small> <button class="btn s" onclick="speak('${d.s}')">🔊</button></div>`+sh(d.o).map(o=>`<button class="opt" onclick="ans(${n},${o[1]},this)">${o[0]}</button>`).join("");speak(d.s)}
function ans(n,ok,b){if(ok){speak(b.textContent);scene(n+1)}else{b.style.background="#ffd3d3";b.textContent+="  ✗"}}
function listen(silent){cur=P[Math.floor(Math.random()*P.length)];const o=sh([cur,...sh(P.filter(p=>p!=cur)).slice(0,3)]);
 $("lmsg").textContent="";$("opts").innerHTML=o.map(p=>`<button onclick="chk(${p.i})">${p.e}</button>`).join("");if(!silent)speak(cur.ar)}
function chk(i){if(i==cur.i){$("lmsg").innerHTML='<span class="ok">صَحِيحٌ! +1 ⭐</span>';stars++;hud();setTimeout(()=>listen(),900)}else $("lmsg").innerHTML='<span class="no">خَطَأٌ، اسْتَمِعْ مَرَّةً أُخْرَى</span>'}
$("opts").addEventListener("click",()=>{});
const _l=listen;listen=function(s){if(s===1){_l(1);return}_l(s)};
function nextSW(){sw=P[Math.floor(Math.random()*P.length)];$("sw").textContent=sw.e+" "+sw.ar;$("smsg").textContent=""}
function speakWord(){speak(sw.ar)}
function mic(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!R){$("smsg").innerHTML='Browser tidak mendukung mikrofon. Ucapkan sendiri lalu <button class="btn s" onclick="stars++;hud()">Saya sudah bisa +1⭐</button>';return}
 const r=new R();r.lang="ar-SA";$("smsg").textContent="🎙️ Mendengarkan...";
 r.onresult=e=>{const t=e.results[0][0].transcript;const ok=strip(t).includes(strip(sw.ar));$("smsg").innerHTML=ok?`<span class="ok">ممتاز! "${t}" +1 ⭐</span>`:`<span class="no">Terdengar: "${t}". Coba lagi.</span>`;if(ok){stars++;hud()}};
 r.onerror=()=>$("smsg").textContent="Mikrofon tidak tersedia / izin ditolak.";r.start()}
hud();go("home");
