(()=>{
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const W=480,H=360;
let root,vid,stream,shots=[],busy=0,run=0,sty="ticket",strip=null,meta=null,q={};

function build(){
  const d=document.createElement("div");
  d.innerHTML=`<div id="pb" role="dialog" aria-modal="true" aria-label="Photo booth" hidden>
<div class="pbw">
<div class="pbh"><b>PHOTO BOOTH</b><button type="button" class="pbx" aria-label="Close">&times;</button></div>
<div class="pbv"><video playsinline muted></video><div class="pbn"></div><div class="pbf"></div><p class="pbm"></p></div>
<div class="pbr" hidden><img alt="Your photo strip"></div>
<div class="pbs"><i></i><i></i><i></i><i></i></div>
<div class="pba">
<button type="button" class="pbg">Start</button><button type="button" class="pbp">Gallery</button><input class="pbi" type="file" accept="image/*" multiple hidden>
<span class="pbt" hidden><button type="button" data-s="ticket" class="on">Ticket</button><button type="button" data-s="film">Film</button><button type="button" data-s="movie">Movie</button><button type="button" data-s="news">News</button><button type="button" data-s="flight">Flight</button></span>
<button type="button" class="pbd" hidden>Download PNG</button>
</div></div></div>`;
  root=d.firstElementChild;document.body.append(root);
  const f=s=>root.querySelector(s);
  q={w:f(".pbw"),v:f("video"),n:f(".pbn"),f:f(".pbf"),m:f(".pbm"),r:f(".pbr"),img:f(".pbr img"),th:[...root.querySelectorAll(".pbs i")],go:f(".pbg"),t:f(".pbt"),d:f(".pbd"),x:f(".pbx"),pk:f(".pbp"),fi:f(".pbi")};
  vid=q.v;
  q.x.onclick=close;
  q.pk.onclick=()=>{if(!busy)q.fi.click()};
  q.fi.onchange=async()=>{
    const fs=[...q.fi.files].slice(0,4);q.fi.value="";if(!fs.length||busy)return;
    busy=1;run++;stop();msg("loading photos...");const L=[];
    for(const f of fs){try{L.push(await crop(f))}catch(e){}}
    if(!L.length){msg("couldn't read those photos.");busy=0;return}
    shots=[0,1,2,3].map(i=>L[i%L.length]);meta=mkMeta();
    q.th.forEach((t,i)=>t.style.backgroundImage=`url("${shots[i].toDataURL("image/jpeg",.6)}")`);
    msg(L.length<4?"tip: pick 4 photos for a full strip.":"");await show();fin()};
  root.addEventListener("click",e=>{if(e.target===root)close()});
  q.go.onclick=async()=>{if(busy)return;if(!stream)await cam();if(stream)shoot()};
  q.t.onclick=async e=>{const b=e.target.closest("button");if(!b||busy||!shots.length)return;sty=b.dataset.s;mark();await show()};
  q.d.onclick=()=>strip&&strip.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="azra-photobooth-"+sty+".png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},"image/png");
  document.addEventListener("keydown",e=>{if(e.key=="Escape"&&!root.hidden)close()});
}
const msg=t=>q.m.textContent=t||"";
const mark=()=>q.t.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.s==sty));
const pop=(el)=>{el.classList.remove("on");void el.offsetWidth;el.classList.add("on")};
const stop=()=>{if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;if(vid)vid.srcObject=null};

