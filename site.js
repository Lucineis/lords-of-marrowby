const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id);
const LORDS=MEN.filter(m=>!m.bonus),NS="http://www.w3.org/2000/svg";
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const HAT='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 4h14l-1 17c5 0 8-1 9-2-1 5-7 7-15 7S2 24 1 19c1 1 4 2 9 2z"/></svg>';

// Pictures you add later: any of .jpg .png .webp .jpeg works.
const found={};
function pic(path,cb){if(path in found){found[path]&&cb(found[path]);return}
 const ext=["jpg","png","webp","jpeg"];let i=0;const t=new Image;t.onload=()=>{found[path]=t.src;cb(t.src)};t.onerror=()=>++i<ext.length?t.src=`img/${path}.${ext[i]}`:found[path]="";t.src=`img/${path}.${ext[0]}`}

// stolen hats, remembered on this phone
let hats=[];try{hats=JSON.parse(localStorage.getItem("marrowby-hats")||"[]").filter(h=>LORDS.some(m=>m.id===h))}catch(e){}
const keep=()=>{try{localStorage.setItem("marrowby-hats",JSON.stringify(hats))}catch(e){}};

$(".hang").innerHTML=LORDS.map(m=>`<a class="port" data-hat="${m.id}" href="#${m.id}"><span class="fr"><img src="img/men/${m.id}.jpg" alt="" loading="lazy"><span class="gone">${HAT}</span><i class="gilt"></i><i class="crest"></i></span><b>${m.name}</b><span>${m.title}</span></a>`).join("")
 +`<button class="port crooked"><span class="fr"><img src="img/goat.jpg" alt="" loading="lazy"><i class="gilt"></i></span><b>Bonaparte</b><span>Nobody invited him</span></button>`;
$(".hang").insertAdjacentHTML("afterend",'<div class="bribe" id="hats" tabindex="-1"></div>');
function count(){const n=hats.length,all=n===LORDS.length;
 document.querySelectorAll("[data-hat]").forEach(a=>a.classList.toggle("robbed",hats.includes(a.dataset.hat)));
 $(".bribe").innerHTML=`<h3>${all?"That's all of them":"The goat wants all of the hats"}</h3><p>${all?"He's counted them, and he's eaten one. He says that you've earned the bonus chapter.":n?`You've got ${n}. Every lord has one on his page.`:"He's got a bonus chapter of his own, and he won't let you in for nothing. Every lord has a hat on his page. Steal them all."}</p><div class="row" role="img" aria-label="${n} of 11 hats stolen">${LORDS.map((m,i)=>HAT.replace("<svg",`<svg class="${i<n?"on":""}"`)).join("")}</div><div class="btns">${all?'<button class="btn" data-man="bonaparte">Open the bonus chapter</button><button class="btn quiet" id="back">Give the hats back</button>':'<button class="btn" data-man="bonaparte">Bribe him with cake</button>'}</div>`}
count();
$(".crooked").onclick=()=>{$("#hats").scrollIntoView({block:"center",behavior:still?"instant":"smooth"});$("#hats").focus({preventScroll:true})};
document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man;if(e.target.id==="back"){hats=[];keep();count()}});

// the goat on the church roof
const goat=$("#goat"),SAY=["That's Bonaparte. He isn't supposed to be up there.","He's eaten the bell rope.","He's looking at your hat.","He's been asked to come down. He's thinking about it."];let gi=0;
const bleat=()=>{goat.classList.remove("hop");goat.getBoundingClientRect();goat.classList.add("hop");$(".bleat").textContent=SAY[gi++%SAY.length]};
const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})};
press(goat,bleat);

