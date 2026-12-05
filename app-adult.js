const $=id=>document.getElementById(id);
const TOTAL=QUIZ.length+1;
let i=0, picks=[], modeTip="";
function ask(){
 const isMode=i===QUIZ.length, q=isMode?QUIZ_MODE:QUIZ[i];
 $("count").textContent=`Question ${i+1} of ${TOTAL}`;
 $("q").textContent=q.q;
 $("prog").style.width=(i/TOTAL*100)+"%";
 $("back").style.visibility=i?"visible":"hidden";
 $("opts").innerHTML="";
 q.o.forEach(([t,v])=>{const b=document.createElement("button");b.className="btn alt answer";b.textContent=t;
  b.onclick=()=>{if(isMode){modeTip=v;finish()}else{picks[i]=v;i++;ask()}};$("opts").appendChild(b)});
}
$("back").onclick=()=>{if(i>0){i--;ask()}};
function finish(){
 const pts={};Object.keys(CLUSTERS).forEach(k=>pts[k]=0);
 picks.forEach(c=>pts[c]+=2);
 const sorted=Object.entries(pts).sort((a,b)=>b[1]-a[1]);
 const top=[sorted[0]];
 if(sorted[1][1]>0&&sorted[1][1]>=sorted[0][1]-2)top.push(sorted[1]);
 const max=sorted[0][1]||1;
 $("quiz").classList.add("hidden");$("prog").style.width="100%";
 $("result").classList.remove("hidden");
 $("result").innerHTML=`<h2>Your result</h2><p class="lead">${top.length>1?"These two fields fit you.":"This field fits you."}</p>`+
  top.map(([k,p])=>{const c=CLUSTERS[k];return `<div class="box"><div class="cardhead">${ico(k)}<h3>${c.name}</h3></div><p>${c.desc}</p><p class="note">Points: ${p} of ${QUIZ.length*2}</p>
   <p><b>Institutes at SUSU:</b></p><ul>${c.inst.map(x=>`<li>${x}</li>`).join("")}</ul>
   <p><b>Programs:</b></p><ul>${c.dirs.map(d=>`<li>${d}</li>`).join("")}</ul>
   <p><b>Skills you need:</b> ${c.skills.map(s=>`<span class="tag">${s}</span>`).join("")}</p>
   <p><b>Jobs:</b> ${c.jobs.map(s=>`<span class="tag">${s}</span>`).join("")}</p>
   <p><b>Career path:</b> ${c.career}</p>
   <a class="btn" href="plan.html">Make a 5-year plan</a></div>`}).join("")+
  `<div class="box"><h3>Your study style</h3><p>${modeTip}</p></div>
   <div class="box"><h3>All your points</h3>${sorted.map(([k,p])=>`<div class="row"><span>${CLUSTERS[k].name}</span><div class="bar"><i style="width:${p/max*100}%"></i></div><span>${p}</span></div>`).join("")}</div>
   <p><a href="https://abit.susu.ru/" target="_blank" rel="noopener">Official site: abit.susu.ru</a></p>
   <button class="btn alt" onclick="location.reload()">Try again</button>`;
 window.scrollTo(0,0);
}
ask();
