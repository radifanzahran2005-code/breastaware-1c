"use strict";
// Tenggat dihitung di perangkat. Tidak ada informasi kesehatan yang dikirim ke server.
const browserAlerts=()=>window.isSecureContext&&"Notification" in window&&/^https?:$/.test(location.protocol);
let notificationBusy=false;
function alarmPanel(message=""){
  const supported=browserAlerts(),denied=supported&&Notification.permission==="denied";
  const active=supported&&Notification.permission==="granted"&&state.alerts;
  const note=!supported?"Untuk notifikasi sistem, gunakan browser yang mendukung notifikasi lewat HTTPS atau Live Server di localhost.":denied?"Izin notifikasi diblokir. Ubah izin melalui pengaturan situs di browser jika ingin mengaktifkannya.":active?"Notifikasi aktif selama halaman terbuka dan profil ini digunakan.":"Izinkan notifikasi agar pengingat muncul saat halaman terbuka.";
  return `<div class="row"><b>Notifikasi browser</b><span class="statusPill">${active?"Aktif":"Nonaktif"}</span></div>
   <p>${note}</p>
   ${supported&&!denied?`<div class="planActions">${active?'<button class="link" data-action="testAlarm">Tes notifikasi</button><button class="link danger" data-action="disableAlarm">Nonaktifkan</button>':'<button class="btn" data-action="enableAlarm">Aktifkan notifikasi</button>'}</div>`:""}
   <div class="hint" aria-live="polite">${message}</div>`;
}
function updatePanel(msg){
 const panel=$("#alarmPanel");
 if(panel)panel.innerHTML=alarmPanel(msg);
}
async function notifyDevice(body,tag){
  const opts={body,tag};
  if("serviceWorker" in navigator){
    try{
      await navigator.serviceWorker.register("./sw.js",{scope:"./"});
      const registration=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,4500))]);
      await registration.showNotification("Pengingat pribadi",opts);
      return;
    }catch{}
  }
  new Notification("Pengingat pribadi",opts);
}
async function toggleAlarm(action){
 if(notificationBusy)return;
 if(action==="off"){state.alerts=false;save();updatePanel("Notifikasi untuk profil ini dinonaktifkan.");return}
 if(!browserAlerts())return updatePanel("Gunakan kalender untuk perangkat ini.");
 notificationBusy=true;
 const owner=state;
 try{
   const permission=Notification.permission==="default"?await Notification.requestPermission():Notification.permission;
   if(state!==owner)return;
   if(permission!=="granted"){
    state.alerts=false;save();updatePanel("Izin belum diberikan. Kamu tetap bisa menambahkan acara ke kalender.");return;
   }
   await notifyDevice("Ini notifikasi percobaan. Jadwalmu akan memakai judul netral seperti ini.","ba-test");
   if(state!==owner)return;
   state.alerts=true;save();updatePanel("Tes dikirim. Jika belum terlihat, cek pengaturan notifikasi perangkat.");
   checkAlarms();
 }catch{
   if(state===owner){state.alerts=false;save();updatePanel("Browser tidak dapat menampilkan notifikasi. Gunakan kalender di perangkat ini.")}
 }finally{notificationBusy=false}
}
function dueNow(r,i,now){
  // Beri toleransi satu menit saat perangkat bangun kembali atau waktu berpindah.
  const date=nextDate(r,new Date(now.getTime()-60000));
  if(!date)return null;
  const remaining=new Date(date+"T"+r.time)-now;
  const lead=(i===2?60:10)*60000;
  if(remaining>lead||remaining< -60000)return null;
  return {date,tag:"ba-"+r.id+"-"+date,time:r.time};
}
function checkAlarms(){
 const now=new Date(),banner=$("#due");
 if(!banner)return;
 const items=Object.entries(state.plans).map(([i,r])=>dueNow(r,+i,now)).filter(Boolean);
 banner.hidden=!items.length;
 banner.textContent=items.length?items.length+" agenda segera dimulai · "+items.map(x=>x.time).sort().join(" / ")+" · Lihat jadwal":"";
 if(!state.alerts||!browserAlerts()||Notification.permission!=="granted")return;
 for(const item of items){
  if(state.sent?.includes(item.tag))continue;
  state.sent=[...(state.sent||[]).slice(-8),item.tag];save();
  notifyDevice("Kamu punya agenda pukul "+item.time+". Buka jadwal untuk melihat detail.",item.tag)
   .catch(()=>{updatePanel("Notifikasi tidak tampil. Periksa izin browser dan perangkat.");notice("Ada agenda segera dimulai. Lihat pengingat.")});
 }
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkAlarms()});
window.addEventListener("focus",checkAlarms);
setInterval(checkAlarms,15000);
