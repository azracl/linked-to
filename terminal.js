(()=>{
if(!matchMedia("(min-width:1000px) and (hover:hover) and (pointer:fine)").matches)return;
let skip=0;const $=s=>document.querySelector(s),sw=ms=>skip?0:wait(ms),wait=ms=>new Promise(r=>setTimeout(r,ms));
const ACH={
  bloody:["Surprise","that's me right now..."],
  party:["Party Animal","you found the fun button."],
  spam:["Can't stop? keep going...","maksa banget ihhh!"]
};
const HID=["bloody","party","n1","ex","spam"];
let got=[];try{got=JSON.parse(localStorage.azra||"[]")}catch(e){}
if(got.includes("spam")){const h=$("main h1");if(h)h.textContent="Azrael"}
const idTpl=($("#load .id")||window.__idTpl).cloneNode(true);
document.body.insertAdjacentHTML("beforeend",`
<aside id="term" class="g"><div class="th"><b></b><b></b><b></b></div><div id="to"></div><label class="pr"><span>$</span><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="terminal"></label></aside>
<a id="rec" href="${CONFIG.song}" target="_blank" rel="noopener" aria-label="Song"></a>
<a id="rec2" target="_blank" rel="noopener" aria-label="Song"></a>
<canvas id="stars"></canvas>
<div id="ach" class="g"><span class="ai"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg></span><div><small>Achievement unlocked</small><b></b><s></s></div></div>`);
const out=$("#to"),inp=$("#ti"),A=$("#ach"),cv=$("#stars"),cx=cv.getContext("2d");
let q=Promise.resolve();
const ach=k=>{if(got.includes(k))return;got.push(k);try{localStorage.azra=JSON.stringify(got)}catch(e){}
  q=q.then(async()=>{A.querySelector("b").textContent=ACH[k][0];A.querySelector("s").textContent=ACH[k][1];A.classList.add("on");await wait(4200);A.classList.remove("on");await wait(600)})};
async function say(l,d=0){for(const t of [].concat(l)){const p=document.createElement("div");p.textContent=t;out.append(p);out.scrollTop=1e9;if(d)await sw(d)}}
const star=(g,x,y,r,a)=>{g.beginPath();for(let i=0;i<10;i++){const t=a+i*Math.PI/5,k=i%2?r*.45:r;g.lineTo(x+Math.cos(t)*k,y+Math.sin(t)*k)}g.closePath();g.fill()};
let raf;
function stars(on){cancelAnimationFrame(raf);cv.style.opacity=on?1:0;if(!on)return;cv.width=innerWidth;cv.height=innerHeight;
  const S=Array.from({length:36},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:6+Math.random()*34,v:.1+Math.random()*.4,a:Math.random()*6,s:(Math.random()-.5)*.012}));
  (function f(t){cx.clearRect(0,0,cv.width,cv.height);S.forEach(o=>{o.y-=o.v;o.a+=o.s;if(o.y<-50)o.y=cv.height+50;cx.shadowColor="#ff2a2a";cx.shadowBlur=18;cx.fillStyle=`rgba(255,${100+Math.sin(t/600+o.x)*40|0},110,${.3+.25*Math.sin(t/500+o.r)})`;star(cx,o.x,o.y,o.r,o.a)});raf=requestAnimationFrame(f)})(0)}
const theme=t=>{document.documentElement.dataset.t=t;stars(t=="blood")};
const ov=()=>{const c=document.createElement("canvas");c.className="ov";c.width=innerWidth;c.height=innerHeight;document.body.append(c);return c};
function rain(){const c=ov(),x=c.getContext("2d"),y=Array(Math.ceil(c.width/16)).fill(0);
  const id=setInterval(()=>{x.fillStyle="#030b2e26";x.fillRect(0,0,c.width,c.height);x.fillStyle="#6fb3ff";x.font="16px monospace";y.forEach((v,i)=>{x.fillText("01AZR"[Math.random()*5|0],i*16,v*16);y[i]=v*16>c.height&&Math.random()>.97?0:v+1})},45);
  const stop=()=>{clearInterval(id);c.remove();removeEventListener("keydown",k)},k=e=>e.key=="Escape"&&stop();addEventListener("keydown",k);setTimeout(stop,7000)}
