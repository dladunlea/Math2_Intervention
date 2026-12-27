/* Runs one section: lessons, steps, hints and results. */
const SEC=STUDY.sections[SECTION-1], APP=SECTIONS[SECTION];
let S=[], QIDX=[], st=null, set=loadSet(), ver=set[SECTION-1];
function build(){
  const r=R(st.seed);
  S=[{kind:'intro'}];
  APP.parts.forEach((p,pi)=>{
    S.push({kind:'lesson',part:pi+1});
    p.make(r).forEach((q,qi)=>S.push({kind:'q',part:pi+1,id:`${pi+1}.${qi+1}`,...q}));
  });
  S.push({kind:'results'});
  QIDX=S.map((s,i)=>i).filter(i=>S[i].kind==='q');
}
function fresh(){return {seed:SEC.seeds[LETTERS.indexOf(ver)],i:0,max:0,name:'',start:null,end:null,rec:{}}}
/* each lettered version keeps its own progress, so switching versions never erases work */
function loadVersion(){st=readStore(stateKey(SECTION,ver)); const f=fresh(); if(!st||!st.rec||st.seed!==f.seed) st=f; st.name=readStore(STUDY.key+':name')||''; build()}
loadVersion();
function save(){st.parts=APP.parts.map((p,k)=>partCounts(k+1)); writeStore(stateKey(SECTION,ver),st); if(st.name) writeStore(STUDY.key+':name',st.name)}
function rec(i){return st.rec[i]||(st.rec[i]={step:0,wrong:0,sw:0,revealed:false,done:false,vals:{},fb:'',fbk:'',bad:[]})}
const PARTS=['',...APP.parts.map(p=>p.name)];
const RESULTS=()=>S.length-1;

/* ---------- progress strip ---------- */
function partCounts(p){const qs=QIDX.filter(i=>S[i].part===p);return [qs.filter(i=>st.rec[i]&&st.rec[i].done).length,qs.length]}
function renderProgress(){
  const cur=S[st.i]; let h='';
  for(let p=1;p<PARTS.length;p++){
    const [d,t]=partCounts(p), first=S.findIndex(s=>s.part===p);
    h+=`<li><button type="button" data-go="${first}" class="${cur.part===p?'cur':''}" ${first>st.max?'disabled':''}><span class="bar"><i style="width:${d/t*100}%"></i></span><span class="lab">${p} · ${esc(PARTS[p])}</span></button></li>`;
  }
  const all=QIDX.every(i=>st.rec[i]&&st.rec[i].done);
  h+=`<li><button type="button" data-go="${RESULTS()}" class="${cur.kind==='results'?'cur':''}" ${RESULTS()>st.max?'disabled':''}><span class="bar"><i style="width:${all?100:0}%"></i></span><span class="lab">Results</span></button></li>`;
  $('progress').innerHTML=h; $('progress').style.gridTemplateColumns=`repeat(${PARTS.length},minmax(0,1fr))`;
}

