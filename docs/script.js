"use strict";
const $ = (selector) => document.querySelector(selector);
const modal = $("#dialog");
const content = $("#content");
const icons = {
  star:'M12 2l3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5 1.2-7-5-5 7-1Z',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
  eye:'M2 12Q12-3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  hide:'M3 3l18 18M9 5q7-2 13 7l-3 4M6 7l-4 5q5 8 14 6M10 10q-2 5 4 4',
  
  user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0', 
  right:'M4 12h16m-7-7 7 7-7 7', left:'M20 12H4m7-7-7 7 7 7', up:'M12 20V4m-7 7 7-7 7 7',
  bell:'M5 10a7 7 0 0 1 14 0c0 5 2 5 2 7H3c0-2 2-2 2-7m5 10q2 3 4 0M12 1v2',
  menu:'M3 6h18M3 12h18M3 18h18',close:'M6 6l12 12M6 18 18 6',
  book:'M12 6Q8 2 2 5v14q6-3 10 0 4-3 10 0V5q-6-3-10 1v13',
  map:'M12 22S4 15 4 9a8 8 0 0 1 16 0c0 6-8 13-8 13M9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4v4M14 20h2M21 14v.1',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4z',
  check:'M4 12l5 5L20 6',sprig:'M4 18Q13 10 16 3Q6 5 4 18M7 20Q17 12 22 14Q16 21 7 20M3 11Q1 4 5 2Q7 6 3 11',
  flower:'M12 14a2 2 0 1 0 0-4 2 2 0 1 0 0 4M9 7c-2-8 8-8 6 0 6-6 11 3 3 5 8 2 3 11-3 5 2 8-8 8-6 0-6 6-11-3-3-5C-2 10 3 1 9 7Z'
};
function icon(key){
  return `<svg viewBox="0 0 24 24" fill="${key==='sprig'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
}
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
const topics = [
  ["Mengenal Payudara","Pelajari fungsi jaringan dan cara membedakan pola siklus dari perubahan baru.","#fce6e9","#953457"],
  ["Mengenal Kanker Payudara","Pahami arti benjolan, hasil skrining, dan alasan pemeriksaan lanjutan.","#e2f1e9","#07624f"],
  ["Faktor Risiko","Telusuri riwayat keluarga dan uji klaim tentang pencegahan kanker.","#fff0d9","#905018"],
  ["Tanda dan Gejala","Kenali perubahan pada kulit, puting, atau ketiak meski tidak terasa nyeri.","#eee9f8","#68508d"],
  ["Panduan SADARI","Hitung hari SADARI dan ikuti langkah pengamatan serta perabaan.","#fce6e9","#953457"],
  ["Konsultasi Kesehatan","Latih cara bercerita kepada dokter dan susun rencana tindak lanjut.","#e2f1e9","#07624f"]
];
// Ilustrasi kecil untuk setiap topik
const motifs=[
  '<path fill="#fff9eb" d="M16 30Q42 24 60 44Q79 24 104 30v58Q79 83 60 99 40 83 16 88Z"/><path fill="#f2a0ad" d="M11 37l5-2v53q23-5 44 11 20-16 44-11V35l5 2v56q-28-3-49 9-21-12-49-9Z"/><path d="M60 44v55M25 45q15 0 26 8M25 55q15 0 26 8M25 65q15 0 26 8"/><path fill="#e87d92" d="M81 72Q59 52 75 50q5 0 6 5 6-11 12-1 3 6-12 18Z"/>',
  '<path d="M41 34Q60-6 79 34Q60 18 41 34" fill="#bf5370"/><path fill="#df6985" d="M49 21C33 40 87 80 96 89L80 104Q15 36 49 21Z"/><path fill="#ffacbd" d="M71 21C87 40 33 80 24 89L40 104Q105 36 71 21Z"/>',
  '<path fill="#f9c675" d="M60 15q18 15 39 16 0 56-39 73Q21 87 21 31q21-1 39-16Z"/><path fill="#fff9ed" d="M60 24q14 12 30 14 0 39-30 56-30-17-30-56 16-2 30-14Z"/><path fill="#f4948a" d="M60 76Q27 50 49 46q7-1 11 7 11-15 18 0 2 9-18 23Z"/>',
  '<path d="M73 76l24 25 9-10-26-22" fill="#a18cca"/><circle cx="54" cy="50" r="34" fill="#c8b5ec"/><circle cx="54" cy="50" r="26" fill="#fff9ec"/><path stroke-width="6" d="M54 37v16m0 10v1"/>',
  '<rect x="20" y="30" width="80" height="68" rx="10" fill="#fff9f0"/><path fill="#f0a2ad" d="M20 48V38q0-8 9-8h62q9 0 9 8v10Z"/><path stroke-width="5" d="M40 20v16m40-16v16"/><path stroke="#207461" stroke-width="6" d="M43 70l12 11 21-22"/>',
  '<path d="M34 19H20v22q0 24 24 24t24-24V19H56M44 65v12a23 23 0 0 0 46 0V56" stroke-width="7" stroke="#36937c"/><circle cx="90" cy="49" r="14" fill="#f09aac"/><circle cx="90" cy="49" r="7" fill="#fff8ef"/><path stroke-width="8" d="M33 16v7m23-7v7"/>'
];
topics.push(
 ["Perubahan Jinak dan Mastitis","Bedakan istilah kista dan massa padat, lalu kenali tanda peradangan.","#fff0d9","#905018"],
 ["Skrining dan Pencitraan","Pelajari kapan skrining dibahas dan mengapa dokter meminta gambar tambahan.","#eee9f8","#68508d"],
 ["Biopsi dan Hasil Patologi","Ikuti perjalanan sampel hingga laporan dan bedakan derajat dari stadium.","#e2f1e9","#07624f"],
 ["Literasi Kesehatan dan Dukungan","Uji klaim di media sosial dan latih cara mendampingi teman dengan menjaga privasinya.","#fce6e9","#953457"]);
motifs.push(motifs[5],motifs[3],motifs[0],motifs[2]);
function art(i){
  return `<svg class="art" viewBox="0 0 120 120" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
    <g transform="rotate(${i%2?9:-9} 60 60)">${motifs[i]}</g><path fill="#efae4c" stroke="none" d="M17 11q0 10 9 10-9 0-9 10 0-10-9-10 9 0 9-10M103 10q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7"/><path d="M10 72l-5-4m6-3-1-5m95 13 8-4m-8 12 7 2"/></svg>`;
}
let timer;
function notice(text){
  clearTimeout(timer);
  $("#status").textContent=text;
  timer=setTimeout(()=>$("#status").textContent="",3800);
}
function render(){
  queueMicrotask(checkAlarms);
  renderSession();
  $("#progress").value=state.done.length;
  $("#count").textContent=state.done.length+" dari 10 modul · "+Math.round(state.done.length/10*100)+"%";
  $("#cards").innerHTML=topics.map(([title,desc,bg,accent],i)=>`
    <article class="card" style="--bg:${bg};--accent:${accent}">
      ${art(i)}<div class="tag">${state.done.includes(i)?icon('check')+' Selesai':'Modul '+num6(i)}</div>
      <h3><button data-action="read" data-id="${i}">${title}</button></h3><p>${desc}</p>
      <div class="subActions"><button data-action="toc" data-id="${i}">5 subbab</button><button data-action="unit" data-id="${i}">Kuis modul · ${state.units?.[i]?`${state.units[i].score}/5`:"5 soal"}</button></div>
      <div class="row">
        <button class="link" data-action="read" data-id="${i}">Baca Modul ${icon('right')}</button>
        <a class="link download" href="modul/${dokumen[i].file}" download aria-label="Unduh PDF ${title}">${icon('download')} PDF · ${dokumen[i].pageCount} hal.</a>
      </div>
    </article>`).join('');
  $("#score").textContent=scoreText();
  $(".remind span").textContent=Object.keys(state.plans).length?"Jadwalku":"Pengingat";
  $(".account span").textContent=profile?displayName():"Masuk";
  $(".account").setAttribute("aria-label",profile?"Profil "+displayName():"Masuk");
  $(".account").classList.toggle("logged",!!profile);
}
function show(title,body,cls=""){
  labCleanup();
  modal.className=cls;
  $("#title").textContent=title;
  content.innerHTML=body;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  $("#title").tabIndex=-1;
  $("#title").focus({preventScroll:true});
}
function btn(action,label,outline=false,id=""){
  return `<button class="btn ${outline?'outline':''}" data-action="${action}" data-id="${id}">${label}</button>`;
}
function menu(open){
  $("#nav").classList.toggle("open",open);
  $("#menu").setAttribute("aria-expanded",String(open));
  $("#menu").innerHTML=icon(open?"close":"menu");
}
function highlight(){
  if($("#app").hidden)return;
  const items=[...document.querySelectorAll("nav a")];
  let active=items.filter(a=>$(a.hash).getBoundingClientRect().top<window.innerHeight*.37).pop()||items[0];
  if($("#kuis").getBoundingClientRect().top===$("#simulasi").getBoundingClientRect().top && active.hash==="#kuis" && location.hash!=="#kuis") active=items[2];
  items.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('hashchange',highlight);
document.addEventListener('keydown',e=>{if(e.key==="Escape") menu(false)});
function finish(){
  const done=state.done.includes(book);
  state.done=done?state.done.filter(i=>i!==book):[...state.done,book];
  if(!done)delete state.reading;
  modal.close();save();
  notice(done?"Tanda selesai dihapus.":state.done.length===10?"Semua modul selesai. Saatnya mencoba kuis!":"Modul selesai. Progres belajar diperbarui.");
}

// Skenario fiktif. Nomor 0–3 untuk sisi kanan model dan 4–7 untuk sisi kiri.
const cases=[
  {id:"BA-01",position:0,traits:["Kecil","Bulat","Kenyal","Dangkal"]},
  {id:"BA-02",position:7,traits:["Besar","Lonjong","Keras","Dalam"]},
  {id:"BA-03",position:5,traits:["Kecil","Lonjong","Keras","Dangkal"]},
  {id:"BA-04",position:2,traits:["Besar","Bulat","Kenyal","Dalam"]}
];
const categories=[["Ukuran","Kecil","Besar"],["Bentuk","Bulat","Lonjong"],["Konsistensi","Kenyal","Keras"],["Kedalaman","Dangkal","Dalam"]];
const zones=["atas luar","atas dalam","bawah luar","bawah dalam","atas dalam","atas luar","bawah dalam","bawah luar"];
const zoneName=n=>(n<4?"Kanan":"Kiri")+" model, "+zones[n];
let current=0, mark=-1;
function diagram(mode){
  const c=cases[current];
  return `<div class="diagram">${["Kanan model","Kiri model"].map((side,i)=>`
    <div><div class="map">${[0,1,2,3].map(j=>{
      const n=i*4+j,correct=c.position===n;
      if(mode==="input")return `<button type="button" data-action="zone" data-id="${n}" aria-label="${n+1}. ${zoneName(n)}" aria-pressed="false">${n+1}</button>`;
      if(mode==="view")return `<span class="${correct?'target':''}" style="--size:${c.traits[0]==='Kecil'?21:39}%;--shape:${c.traits[1]==='Bulat'?'50%':'80% 30%'}"></span>`;
      return `<span class="${correct?'answer':''}">${n===mark?'×':n+1}</span>`;
    }).join("")}</div>${side}</div>`).join("")}</div>`;
}
function casePicker(){
  return `<label>Model latihan<select id="model">${cases.map((c,i)=>`<option value="${i}" ${current===i?"selected":""}>${c.id}</option>`).join("")}</select></label>`;
}
function simulation(i=0){
  current=i;mark=-1;
  const c=cases[i];
  show("Amati model virtual",`<p>Ingat posisi titik merah tua dan empat ciri benjolan buatan. Sisi kanan model berada di kirimu karena model menghadapmu.</p>
    ${casePicker()}${diagram("view")}
    <div class="sr">${zoneName(c.position)}</div>
    <p><b>Ciri benjolan</b> &nbsp; ${c.traits.join(" · ")}</p>
    <p class="note">Latihan ini menggunakan skenario fiktif. Konsistensi dan kedalaman hanya dijelaskan lewat teks. Jangan gunakan peta ini untuk menilai kondisi tubuhmu.</p>
    <div class="buttons">${btn("mapping","Tandai temuan "+icon("right"))}${btn("read","Panduan SADARI",true,4)}</div>`);
}
function mapping(){
  mark=-1;
  show("Peta temuan • "+cases[current].id,`
    <form id="mapping">
      <p>Pilih satu area sesuai posisi yang kamu lihat tadi, lalu lengkapi cirinya.</p>
      ${diagram("input")}<p id="picked" aria-live="polite">Belum ada area yang dipilih.</p>
      <div class="fields">${categories.map(([title,a,b],i)=>`<label>${title}<select required name="c${i}"><option value="">Pilih ciri</option><option>${a}</option><option>${b}</option></select></label>`).join("")}</div>
      <div class="buttons"><button class="btn" type="submit">Cek Jawaban</button><button type="button" class="link" data-action="again">Lihat model lagi</button></div>
    </form>`);
}
function evaluate(form){
  if(mark<0){$("#picked").textContent="Pilih dulu satu area bernomor pada peta.";$(".map button").focus();return}
  const c=cases[current], data=new FormData(form);
  const answers=[zoneName(mark),...categories.map((_,i)=>data.get("c"+i))];
  const keys=[zoneName(c.position),...c.traits];
  const score=keys.filter((v,i)=>v===answers[i]).length;
  logStudy("map",score,5);save();
  show("Hasil latihan • "+c.id,`<h3>${score} dari 5 jawaban tepat</h3>
    ${diagram("result")}<p>Area hijau menunjukkan kunci. Tanda × menunjukkan pilihanmu.</p>
    <ul class="answers">${keys.map((v,i)=>`<li><b>${i?categories[i-1][0]:"Lokasi"}</b> · ${answers[i]===v?`<span class="positive">${v} ✓</span>`:`Pilihanmu ${answers[i].toLowerCase()}. Kunci jawaban <b>${v}</b>.`}</li>`).join("")}</ul>
    <p>Skor ini hanya mengukur kecocokan jawaban dengan model virtual.</p>
    <div class="buttons">${btn("change","Model berikutnya")}${btn("again","Ulangi latihan",true)}</div>`);
}
function qr(){
  const local=/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname)||location.protocol==="file:";
  const id=cases[current].id;
  const url=new URL(location.href);
  url.hash="simulasi";url.search="";url.searchParams.set("model",id);
  const value=local?id:url.href;
  show("QR model latihan",`<p>Setiap kode mewakili satu skenario virtual.</p>${casePicker()}
    <canvas class="qr" aria-label="Kode QR ${id}"></canvas>
    <p>${local?"Saat situs dibuka secara lokal, QR hanya berisi ID "+id+". Pilih ID yang sama pada menu simulasi. Setelah situs dihosting, QR akan berisi tautan langsung ke model.":"Pindai untuk membuka model "+id+" di perangkat yang bisa mengakses alamat situs ini."}</p>
    <div class="buttons">${btn("again","Buka model")}<a class="link" id="downloadQR" download="${id}.png">${icon("download")} Simpan QR</a></div>`,"qrDialog");
  paintQR(value);
}
function paintQR(value){
  const code=new QRCode(0,0);
  code.addData(value);code.make();
  const canvas=$(".qr"),ctx=canvas.getContext("2d");
  canvas.width=canvas.height=(code.moduleCount+8)*10;
  ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#103c36";
  code.modules.forEach((row,y)=>row.forEach((v,x)=>{if(v)ctx.fillRect(40+10*x,40+10*y,10,10)}));
  $("#downloadQR").href=canvas.toDataURL();
}

const actions={
  toc,unit:startUnit,chapterGo:n=>read(Math.floor(n/5),n%5),gradeUnit,nextUnit,myths,guessMyth,nextMyth,survey,downloadRating,
  
  enterGuest, reveal:(_,el)=>toggleSecret(el), resume:()=>resumeLesson(),
  preferences, onboarding, saveAgain:()=>{modal.close();save()},
  discard:()=>logout(false,true), endGuest:()=>show("Akhiri sesi tamu?",`<p>Progres tamu akan hilang. Untuk menyimpannya, buat akun baru dan centang pilihan pindahkan progres.</p><div class="buttons">${btn("register","Buat akun")}${btn("finishGuest","Akhiri sesi",true)}</div>`),
  finishGuest:()=>{if(!profile)leaveSession()},
  
  menu:()=>menu(!$("#nav").classList.contains("open")),
  close:()=>modal.close(),read:i=>read(i),prev:()=>read(book,page-1),next:()=>read(book,page+1),
  chooseCase:j=>read(book,4,j),
  done:finish,startSim:()=>simulation3D(),legacy:()=>simulation(),modelPin:i=>simulation3D(i),
  dashboard,adapt:()=>beginQuiz("adaptive"),again:()=>simulation(current),change:()=>simulation((current+1)%cases.length),
  qr,mapping,zone:n=>{
    mark=n;
    document.querySelectorAll(".map button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.id)===n)));
    $("#picked").textContent="Area "+(n+1)+" · "+zoneName(n);
  },
  quiz,retry:()=>beginQuiz("retry"),pre:()=>beginQuiz("pre"),post:()=>beginQuiz("post"),
  advance:()=>{index++;index===round.length?result():question()},
  account:()=>account(),register:()=>account(true),logout:()=>logout(),
  removeProfile:()=>show("Hapus profil lokal?",`<p>Profil, skor, progres, dan jadwal akan dihapus dari browser. Acara yang sudah diimpor tetap tersimpan di kalender.</p><div class="buttons">${btn("account","Batal",true)}${btn("destroy","Hapus permanen")}</div>`),
  destroy:()=>logout(true),
  enableAlarm:()=>toggleAlarm("on"),disableAlarm:()=>toggleAlarm("off"),testAlarm:()=>toggleAlarm("test"),
  remind:()=>reminder(),editPlan,ics:i=>calendar(i),renew:()=>calendar(0,true),delete:deletePlan,
  confirmDelete:i=>{delete state.plans[i];save();reminder("Jadwal dihapus.")},
  clear:()=>show("Reset progres dan jadwal?",`<p>Progres modul, riwayat latihan, skor kuis, dan jadwal untuk pengguna aktif akan dihapus. Acara di aplikasi kalender tetap tersimpan.</p><div class="buttons">${btn("close","Batal",true)}${btn("reset","Ya, hapus")}</div>`),
  reset:()=>{state={...emptyState(),display:state.display};modal.close();save();notice("Data belajar direset.")}
};
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-action]");
  if(!e.target.closest("#menu")) menu(false);
  if(el?.dataset.action==="dashboard")e.preventDefault();
  if(!el)return;
  const action=el.dataset.action;
  if(action==="downloadRating")e.preventDefault();
  if(action==="resume")e.preventDefault();
  if(!profile&&privateActions.has(action)){locked(action);return}
  actions[action]?.(Number(el.dataset.id),el);
});
content.addEventListener("change",e=>{
  if(e.target.id==="chapter")read(book,Number(e.target.value));
  if(e.target.id==="model"){
    current=Number(e.target.value);
    modal.classList.contains("qrDialog")?qr():simulation(current);
  }
});
document.addEventListener("submit",e=>{
  if(e.target.id==="ratingForm"){sendRating(e);return}
  e.preventDefault();
  ({mapping:evaluate,question:feedback,reminder:schedule,auth:authenticate,settings:savePreferences})[e.target.id](e.target);
});
modal.addEventListener("close",()=>{if(!modal.open){labCleanup();content.replaceChildren()}});
account();
const requested=new URLSearchParams(location.search).get("model");
const matched=cases.findIndex(c=>c.id===requested);
const pinId=inserts.findIndex(t=>t.key===requested);
let firstEntry=true;
function followLink(){
 if(!firstEntry)return false;
 firstEntry=false;
 if(pinId>=0)simulation3D(pinId);
else if(matched>=0) simulation(matched);
else if(location.hash==="#dashboard")dashboard();
else if(location.hash==="#pengingat")reminder();
else return false;
return true;
}


if("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", e=>{
  if(e.data?.action==="openReminder"&&profile&&!modal.open)reminder();
});