function confetti(){const c=ov(),x=c.getContext("2d"),P=Array.from({length:90},()=>({x:Math.random()*c.width,y:-Math.random()*c.height,v:2+Math.random()*4,r:5+Math.random()*9,a:0,c:["#6fb3ff","#2f6bff","#fff","#9cc7ff"][Math.random()*4|0]}));
  let n=0;(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.y+=p.v;p.a+=.08;x.fillStyle=p.c;star(x,p.x,p.y,p.r,p.a)});if(++n<280)requestAnimationFrame(f);else c.remove()})()}
function hearts(){const c=ov(),x=c.getContext("2d"),P=Array.from({length:40},()=>({x:Math.random()*c.width,y:c.height+Math.random()*c.height*.5,v:1+Math.random()*2.5,s:10+Math.random()*22,p:Math.random()*6}));
  let n=0;(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(o=>{o.y-=o.v;x.globalAlpha=Math.max(0,Math.min(1,o.y/c.height+.2));x.fillStyle="#ff6b8a";const px=o.x+Math.sin(n/30+o.p)*14,s=o.s;x.beginPath();x.moveTo(px,o.y+s*.3);x.bezierCurveTo(px-s,o.y-s*.4,px-s*.6,o.y-s,px,o.y-s*.5);x.bezierCurveTo(px+s*.6,o.y-s,px+s,o.y-s*.4,px,o.y+s*.3);x.fill()});x.globalAlpha=1;if(++n<300)requestAnimationFrame(f);else c.remove()})()}
async function nuke(){
  await say(["removing /home/azra/photos ...","removing /home/azra/links ...","removing /system ..."],400);
  for(const e of [...document.querySelectorAll("main>*")]){e.style.transition="all .4s";e.style.opacity=0;e.style.filter="blur(6px)";e.style.transform="translateY(20px) skewX(8deg)";await wait(380)}
  $("#term").style.opacity=$("#rec").style.opacity=0;await wait(600);
  const b=document.createElement("div");b.id="boot";document.body.append(b);
  for(const l of ["AZR-OS bootloader v1.0","checking memory... ok","loading kernel... ok","mounting /home/azra... ok","starting services...","rebooting"]){b.textContent+=l+"\n";await wait(550)}
  location.reload()}
let started=0;
async function talk(L,gap=900){for(let i=0;i<L.length;i++){const p=document.createElement("div");out.append(p);for(const ch of L[i]){if(skip){p.textContent=L[i];break}p.textContent+=ch;out.scrollTop=1e9;await wait(14)}out.scrollTop=1e9;if(i<L.length-1)await sw(gap)}}
const glitch=async(d=900)=>{const r=document.documentElement.classList;r.add("glitch");await wait(d);r.remove("glitch")};
let pk=0;
async function nag(){
  pk++;
  if(pk<3)return say("type 'start' to begin.");
  if(pk==3)return talk(["hey... heyy! udah disuruh pencet start loh, malah spam"]);
  if(pk==4)return talk(["...serius nih? ketik 'start' doang loh."]);
  pk=0;await talk(["ihhh apa sih, ngga jelas banget, nih dah pake aja"]);
  await glitch(3000);const h=$("main h1");if(h)h.textContent="Azrael";
  started=1;ach("spam");await say("terminal unlocked. type 'help'.")}