const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}" style="--c:${by(k).c}">${by(k).short}</button><br>${v}</li>`).join("")}</ul>`;
const dlg=$("#prof");let home=0;
function hatbox(m){if(!m.hat)return"";const t=hats.includes(m.id);
 return`<div class="hat ${t?"taken":""}">${HAT}<div>${t?`<b>You've got his hat.</b><p>${m.hat}</p><p>${hats.length===LORDS.length?"That's all of them. The goat will see you now.":`That's ${hats.length} of ${LORDS.length}.`}</p>`:`<button class="btn" id="steal">Steal his hat</button>`}</div></div>`}
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id];dlg.style.setProperty("--c",m.c);const room=(window.ROOMS||[]).includes(m.id)?` painted f-${m.id}`:"";
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof${room}"><div class="pic"><img src="img/men/${m.id}.jpg" alt="${m.name}"><i class="gilt"></i></div><div class="info">
 <h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><img class="fl" src="img/room/flourish.webp" width="560" height="70" alt=""><p class="meta">${m.bonus?`The bonus chapter. Looks ${m.age}. Lives on ${m.house}, but don't tell anybody.`:`${m.title}, ${m.age}. Lives at ${m.house.replace(/^The /,"the ")}.`}</p><p class="hook">${m.hook}</p><p class="about">${m.about}</p>
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.short}</a>`:""}
 ${m.bonus?"":`<img class="mban" src="img/banners/${m.id}.webp" alt="">`}
 <p class="said">"${m.quote}"</p>

 <h3>His ten chapters</h3><ol>${m.ch.map(c=>`<li>${c}</li>`).join("")}</ol>
 <div id="hatbox">${hatbox(m)}</div>
 <h3>${m.bonus?"What he's done to everybody":"The others"}</h3>${ties(m)}
 <button class="copy btn quiet">Copy the link to this page</button></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | The Lords of Marrowby"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 if(e.target.id==="steal"){const m=by(location.hash.slice(1));if(m&&!hats.includes(m.id)){hats.push(m.id);keep();count();
  $("#hatbox").innerHTML=hatbox(m).replace("taken","");requestAnimationFrame(()=>requestAnimationFrame(()=>$(".hat",dlg).classList.add("taken")));
  if(hats.length===LORDS.length)$("#hatbox .hat>div").insertAdjacentHTML("beforeend",'<p><button class="btn" data-man="bonaparte">Open the bonus chapter</button></p>')}}
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{document.title="The Lords of Marrowby";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

const mb=$(".mood");
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 $(".picks").innerHTML=`<p>${MOODS[k][1]}</p>`+MOODS[k][2].map(by).map(m=>`<button class="pick" data-man="${m.id}"><img src="img/banners/${m.id}.webp" alt="${m.name}, ${m.title}" loading="lazy"><span>${m.hook}</span></button>`).join("")}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("laugh");

const ms=$("#mapsvg");
function place(p){ms.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));
 const box=$(".place");box.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p><div class="names">${p.who.map(w=>`<button data-man="${w}">${w==="bonaparte"?"Go and look":"Meet "+by(w).short}</button>`).join("")}</div>`;
 pic("scenes/"+p.id,src=>{if(ms.querySelector(`[data-id=${p.id}]`).getAttribute("aria-pressed")==="true"&&!box.querySelector("img")){box.insertAdjacentHTML("afterbegin",`<span class="view"><img src="${src}" alt="${p.name}"><i class="gilt"></i></span>`)}})}
for(const p of PLACES){const g=document.createElementNS(NS,"g");g.setAttribute("class","pin");g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("transform",`translate(${p.x} ${p.y})`);g.innerHTML='<circle r="22" class="halo"/><circle r="8.500" class="dot"/>';press(g,()=>place(p));ms.append(g)}
place(PLACES[0]);