async function cam(){
  msg("starting camera...");q.go.disabled=true;
  try{
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw 0;
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:1280},height:{ideal:960}},audio:false});
    vid.srcObject=stream;await vid.play();msg("");
  }catch(e){stream=null;msg("camera unavailable. it needs HTTPS and camera permission.")}
  q.go.disabled=!stream;
}
function grab(){
  const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  const vw=vid.videoWidth||W,vh=vid.videoHeight||H;let sw=vw,sh=vw*3/4;if(sh>vh){sh=vh;sw=vh*4/3}
  x.translate(W,0);x.scale(-1,1);x.drawImage(vid,(vw-sw)/2,(vh-sh)/2,sw,sh,0,0,W,H);return c;
}
async function shoot(){
  const my=++run;busy=1;shots=[];strip=null;
  q.w.classList.remove("done");q.r.hidden=q.t.hidden=q.d.hidden=true;q.go.disabled=true;
  q.th.forEach(t=>t.style.backgroundImage="");
  for(let i=0;i<4;i++){
    for(let n=3;n>0;n--){q.n.textContent=n;pop(q.n);await wait(1000);if(my!=run)return}
    q.n.textContent="";pop(q.f);const c=grab();shots.push(c);
    q.th[i].style.backgroundImage=`url("${c.toDataURL("image/jpeg",.6)}")`;
    await wait(700);if(my!=run)return;
  }
  stop();meta=mkMeta();await show();if(my!=run)return;fin();
}
const fin=()=>{q.w.classList.add("done");q.r.hidden=q.t.hidden=q.d.hidden=false;q.go.textContent="Retake";q.go.disabled=false;busy=0};
const mkMeta=()=>({row:String(1+Math.random()*9|0).padStart(2,"0"),seat:1+Math.random()*40|0,gate:"ABC"[Math.random()*3|0]+(1+Math.random()*30|0),sit:(1+Math.random()*30|0)+"ABCDEF"[Math.random()*6|0],bars:Array.from({length:70},()=>1+Math.random()*3|0)});
async function crop(f){const b=await createImageBitmap(f),c=document.createElement("canvas");c.width=W;c.height=H;let sw=b.width,sh=b.width*3/4;if(sh>b.height){sh=b.height;sw=b.height*4/3}c.getContext("2d").drawImage(b,(b.width-sw)/2,(b.height-sh)/2,sw,sh,0,0,W,H);return c}
async function show(){strip=await render(sty);q.img.src=strip.toDataURL("image/png")}

