(()=>{
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const W=480,H=360;
let root,vid,stream,shots=[],busy=0,run=0,sty="ticket",strip=null,q={};

function build(){
  const d=document.createElement("div");
  d.innerHTML=`<div id="pb" role="dialog" aria-modal="true" aria-label="Photo booth" hidden>
<div class="pbw">
<div class="pbh"><b>PHOTO BOOTH</b><button type="button" class="pbx" aria-label="Close">&times;</button></div>
<div class="pbv"><video playsinline muted></video><div class="pbn"></div><div class="pbf"></div><p class="pbm"></p></div>
<div class="pbr" hidden><img alt="Your photo strip"></div>
<div class="pbs"><i></i><i></i><i></i><i></i></div>
<div class="pba">
<button type="button" class="pbg">Start</button>
<span class="pbt" hidden><button type="button" data-s="ticket" class="on">Ticket</button><button type="button" data-s="film">Film</button></span>
<button type="button" class="pbd" hidden>Download PNG</button>
</div></div></div>`;
  root=d.firstElementChild;document.body.append(root);
  const f=s=>root.querySelector(s);
  q={w:f(".pbw"),v:f("video"),n:f(".pbn"),f:f(".pbf"),m:f(".pbm"),r:f(".pbr"),img:f(".pbr img"),th:[...root.querySelectorAll(".pbs i")],go:f(".pbg"),t:f(".pbt"),d:f(".pbd"),x:f(".pbx")};
  vid=q.v;
  q.x.onclick=close;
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
  stop();await show();if(my!=run)return;
  q.w.classList.add("done");q.r.hidden=q.t.hidden=q.d.hidden=false;q.go.textContent="Retake";q.go.disabled=false;busy=0;
}
async function show(){strip=await render(sty);q.img.src=strip.toDataURL("image/png")}

async function render(s){
  try{await Promise.all([document.fonts.load("700 64px Oswald"),document.fonts.load("28px VT323")])}catch(e){}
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
