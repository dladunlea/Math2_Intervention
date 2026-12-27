/* Runs one section: lessons, steps, hints and results. */
const SEC=STUDY.sections[SECTION-1], APP=SECTIONS[SECTION];
let S=[], QIDX=[], st=null, set=loadSet(), ver=set[SECTION-1];
function build(){
  S=[{kind:'intro'}];
  questionsFor(SECTION,ver).forEach(({q,p,num})=>{
    S.push({kind:'lesson',part:p,num});
    S.push({kind:'q',part:p,num,...q});
  });
  S.push({kind:'results'});
  QIDX=S.map((s,i)=>i).filter(i=>S[i].kind==='q');
}
function fresh(){return {seed:SEC.seeds[LETTERS.indexOf(ver)],i:0,max:0,start:null,end:null,rec:{}}}
/* each lettered version keeps its own progress, so switching versions never erases work */
function loadVersion(){st=readStore(stateKey(SECTION,ver)); const f=fresh(); if(!st||!st.rec||st.seed!==f.seed) st=f; build()}
loadVersion();
function save(){st.parts=APP.parts.map((p,k)=>partCounts(k+1)); writeStore(stateKey(SECTION,ver),st);}
function rec(i){return st.rec[i]||(st.rec[i]={step:0,wrong:0,sw:0,revealed:false,done:false,vals:{},fb:'',fbk:'',bad:[]})}
const PARTS=['',...APP.parts.map(p=>p.name)];
const RESULTS=()=>S.length-1;

/* a question counts when it's finished without having an answer shown (hints and Show me how are fine) */
function counts(r){return !!(r&&r.done&&!r.revealed)}
/* ---------- progress strip ---------- */
function partCounts(p){const qs=QIDX.filter(i=>S[i].part===p);return [qs.filter(i=>counts(st.rec[i])).length,qs.length]}
function renderProgress(){
  const cur=S[st.i]; let h='';
  for(let p=1;p<PARTS.length;p++){
    const [d,t]=partCounts(p), first=S.findIndex(s=>s.part===p);
    h+=`<li><button type="button" data-go="${first}" class="${cur.part===p?'cur':''}" ${first>st.max?'disabled':''}><span class="bar"><i style="width:${d/t*100}%"></i></span><span class="lab">${firstQ(SECTION)+p-1} · ${esc(PARTS[p])}</span></button></li>`;
  }
  const all=QIDX.every(i=>counts(st.rec[i]));
  h+=`<li><button type="button" data-go="${RESULTS()}" class="${cur.kind==='results'?'cur':''}" ${RESULTS()>st.max?'disabled':''}><span class="bar"><i style="width:${all?100:0}%"></i></span><span class="lab">Results</span></button></li>`;
  $('progress').innerHTML=h; $('progress').style.gridTemplateColumns=`repeat(${PARTS.length},minmax(0,1fr))`;
}