/* ---------- steps ---------- */
function tplHTML(tpl,idx,vals,dis,subs,tight){
  let k=0;
  return tpl.split('\n').map(line=>`<div class="tpl${tight?' tight':''}${tight==='mid'?' mid':''}">`+line.split('[]').map((seg,j,arr)=>{
    const piece=seg?seg.split('|').map(x=>x?`<span>${x}</span>`:'').join('<span class="brk"></span>'):'';
    if(j===arr.length-1) return piece;
    const v=vals&&vals[k]!=null?vals[k]:''; const id=`b-${st.i}-${idx}-${k}`; k++;
    return piece+`<input class="in${String(v).length>4?' wide':''}${subs&&subs.includes(k-1)?' sub':''}" id="${id}" data-k="${k-1}" inputmode="text" autocomplete="off" spellcheck="false" aria-label="Blank ${k}" value="${esc(v)}" ${dis?'disabled':''}>`;
  }).join('')+`</div>`).join('');
}
function plotHTML(s,idx,vals,dis,bad,sel){
  const rows=s.rows.map((rw,k)=>{const pv=(vals&&vals[k])||['',''];
    return `<div class="prow${!dis&&sel===k?' sel':''}${!dis&&bad&&bad.includes(k)?' no':''}" data-row="${k}"><span class="pl"><i class="dot" style="background:${PCOL[k%PCOL.length]}"></i>${rw.label}</span>(<input class="in" data-row="${k}" data-xy="0" autocomplete="off" aria-label="${rw.label} x" value="${esc(pv[0])}" ${dis?'disabled':''}>,<input class="in" data-row="${k}" data-xy="1" autocomplete="off" aria-label="${rw.label} y" value="${esc(pv[1])}" ${dis?'disabled':''}>)</div>`}).join('');
  return `<div class="plotwrap"><div>${rows}</div><div class="plot" id="plot-${st.i}-${idx}">${plotSVG(s,vals,dis)}</div></div>`;
}
function readPlot(){const rows=[];document.querySelectorAll('.step.active [data-xy]').forEach(x=>{const k=+x.dataset.row;rows[k]=rows[k]||['',''];rows[k][+x.dataset.xy]=x.value});return rows}
const BOXPOS=['top0','top1','side0','side1','c00','c01','c10','c11'];
function boxHTML(s,idx,vals,dis,bad){
  const v=vals||{};
  const slot=(pos,cls)=>{
    if(s.given[pos]!=null) return `<div class="${cls} given${s.mid&&s.mid.includes(pos)?' mid':''}">${s.given[pos]}</div>`;
    const val=v[pos]!=null?v[pos]:''; const no=!dis&&bad&&bad.includes(pos)?' no':'';
    return `<div class="${cls}${no}${dis&&s.mid&&s.mid.includes(pos)?' mid':''}"><input class="in${no}" data-pos="${pos}" autocomplete="off" spellcheck="false" aria-label="${pos.startsWith('c')?'Inside box':'Outside label'}" value="${esc(val)}" ${dis?'disabled':''}></div>`;
  };
  return `<div class="boxwrap"><div class="box">
    <div></div>${slot('top0','lab')}${slot('top1','lab')}
    ${slot('side0','lab')}${slot('c00','cell')}${slot('c01','cell')}
    ${slot('side1','lab')}${slot('c10','cell')}${slot('c11','cell')}
  </div></div>`+(dis?'':`<div class="keys" aria-label="Insert a symbol"><button type="button" data-act="ins" data-t="x²">x²</button><button type="button" data-act="ins" data-t="x">x</button><button type="button" data-act="ins" data-t="−">−</button></div>`);
}
const OPEN={};
function stepOpen(r,q,idx){const k=st.i+':'+idx; if(k in OPEN) return OPEN[k]; return !r.done&&r.step===idx+1&&!!(q.steps[idx+1]&&q.steps[idx+1].showPrev)}
function plainText(h){const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ').trim()}
/* shuffle choice order, the same way every time for this student, problem and step */
function choiceOrder(s,idx){const n=s.options.length, o=[...Array(n).keys()]; if(s.noShuffle) return o;
  const f=rng((st.seed^(st.i*7919+idx*104729))>>>0); for(let k=n-1;k>0;k--){const j=Math.floor(f()*(k+1));[o[k],o[j]]=[o[j],o[k]]} return o}
function stepHTML(q,r,idx){
  const s=q.steps[idx], state=idx<r.step||r.done?'done':idx===r.step?'active':'later';
  if(state==='later') return '';
  if(state==='done'&&q.steps.length>1&&!stepOpen(r,q,idx))
    return `<div class="step done coll"><button type="button" class="stog" data-act="tog" data-k="${idx}" data-open="0" aria-expanded="false" aria-label="Show step ${idx+1}"><span class="n">✓</span><span class="st">${esc(s.sum||plainText(s.text).split(/(?<=[.?!])\s/)[0])}</span><span class="arr" aria-hidden="true">▸</span></button>${r.fb&&r.fbAt===idx?`<p class="fb ${r.fbk} cfb" role="status">${r.fb}</p>`:''}</div>`;
  const dis=state==='done', saved=r.vals[idx];
  let ctl='';
  if(s.type==='plot'){
    ctl=plotHTML(s,idx,dis?saved:(Array.isArray(r.draft)&&Array.isArray(r.draft[0])?r.draft:null),dis,r.bad,r.sel??0)+(dis?'':`<p class="muted" style="font-size:.85rem;margin:0">Type each point, or tap the graph to fill in the highlighted point.</p><div class="row"><button class="btn small" type="button" data-act="check">Check my points</button></div>`);
  } else if(s.type==='box'){
    ctl=boxHTML(s,idx,dis?saved:(r.draft&&!Array.isArray(r.draft)?r.draft:null),dis,r.bad)+(dis?'':`<div class="row"><button class="btn small" type="button" data-act="check">Check the box</button></div>`);
  } else if(s.type==='choice'){
    const ord=choiceOrder(s,idx);
    ctl=`<div class="choices${s.cols===2?' two':''}">${ord.map(oi=>[s.options[oi],oi]).map(([o,oi])=>`<button type="button" class="ch${dis&&oi===s.correct?' on':''}${!dis&&(r.bad||[]).includes(oi)?' no':''}" data-act="choice" data-o="${oi}" ${dis?'disabled':''}>${o.t}</button>`).join('')}</div>`;
  } else if(s.type==='explain'){
    ctl=`<textarea class="explain" id="ex-${st.i}-${idx}" placeholder="Type your explanation in full sentences." ${dis?'disabled':''}>${esc(saved||'')}</textarea>`
      +(dis?`<div class="sample"><b>Compare with a sample answer</b>${s.sample}</div>`:`<div class="row"><button class="btn small" type="button" data-act="check">Submit explanation</button></div>`);
  } else {
    ctl=tplHTML(s.tpl,idx,saved||r.draft,dis,s.subs,s.tight)+(dis?'':`<div class="row"><button class="btn small" type="button" data-act="check">Check</button></div>`);
  }
  const num=q.steps.length>1?(dis?'✓':idx+1):(dis?'✓':'?');
  const fb=r.fb&&r.fbAt===idx?`<p class="fb ${r.fbk}" role="status">${r.fb}</p>`:'';
  const hide=state==='done'&&q.steps.length>1?`<button type="button" class="shide" data-act="tog" data-k="${idx}" data-open="1" aria-expanded="true" aria-label="Hide step ${idx+1}">▾</button>`:'';
  return `<div class="step ${state}"><span class="n">${num}</span><div class="step-body">${hide}<span class="step-text">${s.text}${s.small?`<small>${s.small}</small>`:''}</span>${s.fig?`<div class="plot" style="max-width:420px">${typeof s.fig==='function'?s.fig():s.fig}</div>`:''}${ctl}${fb}</div></div>`;
}
function qHTML(q,i){
  const r=rec(i), list=QIDX.filter(j=>S[j].part===q.part), n=list.indexOf(i)+1;
  let h=`<p class="eyebrow">Part ${q.part} · ${esc(PARTS[q.part])} · Problem ${n} of ${list.length}</p><div class="qp">${q.prompt}</div>`;
  if(q.figure&&!q.figBottom) h+=q.figure(r);
  h+=`<div class="steps">${q.steps.map((s,k)=>stepHTML(q,r,k)).join('')}</div>`;
  if(r.done&&q.final) h+=`<div class="final">${q.final}</div>`;
  if(q.figure&&q.figBottom) h+=q.figure(r);
  if(!r.done&&r.sw>=3&&q.steps[r.step].type!=='explain') h+=`<div><button class="btn ghost small" type="button" data-act="reveal">Show me this step</button></div>`;
  const partLast=list[list.length-1]===i, [pd,pt]=partCounts(q.part), finished=r.done&&partLast&&pd===pt;
  const lastPart=q.part===PARTS.length-1;
  if(finished) h+=`<div class="partdone" role="status"><strong>Part ${q.part} complete!</strong><span>${lastPart?'You finished every part. Tap the button below to see your results.':`Next up: Part ${q.part+1}, ${esc(PARTS[q.part+1])}.`}</span></div>`;
  h+=nav(r.done,!partLast?'Next problem':lastPart?'See my results':`Go to Part ${q.part+1}`,finished);
  return h;
}
function nav(ok,label,pulse){
  return `<div class="nav">${st.i>0?`<button class="btn ghost" type="button" data-act="back">Back</button>`:'<span></span>'}<button class="btn${pulse?' pulse':''}" type="button" data-act="next" ${ok?'':'disabled'}>${label||'Next'}</button></div>`;
}
function setFb(r,t,k){r.fb=t;r.fbk=k;r.fbAt=r.done?(r.fbAt??0):r.step}
function advance(q,r){r.step++; r.sw=0; r.draft=null; r.bad=[]; if(r.step>=q.steps.length){r.done=true; return true} return false}
function readBox(){const o={};document.querySelectorAll('.step.active [data-pos]').forEach(x=>o[x.dataset.pos]=x.value);return o}
function readBlanks(idx){return [...document.querySelectorAll(`.step.active .in`)].map(x=>x.value)}
function submit(){
  const i=st.i, q=S[i], r=rec(i), idx=r.step, s=q.steps[idx];
  if(s.type==='explain'){
    const t=($(`ex-${i}-${idx}`)||{}).value||'';
    const words=t.trim().split(/\s+/).filter(Boolean).length;
    if(words<(s.minWords||8)){setFb(r,`Write at least ${s.minWords||8} words. Explain it like you’re teaching a friend.`,'bad'); return render()}
    r.vals[idx]=t.trim(); r.explain=r.explain||{}; r.explain[idx]=t.trim();
    setFb(r,'Explanation saved. Compare it with the sample below.','good'); return finishStep(q,r);
  }
  if(s.type==='plot'){
    const v=readPlot(); r.draft=v;
    if(v.some(p=>!p||p[0].trim()===''||p[1].trim()==='')){setFb(r,'Fill in both numbers for every point.','bad'); return render()}
    const P=v.map(p=>[parseNum(p[0]),parseNum(p[1])]);
    const nb=P.findIndex(p=>isNaN(p[0])||isNaN(p[1])); if(nb>=0){r.bad=[nb]; setFb(r,'Type numbers only, like 3 or −25.','bad'); return render()}
    const bad=[]; const msgs=[];
    const groups={}; s.rows.forEach((rw,k)=>{if(rw.group){(groups[rw.group]=groups[rw.group]||[]).push(k)}});
    const used=new Set();
    s.rows.forEach((rw,k)=>{
      if(rw.group){ const pool=groups[rw.group].map(j=>s.rows[j].want).filter((w,j)=>!used.has(rw.group+j));
        const j=groups[rw.group].findIndex((jj,n)=>!used.has(rw.group+n)&&near(P[k][0],s.rows[jj].want[0])&&near(P[k][1],s.rows[jj].want[1]));
        if(j>=0){used.add(rw.group+j);return} }
      else if(near(P[k][0],rw.want[0])&&near(P[k][1],rw.want[1])) return;
      bad.push(k); const h=rw.hint&&rw.hint(P[k]); if(h&&!msgs.includes(h)) msgs.push(h);
    });
    if(!bad.length){r.vals[idx]=v; r.bad=[]; setFb(r,s.ok||'All of your points are right.','good'); return finishStep(q,r)}
    r.bad=bad; r.wrong++; r.sw++; r.sel=bad[0];
    setFb(r,msgs.join(' ')||'Check the red points.','bad'); save(); return render();
  }
  if(s.type==='box'){
    const v=readBox(); r.draft=v;
    if(Object.values(v).some(x=>x.trim()==='')){setFb(r,'Fill in every empty box first.','bad'); return render()}
    const t={}; for(const k in v){t[k]=parseTerm(v[k]); if(!t[k]){setFb(r,`“${esc(v[k])}” isn’t a term I can read. Type things like x, −3, x², −6x or 9.`,'bad'); r.bad=[k]; return render()}}
    const bad=[];
    const groups=(s.groups||[]).map(g=>g.filter(k=>k in s.want));
    const inGroup=new Set(groups.flat());
    for(const k in s.want){ if(!inGroup.has(k)&&!tEq(t[k],s.want[k])) bad.push(k) }
    for(const g of groups){
      const pool=g.map(k=>s.want[k]); const miss=[];
      for(const k of g){const j=pool.findIndex(w=>tEq(t[k],w)); if(j>=0) pool.splice(j,1); else miss.push(k)}
      bad.push(...miss);
    }
    let msg='';
    if(!bad.length&&s.consistent){
      const get=k=>k in t?t[k]:parseTerm(String(s.given[k]).replace(/^\+/,''));
      const mul=(a,b)=>a&&b?{c:a.c*b.c,d:a.d+b.d}:null;
      for(const [cell,top,side] of [['c00','top0','side0'],['c01','top1','side0'],['c10','top0','side1'],['c11','top1','side1']]){
        if(!tEq(get(cell),mul(get(top),get(side)))){bad.push(...[top,side,cell].filter(k=>k in t)); msg='Each inside box must equal its top label times its side label. Check the red ones.'}
      }
    }
    if(!bad.length){ r.vals[idx]=Object.fromEntries(Object.entries(t).map(([k,x])=>[k,fmtTerm(x.c,x.d)])); r.bad=[]; setFb(r,s.ok||'Every box checks out.','good'); return finishStep(q,r) }
    r.bad=[...new Set(bad.length?bad:Object.keys(s.want))]; r.wrong++; r.sw++;
    setFb(r,msg||(s.hint&&s.hint(t,r.bad))||'Check the red boxes. Each inside box is its top label times its side label.','bad'); save(); return render();
  }
  const vals=readBlanks(idx);
  r.draft=vals;
  if(vals.some(v=>v.trim()==='')){setFb(r,'Fill in every box first.','bad'); return render()}
  const nums=vals.map(parseNum);
  if(s.text_ok===undefined&&nums.some(isNaN)&&!s.raw){setFb(r,'Type numbers only, like 6, −4, 2.5 or 11/2.','bad'); return render()}
  const res=s.check?s.check(s.raw?vals:nums):defaultCheck(s,nums);
  if(res===true||(res&&res.ok)){
    r.vals[idx]=vals; setFb(r,s.quiet?'':((res&&res.msg)||s.ok||'Correct.'),'good'); return finishStep(q,r);
  }
  r.wrong++; r.sw++;
  setFb(r,(res&&res.hint)||(typeof res==='string'?res:'')||(s.hints?s.hints[Math.min(r.sw-1,s.hints.length-1)]:'Not quite. Try again.'),'bad');
  save(); render();
}
function defaultCheck(s,nums){
  if(s.ans.every((a,k)=>near(nums[k],a,s.tol||1e-6))) return true;
  if(s.hint){const h=s.hint(nums); if(h) return {hint:h}}
  return false;
}
function finishStep(q,r){
  const doneNow=advance(q,r); save(); render();
  if(doneNow){const [d,t]=partCounts(q.part); if(d===t) celebrate()}
}
function choose(oi){
  const i=st.i, q=S[i], r=rec(i), s=q.steps[r.step], o=s.options[oi];
  if(oi===s.correct){r.vals[r.step]=oi; setFb(r,o.why||s.ok||'Correct.','good'); return finishStep(q,r)}
  if(!r.bad.includes(oi)){r.bad.push(oi); r.wrong++; r.sw++}
  setFb(r,o.why||'Not quite. Try another.','bad'); save(); render();
}
function reveal(){
  const i=st.i, q=S[i], r=rec(i), s=q.steps[r.step];
  r.revealed=true;
  if(s.type==='choice'){r.vals[r.step]=s.correct; setFb(r,'The answer is: '+s.options[s.correct].t+'. '+(s.options[s.correct].why||''),'show')}
  else if(s.type==='plot'){r.vals[r.step]=s.rows.map(rw=>rw.want.map(N)); r.bad=[]; setFb(r,s.show||'Here are the points.','show')}
  else if(s.type==='box'){const o={};for(const k in s.want) o[k]=fmtTerm(s.want[k].c,s.want[k].d); r.vals[r.step]=o; r.bad=[]; setFb(r,s.show||'Here’s the filled-in box.','show')}
  else{const at=s.ansText||s.ans.map(N); r.vals[r.step]=at; setFb(r,(s.show||('Here it is: '+at.join(', ')+'.')),'show')}
  finishStep(q,r);
}

/* ---------- screens ---------- */
function introHTML(){
  const started=Object.keys(st.rec).length>0;
  return `<p class="eyebrow">${esc(APP.unit)}</p>
  <h2>${APP.heading}</h2>
  <p>${APP.intro}</p>
  <ol class="plan">${APP.parts.map((p,pi)=>`<li><span class="k">Part ${pi+1}</span><b>${esc(p.name)}</b><span class="muted">${partCounts(pi+1)[1]} problems</span></li>`).join('')}</ol>
  <div class="fields"><label for="nm">Your name<input id="nm" autocomplete="name" value="${esc(st.name)}"></label></div>
  <p class="fb bad" id="introErr" role="status"></p>
  <div class="row"><button class="btn" type="button" data-act="begin">${started?'Continue where I left off':'Start'}</button>
  <button class="btn ghost" type="button" data-act="again">Switch to version ${nextLetter(ver)}</button>
  ${started?`<button class="btn ghost" type="button" data-act="reset">Erase this version and start over</button>`:''}</div>
  <p class="muted" style="font-size:.9rem">You’re on version ${ver}. Switching saves your work on this version, but it changes your code.</p>`;
}
function lessonHTML(s){
  const p=APP.parts[s.part-1];
  return `<p class="eyebrow">Part ${s.part} · ${esc(p.name)}</p>${p.lesson}`+nav(true,'Start the problems');
}
function status(r){if(!r||!r.done) return ['','not finished']; if(r.revealed) return ['shown','answer shown']; return r.wrong===0?['first','first try']:['hint',`correct after ${r.wrong} miss${r.wrong>1?'es':''}`]}
function minutes(){const end=st.end||Date.now();return st.start?Math.max(1,Math.round((end-st.start)/60000)):0}
function resultsHTML(){
  const all=QIDX.every(i=>st.rec[i]&&st.rec[i].done);
  if(all&&!st.end){st.end=Date.now(); save()}
  let first=0,hint=0,shown=0,left=0;
  QIDX.forEach(i=>{const [c]=status(st.rec[i]); if(c==='first')first++; else if(c==='hint')hint++; else if(c==='shown')shown++; else left++});
  const firstLeft=QIDX.find(i=>!(st.rec[i]&&st.rec[i].done));
  const when=new Date(st.end||Date.now()).toLocaleString([], {weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  const parts=APP.parts.map((p,pi)=>`<section class="rpart"><h3>Part ${pi+1} · ${esc(p.name)}</h3><ul>${QIDX.filter(i=>S[i].part===pi+1).map((i,n)=>{
    const r=st.rec[i], [c,t]=status(r), q=S[i];
    const ex=r&&r.explain?Object.values(r.explain).map(x=>`<blockquote>${esc(x)}</blockquote>`).join(''):'';
    return `<li><span>${n+1}. ${q.label}</span><span class="pill ${c}">${t}</span></li>${ex}`}).join('')}</ul></section>`).join('');
  return `<p class="eyebrow">Results · Section ${SECTION} · Version ${ver}</p>
  <p class="rtitle">${esc(APP.title)}</p>
  <h2 class="rname">${esc(st.name||'(no name)')}</h2>
  <p class="muted">${all?'Finished':'In progress'} ${when} · about ${minutes()} min</p>
  ${left?`<div class="tip">You still have ${left} problem${left>1?'s':''} left. <button class="btn small" type="button" data-go="${firstLeft}">Go to the next one</button></div>`:''}
  <div class="stats">
   <div class="stat"><span class="v">${first}/${QIDX.length}</span><span class="l">Correct on the first try</span></div>
   <div class="stat"><span class="v">${hint}</span><span class="l">Correct after a hint</span></div>
   <div class="stat"><span class="v">${shown}</span><span class="l">Answers shown</span></div>
  </div>
  <div class="rparts">${parts}</div>
  <div class="nav"><button class="btn ghost" type="button" data-act="back">Back</button><button class="btn ghost" type="button" data-act="again">Try version ${nextLetter(ver)}</button></div>`;
}
function render(){
  $('appTitle').textContent=`${SECTION}. ${APP.title}`; $('appSub').innerHTML=`Version ${ver} · Code <b class="math">${codeOf(set)}</b>`;
  renderProgress();
  const s=S[st.i], card=$('card');
  if(s.kind==='intro') card.innerHTML=introHTML();
  else if(s.kind==='lesson'){card.innerHTML=lessonHTML(s); const lp=APP.parts[s.part-1]; if(lp.init) lp.init(card)}
  else if(s.kind==='results') card.innerHTML=resultsHTML();
  else card.innerHTML=qHTML(s,st.i);
  const f=card.querySelector('.step.active [data-pos]:placeholder-shown, .step.active .in, .step.active textarea, .step.active .ch');
  if(f&&s.kind==='q') setTimeout(()=>{try{f.focus({preventScroll:true})}catch(e){}},0);
}
function go(i){st.i=Math.max(0,Math.min(S.length-1,i)); st.max=Math.max(st.max,st.i); save(); render(); window.scrollTo({top:0})}
let armed=false;
$('card').addEventListener('click',e=>{
  const g=e.target.closest('[data-go]'); if(g){go(+g.dataset.go);return}
  const b=e.target.closest('[data-act]'); if(!b) return;
  const a=b.dataset.act;
  if(a==='next') go(st.i+1);
  else if(a==='back') go(st.i-1);
  else if(a==='check') submit();
  else if(a==='choice') choose(+b.dataset.o);
  else if(a==='reveal') reveal();
  else if(a==='tog'){OPEN[st.i+':'+b.dataset.k]=b.dataset.open!=='1'; render()}
  else if(a==='ins'){const inp=lastBox&&document.body.contains(lastBox)?lastBox:document.querySelector('.step.active [data-pos]'); if(inp){inp.value+=b.dataset.t; inp.focus(); rec(st.i).draft=readBox(); save()}}
  else if(a==='begin'){const v=$('nm').value.trim(); if(!v){$('introErr').textContent='Type your name so your teacher knows whose results these are.';return}
    st.name=v; if(!st.start) st.start=Date.now(); go(Object.keys(st.rec).length?Math.max(1,st.max):1)}
  else if(a==='again'){ver=nextLetter(ver); set[SECTION-1]=ver; saveSet(set); for(const k in OPEN) delete OPEN[k]; loadVersion(); render(); window.scrollTo({top:0}); toast(`Version ${ver}. Your new code is ${codeOf(set)}`)}
  else if(a==='reset'){
    if(!armed){armed=true;b.textContent='Tap again to erase your work';return}
    const nm=st.name; st=fresh(); st.name=nm; armed=false; for(const k in OPEN) delete OPEN[k]; build(); save(); render();
  }
});
$('card').addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.matches('.step.active .in')){e.preventDefault();submit()}
  if(e.key==='Enter'&&e.target.id==='nm'){e.preventDefault();$('card').querySelector('[data-act="begin"]').click()}
});
let lastBox=null;
function refreshPlot(){const q=S[st.i], r=rec(st.i), s=q.steps&&q.steps[r.step]; if(!s||s.type!=='plot') return;
  const el=document.querySelector('.step.active .plot'); if(el) el.innerHTML=plotSVG(s,readPlot(),false)}
