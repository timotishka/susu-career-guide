const $=id=>document.getElementById(id);
const nameOf=id=>SUBJECTS.find(s=>s.id===id).name;
const minOf=id=>SUBJECTS.find(s=>s.id===id).min;
let chosen=[], scores={}, filter="all";
function show(n){["s1","s2","s3"].forEach((s,i)=>$(s).classList.toggle("hidden",i+1!==n));$("prog").style.width=(n*33.3)+"%";window.scrollTo(0,0)}
SUBJECTS.forEach(s=>{const l=document.createElement("label");l.className="opt";
 l.innerHTML=`<input type="checkbox" value="${s.id}">${s.name}`;$("subjects").appendChild(l)});
$("to2").onclick=()=>{
 chosen=[...document.querySelectorAll("#subjects input:checked")].map(i=>i.value);
 if(chosen.length<2){$("e1").textContent="Choose at least 2 exams.";return}
 $("e1").textContent="";
 $("scores").innerHTML=chosen.map(id=>`<div class="score"><label for="sc_${id}">${nameOf(id)}</label><input id="sc_${id}" type="number" min="0" max="100" value="${scores[id]??""}"></div>`).join("");
 show(2)};
$("back1").onclick=()=>show(1);
$("back2").onclick=()=>show(2);
$("to3").onclick=()=>{
 for(const id of chosen){const v=$("sc_"+id).value;
  if(v===""||isNaN(v)||v<0||v>100){$("e2").textContent="Enter a number from 0 to 100 for each exam.";return}
  scores[id]=+v}
 $("e2").textContent="";filter="all";render();show(3)};
function matches(d,subs){return d.req.every(r=>subs.includes(r))&&d.groups.every(g=>g.some(x=>subs.includes(x)))}
function mark(id){return `${nameOf(id)} ${minOf(id)} (you: ${scores[id]})`}
function render(){
 const all=DIRECTIONS.filter(d=>matches(d,chosen));
 // summary
 const yours=chosen.map(id=>`${nameOf(id)}: ${scores[id]}`).join(", ");
 $("summary").innerHTML=`<div class="box"><p><b>Your exams:</b> ${yours}</p><p><b>Programs found:</b> ${all.length}</p></div>`;
 // chips
 const cls=[...new Set(all.map(d=>d.cl))];
 $("chips").innerHTML=all.length?[["all","All"],...cls.map(k=>[k,CLUSTERS[k].name])].map(([k,n])=>
  `<button class="chip ${filter===k?"on":""}" data-k="${k}">${n}${k==="all"?"":" ("+all.filter(d=>d.cl===k).length+")"}</button>`).join(""):"";
 document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{filter=b.dataset.k;render()});
 const list=all.filter(d=>filter==="all"||d.cl===filter);
 if(!all.length){$("results").innerHTML=`<div class="box"><p>No programs found for these exams.</p><p>Try other exams. Or check <a href="${ABIT_URL}" target="_blank" rel="noopener">abit.susu.ru</a>.</p></div>`}
 else $("results").innerHTML=list.map(d=>{
  const combo=[...d.req.map(nameOf),...d.groups.map(g=>"("+g.map(nameOf).join(" or ")+")"),...(d.extra?["("+d.extra+")"]:[])].join(" + ");
  const mins=[...d.req.map(mark),...d.groups.map(g=>g.filter(x=>chosen.includes(x)).map(mark).join(" / "))].join("; ");
  return `<div class="box"><div class="cardhead">${ico(d.cl,"sm")}<span class="tag">${CLUSTERS[d.cl].name}</span></div><h3>${d.code} ${d.name}</h3>
   <p><b>Institute:</b> ${d.inst}</p><p><b>Exams:</b> ${combo}</p>
   <p><b>Minimum scores to apply:</b> ${mins}</p>
   ${d.check||d.extra?`<p class="note">(Check exams on the official site.)</p>`:""}
   <a href="${ABIT_URL}" target="_blank" rel="noopener">Official site: abit.susu.ru</a></div>`}).join("");
 // hint: one more exam = more programs
 const more=SUBJECTS.filter(s=>!chosen.includes(s.id)).map(s=>[s.name,DIRECTIONS.filter(d=>matches(d,[...chosen,s.id])).length-all.length])
  .filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3);
 $("hint").innerHTML=more.length?`<div class="box"><h3>Want more choice?</h3><p>Take one more exam:</p><ul>${more.map(([n,c])=>`<li>${n}: +${c} programs</li>`).join("")}</ul></div>`:"";
}