const cmd={__proto__:null,
  start:async()=>{if(started)return say("already started. type 'help'.");started=1;await talk(["hi. welcome to azra-link.","glad you found your way here.","feel free to poke around. a few things in here are hidden.","type 'help' to see what you can do."])},
  help:()=>say(["commands:","  help      this list","  dark      lights off","  revert    back to normal","  profile   show my badge","  open      open a link","  date      what day is it","  history   past commands","  exit","  ls        look around","  sudo","  matrix","  ping azra","  neofetch","  whoami","  rm -rf /","  clear",`secrets found: ${HID.filter(k=>got.includes(k)).length}/${HID.length}`]),
  dark:async()=>{theme("dark");await say("lights off.")},
  revert:async()=>{document.documentElement.classList.remove("old");const u=$("#uc");if(u)u.remove();theme("");await say("back to normal.")},
  clear:async()=>{out.textContent=""},
  booth:async()=>{const h=document.documentElement.classList;if(!window.openBooth)return say("booth: unavailable.");if(h.contains("bo")){openBooth();return say("opening photo booth...")}
    await say("loading booth...");const p=document.createElement("div");out.append(p);
    for(let i=0;i<=10;i++){p.textContent="["+"#".repeat(i)+".".repeat(10-i)+"] "+i*10+"%";out.scrollTop=1e9;await sw(i==6?500:200)}
    await say(["booth ready.","look at the bottom of the page..."]);await sw(500);
    h.add("bo");const tk=$(".tk");if(tk)tk.scrollIntoView({behavior:"smooth",block:"center"});
    await say("type 'booth' again to open it.")},
  date:async()=>{
    await talk(["a date... with me?","ayoo..."],700);
    await say(["  [1] iyaa, ayoo","  [0] umm... maksudku, tanggal hari ini loh"]);
    let v;for(;;){v=await ask("1/0:",0);if(v==null)return say("...you left me hanging.");v=v.trim();if(v=="1"||v=="0")break;bad("type 1 or 0.")}
    await say("> "+(v=="1"?"iyaa, ayoo":"umm... maksudku, tanggal hari ini loh"));
    if(v=="1"){hearts();await talk(["...wait. you actually said yes?","o-okay. don't laugh.","table for two. candles. a song you haven't heard yet.","i'll pick you up at 8. wear something nice."],1200)}
    else{await talk(["ohh... k-kirain.","yauda..."],1000);await say(new Date().toLocaleString("en-US",{dateStyle:"full",timeStyle:"medium"}))}},
  history:async()=>{if(!hist.length)return say("no history yet.");await say(hist.map((h,i)=>` ${i+1}  ${h}`))},
  exit:()=>say("nice try. you live here now."),
  send:()=>send(),
  ls:async()=>{await say("photos/  links/  playlists/  secret.txt")},
  "cat secret.txt":()=>say(["some doors only open with a name.","mwahaha"]),
  sudo:async()=>{await say(["azra is not in the sudoers file.","this incident will be reported."])},
  matrix:async()=>{rain();await say("wake up, azra... (Esc to stop)")},
  ping:async()=>{await say("Pinging azra [127.0.0.1] with 32 bytes of data:",500);for(let i=0;i<4;i++)await say("Reply from 127.0.0.1: bytes=32 time<1ms TTL=64",600);await say(["","Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)","azra is online. mostly."])},
  neofetch:async()=>{await say(["azra@web","--------","OS: AzraOS (Blue Glass Edition)","Host: Computer Engineering @ Politeknik","Shell: azsh 1.0",`Uptime: ${Math.round(performance.now()/1000)} s`,`Resolution: ${innerWidth}x${innerHeight}`,`Theme: ${document.documentElement.dataset.t||"blue"}`,"Memory: 3 projects / 14 ideas"])},
  whoami:async()=>{await say(["Christian (Azra) · Computer Engineering @ Politeknik","draws things, builds things, breaks things (then fixes them)","if you know me, then you know that I can be a little crazy mwahaha"])},
  rm:async()=>{await nuke()},
  profile:async()=>{const w=document.createElement("div");w.id="cn";w.innerHTML='<div class="w"></div>';const c=idTpl.cloneNode(true),p=c.querySelector(".pf"),m=$(".frame .pf");p.style.backgroundImage=m.style.backgroundImage;p.className=m.className;w.firstChild.append(c);w.firstChild.insertAdjacentHTML("beforeend",'<div class="bk">AZR</div>');document.body.append(w);await say("badge verified.");await wait(3400);w.remove()},
  bloody:async()=>{theme("blood");ach("bloody");await say("...")},
  party:async()=>{confetti();ach("party");await say("party mode: on")}
};
cmd["set web to dark"]=cmd.dark;cmd["back to normal"]=cmd.revert;cmd["ping azra"]=cmd.ping;cmd["rm -rf /"]=cmd.rm;cmd["bloody heart"]=cmd.bloody;
/*C*/const norm=s=>s.normalize("NFKC").trim().toLowerCase().replace(/\s+/g," ");
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const SEC=()=>!!(window.SECRETS&&window.crypto&&crypto.subtle);
async function unlock(str){
  try{
    const S=window.SECRETS,m=await crypto.subtle.importKey("raw",new TextEncoder().encode(str),"PBKDF2",false,["deriveKey"]);
    const k=await crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:b64(S.s),iterations:S.i},m,{name:"AES-GCM",length:256},false,["decrypt"]);
    for(const e of S.e){try{return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b64(e.iv)},k,b64(e.c))))}catch(_){}}
  }catch(_){}
  return null}/*E*/
