"use strict";
const plans=[
 ["SADARI Reminder","Hitung dari awal haid atau pilih tanggal tetap setiap bulan.","Waktu untuk diri sendiri",4],
 ["Learning Reminder","Luangkan waktu untuk mengulang materi dan panduan SADARI.","Waktu belajar",0],
 ["Medical Check-up Reminder","Catat janji yang sudah disepakati dengan tenaga kesehatan.","Janji pribadi",5]
];
const repeats={once:"Sekali",weekly:"Setiap minggu",monthly:"Setiap bulan",cycle:"Siklus ini"};
const pad=n=>String(n).padStart(2,"0");
function localDate(d){return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join("-")}
function plusDays(date,n){
  const d=new Date(date+"T12:00");
  d.setDate(d.getDate()+n);return localDate(d);
}
function dateLabel(date){return new Date(date+"T12:00").toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})}
function nextDate(r,now=new Date()){
  let date=r.date;
  if(new Date(date+"T"+r.time)>=now)return date;
  if(r.repeat==="weekly"){
    const days=Math.floor((Date.parse(localDate(now))-Date.parse(date))/86400000);
    date=plusDays(date,days+(7-days%7)%7);
    return new Date(date+"T"+r.time)>=now?date:plusDays(date,7);
  }
  if(r.repeat==="monthly"){
    const day=Number(date.slice(-2));
    for(let i=0;i<2;i++){
      const d=new Date(now.getFullYear(),now.getMonth()+i+1,0,12);
      d.setDate(Math.min(day,d.getDate()));
      if(new Date(localDate(d)+"T"+r.time)>=now)return localDate(d);
    }
  }
  return null;
}
function reminder(message=""){
  if(!profile)return locked("remind");
  show("Health Reminder",`
    ${message?`<div class="mini" role="status">${message}</div>`:""}
    <div class="mini" id="alarmPanel">${alarmPanel()}</div>
    <p class="hint">${profile?"Jadwal tersimpan di profil lokalmu.":"Sebagai tamu, jadwal hanya berlaku di tab ini sampai dimuat ulang. Masuk sebelum mengatur jadwal agar tersimpan di profil."}</p>
    <div class="planList">${plans.map(([name,desc,_,artId],i)=>{
      const r=state.plans[i],date=r&&nextDate(r);
      return `<article class="plan" style="--accent:${topics[artId][3]}">
        ${art(artId)}<div><h3>${name}</h3><p>${r?`${date?"":"Sudah lewat · "}${dateLabel(date||r.date)} · ${r.time} · ${repeats[r.repeat]}` :desc}</p>
        ${r&&i===1?`<button class="link" data-action="read" data-id="${r.topic}">${topics[r.topic][0]} ${icon("right")}</button>`:""}
        ${r?.repeat==="cycle"?'<p class="hint">Masukkan awal haid yang baru setiap siklus.</p>':""}
        <div class="planActions">
        ${date?`<button class="link" data-action="ics" data-id="${i}">${icon("download")} Tambah ke kalender</button>`:""}
        <button class="link" data-action="editPlan" data-id="${i}">${r?"Ubah":"Atur jadwal "+icon("right")}</button>
        ${r?`<button class="link danger" data-action="delete" data-id="${i}">Hapus</button>`:""}
        </div>
        ${r?.repeat==="cycle"?`<details class="renew"><summary>Ingatkan tiap bulan</summary>
          <p>Impor satu kali untuk mengingatkanmu setiap tanggal 1 agar mengecek jadwal siklus. Ini hanya pengingat untuk memperbarui tanggal, tanpa memprediksi waktu haid atau SADARI.</p>
          <button class="link" data-action="renew">${icon("download")} Unduh pengingat bulanan</button></details>`:""}
        </div></article>`;
    }).join("")}</div>
    <details class="calendarHelp"><summary>Ingin diingatkan saat website ditutup?</summary><p>Pilih Tambah ke kalender pada jadwalmu, lalu buka file .ics di kalender pribadi dan simpan. Periksa alarm serta izin notifikasi kalender. Jika jadwal berubah, perbarui juga acara di kalender.</p></details>
    ${profile?"":'<button class="link" data-action="account">Masuk atau daftar</button>'}`,"reminderDialog");
}
function editPlan(i){
  const r=state.plans[i],today=localDate(new Date()),date=r&&nextDate(r)||plusDays(today,1);
  show(plans[i][0],`
    <button class="link" data-action="remind">${icon("left")} Semua pengingat</button>
    <p class="lead">${["Pilih cara menentukan jadwal SADARI. Jika menemukan perubahan baru, segera hubungi tenaga kesehatan tanpa menunggu jadwal ini.","Pilih modul untuk dipelajari kembali. Kamu bisa kembali ke materi lewat daftar pengingat.","Masukkan tanggal dan jam janji yang disepakati bersama tenaga kesehatan. Fitur ini tidak memesan layanan medis."][i]}</p>
    <form id="reminder" data-kind="${i}">
    ${i===0?`<label>Dasar jadwal<select name="mode" id="mode">
       <option value="cycle">Hari pertama menstruasi</option>
       <option value="monthly" ${r?.repeat==="monthly"?"selected":""}>Tanggal tetap bulanan / setelah menopause</option>
    </select></label>
    <div id="cycle"><label>Hari pertama menstruasi<input type="date" name="start" id="start" required min="1900-01-01" max="${today}"></label>
      <p class="hint">Hari pertama haid dihitung sebagai hari ke-1. Pilih satu hari antara hari ke-7 dan ke-10. Tanggal awal haid tidak disimpan.</p>
      <div id="range" aria-live="polite"></div>
    </div>`:""}
    ${i===1?`<label>Modul belajar<select name="topic">${topics.map(([name],j)=>`<option value="${j}" ${(r?.topic??4)===j?"selected":""}>${name}</option>`).join("")}</select></label>
      <label>Ulangi<select name="repeat" id="repeat">${["once","weekly","monthly"].map(k=>`<option value="${k}" ${(r?.repeat||"weekly")===k?"selected":""}>${repeats[k]}</option>`).join("")}</select></label>`:""}
    <div class="fields">
      <label id="dateField">${i===2?"Tanggal janji":"Tanggal pertama"}<input type="date" name="date" required min="${today}" max="9999-12-31" value="${i===2&&!r?"":date}"></label>
      <label>Jam setempat<input type="time" name="time" required value="${r?.time||(i===2?"":"08:00")}"></label>
    </div>
    <div id="timeInfo" class="mini" role="status"></div><div id="recap" class="hint" aria-live="polite"></div>
    <div class="error" role="alert"></div>
    <div class="buttons"><button type="submit" class="btn">${r?"Perbarui":"Simpan"} jadwal</button><button type="button" class="link" data-action="remind">Batal</button></div>
    </form>`,"reminderDialog");
  const f=$("#reminder");
  f.addEventListener("input",event=>{if(event.target.name!=="day")refreshPlan(f);else updateTimeHint(f)});
  f.addEventListener("change",event=>{if(event.target.name!=="day")refreshPlan(f);else updateTimeHint(f)});
  refreshPlan(f);
}
function updateTimeHint(f){
  const el=f.elements,cycle=el.mode?.value==="cycle";
  const date=cycle?el.day?.value:el.date.value,time=el.time.value,now=new Date();
  const future=date&&time&&new Date(date+"T"+time)>now;
  const send=f.querySelector('button[type=submit]');
  send.disabled=!future;
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||"lokal";
  const stamp=now.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  const msg=cycle&&!el.start.value?"Isi hari pertama haid untuk menampilkan pilihan.":cycle&&!el.start.validity.valid?"Gunakan tanggal awal haid hari ini atau sebelumnya.":!time?"Lengkapi jam pengingat.":!date?(cycle?"Tidak ada waktu tersisa pada rentang ini. Cek jam yang dipilih.":"Pilih tanggal pengingat."):!future?"Waktu sudah lewat. Pilih jam yang lebih akhir atau tanggal mendatang.":"Jadwal terpilih · "+dateLabel(date)+" pukul "+time;
  f.querySelector(".error").textContent="";
  $("#timeInfo").textContent="Sekarang · "+dateLabel(localDate(now))+" pukul "+stamp+" ("+zone+"). "+msg;
}
function refreshPlan(f){
  const el=f.elements,mode=el.mode?.value||el.repeat?.value||"once",cycle=mode==="cycle";
  f.querySelector(".error").textContent="";
  if(el.mode){
    $("#cycle").hidden=!cycle;
    el.start.disabled=!cycle;
    $("#dateField").hidden=cycle;el.date.disabled=cycle;
    const start=el.start.value;
    if(cycle&&start&&el.start.validity.valid){
      const choices=[6,7,8,9].map(n=>plusDays(start,n));
      const selected=el.day?.value;
      const valid=choices.filter(date=>new Date(date+"T"+(el.time.value||"23:59"))>new Date());
      $("#range").innerHTML=`<div class="mini"><b>${dateLabel(choices[0])} – ${dateLabel(choices[3])}</b>
        ${valid.length?`<label>Pilih hari SADARI<select name="day" required>${choices.map((d,j)=>`<option value="${d}" ${!valid.includes(d)?"disabled":""} ${d===(valid.includes(selected)?selected:valid[0])?"selected":""}>Hari ke-${j+7} · ${dateLabel(d)}</option>`).join("")}</select></label>`:"<p>Rentang ini sudah lewat pada jam yang dipilih. Cek tanggal atau jam. Gunakan tanggal haid yang sebenarnya untuk siklus berikutnya.</p>"}
      </div>`;
    }else $("#range").innerHTML="";
  }
  updateTimeHint(f);
  $("#recap").textContent=cycle?"Berlaku untuk satu siklus. Perbarui tanggal saat haid berikutnya dimulai.":mode==="monthly"?"Berulang pada tanggal yang sama. Jika tanggal itu tidak ada, digunakan hari terakhir bulan tersebut.":"";
}
function schedule(form){
  if(!profile)return locked("remind");
  const data=new FormData(form),i=Number(form.dataset.kind),time=data.get("time"),
    repeat=data.get("mode")||data.get("repeat")||"once",date=data.get(repeat==="cycle"?"day":"date");
  const fail=msg=>form.querySelector(".error").textContent=msg;
  if(!date||!(new Date(date+"T"+time)>new Date())){refreshPlan(form);return fail("Periksa lagi tanggal dan jam yang tersedia sebelum menyimpan.")}
  if(repeat==="cycle"&&![6,7,8,9].some(n=>plusDays(data.get("start"),n)===date))return fail("Periksa kembali hari pertama haid.");
  const r={date,time,repeat,id:Date.now()+"-"+i};
  if(i===1)r.topic=Number(data.get("topic"));
  state.plans[i]=r;save();
  reminder("Jadwal "+(profile?"disimpan di profil":"dibuat di tab ini")+". "+(state.alerts?"Notifikasi browser aktif selama halaman terbuka.":"Aktifkan notifikasi atau tambahkan ke kalender."));
}
function deletePlan(i){
  show("Hapus jadwal?",`<p>${plans[i][0]} akan dihapus dari website. Jika sudah diimpor, hapus juga acaranya di kalender.</p>
  <div class="buttons">${btn("remind","Batal",true)}${btn("confirmDelete","Hapus jadwal",false,i)}</div>`);
}
function calendar(i,renew=false){
  const now=new Date();
  const r=renew?{id:"renew-"+state.plans[0].id,date:localDate(new Date(now.getFullYear(),now.getMonth()+1,1,12)),time:"09:00",repeat:"monthly"}:state.plans[i];
  const stamp=new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const title=renew?"Perbarui jadwal pribadi":i===1?"Belajar · "+topics[r.topic][0]:plans[i][2];
  const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//BreastAware//Health Reminder//ID","BEGIN:VEVENT","UID:"+r.id+"@breastaware.local","DTSTAMP:"+stamp,
    "DTSTART:"+r.date.replaceAll("-","")+"T"+r.time.replace(":","")+"00","DURATION:PT15M","SUMMARY:"+title,"CLASS:PRIVATE"];
  if(r.repeat==="monthly"){
    const day=Number(r.date.slice(-2));
    const rule=day<=28?"":";BYMONTHDAY="+Array.from({length:day-27},(_,j)=>28+j).join(",")+";BYSETPOS=-1";
    lines.push("RRULE:FREQ=MONTHLY"+rule);
  }
  if(r.repeat==="weekly")lines.push("RRULE:FREQ=WEEKLY");
  lines.push("BEGIN:VALARM","TRIGGER:-PT"+(i===2?60:10)+"M","ACTION:DISPLAY","DESCRIPTION:"+title,"END:VALARM","END:VEVENT","END:VCALENDAR","");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([lines.join("\r\n")],{type:"text/calendar;charset=utf-8"}));
  a.download=renew?"Perbarui-jadwal.ics":"Jadwal-"+(i+1)+".ics";a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
