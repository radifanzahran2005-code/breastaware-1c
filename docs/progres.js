"use strict";
// Riwayat lokal, maksimal 60 entri. Data V3 tidak memiliki rincian jawaban per topik.
const sessionLabels={myths:"Mitos dan fakta",pre:"Kuis awal",post:"Kuis akhir",adaptive:"Latihan adaptif",retry:"Latihan ulang",pin:"Lokasi 3D",path:"Pola 3D",map:"Peta 2D"};
for(let j=0;j<10;j++)sessionLabels["unit"+j]="Kuis modul "+String(j+1).padStart(2,"0");
function historyOf(user=state){
  return Array.isArray(user.records)?user.records.filter(r=>r&&Object.hasOwn(sessionLabels,r.kind)&&Number.isSafeInteger(r.time)&&r.time>0&&r.time<8640000000000000&&Number.isInteger(r.total)&&Number.isInteger(r.score)&&r.total>0&&r.score>=0&&r.score<=r.total):[];
}
function logStudy(kind,score,total,ids=[],errors=[]){
  state.records=[{kind,score,total,time:Date.now(),ids:[...ids],errors:[...errors]},...historyOf()].slice(0,60);
}
function studyStats(user=state){
  const recent=historyOf(user).filter(r=>["pre","post","adaptive"].includes(r.kind)&&Array.isArray(r.ids)&&Array.isArray(r.errors)).slice(0,10);
  const stats=quota.map((_,i)=>({i,n:0,wrong:0,weight:0,miss:0}));
  const seen=questions.map(()=>({seen:0,error:false,last:99}));
  recent.forEach((r,t)=>{
    const scale=Math.pow(.80,t);
    r.ids.filter(validId).forEach(id=>{
      const e=r.errors.includes(id),q=seen[id],s=stats[questions[id][4]-1];
      if(!q.seen){q.error=e;q.last=t}
      q.seen++;s.n++;s.weight+=scale;
      if(e){s.wrong++;s.miss+=scale}
    });
  });
  // Prioritaskan proporsi salah, dengan sedikit peredaman untuk topik bersampel kecil.
  stats.forEach(s=>s.rank=s.miss/(1+s.weight));
  const focus=stats.filter(s=>s.wrong).sort((a,b)=>b.rank-a.rank||b.wrong-a.wrong);
  return {stats,focus,seen,count:recent.length};
}
function adaptiveSet(user=state){
  const {focus,seen,stats}=studyStats(user);
  const ordered=shuffled(questions.map((_,id)=>id));
  const plan=quota.map(()=>0);
  if(!focus.length){
    plan.fill(1);
    shuffled(stats).sort((a,b)=>a.n-b.n).slice(0,2).forEach(s=>plan[s.i]++);
  }else{
    plan[focus[0].i]=4;
    const others=shuffled(stats).filter(s=>!plan[s.i]).sort((a,b)=>b.rank-a.rank||a.n-b.n);
    if(focus.length>1)plan[others.shift().i]=2;
    for(const s of others){
      if(plan.reduce((a,b)=>a+b,0)>=8)break;
      plan[s.i]++;
    }
  }
  const ids=[];
  for(let m=0;m<6;m++){
    const pool=ordered.filter(id=>questions[id][4]===m+1);
    const fresh=pool.filter(id=>seen[id].last!==0);
    const sortScore=id=>Number(seen[id].error)*3+Number(!seen[id].seen)*2-seen[id].seen/30;
    const ranked=[...fresh.sort((a,b)=>sortScore(b)-sortScore(a)),...pool.filter(id=>seen[id].last===0).sort((a,b)=>sortScore(b)-sortScore(a))];
    ids.push(...ranked.slice(0,plan[m]));
  }
  return shuffled(ids);
}
function adaptiveText(){
  const {focus,count}=studyStats();
  if(!count)return "Mulai dengan 8 soal dari enam topik untuk mengetahui bagian yang perlu dipelajari lagi.";
  if(!focus.length)return "Semua jawaban dalam sesi yang dianalisis tepat. Coba 8 soal campuran agar semua topik tetap terlatih.";
  return "Dari 8 soal, 4 berfokus pada "+topics[focus[0].i][0]+(focus[1]?" dan 2 pada "+topics[focus[1].i][0]:"")+". Sisanya mengulang topik lain.";
}
function progressTeaser(){
  const records=historyOf(),f=studyStats().focus[0],last=records[0];
  $("#teaserTitle").textContent=f?"Fokus berikutnya · "+topics[f.i][0]:last?"Lanjutkan belajarmu":"Mulai latihan adaptif";
  $("#teaserText").textContent=last?"Terakhir · "+sessionLabels[last.kind]+" "+last.score+"/"+last.total+"   ·   "+state.done.length+"/10 modul selesai":"Kerjakan 8 soal untuk mendapatkan rekomendasi belajar.";
}
function dashboard(){
  if(!profile)return locked("dashboard");
  const records=historyOf(),{stats,focus,count}=studyStats();
  const sims=records.filter(r=>r.kind==="pin"||r.kind==="path");
  const quizTotal=stats.reduce((a,s)=>a+s.n,0),correct=quizTotal-stats.reduce((a,s)=>a+s.wrong,0);
  const note=focus[0];
  const date=ms=>new Date(ms).toLocaleString("id-ID",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
  show("Dashboard belajar",`<div class="eyebrow">${safeText(displayName())} · Progres di browser ini</div>
    <div class="studyStats">
    <div><strong>${state.done.length}/6</strong>Modul selesai</div>
    <div><strong>${quizTotal?Math.round(correct/quizTotal*100)+"%":"—"}</strong>Jawaban benar</div>
    <div><strong>${sims.length}</strong>Latihan 3D</div></div>
    <section class="focusBox"><b>${note?"Prioritas · "+topics[note.i][0]:"Latihan adaptif"}</b>
    <p>${adaptiveText()}</p>
    <div class="buttons">${btn("adapt","Mulai 8 soal")}${note?btn("read","Pelajari topik",true,note.i):btn("startSim","Simulasi 3D",true)}</div></section>
    <h3>Kuis per modul</h3><p class="hint">Skor terakhir untuk kelima subbab. Pilih judul untuk meninjau materi atau mengulang kuis.</p>
    ${topics.map((t,i)=>`<div class="row unitLine"><button class="link" data-action="toc" data-id="${i}">${num6(i)} · ${t[0]}</button><span>${state.units?.[i]?state.units[i].score+"/5":"Belum dicoba"}</span></div>`).join("")}
    <h3>Kuis utama dan adaptif · 6 topik dasar</h3>
    <p class="hint">${count?correct+" benar dari "+quizTotal+" jawaban dalam "+count+" sesi.":"Belum ada jawaban yang dapat dianalisis."} Prioritas mengikuti proporsi kesalahan dalam 10 sesi kuis dan latihan adaptif terbaru. Jawaban terbaru mendapat bobot lebih besar. Kuis modul, latihan ulang dan simulasi dihitung terpisah.</p>
    ${stats.map(s=>`<div class="statLine"><button class="link" data-action="read" data-id="${s.i}">${topics[s.i][0]}</button>
      <span>${s.n?s.n-s.wrong+"/"+s.n+" benar":"Belum dicoba"}</span>
      <progress value="${s.n-s.wrong}" max="${s.n||1}" aria-label="${topics[s.i][0]}" class="${s.i===note?.i?'weak':''}"></progress></div>`).join("")}
    <h3>Riwayat skor</h3>
    ${scoreText()?`<p class="positive">${scoreText()}</p>`:""}
    <p class="hint">Tersimpan hingga 60 aktivitas terakhir sejak pembaruan V4. Setiap skor memakai jumlah soal atau titik latihnya sendiri.</p>
    <div class="pastScores">${records.map(r=>`<div><span><b>${sessionLabels[r.kind]}</b><small>${date(r.time)}</small></span><b>${r.score}/${r.total}</b></div>`).join("")||"<p>Hasil akan muncul setelah kamu menyelesaikan latihan pertama.</p>"}</div>
    <div class="buttons">${btn("quiz","Pilih kuis",true)}${btn("startSim","Buka model 3D",true)}</div>`, "dashDialog");
}
