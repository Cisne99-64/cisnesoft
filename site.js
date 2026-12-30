/* CisneSoft concept 02. No remote analytics or player loaded before a click. */
const VIDEO_IDS = { tutorial:"", approaches:"", preview:"" };
document.addEventListener("DOMContentLoaded",()=>{
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const toggle=$(".nav-toggle"), nav=$("#navlinks");
 toggle?.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));nav?.classList.toggle("open",open)});
 nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{toggle?.setAttribute("aria-expanded","false");nav.classList.remove("open")}));
 const features={
 guide:["sim-mcdu-app-preview-picture.jpg","Captain Baro guiding MCDU inputs","Captain Baro shows the keys. Then it's your turn."],
 own:["sim-mcdu-own-approaches-picture.jpg","User-created practice approach on the navigation display","Build your own training approach. See the result on the ND."],
 fly:["sim-mcdu-tutorial-picture.jpg","Sim MCDU tutorial poster","Follow the guided tutorial, from first steps to a full flight."]
 };
 $$(".feature-btn").forEach(b=>b.addEventListener("click",()=>{let f=features[b.dataset.feature];if(!f)return;$$(".feature-btn").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});const im=$("#feature-image");im.src="assets/"+f[0];im.alt=f[1];$("#feature-enlarge").href=im.src;im.classList.remove("screen-in");void im.offsetWidth;im.classList.add("screen-in");$("#feature-caption").textContent=f[2]}));
 const cards=$$(".app-card[data-search]"), input=$("#app-search"), filters=$$(".filter-button"), availability=$$(".availability-button");let selected="All",available="all";
 function filter(){if(!cards.length)return;const q=(input?.value||"").toLowerCase().trim().split(/\s+/).filter(Boolean);let n=0;cards.forEach(c=>{const state=c.dataset.status;const stock=available==="all"||(available==="store"&&state==="current")||(available==="portfolio"&&state==="archive")||(available==="garage"&&state==="garage");const show=(selected==="All"||c.dataset.category===selected)&&stock&&q.every(x=>c.dataset.search.toLowerCase().includes(x));c.hidden=!show;if(show)n++});$("#catalog-count").textContent=n+" / "+cards.length+" apps shown";$("#empty-results").hidden=n!==0}
 function choose(group,b){group.forEach(x=>{x.classList.toggle("chosen",x===b);x.setAttribute("aria-pressed",String(x===b))})}
 filters.forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.filter;choose(filters,b);filter()}));availability.forEach(b=>b.addEventListener("click",()=>{available=b.dataset.availability;choose(availability,b);filter()}));input?.addEventListener("input",filter);filter();
 document.addEventListener("keydown",e=>{if(e.key==="/"&&input&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!e.metaKey&&!e.ctrlKey){e.preventDefault();input.focus()}});
 if(window.HTMLDialogElement){
 let prior,shots=[],shotIndex=0,swipeStart=null;
 const d=document.createElement("dialog");d.className="lightbox gallery-viewer";d.setAttribute("aria-label","Screenshot gallery");
 const close=document.createElement("button");close.textContent="×";close.type="button";close.className="gallery-close";close.setAttribute("aria-label","Close preview");
 const prev=document.createElement("button"),next=document.createElement("button");prev.type=next.type="button";prev.className="gallery-prev";next.className="gallery-next";prev.textContent="‹";next.textContent="›";prev.setAttribute("aria-label","Previous image");next.setAttribute("aria-label","Next image");
 const figure=document.createElement("figure");figure.className="gallery-figure";const im=document.createElement("img");im.alt="";im.hidden=true;const caption=document.createElement("figcaption");caption.className="gallery-caption";caption.setAttribute("aria-live","polite");const original=document.createElement("a");original.textContent="Open original ↗";original.target="_blank";original.rel="noopener";figure.append(im,caption,original);d.append(close,prev,figure,next);document.body.append(d);
 function showShot(i){if(!shots.length)return;shotIndex=(i+shots.length)%shots.length;const shot=shots[shotIndex];im.src=shot.href;im.alt=shot.alt;im.hidden=false;caption.textContent=String(shotIndex+1).padStart(2,"0")+" / "+String(shots.length).padStart(2,"0")+"  ·  "+shot.alt;original.href=shot.href;prev.hidden=next.hidden=shots.length<2}
 const imageLinks=$$("[data-lightbox]");
 function item(a){return {href:a.href,alt:$("img",a)?.alt||"App screenshot"}}
 close.addEventListener("click",()=>d.close());prev.addEventListener("click",()=>showShot(shotIndex-1));next.addEventListener("click",()=>showShot(shotIndex+1));
 d.addEventListener("click",e=>{if(e.target===d)d.close()});d.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();showShot(shotIndex+(e.key==="ArrowLeft"?-1:1))}});d.addEventListener("touchstart",e=>{swipeStart=e.touches[0]?.clientX??null},{passive:true});d.addEventListener("touchend",e=>{if(swipeStart===null)return;const dx=(e.changedTouches[0]?.clientX??swipeStart)-swipeStart;swipeStart=null;if(Math.abs(dx)>55)showShot(shotIndex+(dx<0?1:-1))},{passive:true});
 d.addEventListener("close",()=>{im.hidden=true;im.removeAttribute("src");im.alt="";caption.textContent="";shots=[];prior?.focus()});
 imageLinks.forEach(a=>a.addEventListener("click",e=>{if(e.shiftKey||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();prior=a;
  if(a.id==="feature-enlarge"){shots=Object.values(features).map(f=>({href:new URL("assets/"+f[0],location.href).href,alt:f[1]}))}
  else{const group=a.closest(".pair");let candidates=group?$$("[data-lightbox]",group):imageLinks.filter(x=>x.id!=="feature-enlarge");shots=[...new Map(candidates.map(x=>{const shot=item(x);return [shot.href,shot]})).values()]}
  const index=shots.findIndex(x=>x.href===a.href);showShot(index<0?0:index);d.showModal();close.focus()
 }));
 const vd=document.createElement("dialog");vd.className="video-dialog";vd.setAttribute("aria-label","YouTube video");const vc=document.createElement("button");vc.textContent="Close video ×";vc.type="button";const frame=document.createElement("iframe");frame.title="CisneSoft YouTube video";frame.allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share";frame.allowFullscreen=true;vd.append(vc,frame);document.body.append(vd);let vp;
 vc.addEventListener("click",()=>vd.close());vd.addEventListener("click",e=>{if(e.target===vd)vd.close()});vd.addEventListener("close",()=>{frame.removeAttribute("src");vp?.focus()});
 $$("[data-video]").forEach(a=>{let id=VIDEO_IDS[a.dataset.video];if(!/^[A-Za-z0-9_-]{11}$/.test(id||""))return;a.href="https://www.youtube.com/watch?v="+id;if(a.classList.contains("video-link"))a.textContent="Watch video ↗";else a.setAttribute("aria-label","Watch "+(a.querySelector("img")?.alt||"CisneSoft video").replace(/ poster$/,""));a.addEventListener("click",e=>{if(e.shiftKey||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();vp=a;frame.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1";vd.showModal();vc.focus()})});
 }
 if(Object.values(VIDEO_IDS).every(v=>/^[A-Za-z0-9_-]{11}$/.test(v||"")))$$("[data-video-placeholder]").forEach(n=>n.hidden=true);
 // The route is a brand illustration, not a simulator or navigational chart.
 const reduce=matchMedia("(prefers-reduced-motion: reduce)");
 let manualPause=false;
 try{manualPause=localStorage.getItem("cisnesoft-motion-paused")==="1"}catch{}
 let pauseRoute=()=>{};
 function motionSetting(){const off=manualPause||reduce.matches;document.documentElement.classList.toggle("motion-paused",off);$$("[data-motion-toggle]").forEach(b=>{b.textContent=off?"Decorative motion paused":"Pause decorative motion";b.setAttribute("aria-pressed",String(off));b.disabled=reduce.matches});pauseRoute()}
 $$("[data-motion-toggle]").forEach(b=>b.addEventListener("click",()=>{manualPause=!manualPause;try{localStorage.setItem("cisnesoft-motion-paused",manualPause?"1":"0")}catch{}motionSetting()}));
 reduce.addEventListener?.("change",motionSetting);motionSetting();
 const neural=$("#neural-field");
 if(neural){
  const ctx=neural.getContext("2d");if(ctx){
   let w=0,h=0,points=[],lastFrame=0,anim=0,mouse=null,active=true;
   const palette=["104,255,225","110,191,255","167,142,255"];
   function size(){w=innerWidth;h=innerHeight;const dpr=Math.min(devicePixelRatio||1,1.5);neural.width=Math.ceil(w*dpr);neural.height=Math.ceil(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const n=Math.min(48,Math.max(14,Math.round(w*h/30000)));points=Array.from({length:n},(_,i)=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.24,vy:(Math.random()-.5)*.24,r:1+Math.random()*1.7,t:i%3}));draw(false)}
   function draw(move){ctx.clearRect(0,0,w,h);for(const q of points){if(move){q.x+=q.vx;q.y+=q.vy;if(q.x<0||q.x>w)q.vx=-q.vx;if(q.y<0||q.y>h)q.vy=-q.vy}ctx.beginPath();ctx.fillStyle="rgba("+palette[q.t]+",.76)";ctx.arc(q.x,q.y,q.r,0,Math.PI*2);ctx.fill()}
    for(let i=0;i<points.length;i++){const a=points[i];for(let j=i+1;j<points.length;j++){const b=points[j],dist=Math.hypot(a.x-b.x,a.y-b.y);if(dist<143){ctx.beginPath();ctx.strokeStyle="rgba("+palette[a.t]+","+((1-dist/143)*.31)+")";ctx.lineWidth=.65;ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}if(mouse){const dist=Math.hypot(a.x-mouse.x,a.y-mouse.y);if(dist<160){ctx.beginPath();ctx.strokeStyle="rgba(111,255,224,"+((1-dist/160)*.4)+")";ctx.moveTo(a.x,a.y);ctx.lineTo(mouse.x,mouse.y);ctx.stroke()}}}
   }
   function tick(t){anim=0;active=!document.hidden&&!manualPause&&!reduce.matches;if(!active){mouse=null;draw(false);return}if(t-lastFrame>=33){lastFrame=t;draw(true)}anim=requestAnimationFrame(tick)}
   function resume(){if(!anim&&!document.hidden&&!manualPause&&!reduce.matches)anim=requestAnimationFrame(tick);else if(manualPause||reduce.matches){cancelAnimationFrame(anim);anim=0;mouse=null;draw(false)}}
   size();window.addEventListener("resize",size,{passive:true});document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(anim);anim=0}else resume()});reduce.addEventListener?.("change",resume);$$("[data-motion-toggle]").forEach(b=>b.addEventListener("click",resume));
   if(matchMedia("(hover:hover) and (pointer:fine)").matches){window.addEventListener("pointermove",e=>{if(!manualPause&&!reduce.matches)mouse={x:e.clientX,y:e.clientY}},{passive:true});document.addEventListener("pointerleave",()=>mouse=null)}
   resume()
  }
 }
 const hero=$(".hero");if(hero&&matchMedia("(hover:hover) and (pointer:fine)").matches){hero.addEventListener("pointermove",e=>{if(manualPause||reduce.matches)return;const r=hero.getBoundingClientRect();hero.style.setProperty("--spot-x",((e.clientX-r.left)/r.width*100)+"%");hero.style.setProperty("--spot-y",((e.clientY-r.top)/r.height*100)+"%")})}
 const scene=$("[data-journey]");
 if(scene){
  const stages=[
   ["Learn the interface.","Start with Captain Baro, explore both selectable FMS2 layouts, and learn the keys in context.",["CAPTAIN BARO","HONEYWELL","THALES"]],
   ["Prepare the flight.","Practise MCDU preparation, a simulated take-off card and the weight and balance envelope.",["INIT","TAKE-OFF CARD","WEIGHT & CG"]],
   ["Navigate in context.","Follow the simulated flight plan across the navigation display. Explore OFFSET, HOLD and time-marker lessons.",["ND","OFFSET","HOLD","TIME MARKERS"]],
   ["Explore IFR procedures.","Follow the vertical profile, practise a go-around, or watch the V1 engine-failure demonstration.",["VERTICAL PROFILE","GO-AROUND","V1 WATCH"]],
   ["Make the exercise yours.","Create, store and fly your own training routes and approaches, without confusing them with published procedures.",["OWN APPROACH","OWN ROUTE","SAVE & RELOAD"]]
  ];
  const route=$("#journey-route"),trace=$("#journey-trace"),plane=$("#journey-plane"),slider=$("#journey-slider"),play=$("#journey-play"),buttons=$$("[data-jump]",scene),len=route.getTotalLength(),ns="http://www.w3.org/2000/svg";
  let p=0,frameID=0,running=false,last=0,oldStage=-1;const positions=[0,.25,.5,.75,1];
  positions.forEach((v,i)=>{const a=route.getPointAtLength(v*len),g=document.createElementNS(ns,"g"),c=document.createElementNS(ns,"circle"),t=document.createElementNS(ns,"text");g.dataset.stage=String(i);c.setAttribute("cx",a.x);c.setAttribute("cy",a.y);c.setAttribute("r",6);t.setAttribute("x",a.x);t.setAttribute("y",a.y-15);t.setAttribute("text-anchor","middle");t.setAttribute("font-size","10");t.setAttribute("stroke","none");t.textContent=String(i+1).padStart(2,"0");g.append(c,t);$("#journey-nodes").append(g)});
  trace.style.strokeDasharray=len+" "+len;
  function show(x){p=Math.max(0,Math.min(1,x));const distance=p*len,a=route.getPointAtLength(distance),next=route.getPointAtLength(Math.min(len,distance+1)),prev=route.getPointAtLength(Math.max(0,distance-1)),angle=Math.atan2(next.y-prev.y,next.x-prev.x)*180/Math.PI+90;
   trace.style.strokeDashoffset=String(len-distance);plane.setAttribute("transform","translate("+a.x+" "+a.y+") rotate("+angle+")");slider.value=Math.round(p*1000);slider.style.setProperty("--progress",Math.round(p*100)+"%");$("#journey-percent").textContent=String(Math.round(p*100)).padStart(2,"0")+"% / "+(running?"PLAYING":p===1?"COMPLETE":"READY");
   if(!running)play.textContent=reduce.matches||manualPause?"Next stage →":p===1?"↻ Replay journey":"▶ Play journey";const st=Math.round(p*4);slider.setAttribute("aria-valuetext",Math.round(p*100)+" percent, "+stages[st][0]);if(st!==oldStage){oldStage=st;let info=stages[st];$("#journey-stage-number").textContent=String(st+1).padStart(2,"0")+" / 05";$("#journey-title").textContent=info[0];$("#journey-summary").textContent=info[1];$("#journey-tags").replaceChildren(...info[2].map(tag=>Object.assign(document.createElement("span"),{textContent:tag})));buttons.forEach((b,i)=>{b.setAttribute("aria-pressed",String(i===st));b.classList.toggle("active",i===st)});$$("[data-stage]",scene).forEach((g,i)=>g.classList.toggle("active-node",i===st))}
  }
  function stop(){running=false;cancelAnimationFrame(frameID);frameID=0;last=0;play.textContent=reduce.matches||manualPause?"Next stage →":p===1?"↻ Replay journey":"▶ Play journey";show(p)}
  pauseRoute=stop;
  function tick(t){if(!running)return;if(last)show(p+Math.min(t-last,70)/26000);last=t;if(p>=1){stop();return}frameID=requestAnimationFrame(tick)}
  play.addEventListener("click",()=>{if(running){stop();return}if(reduce.matches||manualPause){show(p>=.999?0:Math.min(1,(Math.round(p*4)+1)/4));return}if(p>=.999)show(0);running=true;play.textContent="Ⅱ Pause journey";show(p);frameID=requestAnimationFrame(tick)});
  slider.addEventListener("input",()=>{const value=Number(slider.value)/1000;stop();show(value)});buttons.forEach(b=>b.addEventListener("click",()=>{stop();show(positions[Number(b.dataset.jump)])}));$("#journey-reset").addEventListener("click",()=>{stop();show(0)});document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});if("IntersectionObserver"in window)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&running)stop()},{threshold:0}).observe(scene);stop();
 }

});