function selRow(k){const r=rec(st.i); r.sel=k; document.querySelectorAll('.step.active .prow').forEach(x=>x.classList.toggle('sel',+x.dataset.row===k))}
$('card').addEventListener('focusin',e=>{if(e.target.matches('.step.active [data-xy]')) selRow(+e.target.dataset.row)});
$('card').addEventListener('pointerdown',e=>{
  const svg=e.target.closest&&e.target.closest('.step.active .plot svg'); if(!svg) return;
  const q=S[st.i], r=rec(st.i), s=q.steps[r.step]; const ctm=svg.getScreenCTM(); if(!ctm) return;
  const pt=svg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY; const p=pt.matrixTransform(ctm.inverse()), m=pmap(s.view);
  const x=Math.round(m.ix(p.x)), y=Math.round(m.iy(p.y)/ (s.view.snap||1))*(s.view.snap||1);
  const k=r.sel??0, ins=document.querySelectorAll(`.step.active [data-row="${k}"][data-xy]`);
  if(ins.length===2){ins[0].value=N(x); ins[1].value=N(y); r.draft=readPlot(); save(); refreshPlot();
    const nx=s.rows.findIndex((rw,j)=>j>k&&[...document.querySelectorAll(`.step.active [data-row="${j}"][data-xy]`)].some(i=>i.value.trim()===''));
    if(nx>=0) selRow(nx)}
});
$('card').addEventListener('focusin',e=>{if(e.target.matches('[data-pos]')) lastBox=e.target});
$('card').addEventListener('input',e=>{
  if(e.target.id==='nm'){st.name=e.target.value;save()}
  if(e.target.matches('.step.active [data-xy]')){const r=rec(st.i); r.draft=readPlot(); save(); refreshPlot()}
  else if(e.target.matches('.step.active [data-pos]')){rec(st.i).draft=readBox();save()}
  else if(e.target.matches('.step.active .in')){rec(st.i).draft=readBlanks();save()}
  if(e.target.matches('.step.active textarea')){const r=rec(st.i); r.vals[r.step]=e.target.value; save()}
});
$('progress').addEventListener('click',e=>{const b=e.target.closest('[data-go]'); if(b&&!b.disabled) go(+b.dataset.go)});
let tt; function toast(m){const t=$('toast'); t.textContent=m; t.hidden=false; clearTimeout(tt); tt=setTimeout(()=>t.hidden=true,2400)}
function celebrate(){
  try{if(matchMedia('(prefers-reduced-motion: reduce)').matches) return}catch(e){}
  const cv=document.createElement('canvas'); cv.className='fx'; cv.setAttribute('aria-hidden','true'); document.body.appendChild(cv);
  const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight; cv.width=W*dpr; cv.height=H*dpr;
  const c=cv.getContext('2d'); c.scale(dpr,dpr);
  const cs=getComputedStyle(document.documentElement), cols=['--accent','--brass','--good','--bad'].map(v=>cs.getPropertyValue(v).trim()||'#a87a1f');
  const ps=[]; for(let b=0;b<6;b++){const x=W*(.15+Math.random()*.7),y=H*(.15+Math.random()*.35),col=cols[b%4],t0=b*220;
    for(let k=0;k<40;k++){const a=Math.PI*2*k/40,sp=2+Math.random()*3;ps.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,t0,life:900+Math.random()*400,col})}}
  const start=performance.now();
  (function f(now){const t=now-start; c.clearRect(0,0,W,H); let alive=false;
    for(const p of ps){const age=t-p.t0; if(age<0){alive=true;continue} if(age>p.life) continue; alive=true;
      const s=age/16.7,k=(1-Math.pow(.95,s))/.05; c.globalAlpha=1-age/p.life; c.fillStyle=p.col; c.beginPath(); c.arc(p.x+p.vx*k,p.y+p.vy*k+.01*s*s,2.6,0,7); c.fill()}
    if(alive) requestAnimationFrame(f); else cv.remove()})(start);
}
if(!st.name||!st.start) st.i=0;
render();