const lab=$(".pr span"),R2=$("#rec2");let cap=null,fails=0;
async function pressEnter(){await say("[ press Enter to continue ]");await new Promise(r=>{const k=e=>{if(e.key=="Enter"){inp.removeEventListener("keydown",k);r()}};inp.addEventListener("keydown",k)})}
async function n1(d){await glitch();await talk(d.lines);ACH.n1=d.ach;ach("n1")}
async function n2(d){
  await talk(d.lines);
  $("#term").classList.add("gl");await wait(900);$("#term").classList.remove("gl");
  await pressEnter();
  $("#rec").classList.add("on");ACH.n2=d.ach;ach("n2");
  await say("a record just appeared in the corner...")}
async function ex(d){
  await say("access granted.");if(d.lines&&d.lines.length)await talk(d.lines);
  await pressEnter();
  R2.href=d.url;R2.classList.add("on");ACH.ex=d.ach;ach("ex");
  await say("a second record appeared...")}
function ask(label,hide){return new Promise(r=>{lab.textContent=label;inp.type=hide?"password":"text";inp.autocomplete=hide?"new-password":"off";inp.focus();
  cap=v=>{lab.textContent="$";inp.type="text";inp.autocomplete="off";r(v)}})}
const bad=t=>{const p=document.createElement("div");p.textContent=t;p.style.color="#ff4d4d";out.append(p);out.scrollTop=1e9};
async function send(){
  const u=await ask("username:",0);if(u==null)return say("cancelled.");
  const p=await ask("password:",1);if(p==null)return say("cancelled.");
  await say(["username: "+u,"password: "+"*".repeat(p.length)]);
  const un=norm(u),pw=p.trim();
  if(un=="admin"&&pw=="admin123")return reconfig();
  const d=SEC()?await unlock(un+"\n"+pw):null;
  if(d&&d.type=="ig"){await say("access granted.");window.open(d.url,"_blank","noopener");return}
  if(d&&d.type=="ex")return ex(d);
  fails++;bad(`access denied. (${fails}/3)`);
  if(fails>=3)await lockdown()}
async function reconfig(){
  await say(["access granted.","reconfiguring..."]);
  const w=document.createElement("div");w.id="rcf";
  w.innerHTML='<div class="tb">System Configuration</div><p>Please wait while the web site is reconfigured...</p><div class="pgb"><i></i></div>';
  document.body.append(w);await wait(3400);w.remove();
  document.documentElement.classList.add("old");
  if(!$("#uc")){const b=document.createElement("div");b.id="uc";b.innerHTML="<span>*** WELCOME TO MY HOMEPAGE *** BEST VIEWED IN NETSCAPE NAVIGATOR 4.0 AT 800x600 *** YOU ARE VISITOR NO. 000042 ***</span>";document.body.prepend(b)}
  await say("done. welcome back to 1999. (type 'revert' to undo)")}
