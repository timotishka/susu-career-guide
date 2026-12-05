// Simple SVG icons (blue, drawn with currentColor) + text size buttons
const ICONS={
 it:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
 eng:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
 eco:'<path d="M4 20V10M10 20V4M16 20v-8M2 20h20"/>',
 law:'<path d="M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z"/>',
 media:'<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
 lang:'<path d="M4 5h16v11H9l-5 4z"/>',
 life:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z"/>',
 arch:'<path d="M4 21V9l8-6 8 6v12zM9 21v-6h6v6"/>',
 school:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>',
 adult:'<circle cx="12" cy="7" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 pick:'<path d="M4 12l5 5L20 6"/>',
 ask:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17v.5"/>',
 see:'<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>'
};
function svg(k){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]||""}</svg>`}
function ico(k,cls){return `<span class="ico ${cls||""}">${svg(k)}</span>`}
document.querySelectorAll("[data-icon]").forEach(e=>{e.innerHTML=svg(e.dataset.icon)});
// text size
let sz=20; try{sz=+localStorage.getItem("sz")||20}catch(e){}
function setSz(n){sz=Math.max(16,Math.min(32,n));document.documentElement.style.fontSize=sz+"px";try{localStorage.setItem("sz",sz)}catch(e){}}
setSz(sz);
const hd=document.querySelector("header");
if(hd){const c=document.createElement("div");c.className="sizes";
 c.innerHTML='<button type="button" aria-label="Smaller text">A−</button><button type="button" aria-label="Bigger text">A+</button>';
 c.children[0].onclick=()=>setSz(sz-2);c.children[1].onclick=()=>setSz(sz+2);hd.appendChild(c)}
