"use strict";
const num6=i=>String(i+1).padStart(2,"0");
function toc(i){
 const doc=dokumen[i],result=state.units?.[i];
 show(topics[i][0],`<div class="eyebrow">Modul ${num6(i)} · Daftar isi</div><p>${topics[i][1]}</p>
 <div class="chapters">${doc.chapters.map(([h],p)=>`<button data-action="chapterGo" data-id="${i*5+p}"><b>${num6(p)}</b><span>${h}</span>${icon("right")}</button>`).join("")}</div>
 <div class="mini"><b>${result?"Skor terakhir · "+result.score+"/5":"Kuis modul · 5 soal"}</b>
 <p>${result?.missed.length?"Ulangi subbab "+result.missed.map(num6).join(", ")+".":"Satu pertanyaan untuk setiap subbab. Lihat alasannya setelah menjawab."}</p>
 <div class="buttons">${btn("unit",result?"Ulangi kuis":"Mulai kuis",false,i)}<a class="link" href="modul/${doc.file}" download>Unduh PDF</a></div></div>`);
}
let unitRun;
function startUnit(i){
 unitRun={i,order:shuffled([0,1,2,3,4]),at:0,missed:[]};unitQuestion();
}
function unitQuestion(){
 const u=unitRun,p=u.order[u.at],q=latihanBab[u.i*5+p];
 u.checked=false;
 show("Kuis modul "+num6(u.i),`<div class="eyebrow">Soal ${u.at+1} / 5 · Subbab ${num6(p)}</div>
 <progress value="${u.at+1}" max="5" aria-label="Progres kuis"></progress><h3>${q[0]}</h3>
 <div class="chapters">${shuffled([1,2,3]).map((k,j)=>`<button data-action="gradeUnit" data-id="${k}"><b>${"ABC"[j]}</b><span>${q[k]}</span></button>`).join("")}</div>`);
}
function gradeUnit(k){
 const u=unitRun;if(u.checked)return;u.checked=true;
 const p=u.order[u.at],q=latihanBab[u.i*5+p];
 if(k!==1)u.missed.push(p);
 if(u.at===4){
   state.units??={};state.units[u.i]={score:5-u.missed.length,missed:[...u.missed].sort()};
   logStudy("unit"+u.i,5-u.missed.length,5);save();
 }
 show(k===1?"Jawaban tepat":"Pelajari alasannya",`<p>${q[0]}</p>${k!==1?`<p>Jawabanmu · ${q[k]}</p>`:""}
 <div class="mini"><b>${q[1]}</b><p>${q[4]}</p></div><div class="buttons">${btn("nextUnit",u.at===4?"Lihat hasil":"Soal berikutnya")}</div>`);
}
function nextUnit(){
 const u=unitRun;if(++u.at<5)return unitQuestion();
 show("Hasil kuis modul "+num6(u.i),`<h3>${5-u.missed.length} dari 5 benar</h3><p>${u.missed.length?"Pilih subbab yang perlu ditinjau.":"Kamu menjawab semua soal dengan tepat."}</p>
 <div class="chapters">${u.missed.map(p=>`<button data-action="chapterGo" data-id="${5*u.i+p}"><b>${num6(p)}</b>${dokumen[u.i].chapters[p][0]}</button>`).join("")}</div>
 <div class="buttons">${btn("toc","Daftar isi",false,u.i)}${btn("unit","Coba lagi",true,u.i)}${btn("survey","Nilai website",true)}</div>
 ${profile?"":'<p class="hint">Ingin menyimpan skor ini? <button class="link textLink" data-action="register">Buat akun</button> dan pilih pindahkan progres.</p>'}`);
}
const mythSources=[
 ["WHO · Kanker payudara","https://www.who.int/news-room/fact-sheets/detail/breast-cancer"],
 ["NCI · Benjolan jinak","https://www.cancer.gov/types/breast/causes-risk-factors/benign-breast-lumps"],
 ["NCI · Skrining","https://www.cancer.gov/types/breast/screening"],
 ["NCI · Diagnosis","https://www.cancer.gov/types/breast/diagnosis"],
 ["NCI · Kepadatan","https://www.cancer.gov/types/breast/screening/dense-breasts"],
 ["NCI · Antiperspiran","https://www.cancer.gov/about-cancer/causes-prevention/risk/myths/antiperspirants-fact-sheet"],
 ["NHS · Mastitis","https://www.nhs.uk/conditions/mastitis/"],
 ["NCI · Tanda dan gejala","https://www.cancer.gov/types/breast/symptoms"]
];
const mythData=[
 ["Benjolan tanpa rasa sakit selalu aman.",false,"Benjolan akibat kanker bisa tidak terasa nyeri. Periksakan benjolan baru meskipun tidak sakit.",0],
 ["Sebagian besar benjolan payudara bersifat jinak.",true,"Kista dan fibroadenoma termasuk penyebab jinak. Pemeriksaan tetap diperlukan untuk menjelaskan perubahan baru.",0],
 ["Hanya orang yang punya riwayat keluarga yang bisa terkena kanker payudara.",false,"Banyak orang yang terdiagnosis tidak memiliki riwayat keluarga yang diketahui.",0],
 ["Laki-laki juga bisa terkena kanker payudara.",true,"Laki-laki memiliki jaringan payudara. Kasusnya lebih jarang, namun perubahan tetap perlu dinilai.",0],
 ["Puting yang baru tertarik ke dalam dapat menjadi tanda perubahan penting.",true,"Perubahan arah puting yang baru muncul perlu dibahas dengan tenaga kesehatan.",7],
 ["Pemakaian antiperspiran terbukti menyebabkan kanker payudara.",false,"Bukti ilmiah yang tersedia belum mendukung hubungan sebab-akibat tersebut.",5],
 ["Mastitis hanya terjadi saat menyusui.",false,"Mastitis lebih sering terjadi saat menyusui, tetapi dapat muncul di luar masa menyusui.",6],
 ["Kista sederhana merupakan kantong berisi cairan.",true,"Kista dapat menimbulkan benjolan dan rasa tidak nyaman. Pemeriksaan membantu mengenalinya.",1],
 ["Kepadatan payudara bisa diukur sendiri dengan menekan kulit.",false,"Kepadatan dinilai dari perbandingan jaringan pada mamogram. Keras atau lunak saat diraba tidak cukup.",4],
 ["Jaringan padat dapat membuat perubahan lebih sulit terlihat di mamogram.",true,"Jaringan padat dan beberapa kelainan sama-sama tampak terang sehingga dapat bertumpang tindih.",4],
 ["Jika rutin SADARI, semua skrining yang disarankan bisa dilewati.",false,"Mengenali perubahan membantu melaporkan gejala. Diskusikan skrining yang sesuai dengan tenaga kesehatan.",2],
 ["Hasil mamografi normal menjamin keluhan baru bisa diabaikan.",false,"Pemeriksaan dapat melewatkan kelainan. Segera sampaikan perubahan baru meskipun hasil terakhir normal.",2],
 ["Permintaan pemeriksaan tambahan setelah skrining belum memastikan kanker.",true,"Sebagian temuan memerlukan gambar atau sampel tambahan untuk memastikan penyebabnya.",3],
 ["Setiap orang perlu menjalani MRI payudara rutin.",false,"MRI dapat menjadi tambahan untuk kelompok tertentu, misalnya sebagian orang dengan risiko tinggi.",2],
 ["Sampel biopsi dapat membantu memastikan diagnosis.",true,"Ahli patologi memeriksa sel atau jaringan dari area yang dinilai untuk mengetahui sifatnya.",3],
 ["Perubahan kulit payudara dapat muncul tanpa benjolan yang terasa.",true,"Cekungan, pembengkakan, atau kulit menyerupai kulit jeruk perlu dinilai meskipun tidak teraba massa.",7]
];
let mythRun;
function myths(){
 mythRun={ids:shuffled(mythData.map((_,i)=>i)),answers:[]};mythCard();
}
function mythCard(){
 const pos=mythRun.answers.length,q=mythData[mythRun.ids[pos]];
 mythRun.waiting=true;
 show("Mitos atau fakta?",`<div class="row"><b>Pernyataan ${pos+1} dari 16</b><span>${mythRun.answers.filter(Boolean).length} tepat</span></div>
 <progress max="16" value="${pos+1}" aria-label="Pernyataan"></progress><div class="claim"><h3>${q[0]}</h3></div>
 <div class="buttons">${btn("guessMyth","Mitos",true,0)}${btn("guessMyth","Fakta",false,1)}</div><details><summary>Baca semua mitos dan fakta</summary>${mythData.map(myExplain).join("")}</details>`);
}
function myExplain(q){
 const [name,link]=mythSources[q[3]];
 return `<div class="mini"><b>${q[1]?"FAKTA":"MITOS"} · ${q[0]}</b><p>${q[2]}</p><a href="${link}" target="_blank" rel="noopener">${name}</a></div>`;
}
function guessMyth(k){
 if(!mythRun.waiting)return;mythRun.waiting=false;
 const q=mythData[mythRun.ids[mythRun.answers.length]],ok=!!k===q[1];
 mythRun.answers.push(ok);
 if(mythRun.answers.length===16){logStudy("myths",mythRun.answers.filter(Boolean).length,16);save()}
 show(ok?"Tepat!":"Cek penjelasannya",myExplain(q)+'<div class="buttons">'+btn("nextMyth",mythRun.answers.length===16?"Lihat hasil":"Berikutnya")+'</div>');
}
function nextMyth(){
 const m=mythRun;if(m.answers.length<16)return mythCard();
 show("Hasil mitos dan fakta",`<h3>${m.answers.filter(Boolean).length} dari 16 tepat</h3><div class="buttons">${btn("myths","Coba lagi")}${btn("survey","Nilai website",true)}</div>${m.ids.map((id,i)=>m.answers[i]?"":myExplain(mythData[id])).join("")}`);
}
const ratingItems=["Seberapa puas kamu dengan BreastAware secara keseluruhan?","Seberapa puas kamu dengan kemudahan menemukan fitur?","Seberapa puas kamu dengan kejelasan materi modul?","Seberapa puas kamu dengan pembahasan jawaban kuis?","Seberapa puas kamu dengan kemudahan menggunakan simulasi 3D?"];
const ratingLabels=["Sangat tidak puas","Tidak puas","Netral","Puas","Sangat puas"];
function linked(){return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(SURVEY_URL)}
function survey(){
 const live=linked();
 show("Nilai pengalamanmu",`<p>Penilaian sukarela untuk memperbaiki BreastAware. Pilih satu nilai per pertanyaan. Pilih “Belum mencoba” bila fitur belum digunakan.</p>
 <p class="hint">1 sangat tidak puas · 2 tidak puas · 3 netral · 4 puas · 5 sangat puas</p>
 <form id="ratingForm" method="post" target="_blank" rel="noopener noreferrer" action="${live?SURVEY_URL:""}">
 <input type="hidden" name="token" value="${Array.from(bytes(16),v=>v.toString(16).padStart(2,"0")).join("")}">
 ${ratingItems.map((q,i)=>`<fieldset class="rating"><legend>${i+1}. ${q}</legend><div>${ratingLabels.map((l,j)=>`<label><input type="radio" name="q${i}" value="${j+1}" required aria-label="${j+1} ${l}"><span>${j+1}</span></label>`).join("")}</div>
 ${i?'<label class="skipItem"><input type="radio" name="q'+i+'" value="NA"> Belum mencoba</label>':""}</fieldset>`).join("")}
 <p class="note">${live?"Hanya nilai, waktu kirim, dan kode acak respons yang dicatat di Google Sheets pengelola. Nama, akun, skor dan jadwal tidak disertakan. Konfirmasi akan terbuka di tab baru.":"Mode demo · Kuesioner belum terhubung. Jawaban dapat diunduh sebagai CSV di perangkat ini dan tidak dikirim ke pengelola."}</p>
 ${live?'<button type="submit" class="btn">Kirim penilaian</button>':btn("downloadRating","Unduh jawaban CSV")}
 <p role="status" id="ratingStatus"></p></form>`);
}
function sendRating(e){
 if(!linked()){e.preventDefault();return}
 $("#ratingStatus").textContent="Cek tab konfirmasi. Jawaban tercatat jika muncul pesan Berhasil disimpan atau Sudah tercatat.";
}
function downloadRating(){
 const f=$("#ratingForm");if(!f.reportValidity())return;
 const d=new FormData(f),values=ratingItems.map((_,i)=>d.get("q"+i));
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob(["Waktu,Keseluruhan,Navigasi,Materi,Kuis,Simulasi3D\r\n"+[new Date().toISOString(),...values].join(",")+"\r\n"],{type:"text/csv"}));
 a.download="Penilaian-BreastAware.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