async function lockdown(){
  bad("too many failed attempts.");await wait(900);bad("lockdown initiated.");await wait(1100);
  $("#term").remove();$("#rec").remove();R2.remove();
  const L=document.createElement("div");L.id="load";L.className="lk";
  L.innerHTML='<div class="bp" aria-hidden="true"><b>AZR</b><i class="scan"></i></div>';
  const c=idTpl.cloneNode(true),p=c.querySelector(".pf"),m=$(".frame .pf"),sm=c.querySelector("small");
  if(p&&m){p.style.backgroundImage=m.style.backgroundImage;p.className=m.className}
  sm.textContent="BUFFERING 0%";L.append(c);document.body.append(L);
  const t0=Date.now();
  while(Date.now()-t0<15000){await wait(150);sm.textContent="BUFFERING "+Math.min(99,Math.floor((Date.now()-t0)/150))+"%"}
  sm.textContent="CONNECTION LOST";await wait(700);
  L.classList.add("out");await wait(600);L.remove();
  document.documentElement.classList.add("broken")}
const PUB=["help","dark","revert","profile","ls","sudo","matrix","ping azra","neofetch","whoami","date","history","clear","exit","start","open ig","open instagram","open spotify","open linkedin","open tiktok","open mail"];
async function openCmd(a){
  const L=CONFIG.links,t=Object.assign(Object.create(null),{ig:["Instagram",L[0].url],instagram:["Instagram",L[0].url],spotify:["Spotify",L[1].url],linkedin:["LinkedIn",L[2].url],tiktok:["TikTok",L[3].url],github:["GitHub",CONFIG.github],mail:["Mail","mailto:"+CONFIG.email]})[a];
  if(!t)return say(["open what?","  ig  spotify  linkedin  tiktok  mail"]);
  await say(`opening ${t[0]}...`);
  if(a=="mail")location.href=t[1];else window.open(t[1],"_blank","noopener")}
function complete(){
  const v=inp.value.replace(/^\s+/,"").toLowerCase();if(!v)return;
  const m=PUB.filter(c=>c.startsWith(v));if(!m.length)return;
  let p=m[0];for(const c of m)while(!c.startsWith(p))p=p.slice(0,-1);
  if(p.length>v.length)inp.value=p;else if(m.length>1)say(m.join("   "))}
async function run(raw){
  const c=raw.trim().toLowerCase().replace(/\s+/g," ");await say("$ "+raw);if(!c)return;
  if(!started&&c!="start")return nag();
  if(c=="open"||c.startsWith("open "))return openCmd(c.slice(5).trim());
  if(cmd[c])return cmd[c]();
  if(SEC()&&c.length<=48){const d=await unlock(norm(raw));if(d&&d.type=="t1")return n1(d);if(d&&d.type=="name")return n2(d)}
  await say(`command not found: ${c} (try 'help')`)}
let busy=0,hist=[],hi=0;
inp.onkeydown=async e=>{
  if(cap){
    if(e.key=="Enter"){e.preventDefault();const f=cap,v=inp.value;cap=null;inp.value="";f(v)}
    else if(e.key=="Escape"){e.preventDefault();const f=cap;cap=null;inp.value="";f(null)}
    else if(["ArrowUp","ArrowDown","Tab"].includes(e.key))e.preventDefault();
    return}
  if(e.key=="ArrowUp"){hi=Math.max(0,hi-1);inp.value=hist[hi]||"";e.preventDefault();return}
  if(e.key=="ArrowDown"){hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||"";e.preventDefault();return}
  if(e.key=="Tab"){e.preventDefault();complete();return}
  if(e.key!="Enter")return;
  if(busy){skip=1;return}
  const v=inp.value;inp.value="";if(v.trim()){hist.push(v);hi=hist.length}
  skip=0;busy=1;try{await run(v)}finally{busy=0;skip=0}};
$("#term").onclick=()=>inp.focus();
say(["azra-link v1.0","type 'start' to begin."]);
})();
