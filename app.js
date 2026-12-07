const player = document.getElementById("player");
const store = document.getElementById("store");
const speech = document.getElementById("speech");
const guideText = document.getElementById("guideText");
const basketEl = document.getElementById("basket");
const basketCount = document.getElementById("basketCount");
const toastEl = document.getElementById("toast");
const pointsEl = document.getElementById("points");

let x = 48, y = 52, points = 100, basket = [], movingTimer, toastTimer;
const speed = 2.2;
const products = [
  {name:"حَلِيبٌ",meaning:"Susu",emoji:"🥛"},
  {name:"تُفَّاحٌ",meaning:"Apel",emoji:"🍎"},
  {name:"خُبْزٌ",meaning:"Roti",emoji:"🍞"}
];
let activeCharacter = 0;
const characters = [
  {emoji:"🧑🏻‍🎓",name:"Ahmad",skin:"#e9b98f",shirt:"#2e8b68",scarf:"#354d78"},
  {emoji:"👩🏻‍🎓",name:"Aisyah",skin:"#e9b98f",shirt:"#a75c86",scarf:"#7b496d"}
];

function updatePosition(){
  player.style.left = `${x}%`;
  player.style.top = `${y}%`;
}
function showSpeech(message, duration=2600){
  speech.textContent = message;
  speech.hidden = false;
  player.classList.add("greeting");
  clearTimeout(showSpeech.timer);
  showSpeech.timer = setTimeout(()=>player.classList.remove("greeting"),900);
  setTimeout(()=>{ if(speech.textContent===message) speech.textContent=""; },duration);
}
function toast(message){
  toastEl.textContent=message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toastEl.classList.remove("show"),2100);
}
function setWalking(on){
  player.classList.toggle("walking",on);
}
function move(dx,dy){
  x=Math.max(7,Math.min(93,x+dx));
  y=Math.max(18,Math.min(88,y+dy));
  updatePosition();
  setWalking(true);
  clearTimeout(movingTimer);
  movingTimer=setTimeout(()=>setWalking(false),260);
  checkNearby();
}
function checkNearby(){
  const spots=[
    {x:25,y:42,label:"rak susu",arabic:"حَلِيبٌ",product:products[0]},
    {x:78,y:42,label:"rak buah",arabic:"فَوَاكِهُ",product:products[1]},
    {x:46,y:70,label:"rak roti",arabic:"خُبْزٌ",product:products[2]},
    {x:88,y:80,label:"kasir",arabic:"الكَاشِيرُ"}
  ];
  const nearest=spots.map(s=>({...s,d:Math.hypot(x-s.x,y-s.y)})).sort((a,b)=>a.d-b.d)[0];
  if(nearest && nearest.d<13){
    if(nearest.product){
      guideText.textContent=`Kamu berada di dekat ${nearest.label}. Klik rak untuk mempelajari kosakatanya.`;
    }else{
      guideText.textContent="Kamu sudah dekat kasir. Siap melakukan pembayaran?";
    }
  }
}
function addProduct(product){
  if(basket.some(p=>p.name===product.name)){toast("Produk sudah ada di keranjang.");return;}
  basket.push(product); points+=10; pointsEl.textContent=points;
  renderBasket();
  showSpeech(`${product.name} — ${product.meaning}!`);
  toast(`${product.meaning} ditambahkan · +10 poin`);
}
function renderBasket(){
  basketCount.textContent=`${basket.length} produk dipilih`;
  basketEl.innerHTML=basket.length?basket.map(p=>`<div class="basket-item"><span>${p.emoji} ${p.name}</span><b>${p.meaning}</b></div>`).join(""):"<p>Keranjangmu masih kosong.</p>";
}
document.querySelectorAll(".shelf").forEach((shelf,index)=>{
  shelf.addEventListener("click",()=>{
    const targets=[{x:25,y:42},{x:78,y:42},{x:46,y:70}];
    const t=targets[index];
    x=t.x;y=t.y;updatePosition();setWalking(true);
    setTimeout(()=>{setWalking(false);addProduct(products[index]);},550);
  });
});
store.addEventListener("click",e=>{
  if(e.target.closest(".shelf")||e.target.closest(".checkout")||e.target.closest(".entrance"))return;
  const rect=store.getBoundingClientRect();
  x=((e.clientX-rect.left)/rect.width)*100;
  y=((e.clientY-rect.top)/rect.height)*100;
  x=Math.max(7,Math.min(93,x));y=Math.max(18,Math.min(88,y));
  updatePosition();setWalking(true);clearTimeout(movingTimer);movingTimer=setTimeout(()=>setWalking(false),550);
});
document.addEventListener("keydown",e=>{
  const keys={ArrowUp:[0,-speed],w:[0,-speed],W:[0,-speed],ArrowDown:[0,speed],s:[0,speed],S:[0,speed],ArrowLeft:[-speed,0],a:[-speed,0],A:[-speed,0],ArrowRight:[speed,0],d:[speed,0],D:[speed,0]};
  if(keys[e.key]){e.preventDefault();move(...keys[e.key]);}
});
document.querySelectorAll("[data-dir]").forEach(btn=>{
  const dirs={up:[0,-speed],down:[0,speed],left:[-speed,0],right:[speed,0]};
  const start=()=>{move(...dirs[btn.dataset.dir]);};
  btn.addEventListener("click",start);
  btn.addEventListener("touchstart",e=>{e.preventDefault();start();},{passive:false});
});
document.getElementById("clearBasket").addEventListener("click",()=>{basket=[];renderBasket();toast("Keranjang dikosongkan.");});
document.getElementById("switchCharacter").addEventListener("click",()=>{
  activeCharacter=1-activeCharacter;
  document.getElementById("switchCharacter").textContent=characters[activeCharacter].emoji;
  document.getElementById("playerName").textContent=characters[activeCharacter].name;
  const svg=document.querySelector(".person");
  const body=svg.querySelector(".body path");
  body.setAttribute("fill",characters[activeCharacter].shirt);
  showSpeech(activeCharacter?"مَرْحَبًا! أَنَا عَائِشَةُ":"مَرْحَبًا! أَنَا أَحْمَدُ");
  toast(`Karakter ${characters[activeCharacter].name} dipilih.`);
});
document.getElementById("newMission").addEventListener("click",()=>{basket=[];renderBasket();showSpeech("اِبْحَثْ عَنِ المُنْتَجَاتِ!");toast("Misi baru dimulai: cari susu, apel, dan roti.");});
document.getElementById("talk").addEventListener("click",()=>{
  const line="أَهْلًا وَسَهْلًا! كَيْفَ أُسَاعِدُكَ؟";
  showSpeech(line);
  if("speechSynthesis" in window){const u=new SpeechSynthesisUtterance("Ahlan wa sahlan. Kaifa usa'iduka?");u.lang="ar-SA";speechSynthesis.speak(u);}
});
document.getElementById("practiceButton").addEventListener("click",()=>{
  const p=products[Math.floor(Math.random()*products.length)];
  showSpeech(`Apa arti ${p.name}?`);
  toast(`Tantangan: temukan ${p.meaning} (${p.name}) di rak!`);
});
document.querySelector(".checkout").addEventListener("click",()=>{
  if(!basket.length){showSpeech("لَمْ تَشْتَرِ شَيْئًا بَعْدُ!");toast("Pilih produk terlebih dahulu.");return;}
  showSpeech("شُكْرًا لِزِيَارَتِكُمْ!");
  toast(`Transaksi simulasi selesai: ${basket.length} produk.`);
});
updatePosition();
setTimeout(()=>showSpeech("أَهْلًا وَسَهْلًا! Ayo mulai belanja!",3500),600);