/* ---------- steps ---------- */
function tplHTML(tpl,idx,vals,dis,subs,tight){
  let k=0;
  return tpl.split('\n').map(line=>`<div class="tpl${tight==='wide'?' wideb':tight?' tight':''}${tight==='mid'?' mid':''}">`+line.split('[]').map((seg,j,arr)=>{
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
    return `<div class="${cls}${no}${s.mid&&s.mid.includes(pos)?' mid':''}"><input class="in${no}" data-pos="${pos}" autocomplete="off" spellcheck="false" aria-label="${pos.startsWith('c')?'Area':'Dimension'}" value="${esc(val)}" ${dis?'disabled':''}></div>`;
  };
  return `<div class="boxwrap"><div class="box">
    <div></div>${slot('top0','lab')}${slot('top1','lab')}
    ${slot('side0','lab')}${slot('c00','cell')}${slot('c01','cell')}
    ${slot('side1','lab')}${slot('c10','cell')}${slot('c11','cell')}
  </div></div>`;
}
/* probability area model: columns are the first event, rows are the second */
const AREAPOS=['yy','ny','yn','nn'];
function areaHTML(s,vals,dis,bad){
  const [p,q]=s.p, w=x=>Math.max(30,Math.min(70,x*100)), cell=k=>{const j=AREAPOS.indexOf(k), v=vals&&vals[j]!=null?vals[j]:'', no=!dis&&bad&&bad.includes(j);
    return `<div class="am ${k}${no?' no':''}"><input class="in" data-k="${j}" autocomplete="off" spellcheck="false" aria-label="Area" value="${esc(v)}" ${dis?'disabled':''}></div>`};
  const lab=(e,k)=>`<span>${k?e.no:e.yes}<b>${k?e.fq:e.fp}</b></span>`;
  return `<div class="amodel" style="grid-template-columns:auto ${w(p)}fr ${100-w(p)}fr;grid-template-rows:auto auto ${Math.round(w(q)*2.4)}px ${Math.round((100-w(q))*2.4)}px">
    <div></div><div class="amt">${s.A.title}</div><div></div><div class="aml">${lab(s.A,0)}</div><div class="aml">${lab(s.A,1)}</div>
    <div class="aml side"><em>${s.B.title}</em>${lab(s.B,0)}</div>${cell('yy')}${cell('ny')}<div class="aml side">${lab(s.B,1)}</div>${cell('yn')}${cell('nn')}</div>`;
}
const OPEN={}, HOW={}, SIM={};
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
    ctl=plotHTML(s,idx,dis?saved:(Array.isArray(r.draft)&&Array.isArray(r.draft[0])?r.draft:null),dis,r.bad,r.sel??0)+(dis?'':`<p class="muted" style="font-size:.85rem;margin:0">Type the coordinates of each point, or tap the graph.</p><div class="row"><button class="btn small" type="button" data-act="check">Check my points</button></div>`);
  } else if(s.type==='box'){
    ctl=boxHTML(s,idx,dis?saved:(r.draft&&!Array.isArray(r.draft)?r.draft:null),dis,r.bad)+(dis?'':`<div class="row"><button class="btn small" type="button" data-act="check">Check the box</button></div>`);
  } else if(s.type==='area'){
    ctl=areaHTML(s,dis?saved:r.draft,dis,r.bad)+(dis?'':`<div class="row"><button class="btn small" type="button" data-act="check">Check the areas</button></div>`);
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
/* ---------- Show me how: a similar problem, solved ---------- */
const ANS=x=>`<b class="ans">${x}</b>`;
function solvedHTML(s){
  if(s.type==='explain') return `<p class="ansline">${s.sample}</p>`;
  if(s.type==='choice') return `<p class="ansline">${s.options[s.correct].t}</p><p class="why">${s.options[s.correct].why.replace(/^(Right|Yes)[.:]\s*/,'')}</p>`;
  let h='';
  if(s.type==='area') h=areaHTML(s,AREAPOS.map(p=>s.want[p].f),true);
  else if(s.type==='box'){
    const v=p=>s.given[p]!=null?s.given[p]:ANS((p==='top1'||p==='side1')&&s.want[p].c>0?'+'+fmtTerm(s.want[p].c,s.want[p].d):fmtTerm(s.want[p].c,s.want[p].d));
    const c=p=>`<div class="cell${s.mid&&s.mid.includes(p)?' mid':''}">${v(p)}</div>`, l=p=>`<div class="lab">${v(p)}</div>`;
    h=`<div class="boxwrap"><div class="box"><div></div>${l('top0')}${l('top1')}${l('side0')}${c('c00')}${c('c01')}${l('side1')}${c('c10')}${c('c11')}</div></div>`;
  } else if(s.type==='plot'){
    h=`<p>${s.rows.map(rw=>`${rw.label}: ${ANS(`(${rw.want.map(N).join(', ')})`)}`).join('<br>')}</p><div class="plot">${plotSVG(s,s.rows.map(rw=>rw.want.map(N)),true)}</div>`;
  } else {
    /* fill in the blanks. "+ (−3)" is shown first, then written as "− 3" */
    const a=s.ansText||s.ans.map(N); let k=0;
    h=s.tpl.split('\n').map(line=>{
      const full=line.replace(/\|/g,' ').replace(/&nbsp;/g,' ').replace(/\[\]/g,()=>{const j=k++, x=ANS(a[j]); return s.subs&&s.subs.includes(j)?`<sub>${x}</sub>`:x});
      const neg=/\+\s*<b class="ans">−/g, clean=full.replace(neg,'− <b class="ans">');
      return `<div class="tpl solved">${full.replace(/\+\s*<b class="ans">(−[^<]*)<\/b>/g,'+ (<b class="ans">$1</b>)')}</div>`+(clean!==full?`<div class="tpl solved">${/→/.test(clean)?clean.replace(/^.*→\s*/,'which is '):clean}</div>`:'')}).join('');
  }
  const why=s.how||s.show; return h+(why?`<p class="why">${why}</p>`:'');
}
function howHTML(q,r){
  const x=SIM[ver+q.num]||(SIM[ver+q.num]=similarTo(SECTION,ver,q.num-firstQ(SECTION)));
  return `<aside class="how-col" aria-label="Show me how"><div class="how-top"><div><h3>Show me how</h3><p>Similar problem: ${x.label}</p></div><button type="button" class="how-x" data-act="how">Close</button></div>
    ${x.shared||''}<div class="qp">${x.prompt}</div>
    ${x.figure&&!x.figBottom?x.figure({done:true}):''}
    ${x.steps.map((s,k)=>`<section class="hs${!r.done&&k===Math.min(r.step,x.steps.length-1)?' now':''}"><h4><span>${k+1}</span>${s.sum||plainText(s.text)}</h4><p>${s.text}</p>${s.fig?`<div class="plot">${typeof s.fig==='function'?s.fig():s.fig}</div>`:''}${s.howFig||''}${solvedHTML(s)}</section>`).join('')}
    ${x.final?`<div class="final">${x.final}</div>`:''}${x.figure&&x.figBottom?x.figure({done:true}):''}</aside>`;
}
function qHTML(q,i){
  const open=!!HOW[i], r=rec(i);
  return `<div class="qgrid${open?' open':''}"><div class="qmain">${mainHTML(q,i,open)}</div>${open?howHTML(q,r):''}</div>`;
}
function mainHTML(q,i,open){
  const r=rec(i), list=QIDX.filter(j=>S[j].part===q.part), n=list.indexOf(i)+1;
  let h=`<div class="qhead"><p class="eyebrow">Question ${q.num} · ${esc(PARTS[q.part])}</p><button type="button" class="btn ghost small" data-act="how" aria-expanded="${open}">${open?'Hide':'Show me how'}</button></div>${q.shared||''}<div class="qp">${q.prompt}</div>`;
  if(q.figure&&!q.figBottom) h+=q.figure(r);
  h+=`<div class="steps">${q.steps.map((s,k)=>stepHTML(q,r,k)).join('')}</div>`;
  if(r.done&&q.final) h+=`<div class="final">${q.final}</div>`;
  if(q.figure&&q.figBottom) h+=q.figure(r);
  if(!r.done&&r.sw>=3&&q.steps[r.step].type!=='explain') h+=`<div><button class="btn ghost small" type="button" data-act="reveal">Give me the answer to this step</button></div>`;
  const partLast=list[list.length-1]===i, [pd,pt]=partCounts(q.part), finished=r.done&&partLast&&pd===pt;
  const lastPart=q.part===PARTS.length-1;
  if(r.done&&r.revealed) h+=`<div class="partdone again" role="status"><strong>Try this question again</strong><span>The app gave you an answer, so this question doesn’t count yet. Try it again on your own.</span><div><button class="btn small" type="button" data-act="redo">Try again</button></div></div>`;
  if(finished) h+=`<div class="partdone" role="status"><strong>Question ${q.num} complete!</strong><span>${lastPart?'That’s every question in this section. Tap the button below to see your results.':`Next up: Question ${q.num+1}, ${esc(PARTS[q.part+1])}.`}</span></div>`;
  h+=nav(r.done,!partLast?'Next problem':lastPart?'See my results':`Go to Question ${q.num+1}`,finished);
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
    const nb=P.findIndex(p=>isNaN(p[0])||isNaN(p[1])); if(nb>=0){r.bad=[nb]; setFb(r,'Type a number, like 3, -25 or 2.5.','bad'); return render()}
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
    if(Object.values(v).some(x=>x.trim()==='')){setFb(r,'Fill in every box first.','bad'); return render()}
    const t={}; for(const k in v){t[k]=parseTerm(v[k]); if(!t[k]){setFb(r,`“${esc(v[k])}” isn’t a term I can read. Type a term like 5x, -6x or 9.`,'bad'); r.bad=[k]; return render()}}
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
        if(!tEq(get(cell),mul(get(top),get(side)))){bad.push(...[top,side,cell].filter(k=>k in t)); msg='Area = length × width. Check the red boxes.'}
      }
    }
    if(!bad.length){ r.vals[idx]=Object.fromEntries(Object.entries(t).map(([k,x])=>[k,fmtTerm(x.c,x.d)])); r.bad=[]; setFb(r,s.ok||'Every area is correct.','good'); return finishStep(q,r) }
    r.bad=[...new Set(bad.length?bad:Object.keys(s.want))]; r.wrong++; r.sw++;
    setFb(r,msg||(s.hint&&s.hint(t,r.bad))||'Check the red boxes. Area = length × width.','bad'); save(); return render();
  }
  if(s.type==='area'){
    const v=readBlanks(idx); r.draft=v;
    if(v.some(x=>x.trim()==='')){setFb(r,'Fill in every area first.','bad'); return render()}
    const P=v.map(parseProb), nb=P.findIndex(x=>!x); if(nb>=0){r.bad=[nb]; setFb(r,'Type a fraction or a decimal, like 3/20 or 0.15.','bad'); return render()}
    const bad=P.map((x,j)=>probOK(x,s.want[AREAPOS[j]].a)?-1:j).filter(j=>j>=0);
    if(!bad.length){r.vals[idx]=v; r.bad=[]; setFb(r,s.ok||'Every area is correct.','good'); return finishStep(q,r)}
    r.bad=bad; r.wrong++; r.sw++; setFb(r,s.hint(P.map(x=>x.v),bad)||'Check the red areas. Area = length × width.','bad'); save(); return render();
  }
  const vals=readBlanks(idx);
  r.draft=vals;
  if(vals.some(v=>v.trim()==='')){setFb(r,'Fill in every box first.','bad'); return render()}
  const nums=vals.map(parseNum);
  if(s.text_ok===undefined&&nums.some(isNaN)&&!s.raw){setFb(r,'Type a number, like 6, -4, 2.5 or 11/2.','bad'); return render()}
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
  if(s.type==='choice'){r.vals[r.step]=s.correct; setFb(r,'The answer is: '+s.options[s.correct].t+'. '+(s.options[s.correct].why||'').replace(/^(Right|Yes)[.:]\s*/,''),'show')}
  else if(s.type==='plot'){r.vals[r.step]=s.rows.map(rw=>rw.want.map(N)); r.bad=[]; setFb(r,s.show||'Here are the points.','show')}
  else if(s.type==='area'){r.vals[r.step]=AREAPOS.map(p=>s.want[p].f); r.bad=[]; setFb(r,s.show||'Here are the areas.','show')}
  else if(s.type==='box'){const o={};for(const k in s.want) o[k]=fmtTerm(s.want[k].c,s.want[k].d); r.vals[r.step]=o; r.bad=[]; setFb(r,s.show||'Here’s the filled-in box.','show')}
  else{const at=s.ansText||s.ans.map(N); r.vals[r.step]=at; setFb(r,(s.show||('Here it is: '+at.join(', ')+'.')),'show')}
  finishStep(q,r);
}

