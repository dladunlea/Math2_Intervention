/* Builds the printable practice test for whichever test loaded it. */
const set=loadSet(), code=codeOf(set);
const base=/github\.io$/.test(location.hostname)?new URL('.',location.href).href:STUDY.site;
const qr=url=>{const q=qrcode(0,'M'); q.addData(url); q.make(); return q.createSvgTag({cellSize:4,margin:8,scalable:true})};
function problems(n){const r=R(STUDY.sections[n-1].seeds[LETTERS.indexOf(set[n-1])]); return SECTIONS[n].parts.map(p=>p.make(r))}
function paper(n){const all=problems(n); return PAPER[n].map(([p,k,o={}])=>{const l=all[p-1], i=k<0?l.length+k:k-1; return {q:l[i],p,k:i+1,o}})}
/* questions are numbered straight through the test: section 1 has 1 to 3, section 2 has 4 to 6… */
const firstQ=n=>{let q=1; for(let k=1;k<n;k++) q+=PAPER[k].length; return q};
function cover(){
  return `<section class="sheet">
    <div class="who"><span>Name</span><span>Period</span><span>Date</span></div>
    <div class="cover-top"><div><h2>${STUDY.title}</h2><p>${STUDY.unit.split(' ')[0]} practice test</p>
      <div class="bigcode" style="margin-top:.12in"><span>My code</span><b>${code}</b></div></div>
      <figure class="qr">${qr(base+'?set='+code)}<figcaption>Scan to open my study app</figcaption></figure></div>
    <h3 style="font-size:16pt">Track my progress</h3>
    <table class="track"><thead><tr><th>Section</th><th>Questions done</th><th style="width:40%">Teacher notes</th></tr></thead><tbody>
    ${STUDY.sections.map((s,i)=>`<tr><td>${i+1}. ${s.title}</td><td class="qs">${PAPER[i+1].map((x,k)=>`<span><i class="bx"></i>${firstQ(i+1)+k}</span>`).join('')}</td>${i?'':`<td rowspan="${STUDY.sections.length}"></td>`}</tr>`).join('')}</tbody></table>
    <p style="margin-top:.06in">If the study app problems are different than your practice problems, re-scan the QR code and type your code. Use your tracked progress to find where you left off. If you switch versions, you can write your new code here:</p>
    <div class="newcode"></div>
    <p style="font-size:9pt;color:#444;margin-top:auto">${base.replace('https://','')}</p>
  </section>`;
}
function sheet(n){
  const s=STUDY.sections[n-1];
  return `<section class="sheet"><div class="sh"><div><h3>${n}. ${s.title}</h3><small>Version ${set[n-1]} · My code: <span class="math">${code}</span></small></div><small>Scan to check<br>your work</small><figure class="qr">${qr(base+s.file+'.html?set='+code)}</figure></div>
  ${paper(n).map(({q,p,k,o},i)=>`<div class="prob" style="--g:${o.g||1}"><div class="q"><b>${firstQ(n)+i}.</b><div>${o.cut?q.prompt.replace(o.cut,''):q.prompt}${o.add?(o.add[0]==='.'?'':' ')+o.add:''}</div></div>${o.after||''}${o.grid?`<div class="plot">${plotSVG({view:q.steps[0].view},[],false)}</div>`:''}<p class="ck">In the app: Part ${p}, Problem ${k}</p></div>`).join('')}</section>`;
}
function draw(){$('sheets').innerHTML=cover()+[...document.querySelectorAll('#pick input:checked')].map(x=>sheet(+x.value)).join('')}
document.title=STUDY.title+' practice test';
$('sub').innerHTML=`Code <b class="math">${code}</b>`;
$('pick').innerHTML=STUDY.sections.map((s,i)=>`<li><label><input type="checkbox" value="${i+1}" checked>${i+1}. ${s.title}</label></li>`).join('');
$('pick').addEventListener('change',draw);
$('print').addEventListener('click',()=>window.print());
draw();
