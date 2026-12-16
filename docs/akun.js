"use strict";
// Profil lokal. Kunci hanya ada di memori tab selama pengguna masuk.
const profilePrefix="ba2-account-";
const emptyState=()=>({done:[],scores:{},plans:{}});
let profile=null, writing=Promise.resolve(), state=emptyState(), guestActive=false;
const privateActions=new Set(["dashboard","adapt","remind","preferences","enableAlarm","disableAlarm","testAlarm","editPlan","ics","renew","delete","confirmDelete","removeProfile","destroy","logout","onboarding"]);
const hasProgress=()=>!!(state.reading||state.done.length||state.records?.length||state.cycle?.used?.length);
const displayName=()=>state.display||profile?.name||"Tamu";
const safeText=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const bytes=n=>crypto.getRandomValues(new Uint8Array(n));
const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
const decode=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0));
const utf8=new TextEncoder();
async function makeKey(password,salt){
  const secret=await crypto.subtle.importKey("raw",utf8.encode(password),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",iterations:600000,salt:decode(salt),hash:"SHA-256"},secret,
    {name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
async function persist(user,json){
  const iv=bytes(12);
  const cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:utf8.encode(user.name)},user.key,utf8.encode(json));
  const id=profilePrefix+user.name;
  if(localStorage.getItem(id)!==user.version) throw Error("conflict");
  const value=JSON.stringify({salt:user.salt,iv:encode(iv),data:encode(cipher)});
  localStorage.setItem(id,value);
  user.version=value;
}
function save(){
  render();
  const user=profile;
  if(!user)return;
  const json=JSON.stringify(state);
  writing=writing.then(async()=>{
    if(profile!==user)return;
    try{await persist(user,json);user.failure=null}
    catch(err){
      if(profile!==user)return;
      user.failure=err.message==="conflict"?"conflict":"storage";
      saveWarning(user);
    }
  });
}
function saveWarning(user){
  const conflict=user.failure==="conflict";
  show("Perubahan belum tersimpan",`<p>${conflict?"Versi profil berubah di tab lain. Data yang lebih baru tetap aman. Tutup tab lain dan masuk kembali untuk memuat data terakhir.":"Browser gagal menyimpan data. Periksa izin dan ruang penyimpanan situs, lalu coba lagi."}</p>
  <p>Jika keluar sekarang, perubahan yang belum tersimpan akan hilang. Simpan jadwal penting ke kalender terlebih dahulu.</p>
  <div class="buttons">${conflict?btn("close","Tetap di sini"):btn("saveAgain","Coba simpan lagi")}${btn("discard","Keluar tanpa menyimpan",true)}</div>`);
}
function passwordField(name,label,autocomplete,required=true){
  return `<div class="secretField"><label for="pw-${name}">${label}</label><div class="inputWrap"><input id="pw-${name}" name="${name}" type="password" autocomplete="${autocomplete}" ${required?"required":""} minlength="8" maxlength="128" placeholder="${name==="confirm"?"Ulangi kata sandi":autocomplete==="new-password"?"Minimal 8 karakter":"Masukkan kata sandi"}"><button type="button" data-action="reveal" class="reveal" aria-label="Tampilkan ${label.toLowerCase()}" aria-pressed="false">${icon("eye")}</button></div></div>`;
}
function toggleSecret(el){
  const input=el.previousElementSibling,visible=input.type==="password";
  input.type=visible?"text":"password";
  el.setAttribute("aria-pressed",String(visible));el.innerHTML=icon(visible?"hide":"eye");
}
function account(register=false){
  if(profile){
    const count=Object.keys(state.plans).length;
    show("Profil belajar",`<div class="mini"><b>${safeText(displayName())}</b><p>@${profile.name} · ${state.done.length}/10 modul selesai · ${count} jadwal</p>
    <p>${scoreText()||"Belum ada hasil kuis."}</p></div>
    <div class="buttons">${btn("dashboard","Dashboard")}${btn("remind","Pengingat",true)}</div>
    <div class="profileLinks">${["preferences","onboarding","logout","removeProfile"].map((act,i)=>`<button class="link ${i===3?"danger":""}" data-action="${act}">${["Edit profil dan kata sandi","Panduan singkat","Keluar","Hapus profil"][i]}</button>`).join("")}</div>
    <p class="hint">Akun ini tersimpan di browser dan alamat situs ini. Muat ulang halaman untuk mengakhiri sesi.</p>`,"auth");
    return;
  }
  if(modal.open)modal.close();
  $("#app").hidden=true;$("#entry").hidden=false;
  const transfer=guestActive&&hasProgress();
  const guestInfo=[
    state.done.length&&state.done.length+" modul selesai",
    historyOf().length&&historyOf().length+" hasil latihan",
    state.reading&&"Modul "+(state.reading.i+1)+", bagian "+(state.reading.p+1)
  ].filter(Boolean).join(" · ")||"Urutan kuis sesi ini";
  $("#entryPanel").innerHTML=`<div class="authPage">
    <h2 id="entryTitle" tabindex="-1">${register?"Buat akun":"Selamat datang"}</h2>
    <p class="entryLead">${register?"Pilih nama samaran dan kata sandi khusus untuk akun lokal ini.":"Masuk untuk melanjutkan belajar dan melihat perkembanganmu."}</p>
    <form id="auth" data-create="${register}">
    <label for="loginName">Nama pengguna</label>
    <input id="loginName" name="username" autocomplete="username" required pattern="[a-zA-Z0-9_]{3,20}" title="3–20 karakter berupa huruf, angka, atau garis bawah" maxlength="20" autocapitalize="none" minlength="3" placeholder="${register?"Contoh senja_01":"Masukkan nama pengguna"}">
    ${passwordField("password","Kata sandi",register?"new-password":"current-password")}
    ${register?passwordField("confirm","Ulangi kata sandi","new-password"):""}
    ${transfer?(register?`<label class="transfer"><input type="checkbox" name="move" value="yes"><span>Pindahkan progres tamu ke akun baru<small>${guestInfo}. Jika tidak dicentang, akun dimulai dari awal dan progres tamu akan hilang.</small></span></label>`:`<p class="note">Masuk ke akun lama akan mengakhiri sesi tamu tanpa memindahkan progres. Pilih <button class="link textLink" type="button" data-action="register">Buat akun</button> untuk menyimpan progres sesi ini.</p>`):""}
    <div role="alert" class="error"></div>
    <button class="btn mainLogin" type="submit">${register?"Buat akun":"Masuk"}</button>
    </form>
    <p class="swap">${register?"Sudah punya akun?":"Belum punya akun?"} <button type="button" class="link textLink" data-action="${register?"account":"register"}">${register?"Masuk":"Buat akun"}</button></p>
    <div class="divider">atau</div>
    <button type="button" class="btn outline guestGo" data-action="enterGuest">${icon("user")}${guestActive?"Kembali ke sesi tamu":"Lanjutkan sebagai tamu"}</button>
    <p class="entryNote">${icon("lock")}<span>${register?"Akun hanya tersedia di browser dan alamat situs ini. Kata sandi yang terlupa tidak bisa dipulihkan.":"Akun tersimpan di browser ini. Progres tamu hilang saat tab ditutup atau halaman dimuat ulang."}</span></p>
  </div>`;
  window.scrollTo({top:0,behavior:"instant"});
  $("#entryTitle").focus({preventScroll:true});
}
function enterGuest(){
  if(profile)return;
  guestActive=true;openApp();
}
function openApp(newUser=false){
  $("#entry").hidden=true;$("#entryPanel").replaceChildren();$("#app").hidden=false;
  render();highlight();window.scrollTo({top:0,behavior:"instant"});
  if(!followLink()&&newUser)onboarding();
}
function locked(action){
  const [title,help]=action==="adapt"?["Latihan adaptif","Dapatkan delapan soal yang disesuaikan dengan hasil latihanmu. Kuis awal dan akhir tetap terbuka untuk tamu."]:
    action==="dashboard"?["Dashboard belajar","Lihat riwayat skor, progres modul, dan topik yang perlu kamu pelajari lagi."]:
    ["Pengingat pribadi","Simpan jadwal SADARI, belajar, dan konsultasi di profilmu."];
  show(title,`<div class="eyebrow">${icon("lock")} Khusus akun</div><p>${help}</p>
  <div class="buttons">${btn("account","Masuk")}${btn("register","Buat akun",true)}</div>
  <button class="link later" data-action="close">Mungkin nanti</button>`,"auth");
}
function renderSession(){
  const guest=!profile;
  $("#app").classList.toggle("guest",guest);
  $("#greeting").textContent=guest?"":("Selamat "+["pagi","siang","sore","malam"][[11,15,18,24].findIndex(t=>new Date().getHours()<t)]+", "+displayName()+"!");
  $("#studyMeter").hidden=guest;
  $("#endGuest").hidden=!guest;
  const start=$("#learnStart");
  if(profile&&state.reading){
    start.dataset.action="resume";start.innerHTML="Lanjutkan belajar "+icon("right");
  }else{delete start.dataset.action;start.innerHTML="Mulai Belajar "+icon("right")}
  if(guest){
    $("#teaserTitle").textContent="Kamu belajar sebagai tamu";
    $("#teaserText").innerHTML='Progres hanya berlaku di sesi ini. <button class="link textLink" data-action="register">Buat akun</button>';
  }else{
    progressTeaser();
    if(state.reading)$("#teaserText").textContent=topics[state.reading.i][0]+" · Bagian "+(state.reading.p+1)+" dari 5";
  }
}
function resumeLesson(){
  if(profile&&state.reading)read(state.reading.i,state.reading.p);
}
function onboarding(){
  show("Mulai belajar",`<p>Selamat datang, ${safeText(displayName())}!</p><div class="mini"><b>1. Kenali pemahaman awalmu</b><p>Kerjakan kuis awal atau mulai dari salah satu modul.</p></div>
  <div class="mini"><b>2. Coba simulasi 3D</b><p>Putar model dan ikuti jalur latihan bernomor.</p></div>
  <div class="mini"><b>3. Lihat perkembanganmu</b><p>Buka Dashboard untuk meninjau hasil, lalu coba latihan adaptif. Atur jadwal melalui Pengingat.</p></div>
  <div class="buttons">${btn("dashboard","Lihat dashboard")}${btn("close","Ke beranda",true)}</div>`,"auth");
}
async function authenticate(form){
  if(profile||form.dataset.busy)return;
  const data=new FormData(form),name=data.get("username").toLowerCase(),password=data.get("password"),create=form.dataset.create==="true";
  const report=msg=>form.querySelector(".error").textContent=msg;
  if(!/^[a-z0-9_]{3,20}$/.test(name)||password.trim().length<8)return report("Periksa nama dan masukkan minimal 8 karakter kata sandi.");
  if(create&&password!==data.get("confirm"))return report("Kedua kata sandi belum sama.");
  if(!crypto.subtle)return report("Buka lewat HTTPS atau localhost untuk menggunakan profil.");
  const submit=form.querySelector('[type="submit"]');
  submit.disabled=true;form.dataset.busy="yes";$("#entryPanel").inert=true;
  report("Sebentar…");
  try{
    const version=localStorage.getItem(profilePrefix+name);
    if(create&&version)return report("Nama sudah terpakai di browser ini. Pilih nama lain atau masuk.");
    if(!create&&!version)return report("Akun belum ditemukan di browser dan alamat situs ini. Coba buat akun.");
    const entry=JSON.parse(version),salt=create?encode(bytes(16)):entry.salt;
    const user={name,salt,version,key:await makeKey(password,salt)};
    if(!form.isConnected)return;
    const moving=create&&guestActive&&data.get("move")==="yes";
    let next=moving?JSON.parse(JSON.stringify(state)):emptyState();
    if(create)await persist(user,JSON.stringify(next));
    else{
      const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:decode(entry.iv),additionalData:utf8.encode(name)},user.key,decode(entry.data));
      next=JSON.parse(new TextDecoder().decode(plain));
    }
    if(!form.isConnected)return;
    guestActive=false;profile=user;state=next;
    openApp(create);
    if(moving&&modal.open&&modal.classList.contains("auth"))content.insertAdjacentHTML("afterbegin",'<p class="positive">Progres tamu berhasil dipindahkan ke akunmu.</p>');
  }catch(err){
    if(profile)throw err;
    report(err.name==="OperationError"?"Nama atau kata sandi tidak cocok di browser ini.":"Gagal mengakses akun lokal. Periksa izin penyimpanan browser dan coba lagi.");
  }finally{delete form.dataset.busy;submit.disabled=false;$("#entryPanel").inert=false}
}
function preferences(){
  if(!profile)return;
  show("Edit profil",`<form id="settings">
    <label>Nama tampilan<input required name="display" maxlength="26" value="${safeText(displayName())}"></label>
    <p class="hint">Nama pengguna untuk masuk tetap ${profile.name}.</p>
    <details><summary>Ubah kata sandi</summary>
    ${passwordField("current","Kata sandi sekarang","current-password",false)}
    ${passwordField("newpass","Kata sandi baru","new-password",false)}
    ${passwordField("confirm","Ulangi kata sandi baru","new-password",false)}
    </details><div class="error" role="alert"></div><div class="buttons"><button type="submit" class="btn">Simpan perubahan</button><button type="button" class="link" data-action="account">Batal</button></div></form>
    <button class="link later" data-action="remind">Kelola jadwal dan notifikasi</button>`,"auth");
}
async function savePreferences(form){
  const user=profile;
  if(!user||form.dataset.busy)return;
  const d=new FormData(form),display=d.get("display").trim(),old=d.get("current"),pw=d.get("newpass"),confirm=d.get("confirm");
  const fail=msg=>form.querySelector(".error").textContent=msg;
  if(!display||display.length>26)return fail("Isi nama tampilan hingga 26 karakter.");
  if((pw||old||confirm)&&(!old||pw.trim().length<8||pw!==confirm))return fail("Isi kata sandi sekarang dan ulangi kata sandi baru yang sama, minimal 8 karakter.");
  form.dataset.busy="yes";form.inert=true;
  writing=writing.then(async()=>{
    if(user!==profile||!form.isConnected)return;
    try{
      const next={...user};
      if(pw){
        const entry=JSON.parse(user.version),key=await makeKey(old,user.salt);
        await crypto.subtle.decrypt({name:"AES-GCM",iv:decode(entry.iv),additionalData:utf8.encode(user.name)},key,decode(entry.data));
        next.salt=encode(bytes(16));next.key=await makeKey(pw,next.salt);
      }
      if(user!==profile||!form.isConnected)return;
      await persist(next,JSON.stringify({...state,display}));
      Object.assign(user,next,{failure:null});state.display=display;
      render();modal.close();notice("Profil berhasil diperbarui.");
    }catch(err){
      if(err.name==="OperationError")fail("Kata sandi sekarang tidak cocok.");
      else fail("Gagal menyimpan perubahan. Periksa tab lain dan izin penyimpanan.");
    }finally{delete form.dataset.busy;form.inert=false}
  });
  await writing;
}
function leaveSession(){
  profile=null;guestActive=false;state=emptyState();
  menu(false);if(modal.open)modal.close();labCleanup();content.replaceChildren();
  if(location.hash||location.search)history.replaceState(null,"",location.pathname);
  render();account();notice("Sesi berakhir.");
}
async function logout(remove=false,discard=false){
  const user=profile;if(!user)return;
  await writing;
  if(user!==profile)return;
  if(user.failure&&!discard&&!remove)return saveWarning(user);
  if(remove){
    try{
      if(localStorage.getItem(profilePrefix+user.name)!==user.version)return notice("Profil berubah. Masuk kembali sebelum menghapus.");
      localStorage.removeItem(profilePrefix+user.name)
    }catch{notice("Profil gagal dihapus.");return}
  }
  leaveSession();
  if(remove)notice("Profil lokal dihapus.");
}
window.addEventListener("storage",e=>{
  if(profile&&(!e.key||e.key===profilePrefix+profile.name)&&e.newValue===null)leaveSession();
});
