"use strict";
let labCleanup=()=>{};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function practicePath(type,left){
  const offset=left?9.5:-9.5,sign=left?-1:1,points=[];
  if(type==="spiral"){
    for(let i=0;i<25;i++){
      const a=4*Math.PI*i/24,r=6.6*(1-i/26);
      points.push([offset+sign*r*Math.sin(a),r*Math.cos(a),3.55]);
    }
  }else{
    for(let j=0;j<5;j++){
      const h=[4.6,6,6.5,6,4.6][j];
      for(let i=0;i<5;i++)points.push([offset+sign*(j-2)*2.8,h*(1-i/2)*(j%2?-1:1),3.55]);
    }
  }
  return points;
}
function simulation3D(initial=0){
 let mode="explore",choice=clamp(initial,0,15),side=false,pattern="vertical",step=0,guess=null,checked=false;
 let view,drag=null,pending=0,keyboard=null,disposed=false;
 const getTarget=()=>inserts[choice];
 const modes=[["explore","Jelajahi"],["mark","Uji lokasi"],["trace","Latihan pola"]];
 const tool=(act,text,cls="")=>`<button type="button" class="${cls}" data-tool="${act}">${text}</button>`;
 show("Simulasi SADARI 3D",`
 <div class="labTabs">${modes.map(([id,label])=>tool(id,label)).join("")}</div>
 <div class="labLayout">
 <div class="labView">
 <div class="labScene">
   <canvas id="labCanvas" tabindex="0" aria-label="Model silikon MANPRO V4. Geser atau gunakan tombol panah untuk memutar."></canvas>
   <div class="labTag">MANPRO V4</div><span id="labAngle"></span>
 </div>
 <div class="labTools"></div>
 <div class="labMessage"><p id="labTip" class="hint"></p>
 <div id="labStatus" role="status"></div></div>
 </div>
 <aside id="labPanel"></aside>
 </div>
 <details class="labHelp"><summary>Tentang model dan cara penilaian</summary><p>Model silikon dari MANPRO V4 memiliki 16 benjolan buatan. Huruf R dan L mengikuti sisi kanan dan kiri model. Saat dilihat dari depan, kanan model berada di kiri layar. B1–B8 mengikuti nomor pada berkas. Warna adalah ilustrasi. Sifat keras atau lunak diambil dari nama komponen dan tidak dapat dirasakan melalui layar.</p>
 <p>Lokasi dinilai pada tampak depan dengan toleransi sekitar 7% dari lebar satu sisi model. Setiap jawaban yang sesuai untuk lokasi, bentuk, dan konsistensi bernilai satu poin. Latihan pola hanya menghitung titik panduan yang diikuti. Semua hasil ini untuk latihan pada alat peraga dan tidak menentukan diagnosis.</p>
 <div class="buttons">${btn("legacy","Latihan peta 2D",true)}${btn("read","Panduan SADARI",true,4)}${btn("dashboard","Dashboard",true)}</div></details>`,"labDialog");
 const canvas=$("#labCanvas"),engine=scene3D(canvas),ctx=engine.ctx,box=$("#labPanel"),tip=$("#labTip"),tools=$(".labTools");
 const status=msg=>$("#labStatus").textContent=msg;
 const paths=()=>practicePath(pattern,side);
 function defaultView(){
   view={yaw:0,pitch:0,x:0,y:.7,zoom:1,alpha:mode==="explore"?.34:1,active:choice,only:false};
   if(mode==="trace"){view.x=side?9.5:-9.5;view.y=0;view.zoom=1.18}
 }
 function point(x,y,r,fill,stroke="#fff",label=""){
    ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=1.7*engine.ratio;ctx.stroke();
    if(label){
      ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="bold "+Math.round(12*engine.ratio)+"px DM,Arial";
      ctx.fillStyle="#fff";ctx.fillText(label,x,y);
    }
 }
 function overlay(){
   const r=engine.ratio,proj=p=>engine.project(...p),sel=proj(getTarget().center);
   if(mode==="explore"&&view.alpha<1){
     const radius=Math.max(10*r,Math.max(...getTarget().size)*engine.unit*.65+3*r);
     point(...sel,radius,"#ab23461a","#fff");
     point(...sel,radius+2*r,"transparent","#b62b55");
   }else if(mode==="mark"){
     if(checked){
       ctx.beginPath();ctx.moveTo(...proj(guess));ctx.lineTo(...sel);ctx.strokeStyle="#244e49";ctx.lineWidth=2*r;ctx.setLineDash([5*r,4*r]);ctx.stroke();ctx.setLineDash([]);
       point(...sel,1.35*engine.unit,"#00705e40","#006d5b");
       point(...sel,6*r,"#006d5b");
     }
     if(guess)point(...proj(guess),7*r,"#b22c59");
   }else if(mode==="trace"){
     const pts=paths().map(proj);
     for(let i=1;i<pts.length;i++){
       ctx.beginPath();ctx.moveTo(...pts[i-1]);ctx.lineTo(...pts[i]);
       ctx.strokeStyle=i<step?"#006d5b":"#fff";ctx.lineWidth=2.4*r;ctx.setLineDash(i<step?[]:[4*r,3*r]);ctx.stroke();
     }
     ctx.setLineDash([]);
     pts.forEach((p,i)=>{if(i!==step)point(...p,(i<step?4.5:3.2)*r,i<step?"#006d5b":"#915365")});
     if(pts[step])point(...pts[step],12*r,"#a92e54","#fff",String(step+1));
   }
   if(keyboard&&!checked)point(...proj(keyboard),9*r,"#ffffff42","#093e43");
 }
 function paint(low=false){
   if(disposed||!canvas.isConnected)return;
   engine.render(view,low);overlay();
   $("#labAngle").textContent=mode==="trace"?(side?"Kiri model":"Kanan model"):Math.abs(view.yaw)<.001&&Math.abs(view.pitch)<.001?"Tampak depan":Math.round(view.yaw*180/Math.PI)+"°";
 }
 function refresh(){engine.restore();overlay()}
 function request(){
   if(!pending)pending=requestAnimationFrame(()=>{pending=0;paint(!!drag?.moved)});
 }
 const spotList=()=>inserts.map((t,i)=>`<option value="${i}" ${i===choice?"selected":""}>${t.key} · ${t.side} model</option>`).join("");
 function explorePanel(){
   const t=getTarget();
   box.innerHTML=`<div class="eyebrow">16 benjolan buatan</div><label>Pilih komponen<select id="pinSelect">${spotList()}</select></label>
    <div class="pinStats"><span>Bentuk<b>${t.shape}</b></span><span>Konsistensi<b>${t.feel}</b></span></div>
    <label class="labelRange">Opasitas permukaan <output id="alphaText">${Math.round(view.alpha*100)}%</output>
    <input type="range" id="labAlpha" aria-label="Opasitas permukaan" min="0" max="100" value="${Math.round(view.alpha*100)}"></label>
    <div class="rangeEnds"><span>Bagian dalam</span><span>Permukaan</span></div>
    <label class="onlyPin"><input type="checkbox" id="labOnly" ${view.only?"checked":""}> Hanya benjolan terpilih</label>
    <div class="labRow">${tool("focus","Perbesar titik","link")}${tool("qr3","QR titik","link")}</div>
    ${tool("mark","Uji lokasi "+t.key,"btn wide")}`;
   tip.textContent="Geser untuk memutar 360°. Ketuk benjolan untuk melihat cirinya. Cincin merah menunjukkan pilihanmu.";
   tools.innerHTML=`<div class="labZoom">${tool("minus","−")}${tool("plus","+")}</div>${tool("reset","Tampak depan","link")}${tool("random","Acak titik","link")}`;
   tools.querySelector('[data-tool="minus"]').setAttribute("aria-label","Perkecil");
   tools.querySelector('[data-tool="plus"]').setAttribute("aria-label","Perbesar");
   canvas.setAttribute("aria-label","Model 3D. Geser atau gunakan tombol panah untuk memutar.");
 }
 function markPanel(){
   tip.textContent="Pada tampak depan, sisi kanan model ada di kiri layar. Ketuk permukaan untuk memasang penanda merah. Gunakan tombol panah dan Enter jika memakai keyboard.";
   tools.innerHTML=`<span class="sideLabel">R · Kanan model</span><span class="sideLabel">Kiri model · L</span>`;
   canvas.setAttribute("aria-label","Tandai lokasi benjolan. Gunakan tombol panah dan Enter.");
   box.innerHTML=`<div class="eyebrow">Uji ingatan · ${getTarget().key}</div><h3>Di mana letaknya?</h3>
    <p>Ingat kembali posisi dan ciri komponen yang tadi kamu lihat.</p>
    <label>Bentuk<select id="labShape"><option value="">Pilih bentuk</option><option>Bulat</option><option>Oval</option><option>Tidak beraturan</option></select></label>
    <label>Konsistensi<select id="labFeel"><option value="">Pilih konsistensi</option><option>Keras</option><option>Lunak</option></select></label>
    ${tool("check","Periksa jawaban","btn wide")}
    ${tool("explore","Lihat model lagi","link wide")}`;
 }
 function checkMark(){
   if(checked)return;
   if(!guess){status("Ketuk dahulu lokasi pada model.");canvas.focus();return}
   const shape=$("#labShape").value,feel=$("#labFeel").value;
   if(!shape||!feel){status("Pilih bentuk dan konsistensi terlebih dahulu.");$(shape?"#labFeel":"#labShape").focus();return}
   const t=getTarget(),pos=Math.hypot(guess[0]-t.center[0],guess[1]-t.center[1])<=1.35;
   const correct=[pos,shape===t.shape,feel===t.feel],score=correct.filter(Boolean).length;
   checked=true;keyboard=null;
   logStudy("pin",score,3);save();status("");
   box.innerHTML=`<div class="eyebrow">Hasil · ${t.key}</div><h3>${score} dari 3 tepat</h3>
   ${["Lokasi · "+t.side+" model","Bentuk · "+t.shape,"Konsistensi · "+t.feel].map((label,i)=>`<p class="${correct[i]?"positive":"danger"}">${correct[i]?"✓":"×"} ${label}</p>`).join("")}
    <p>Nilai ini hanya menunjukkan kecocokan dengan alat peraga.</p>${tool("another","Coba titik lain","btn wide")}${tool("explore","Tinjau komponen","link wide")}`;
   tip.textContent="Merah adalah tandamu. Lingkaran hijau menunjukkan area jawaban pada tampak depan.";
   refresh();
 }
 function tracePanel(){
   tools.innerHTML=`<span class="positive" id="traceCount">${step} / 25 titik</span>${tool("restart","Ulangi pola","link")}`;
   canvas.setAttribute("aria-label","Ikuti jalur berurutan. Geser atau gunakan tombol panah dan Enter.");
   tip.textContent="Ketuk atau usap titik merah bernomor secara berurutan. Jalur ini melatih urutan gerak pada model, tanpa mengukur tekanan atau menilai kondisi tubuh.";
   box.innerHTML=`<div class="eyebrow">Panduan gerak</div>
    <label>Pola<select id="labPattern"><option value="vertical" ${pattern==="vertical"?"selected":""}>Vertikal</option><option value="spiral" ${pattern==="spiral"?"selected":""}>Melingkar</option></select></label>
    <label>Sisi<select id="labSide"><option value="R" ${side?"":"selected"}>Kanan model</option><option value="L" ${side?"selected":""}>Kiri model</option></select></label>
    <p>${pattern==="vertical"?"Ikuti satu lajur dari atas ke bawah, geser ke samping, lalu naik di lajur berikutnya.":"Mulai dari lingkar luar, lalu ikuti jalur yang semakin mendekati pusat."}</p>
    <progress aria-label="Progres pola" id="pathProgress" value="${step}" max="25"></progress>
    <div id="traceEnd">${btn("read","Baca panduan SADARI",true,4)}</div>`;
 }
 function setMode(next){
   modal.scrollTop=0;
   mode=next;guess=null;step=0;checked=false;keyboard=null;drag=null;status("");
   defaultView();
   document.querySelectorAll(".labTabs button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tool===mode)));
   canvas.style.cursor=mode==="explore"?"grab":"crosshair";
   if(mode==="explore")explorePanel();else if(mode==="mark")markPanel();else tracePanel();
   paint();
 }
 function select(i,focus=false){
   choice=i;view.active=i;status("");
   if(view.alpha>=1)view.alpha=.38;
   if(focus||view.x!==0){const [x,y]=getTarget().center;view.x=x;view.y=y;view.zoom=2.4}
   explorePanel();paint();
 }
 function hit(x,y,continual=false){
   if(checked)return;
   const r=engine.ratio;
   if(mode==="explore"){
     if(view.alpha>=1){status("Buat permukaan lebih transparan untuk memilih benjolan.");return}
     let best=Infinity,selected=-1;
     for(const t of inserts){
       if(view.only&&t.index!==choice)continue;
       const [sx,sy]=engine.project(...t.center),d=Math.hypot(x-sx,y-sy);
       if(d<best&&d<=Math.max(14*r,engine.unit*t.size[0]*.68)){best=d;selected=t.index}
     }
     if(selected>=0)select(selected);
     return;
   }
   if(mode==="trace"){
     const pts=paths();if(step>=pts.length)return;
     const [tx,ty]=engine.project(...pts[step]);
     if(Math.hypot(x-tx,y-ty)>Math.max(12*r,engine.unit*.77)){
       if(!continual)status("Mulai dari titik merah nomor "+(step+1)+".");return;
     }
     step++;status("");$("#traceCount").textContent=step+" / 25 titik";$("#pathProgress").value=step;
     if(step===25){
       checked=true;keyboard=null;logStudy("path",25,25);save();
       status("Pola selesai. Kamu sudah mengikuti seluruh 25 titik.");
       $("#traceEnd").innerHTML=tool("switch","Coba sisi lainnya","btn wide");
     }
   }else{
     const pt=engine.frontPoint(x,y);
     if(!pt){status("Pilih bagian di dalam siluet model.");return}
     guess=pt;status("Penanda terpasang. Ketuk lagi untuk memindahkannya.");
   }
   refresh();
 }
 function coords(e){
   const rect=canvas.getBoundingClientRect();
   return [(e.clientX-rect.left)*canvas.width/rect.width,(e.clientY-rect.top)*canvas.height/rect.height];
 }
 function onClick(e){
   const name=e.target.closest("[data-tool]")?.dataset.tool;if(!name)return;
   if(modes.some(t=>t[0]===name)){setMode(name);return}
   switch(name){
    case "minus":case "plus":view.zoom=clamp(view.zoom*(name==="plus"?1.24:1/1.24),.65,4);paint();break;
    case "focus":select(choice,true);break;
    case "random":select((choice+1+Math.floor(Math.random()*15))%16);break;
    case "reset":setMode("explore");break;
    case "restart":setMode("trace");break;
    case "switch":side=!side;setMode("trace");break;
    case "check":checkMark();break;
    case "another":choice=(choice+1+Math.floor(Math.random()*15))%16;setMode("explore");break;
    case "qr3":qrPin(choice);break;
   }
 }
 function onInput(e){
   const t=e.target;
   if(t.id==="pinSelect")select(Number(t.value));
   if(t.id==="labAlpha"){view.alpha=t.value/100;$("#alphaText").textContent=t.value+"%";status("");request()}
   if(t.id==="labOnly"){view.only=t.checked;view.alpha=Math.min(view.alpha,.5);$("#labAlpha").value=view.alpha*100;$("#alphaText").textContent=Math.round(view.alpha*100)+"%";request()}
   if(t.id==="labPattern"){pattern=t.value;setMode("trace")}
   if(t.id==="labSide"){side=t.value==="L";setMode("trace")}
 }
 canvas.addEventListener("pointerdown",e=>{
   if(!e.isPrimary||e.button!==0)return;
   keyboard=null;canvas.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:view.yaw,pitch:view.pitch,moved:false};
   if(mode==="trace"){drag.last=coords(e);hit(...drag.last)}
 });
 canvas.addEventListener("pointermove",e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(mode==="trace"){
     const [x,y]=coords(e),[x0,y0]=drag.last;
     const n=Math.ceil(Math.hypot(x-x0,y-y0)/(6*engine.ratio));
     for(let i=1;i<=n;i++)hit(x0+(x-x0)*i/n,y0+(y-y0)*i/n,true);
     drag.last=[x,y];return;
   }
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.hypot(dx,dy)>4)drag.moved=true;
   if(mode==="explore"&&drag.moved){
     view.yaw=(drag.yaw+dx*2*Math.PI/canvas.clientWidth)%(2*Math.PI);
     view.pitch=clamp(drag.pitch+dy*.012,-Math.PI/2,Math.PI/2);request();
   }
 });
 canvas.addEventListener("pointerup",e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const tap=!drag.moved;drag=null;
   if(mode!=="trace"&&(tap||mode==="mark"))hit(...coords(e));else request();
 });
 canvas.addEventListener("pointercancel",()=>{drag=null;request()});
 canvas.addEventListener("wheel",e=>{
   if(mode!=="explore"||e.ctrlKey)return;
   e.preventDefault();view.zoom=clamp(view.zoom*Math.exp(-e.deltaY*.001),.65,4);request();
 },{passive:false});
 canvas.addEventListener("keydown",e=>{
   if(checked)return;
   const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
   if(delta){
     e.preventDefault();
     if(mode==="explore"){view.yaw+=delta[0]*.16;view.pitch=clamp(view.pitch-delta[1]*.16,-1.57,1.57);request()}
     else{keyboard=keyboard||[mode==="trace"?view.x:0,0,3.55];keyboard[0]=clamp(keyboard[0]+delta[0]*.45,-19,19);keyboard[1]=clamp(keyboard[1]+delta[1]*.45,-8,9);refresh()}
   }else if(keyboard&&e.key==="Enter"){e.preventDefault();hit(...engine.project(...keyboard))}
 });
 content.addEventListener("click",onClick);content.addEventListener("input",onInput);
 const obs=new ResizeObserver(request);obs.observe(canvas);
 labCleanup=()=>{disposed=true;obs.disconnect();cancelAnimationFrame(pending);content.removeEventListener("click",onClick);content.removeEventListener("input",onInput);labCleanup=()=>{}};
 setMode(mode);
}
function qrPin(i){
 const t=inserts[i],url=new URL(location.href);
 url.search="";url.hash="simulasi";url.searchParams.set("model",t.key);
 const local=location.protocol==="file:"||/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname);
 show("QR komponen "+t.key,`<p>${t.side} model · ${t.shape} · ${t.feel}</p><canvas class="qr" aria-label="QR ${t.key}"></canvas>
 <p>${local?"Kode lokal hanya memuat ID komponen. Untuk tautan langsung, buat QR dari situs online.":"Pindai untuk membuka titik ini. Akses mengikuti izin situs, termasuk login pada situs privat."}</p>
 <div class="buttons">${btn("modelPin","Kembali ke model",false,i)}<a id="downloadQR" class="link" download="${t.key}.png">Simpan QR</a></div>`,"qrDialog");
 paintQR(local?t.key:url.href);
}