/* ---------- screens ---------- */
function introHTML(){
  const started=Object.keys(st.rec).length>0;
  return `<p class="eyebrow">${esc(APP.unit)}</p>
  <h2>${APP.heading}</h2>
  <p>Each question starts with a short lesson. Then you solve the problem one step at a time. If you get stuck, tap <b>Show me how</b> to see a similar problem solved.${APP.need?' '+APP.need:''}</p>
  <ol class="plan">${APP.parts.map((p,pi)=>`<li><span class="k">Question ${firstQ(SECTION)+pi}</span><b>${esc(p.name)}</b></li>`).join('')}</ol>
  <div class="row"><button class="btn" type="button" data-act="begin">${started?'Continue where I left off':'Start'}</button>
  <button class="btn ghost" type="button" data-act="again">Switch to version ${nextLetter(ver)}</button>
  ${started?`<button class="btn ghost" type="button" data-act="reset">Erase this version and start over</button>`:''}</div>
  <p class="muted" style="font-size:.9rem">You’re on version ${ver}. Switching saves your work on this version, but it changes your code.</p>`;
}
function lessonHTML(s){
  const p=APP.parts[s.part-1];
  return `<p class="eyebrow">Question ${s.num} · ${esc(p.name)}</p>${p.lesson}`+nav(true,'Start the question');
}
function status(r){if(!r||!r.done) return ['','not finished']; if(r.revealed) return ['shown','answer shown, try again']; return r.wrong===0?['first','first try']:['hint',`correct after ${r.wrong} miss${r.wrong>1?'es':''}`]}
function minutes(){const end=st.end||Date.now();return st.start?Math.max(1,Math.round((end-st.start)/60000)):0}
function resultsHTML(){
  const all=QIDX.every(i=>counts(st.rec[i]));
  if(all&&!st.end){st.end=Date.now(); save()}
  let first=0,hint=0,shown=0,left=0;
  QIDX.forEach(i=>{const [c]=status(st.rec[i]); if(c==='first')first++; else if(c==='hint')hint++; else if(c==='shown'){shown++;left++} else left++});
  const firstLeft=QIDX.find(i=>!counts(st.rec[i]));
  const when=new Date(st.end||Date.now()).toLocaleString([], {weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  const parts=APP.parts.map((p,pi)=>`<section class="rpart"><h3>Question ${firstQ(SECTION)+pi} · ${esc(p.name)}</h3><ul>${QIDX.filter(i=>S[i].part===pi+1).map((i,n)=>{
    const r=st.rec[i], [c,t]=status(r), q=S[i];
    const ex=r&&r.explain?Object.values(r.explain).map(x=>`<blockquote>${esc(x)}</blockquote>`).join(''):'';
    return `<li><span>${q.label}</span><span class="pill ${c}">${t}</span></li>${ex}`}).join('')}</ul></section>`).join('');
  return `<p class="eyebrow">Results · Section ${SECTION} · Version ${ver}</p>
  <h2>${esc(APP.title)}</h2>
  <p class="muted">${all?'Finished':'In progress'} ${when} · about ${minutes()} min</p>
  ${left?`<div class="tip">You still have ${left} question${left>1?'s':''} left. <button class="btn small" type="button" data-go="${firstLeft}">Go to the next one</button></div>`:''}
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
  document.body.classList.toggle('wide',s.kind==='q'&&!!HOW[st.i]);
  const col=card.querySelector('.how-col'), now=col&&col.querySelector('.hs.now'); if(now) col.scrollTop=now.offsetTop-col.querySelector('.how-top').offsetHeight-8;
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
  else if(a==='redo'){delete st.rec[st.i]; for(const k in OPEN) delete OPEN[k]; save(); render(); window.scrollTo({top:0})}
  else if(a==='how'){HOW[st.i]=!HOW[st.i]; render()}
  else if(a==='begin'){if(!st.start) st.start=Date.now(); go(Object.keys(st.rec).length?Math.max(1,st.max):1)}
  else if(a==='again'){ver=nextLetter(ver); set[SECTION-1]=ver; saveSet(set); for(const k in OPEN) delete OPEN[k]; for(const k in HOW) delete HOW[k]; loadVersion(); render(); window.scrollTo({top:0}); toast(`Version ${ver}. Your new code is ${codeOf(set)}`)}
  else if(a==='reset'){
    if(!armed){armed=true;b.textContent='Tap again to erase your work';return}
    st=fresh(); armed=false; for(const k in OPEN) delete OPEN[k]; build(); save(); render();
  }
});
$('card').addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.matches('.step.active .in')){e.preventDefault();submit()}
});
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
$('card').addEventListener('input',e=>{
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
if(!st.start) st.i=0;
render();
