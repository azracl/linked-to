const CONFIG={
  github:"https://github.com/azracl",
  email:"chrxstiansumarxuw@outlook.com",
  spotifyEmbed:"https://open.spotify.com/embed/track/5TD9DWILo3k2FG7GmxyXML?utm_source=generator&theme=0",
  song:"https://open.spotify.com/track/3nqqDo8CcCLke3ZoTgiOKf",
  photos:{
    profile:"assets/profile.jpg",
    booth:["assets/booth1.jpg","assets/booth2.jpg","assets/booth3.jpg","assets/booth4.jpg"]
  },
  links:[
    {icon:"ig",title:"Instagram",sub:"@chrxst_____",url:"https://instagram.com/chrxst_____",
     ios:"instagram://user?username=chrxst_____",
     android:"intent://instagram.com/_u/chrxst_____/#Intent;package=com.instagram.android;scheme=https;end"},
    {icon:"sp",title:"Spotify",sub:"liat playlist gue di sini ya",url:"https://open.spotify.com/user/31r24m3fdqfnmw7q6l6mtcny7ysy",
     ios:"spotify:user:31r24m3fdqfnmw7q6l6mtcny7ysy",android:"spotify:user:31r24m3fdqfnmw7q6l6mtcny7ysy"},
    {icon:"in",title:"LinkedIn",sub:"Pengalaman & koneksi",url:"https://www.linkedin.com/in/chrxstiansumarxuw"},
    {icon:"tt",title:"TikTok",sub:"@azracl",url:"https://www.tiktok.com/@azracl"}
  ]
};

const $=s=>document.querySelector(s);
if(window.chrome)document.documentElement.classList.add("lens");
const ua=navigator.userAgent;
const os=/android/i.test(ua)?"android":/iphone|ipad|ipod/i.test(ua)?"ios":"";

$("#gh").href=CONFIG.github;
$("#mail").href="mailto:"+CONFIG.email;

if(CONFIG.spotifyEmbed){
  const f=document.createElement("iframe");
  f.src=CONFIG.spotifyEmbed;f.loading="lazy";f.title="Spotify";
  f.allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  $("#spw").append(f);
}else $("#spw").remove();

const setImg=(el,src)=>{const t=new Image();t.onload=()=>{el.style.backgroundImage=`url("${src}")`;el.classList.add("on")};t.src=src};
document.querySelectorAll(".pf").forEach(i=>setImg(i,CONFIG.photos.profile));
document.querySelectorAll(".bt").forEach((i,n)=>setImg(i,CONFIG.photos.booth[n]));

CONFIG.links.forEach((l,n)=>{
  const a=document.createElement("a");
  a.className="g l rv";a.style.setProperty("--d",n+3);
  a.href=l.url;a.target="_blank";a.rel="noopener";
  a.innerHTML=`<span class="ic"><svg class="i"><use href="#${l.icon}"/></svg></span><b>${l.title}<small>${l.sub}</small></b><svg class="i ar"><use href="#ar"/></svg>`;
  if(os&&l[os])a.onclick=e=>{
    e.preventDefault();
    location.href=l[os];
    setTimeout(()=>{if(!document.hidden)location.href=l.url},1200);
  };
  $("#links").append(a);
});

const tick=()=>{
  const n=new Date();
  $("#d").textContent=n.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"});
  $("#t").textContent=n.toLocaleTimeString("en-US",{hour12:true});
};
tick();setInterval(tick,1000);

(()=>{
const l=$("#load"),sk=$("#skip"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches,t0=Date.now();
let seen=0,done=0;try{seen=sessionStorage.azrSeen}catch(e){}
if(seen){window.__idTpl=l.querySelector(".id").cloneNode(true);l.remove();document.body.classList.remove("lock");document.body.classList.add("go");return}
const open=()=>{if(done)return;done=1;try{sessionStorage.azrSeen=1}catch(e){}
  l.classList.add("out");document.body.classList.remove("lock");document.body.classList.add("go");setTimeout(()=>l.remove(),700)};
const imgs=[CONFIG.photos.profile,...CONFIG.photos.booth].map(u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u}));
const ready=Promise.all([document.fonts?document.fonts.ready:0,...imgs]),min=new Promise(r=>setTimeout(r,rm?1000:5000));
Promise.race([Promise.all([ready,min]),new Promise(r=>setTimeout(r,10000))]).then(open);
if(!rm)setTimeout(()=>{if(!done)sk.hidden=false},2000);
l.addEventListener("click",()=>{if(Date.now()-t0>=2000)open()});
})();

document.addEventListener("contextmenu",e=>{if(e.target.closest(".ph"))e.preventDefault()});
const seq=[1,3,0,2];let pos=0,tm;
if(matchMedia("(hover:none) and (pointer:coarse)").matches)document.querySelectorAll(".ps .ph").forEach((f,i)=>f.onclick=()=>{
  clearTimeout(tm);pos=i==seq[pos]?pos+1:i==seq[0]?1:0;tm=setTimeout(()=>pos=0,5000);
  if(pos==4){pos=0;window.open("secret.html","_blank")}
});
