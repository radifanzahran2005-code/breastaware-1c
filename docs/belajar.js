"use strict";
let book=0,page=0;
const stepNames=["Konsep","Penerapan","Pendalaman","Contoh","Ambil keputusan"];
const diagrams=[
 ["Jalur ASI",["Lobulus","Duktus","Puting"],"Kelenjar membentuk ASI yang mengalir ke puting melalui saluran kecil."],
 ["Membaca istilah",["Asal sel","Batas jaringan","Penyebaran"],"Lokasi asal, batas pertumbuhan, dan luas penyebaran menjawab pertanyaan berbeda."],
 ["Perbandingan rekaan",["2 dari 100","3 dari 100","Selisih 1"],"Setiap titik mewakili satu orang. Contoh ini hanya untuk latihan berhitung."],
 ["Apa yang berubah?",["Kulit","Jaringan","Puting"],"Amati hal yang terlihat atau terasa, kemudian jelaskan perubahannya dengan kata-katamu."],
 ["Tiga posisi di cermin",["Rileks","Angkat lengan","Tangan di pinggang"],"Ubah posisi sejauh nyaman dan perhatikan apakah muncul perubahan baru."],
 ["Alur kunjungan",["Bercerita","Diperiksa","Tindak lanjut"],"Tanyakan tujuan setiap langkah dan pastikan kapan hasilnya dapat dibahas."]
];
const sources=[
 ["Anatomi payudara","Memahami perubahan payudara"],
 ["DCIS","Pemeriksaan lanjutan","Kanker payudara","Mengenal kanker payudara","Benjolan jinak","Diagnosis"],
 ["Faktor risiko","Perubahan gen BRCA","Penyebab dan risiko"],
 ["Tanda dan gejala","Perubahan payudara"],
 ["Teknik perabaan","SADARI dan SADANIS","Deteksi dini","Panduan skrining","Langkah SADARI"],
 ["Diagnosis","Perubahan payudara","Mamografi"]
];
function diagramStudy(i){
  const [name,labels,desc]=diagrams[i];
  const cells=(x,n)=>Array.from({length:100},(_,j)=>`<circle cx="${x+(j%10)*9}" cy="${9+Math.floor(j/10)*9}" r="3.35" fill="${j<n?'#ae2b59':'#c5ded3'}"/>`).join('');
  let svg="";
  if(i===2){
    svg=cells(40,2)+cells(231,3)+'<path d="M164 47h28m-7-7 7 7-7 7" stroke="#00715d" stroke-width="2" fill="none"/>';
  }else if(i===4){
    svg=[0,1,2].map((j)=>`<g transform="translate(${60+j*120} 0)" stroke="#155e53" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="19" r="12" fill="#faccc0"/><path d="M-17 39Q0 32 17 39L13 79H-13Z" fill="#eb9eae"/><path d="${['M-17 40l-6 40M17 40l6 40','M-17 39L-32 8M17 39L32 8','M-17 39L-32 61L-14 73M17 39L32 61L14 73'][j]}" fill="none"/></g>`).join('');
  }else if(i===0){
    svg='<g fill="none" stroke="#157760" stroke-width="3"><path d="M76 24q48 0 65 25M76 74q48 0 65-25h142M76 49h65"/><path d="M178 43l7 6-7 6"/></g>'+[24,49,74].map(y=>`<g fill="#e8a2b2" stroke="#9a3e5b" stroke-width="1.5"><circle cx="60" cy="${y-6}" r="8"/><circle cx="60" cy="${y+6}" r="8"/><circle cx="73" cy="${y}" r="8"/></g>`).join('')+'<path d="M279 22Q305 29 305 40Q324 49 305 58Q305 69 279 76" fill="#f9c1b4" stroke="#ac4761" stroke-width="3"/>';
  }else{
    const ids=[[0,1,4],[1,3,5],[],[3,0,5],[],[0,5,4]][i];
    svg=ids.map((j,n)=>`<g transform="translate(${21+120*n},4) scale(.69)" stroke="#226958" stroke-width="2" stroke-linejoin="round" fill="none">${motifs[j]}</g>`).join("");
  }
  return `<figure class="studyFig"><strong>${name}</strong><svg viewBox="0 0 360 98" aria-hidden="true">${svg}</svg>
    <div class="captions ${i===2?'two':''}">${labels.slice(0,i===2?2:3).map(l=>`<b>${l}</b>`).join("")}</div><figcaption>${desc}</figcaption></figure>`;
}
function read(i,p=0,choice=-1){
  book=i;page=p;
  if(state.reading?.i!==i||state.reading?.p!==p){
    state.reading={i,p};save();
  }
  const doc=dokumen[i],url="modul/"+doc.file,done=state.done.includes(i);
  const [title,intro,rows,tip]=doc.chapters[p],isCase=p===4;
  const [answer,lessonTip]=isCase?tip.split("|"):["",tip];
  const answered=choice>=0;
  const paragraphs=rows.map((row,j)=>{
    const [label,body]=row.split("|");
    if(!isCase)return `<section><h4>${label}</h4><p>${body}</p></section>`;
    return `<button class="decision ${answered&&+answer===j?'yes':choice===j?'no':''}" data-action="chooseCase" data-id="${j}" aria-pressed="${choice===j}"><b>${"ABC"[j]}</b><span>${label}</span></button>`;
  }).join("");
  const explain=answered?`<div id="choiceFeedback" tabindex="-1" role="status" class="caseFeedback"><b>${choice===+answer?'Keputusan tepat':'Pertimbangkan lagi'}</b><p>${rows[choice].split("|")[1]}</p>
    ${choice!==+answer?`<p><b>Pilihan ${"ABC"[+answer]} lebih tepat.</b> ${rows[+answer].split("|")[1]}</p>`:""}</div>`:"";
  show(topics[i][0],`<div class="studyTools">
    <label><span class="sr">Pilih bagian</span><select id="chapter">${doc.chapters.map((it,j)=>`<option value="${j}" ${p===j?"selected":""}>${j+1}. ${it[0]}</option>`).join("")}</select></label>
    <a class="link" href="${url}" target="_blank" rel="noopener">PDF · ${doc.pageCount} hal.</a>
    <a class="link" href="${url}" download aria-label="Unduh PDF">${icon("download")} Unduh</a>
  </div>
  <progress max="5" value="${p+1}" aria-label="Bagian modul"></progress>
  <div class="readExtras"><button class="link" data-action="toc" data-id="${i}">Daftar isi</button><button class="link" data-action="unit" data-id="${i}">Kuis modul · 5 soal</button></div>
  <div class="reading">
    <div class="eyebrow">Modul ${num6(i)} · Subbab ${p+1} dari 5</div>
    <h3>${title}</h3><p>${intro}</p>
    ${p===0&&i<6?diagramStudy(i):""}
    ${isCase?'<p class="hint">Pilih satu respons untuk melihat alasannya.</p>':""}
    ${paragraphs}${explain}
    ${doc.extra&&p===2?`<aside class="deep"><h4>${doc.extra[0]}</h4><p>${doc.extra[1]}</p><h4>${doc.extra[2]}</h4><p>${doc.extra[3]}</p></aside>`:""}
    ${!isCase||answered?`<aside class="note"><strong>${isCase?"Coba praktikkan":"Untuk diingat"}</strong><br>${lessonTip}</aside>`:""}
    ${i===4&&p===2?btn("remind","Coba hitung jadwal",true):""}
    ${isCase&&answered?btn("unit","Kerjakan kuis modul",false,i):""}
    <details class="readingLinks"><summary>Sumber dan bacaan lanjutan</summary>
    ${doc.links.map((u,j)=>`<a target="_blank" rel="noopener" href="${u}">${(doc.labels||sources[i])[j]||"Bacaan tambahan"} · ${new URL(u).hostname.replace("www.","")}</a>`).join("")}</details>
  </div>
  <div class="studyFoot">
    <button data-action="prev" class="link" ${p===0?"disabled":""}>Sebelumnya</button>
    ${!isCase?btn("next",p===3?"Coba studi kasus":"Berikutnya"):done?btn("done","Batalkan selesai",true):`<button data-action="done" class="btn" ${answered?"":"disabled"}>Tandai selesai</button>`}
  </div>`,"reader");
  if(answered)$("#choiceFeedback")?.focus();
}
document.addEventListener("keydown",e=>{
 if(!modal.open||!modal.classList.contains("reader")||e.target.tagName==="SELECT")return;
 if(e.key==="ArrowLeft"&&page>0)read(book,page-1);
 if(e.key==="ArrowRight"&&page<4)read(book,page+1);
});
