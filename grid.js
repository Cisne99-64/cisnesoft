/* Original game-like application field: stable camera, slow approach and fade, real direct links. */
document.addEventListener("DOMContentLoaded",()=>{
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const root=$("#grid-entrance"),bg=$("#portal-flight"),stream=$("#portal-stream");if(!root||!stream)return;
 const cards=$$(".app-card[data-search]");
 const apps=cards.map(c=>({name:$("h3",c).textContent,category:c.dataset.category,status:c.dataset.status,href:$(".card-bottom a",c).getAttribute("href"),icon:$(".card-top img",c)?.getAttribute("src")||""}));
 if(!apps.length)return;
 const toggle=$("#portal-toggle"),speed=$("#portal-speed"),theme=$("#portal-theme"),reduce=matchMedia("(prefers-reduced-motion: reduce)");
 // Every app has a distinct gently curved trajectory, seeded from its index.
 const ends=[[19,20],[52,17],[83,25],[82,73],[48,84],[18,75],[12,48],[67,50],[30,35],[74,13],[44,64],[91,53],[28,85],[16,12],[70,80],[36,12],[84,42],[61,83],[13,62],[62,29],[32,65],[86,85],[48,42]];
 const spacing=2.2,life=13,cycle=apps.length*spacing;
 let clock=11.6,localPause=true,amber=false,frame=0,last=0,painted=0,visible=true;
 const paused=()=>localPause||document.documentElement.classList.contains("motion-paused")||reduce.matches;
 const settingsPaused=()=>document.documentElement.classList.contains("motion-paused")||reduce.matches;
 const routes=apps.map((app,i)=>{const end=ends[i%ends.length],sx=49.5+((i%3)-1)*1.6,sy=49.7+((i%4)-1.5)*1.6,sign=i%2?1:-1;return {app,i,sx,sy,ex:end[0],ey:end[1],cx:(sx+end[0])*.5+sign*3.5,cy:(sy+end[1])*.5-sign*3}});
 const ns="http://www.w3.org/2000/svg",trackLines=$("#track-lines");
 routes.forEach(r=>{const path=document.createElementNS(ns,"path");path.setAttribute("d","M"+(r.sx*10)+" "+(r.sy*6)+" Q"+(r.cx*10)+" "+(r.cy*6)+" "+(r.ex*10)+" "+(r.ey*6));path.setAttribute("fill","none");path.setAttribute("stroke","#78b8cf");path.setAttribute("stroke-width",".8");path.setAttribute("stroke-dasharray","2 7");path.setAttribute("opacity",".24");trackLines.append(path)});
 stream.querySelectorAll(".stream-tile").forEach(a=>a.remove());
 const tiles=routes.map(r=>{const a=document.createElement("a");a.className="stream-tile field-tile";a.href=r.app.href;a.title=r.app.name;a.setAttribute("aria-label","Open "+r.app.name+" app page");a.dataset.appIndex=String(r.i);a.dataset.status=r.app.status;
   const square=document.createElement("span");square.className="field-square";
   if(r.app.icon){const im=document.createElement("img");im.alt="";im.src=r.app.icon;square.append(im)}else{const fallback=document.createElement("span");fallback.className="field-fallback";fallback.textContent="AP";square.append(fallback)}
   const caption=document.createElement("span");caption.className="stream-name";caption.textContent=r.app.name;a.append(square,caption);stream.append(a);
   // Motion pauses when the user reaches for an icon, so selection is easy.
   a.addEventListener("focus",()=>{if(!paused()){localPause=true;setControls();sync()}});a.addEventListener("pointerenter",()=>{if(!paused()){localPause=true;setControls();sync()}});
   return {...r,a}
 });
 function setControls(){const off=paused();toggle.textContent=settingsPaused()?"Motion paused":localPause?"▶ Animate portals":"Ⅱ Pause portals";toggle.disabled=settingsPaused();toggle.setAttribute("aria-pressed",String(off));speed.disabled=settingsPaused();bg.dataset.paused=String(off)}
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 function render(){let shown=0;for(const t of tiles){let age=((clock-t.i*spacing)%cycle+cycle)%cycle;
   if(age>life){t.a.hidden=true;t.a.tabIndex=-1;t.a.setAttribute("aria-hidden","true");continue}
   const p=clamp(age/life,0,1),e=p*p*(3-2*p),q=1-e,x=q*q*t.sx+2*q*e*t.cx+e*e*t.ex,y=q*q*t.sy+2*q*e*t.cy+e*e*t.ey;
   const scale=.10+.90*e,alpha=clamp(Math.min(p/.16,(1-p)/.17),0,1);
   // Faint distant icons are decorative until they become large enough to click.
   const interactive=p>.27&&alpha>.28;t.a.hidden=false;t.a.tabIndex=interactive?0:-1;t.a.setAttribute("aria-hidden",String(!interactive));t.a.style.pointerEvents=interactive?"auto":"none";
   t.a.style.left=x.toFixed(3)+"%";t.a.style.top=y.toFixed(3)+"%";t.a.style.transform="translate(-50%,-50%) scale("+scale.toFixed(3)+")";t.a.style.opacity=alpha.toFixed(3);t.a.style.zIndex=String(10+Math.round(p*100));t.a.dataset.phase=p.toFixed(3);t.a.dataset.scale=scale.toFixed(3);t.a.classList.toggle("show-name",p>.64);shown++
  }bg.dataset.clock=clock.toFixed(3);bg.dataset.visibleTiles=String(shown);$("#field-counter").textContent=String(apps.length)+" APP PORTALS";
 }
 function tick(t){frame=0;if(!visible||document.hidden||paused()){last=0;return}const dt=last?Math.min(.066,(t-last)/1000):0;last=t;clock=(clock+dt*Number(speed.value)*2)%cycle;if(t-painted>=33){render();painted=t}frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);frame=0;last=0;if(visible&&!document.hidden&&!paused())frame=requestAnimationFrame(tick)}
 toggle.addEventListener("click",()=>{localPause=!localPause;setControls();sync()});
 speed.addEventListener("input",()=>{$("#portal-speed-value").value=Number(speed.value).toFixed(1)+"×";$("#portal-speed-value").textContent=Number(speed.value).toFixed(1)+"×"});
 theme.addEventListener("click",()=>{amber=!amber;theme.setAttribute("aria-pressed",String(amber));theme.textContent=amber?"◈ AMBER / ICE":"◈ ICE / AMBER";root.classList.toggle("amber-grid",amber)});
 if("IntersectionObserver"in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync()},{threshold:.03}).observe(stream);
 document.addEventListener("visibilitychange",sync);new MutationObserver(()=>{setControls();sync()}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});reduce.addEventListener?.("change",()=>{setControls();sync()});
 render();setControls();sync()
});