const ws=$("#websvg"),pos={bonaparte:[320,322]},seen=new Set;
ws.innerHTML='<defs><clipPath id="disc"><circle r="50"/></clipPath></defs>';
LORDS.forEach((m,i)=>{const a=(i/11)*Math.PI*2-Math.PI/2;pos[m.id]=[320+Math.cos(a)*258,322+Math.sin(a)*262]});
for(const m of MEN)for(const k in m.ties){const key=[m.id,k].sort().join();if(seen.has(key))continue;seen.add(key);const l=document.createElementNS(NS,"path"),[x,y]=pos[m.id],[u,v]=pos[k];
 const mx=(x+u)/2,my=(y+v)/2;l.setAttribute("d",m.bonus?`M${x} ${y}L${u} ${v}`:`M${x} ${y}Q${mx*.55+320*.45} ${my*.55+322*.45} ${u} ${v}`);l.setAttribute("class","tie");if(m.bonus)l.style.opacity=.35;l.dataset.k=key;ws.append(l)}
const linked=(a,b)=>seen.has([a,b].sort().join());
for(const m of MEN){const g=document.createElementNS(NS,"g"),[x,y]=pos[m.id];g.setAttribute("class","node");g.dataset.id=m.id;g.setAttribute("aria-label",m.name);g.setAttribute("transform",`translate(${x} ${y})`);
 g.innerHTML=`<image href="img/heads/${m.id}.jpg" x="-50" y="-50" width="100" height="100" clip-path="url(#disc)"/><circle r="50"/><circle class="in" r="44"/><text y="76">${m.short}</text>`;press(g,()=>web(m));ws.append(g)}
function web(m){ws.querySelectorAll(".tie").forEach(l=>{const on=l.dataset.k.split(",").includes(m.id)&&(m.bonus||!l.dataset.k.includes("bonaparte"));l.classList.toggle("on",on);if(l.dataset.k.includes("bonaparte"))l.style.opacity=on?1:0});
 ws.querySelectorAll(".node").forEach(g=>{g.classList.toggle("on",g.dataset.id===m.id);g.classList.toggle("dim",g.dataset.id!==m.id&&!linked(m.id,g.dataset.id))});
 const back=LORDS.filter(o=>o.ties[m.id]&&!m.ties[o.id]);
 $(".webtext").innerHTML=`<h3>${m.short}</h3>${ties(m)}${back.length?`<p class="also">Also mixed up with ${back.map(o=>`<button data-man="${o.id}">${o.short}</button>`).join(", ")}.</p>`:""}`}
web(LORDS[0]);

$(".secrets").innerHTML=SECRETS.map(s=>`<button class="secret" aria-expanded="false"><i aria-hidden="true"></i><span><h3>${s.q}</h3><p class="cover">Spoils ${s.w}. Tap to light the lamp.</p><p class="truth">${s.a}</p></span></button>`).join("");
$(".secrets").addEventListener("click",e=>{const b=e.target.closest(".secret");b&&b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});

const v=$("footer video");new IntersectionObserver(([e])=>{if(e.isIntersecting&&!still)v.play().catch(()=>{});else v.pause()},{rootMargin:"200px"}).observe(v);

// it snowed in June
if(!still){const c=$(".snow"),x=c.getContext("2d");let W,H,on=false,F=[];
 const size=()=>{const k=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0)};size();addEventListener("resize",size);
 F=Array.from({length:46},()=>({x:Math.random(),y:Math.random(),r:.7+Math.random()*1.9,v:.022+Math.random()*.03,p:Math.random()*7}));
 let t0=0;const draw=t=>{if(!on)return;const d=Math.min((t-t0)/1000,.1);t0=t;x.clearRect(0,0,W,H);x.fillStyle="#ffeeda";
  for(const f of F){f.y+=f.v*d;if(f.y>1.02){f.y=-.02;f.x=Math.random()}x.globalAlpha=.3+f.r*.2;x.beginPath();x.arc(f.x*W+Math.sin(t/2400+f.p)*14,f.y*H,f.r,0,7);x.fill()}requestAnimationFrame(draw)};
 new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was)requestAnimationFrame(t=>{t0=t;draw(t)})}).observe(c)}
// the teacup goes quiet when you stop to read
{let t;addEventListener("scroll",()=>{document.body.classList.add("talk");clearTimeout(t);t=setTimeout(()=>document.body.classList.remove("talk"),900)},{passive:true})}