const PF="'Playfair Display',Georgia,serif",SM="'Space Mono',monospace";
const mc=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");return{c,x,t:(s,a,b,f,k,al="center")=>{x.font=f;x.fillStyle=k;x.textAlign=al;x.fillText(s,a,b)}}};
const wrap=(x,s,mw)=>{const o=[];let l="";for(const w of s.split(" ")){const n=l?l+" "+w:w;if(x.measureText(n).width>mw&&l){o.push(l);l=w}else l=n}o.push(l);return o};
const when=()=>{const n=new Date();return{n,d:n.toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"}),s:n.toLocaleDateString("en-GB",{day:"2-digit",month:"short"}).toUpperCase(),t:n.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}};
const RN={
movie(){
  const pad=80,gap=22,top=300,w=W+pad*2,y0=top+4*H+3*gap,h=y0+200,{c,x,t}=mc(w,h),R="#b5222b",B="#2f64a3",D=when(),a=w*.52,b=w*.76;
  x.fillStyle=B;x.fillRect(0,0,w,h);x.fillStyle="#fbf5e4";x.fillRect(24,24,w-48,h-48);
  x.fillStyle=B;for(let y=24;y<h-24;y+=28)for(const sx of[24,w-24]){x.beginPath();x.arc(sx,y,9,0,7);x.fill()}
  x.strokeStyle=R;x.lineWidth=2;x.strokeRect(44,44,w-88,h-88);
  t("MOVIE",w/2,128,"900 68px "+PF,R);t("T I C K E T S",w/2,162,"700 20px "+PF,R);
  x.beginPath();x.rect(44,184,w-88,88);x.moveTo(a,184);x.lineTo(a,272);x.moveTo(b,184);x.lineTo(b,272);x.stroke();
  t(D.d,(44+a)/2,218,"700 22px "+PF,R);t(D.t.replace(":","."),(44+a)/2,256,"900 30px "+PF,R);
  t("ROW",(a+b)/2,218,"700 20px "+PF,R);t(meta.row,(a+b)/2,256,"900 30px "+PF,R);
  t("SEAT",(b+w-44)/2,218,"700 20px "+PF,R);t(meta.seat,(b+w-44)/2,256,"900 30px "+PF,R);
  for(let i=0;i<4;i++){const y=top+i*(H+gap);x.fillStyle=R;x.fillRect(pad-4,y-4,W+8,H+8);x.drawImage(shots[i],pad,y)}
  t("THANK YOU ★ SEE YOU AGAIN ★ THANK YOU",w/2,y0+36,"700 15px "+PF,B);
  x.strokeRect(64,y0+56,w-128,84);t("AZRAEL CINEMA",w/2,y0+110,"900 40px "+PF,R);
  return c},
news(){
  const pad=56,gap=16,w=W+pad*2,yb=234+4*(H+gap)+78,h=yb+230,{c,x,t}=mc(w,h),K="#12222f",D=when();
  x.fillStyle="#f1ebdf";x.fillRect(0,0,w,h);x.fillStyle=K;x.fillRect(pad,34,92,34);x.fillRect(w-pad-92,34,92,34);
  t("BREAKING",pad+46,49,"700 10px "+SM,"#fff");t("NEWS",pad+46,62,"700 10px "+SM,"#fff");
  t("SPECIAL",w-pad-46,49,"700 10px "+SM,"#fff");t("EDITION",w-pad-46,62,"700 10px "+SM,"#fff");
  t("The Azrael Times",w/2,62,"italic 900 32px "+PF,K);x.fillRect(pad,82,W,3);
  t("VOL. 01 · NO. "+D.n.getDate()+" · "+D.s+" "+D.n.getFullYear(),w/2,104,"700 11px "+SM,K);
  t("Capture your",w/2,150,"italic 700 28px "+PF,K);t("STORY TODAY",w/2,206,"900 58px "+PF,K);x.fillRect(pad,218,W,3);
  let y=234;
  for(let i=0;i<4;i++){
    x.fillStyle=K;x.fillRect(pad-3,y-3,W+6,H+6);x.drawImage(shots[i],pad,y);y+=H+gap;
    if(i==1){x.fillStyle=K;x.fillRect(pad,y,W,2);x.fillRect(pad,y+62,W,2);t("EVERY SMILE IS A HEADLINE.",w/2,y+26,"900 17px "+PF,K);t("KEEP THE ONES THAT MATTER.",w/2,y+48,"900 17px "+PF,K);y+=78}
  }
  x.font="400 17px "+PF;
  wrap(x,"A photo is more than a picture. It keeps a small piece of today safe, so that someday you can look back, laugh at the faces you made, and remember exactly how it felt to be here.",W).forEach((l,i)=>t(l,pad,yb+16+i*24,"400 17px "+PF,K,"left"));
  x.fillStyle=K;x.fillRect(pad,h-76,W,40);t("PHOTOBOOTH ✱ AZRAEL STUDIO ✱ NEWSPAPER",w/2,h-51,"700 12px "+SM,"#fff");
  return c},
flight(){
  const L=50,gap=16,top=270,sx=L+W+40,w=sx+96,y0=top+4*H+3*gap,h=y0+170,{c,x,t}=mc(w,h),R="#ee3b30",K="#1d1d1d",D=when();
  x.fillStyle="#f3f1ea";x.fillRect(0,0,w,h);x.fillStyle=R;x.fillRect(sx,0,96,h);
  t("FLIGHT",L,54,"700 13px "+SM,R,"left");t("AZ 026",L,84,"700 30px "+SM,K,"left");
  t("FROM",L,126,"700 13px "+SM,R,"left");t("TO",L+W,126,"700 13px "+SM,R,"right");
  t("INA",L,178,"700 64px "+SM,K,"left");t("MEM",L+W,178,"700 64px "+SM,K,"right");t("✈",L+W/2,170,"40px sans-serif",K);
  x.fillStyle=K;x.fillRect(L,194,W,2);
  [["DATE",D.s],["GATE",meta.gate],["TIME",D.t],["SEAT",meta.sit]].forEach(([k,v],i)=>{t(k,L+i*130,222,"700 12px "+SM,R,"left");t(v,L+i*130,248,"700 20px "+SM,K,"left")});
  for(let i=0;i<4;i++){const y=top+i*(H+gap);x.fillStyle=K;x.fillRect(L-3,y-3,W+6,H+6);x.drawImage(shots[i],L,y)}
  let bx=L;meta.bars.forEach((n,i)=>{if(bx<L+W-4){if(i%2){}else{x.fillStyle=K;x.fillRect(bx,y0+30,n*3,64)}bx+=n*3}});
  t("GATE CLOSES 25 MINUTES BEFORE DEPARTURE",L,y0+126,"700 12px "+SM,R,"left");
  x.strokeStyle="#fff9";x.lineWidth=2;x.setLineDash([8,8]);x.beginPath();x.moveTo(sx,0);x.lineTo(sx,h);x.moveTo(sx,h-190);x.lineTo(w,h-190);x.stroke();x.setLineDash([]);
  x.save();x.translate(sx+58,36);x.rotate(Math.PI/2);t("AZRAEL AIRLINES TICKET ✈",0,0,"700 24px "+SM,"#fff","left");x.restore();
  x.save();x.translate(sx+58,h-165);x.rotate(Math.PI/2);t("BOARDING PASS",0,0,"700 20px "+SM,"#fff","left");x.restore();
  return c}
};
async function render(s){
  try{await Promise.all([document.fonts.load("700 64px Oswald"),document.fonts.load("28px VT323"),document.fonts.load("900 40px 'Playfair Display'"),document.fonts.load("italic 900 40px 'Playfair Display'"),document.fonts.load("700 40px 'Space Mono'")])}catch(e){}
  if(RN[s])return RN[s]();
  const f=s=="film",pad=f?70:48,gap=f?30:22,top=f?60:150,bot=f?90:130;
  const w=W+pad*2,h=top+4*H+3*gap+bot,c=document.createElement("canvas");c.width=w;c.height=h;
  const x=c.getContext("2d"),y0=top+4*H+3*gap,date=new Date().toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"}).toUpperCase();
  x.textAlign="center";
  if(!f){
    const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#0a2a8a");g.addColorStop(1,"#030b2e");x.fillStyle=g;x.fillRect(0,0,w,h);
    x.strokeStyle="#9cc7ffaa";x.lineWidth=3;x.strokeRect(14,14,w-28,h-28);
    x.fillStyle="#9cc7ff66";for(let y=44;y<h-30;y+=36){x.beginPath();x.arc(31,y,5,0,7);x.arc(w-31,y,5,0,7);x.fill()}
    x.fillStyle="#fff";x.font="700 64px Oswald, sans-serif";x.fillText("PHOTO BOOTH",w/2,92);
    x.fillStyle="#9cc7ff";x.font="28px VT323, monospace";x.fillText("ADMIT ONE · ROW B2 · SHOW 02",w/2,126);
    for(let i=0;i<4;i++){const y=top+i*(H+gap);x.fillStyle="#eaf3ff";x.fillRect(pad-6,y-6,W+12,H+12);x.drawImage(shots[i],pad,y)}
    x.strokeStyle="#9cc7ff99";x.lineWidth=2;x.setLineDash([10,8]);x.beginPath();x.moveTo(pad,y0+26);x.lineTo(w-pad,y0+26);x.stroke();x.setLineDash([]);
    x.fillStyle="#fff";x.font="700 44px Oswald, sans-serif";x.fillText("AZR",w/2,y0+76);
    x.fillStyle="#9cc7ff";x.font="26px VT323, monospace";x.fillText(date,w/2,y0+106);
  }else{
    x.fillStyle="#0b0b0b";x.fillRect(0,0,w,h);x.fillStyle="#f2efe6";
    for(let y=22;y<h-30;y+=46){for(const sx of [22,w-42]){x.beginPath();if(x.roundRect)x.roundRect(sx,y,20,28,5);else x.rect(sx,y,20,28);x.fill()}}
    x.textAlign="left";x.fillStyle="#f5a623";x.font="22px VT323, monospace";x.fillText("AZR 400TX · PHOTO BOOTH",pad,38);
    for(let i=0;i<4;i++){
      const y=top+i*(H+gap);x.filter="contrast(1.08) saturate(.85)";x.drawImage(shots[i],pad,y);x.filter="none";
      x.fillStyle="#f5a623";x.fillText(String(i+1).padStart(2,"0")+"A",pad,y+H+22);
    }
    x.textAlign="center";x.fillStyle="#f2efe6";x.font="700 34px Oswald, sans-serif";x.fillText("AZR",w/2,y0+52);
    x.fillStyle="#f5a623";x.font="22px VT323, monospace";x.fillText(date,w/2,y0+78);
  }
  return c;
}
function close(){run++;busy=0;stop();root.hidden=true;document.body.style.overflow=""}
async function open(){
  if(!root)build();
  shots=[];strip=null;busy=0;run++;sty="ticket";mark();
  q.w.classList.remove("done");q.r.hidden=q.t.hidden=q.d.hidden=true;q.go.textContent="Start";
  q.th.forEach(t=>t.style.backgroundImage="");q.n.textContent="";
  root.hidden=false;document.body.style.overflow="hidden";q.x.focus();
  await cam();
}
window.openBooth=open;
document.addEventListener("click",e=>{if(e.target.closest(".pbo"))open()});
})();
