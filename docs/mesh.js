"use strict";
// Rasterisasi ortografis langsung dari mesh MANPRO. Z-buffer dan pencahayaan per vertex
// menjaga bentuk asli walau WebGL tidak tersedia. Setiap bagian tetap memiliki ID sendiri.
const meshData=(()=>{
  const unpack=(key,Type)=>new Type(Uint8Array.from(atob(MANPRO[key]),c=>c.charCodeAt(0)).buffer);
  let cached;
  return ()=>cached||(cached={xyz:unpack("xyz",Float32Array),normal:unpack("norms",Int8Array),faces:unpack("tri",Uint16Array)});
})();
const inserts=MANPRO.parts.slice(3).map((part,id)=>{
 const [side,n,shape,feel]=part.name.split("_");
 return {...part,index:id,key:side+"-"+n,side:side==="R"?"Kanan":"Kiri",shape:shape==="tidakberaturan"?"Tidak beraturan":shape==="oval"?"Oval":"Bulat",feel:feel==="keras"?"Keras":"Lunak"};
});
function shadeRamp(rgb){
 const a=new Uint32Array(256);
 for(let i=0;i<256;i++){
   const f=.42+.72*i/255,gloss=Math.max(0,i-218)*.74;
   const [r,g,b]=rgb.map(v=>Math.min(255,Math.round(f*v+gloss)));
   a[i]=(255<<24)|(b<<16)|(g<<8)|r;
 }
 return a;
}
const colors3D=[[177,76,103],[225,174,160],[246,191,173],[14,120,107],[180,42,89],[201,224,215],[210,122,135]].map(shadeRamp);
function scene3D(canvas){
 const {xyz,normal,faces}=meshData(),ctx=canvas.getContext('2d');
 const pos=new Float32Array(xyz.length),light=new Float32Array(xyz.length/3);
 let W,H,img,pixels,z,mask,s,angle,tilt,cx,cy,ox,oy;
 function projection(x,y,z0){
   const dx=x-ox,dy=y-oy,dz=z0-3.55,u=angle[0]*dx+angle[1]*dz,w=-angle[1]*dx+angle[0]*dz;
   return [cx+s*u,cy-s*(tilt[0]*dy-tilt[1]*w)];
 }
 function drawPart(part,palette,isOuter){
   const end=part.first+part.count;
   for(let face=part.first;face<end;face+=3){
     const a=faces[face],b=faces[face+1],c=faces[face+2],ia=a*3,ib=b*3,ic=c*3;
     const ax=pos[ia],ay=pos[ia+1],bx=pos[ib],by=pos[ib+1],cx=pos[ic],cy=pos[ic+1];
     const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx)));
     const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.floor(Math.max(ay,by,cy)));
     if(x0>x1||y0>y1)continue;
     const dx=bx-ax,dy=by-ay,ex=cx-ax,ey=cy-ay,det=dx*ey-dy*ex;
     if(Math.abs(det)<1e-7)continue;
     const ud=ey/det,vd=-dy/det,az=pos[ia+2],bz=pos[ib+2]-az,cz=pos[ic+2]-az;
     const la=light[a],lb=light[b]-la,lc=light[c]-la;
     for(let y=y0;y<=y1;y++){
       let u=((x0-ax)*ey-(y-ay)*ex)/det,v=((y-ay)*dx-(x0-ax)*dy)/det,idx=W*y+x0;
       for(let x=x0;x<=x1;x++,idx++,u+=ud,v+=vd){
         if(u<-.00001||v<-.00001||u+v>1.00001)continue;
         const d=az+u*bz+v*cz;
         if(d<=z[idx])continue;
         z[idx]=d;
         if(isOuter)mask[idx]=1;
         pixels[idx]=palette[Math.min(255,Math.max(0,(la+u*lb+v*lc)|0))];
       }
     }
   }
 }
 function render(view,low=false){
   const scale=low?.86:Math.min(1.85,Math.max(1.35,window.devicePixelRatio||1));
   const w=Math.round(canvas.clientWidth*scale),h=Math.round(canvas.clientHeight*scale);
   if(!w||!h)return;
   if(W!==w||H!==h){
     canvas.width=W=w;canvas.height=H=h;
     img=ctx.createImageData(W,H);pixels=new Uint32Array(img.data.buffer);
     z=new Float32Array(W*H);mask=new Uint8Array(W*H);
   }else{pixels.fill(0);mask.fill(0)}
   z.fill(-Infinity);
   angle=[Math.cos(view.yaw),Math.sin(view.yaw)];tilt=[Math.cos(view.pitch),Math.sin(view.pitch)];
   cx=W/2;cy=H/2;ox=view.x||0;oy=view.y??.7;s=Math.min(W/42,H/21.4)*view.zoom;
   const [ca,sa]=angle,[ct,st]=tilt;
   for(let i=0,j=0;i<xyz.length;i+=3,j++){
      const x=xyz[i]-ox,y=xyz[i+1]-oy,k=xyz[i+2]-3.55,w=-sa*x+ca*k;
      pos[i]=cx+s*(ca*x+sa*k);pos[i+1]=cy-s*(ct*y-st*w);pos[i+2]=st*y+ct*w;
      const nx=normal[i]/127,ny=normal[i+1]/127,nz=normal[i+2]/127,d=-sa*nx+ca*nz;
      const u=ca*nx+sa*nz,v=ct*ny-st*d,t=st*ny+ct*d;
      const diffuse=Math.max(0,-.42*u+.59*v+.695*t);
      const highlight=Math.max(0,-.19*u+.39*v+.901*t)**24;
      light[j]=52+147*diffuse+33*Math.max(0,t)+34*highlight+13*Math.max(0,-v);
   }
   const alpha=view.alpha;
   for(let i=0;i<3;i++)drawPart(MANPRO.parts[i],colors3D[i],true);
   if(alpha<1){
     const op=Math.round(alpha*255)<<24;
     for(let i=0;i<pixels.length;i++)if(mask[i])pixels[i]=(pixels[i]&0xffffff)|op;
     z.fill(-Infinity);
     for(const item of inserts){
       if(view.only&&view.active!==item.index)continue;
       drawPart(item,colors3D[view.active===item.index?4:3],false);
     }
   }
   ctx.putImageData(img,0,0);
 }
 return {render,project:projection,ctx,restore(){if(img)ctx.putImageData(img,0,0)},get unit(){return s},get ratio(){return W/canvas.clientWidth},
  frontPoint(x,y){
   const i=Math.round(y)*W+Math.round(x);
   if(!mask[i]||x<0||x>=W||y<0||y>=H)return null;
   return [(x-cx)/s+ox,(cy-y)/s+oy,3.55];
  }
 };
}
