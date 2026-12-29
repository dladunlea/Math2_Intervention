/* Shared math helpers and graph drawing. Used by every section and by the practice test. */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* number formatting with a real minus sign */
const N=n=>{const v=Math.round(n*1e6)/1e6;return v<0?'−'+Math.abs(v):String(v)};
/* signed term: T(6,'x') -> "+ 6x", T(-1,'x') -> "− x", T(9,'') -> "+ 9" */
const T=(c,v='')=>{if(c===0)return '';const a=Math.abs(c),co=(a===1&&v)?'':String(Math.round(a*1e6)/1e6);return (c<0?'− ':'+ ')+co+v};
/* leading term without a plus sign */
const L=(c,v='')=>{const a=Math.abs(c),co=(a===1&&v)?'':String(a);return (c<0?'−':'')+co+v};
const M=s=>`<span class="math">${s}</span>`;
/* stacked fraction */
/* square root whose bar covers the whole radicand */
const SQ=x=>`<span class="srt"><i>√</i><span>${x}</span></span>`;
const SF=(top,bot)=>`<span class="sfr"><span>${top}</span><span>${bot}</span></span>`;
/* terms like x², −6x, 9 for the box (area model) */
function parseTerm(s){
  s=String(s).trim().replace(/[−–]/g,'-').replace(/\s+/g,'').replace(/\^2|²/g,'2').replace(/^\+/,'').toLowerCase();
  const m=s.match(/^(-?)(\d*\.?\d*)(x2?)?$/); if(!m||(!m[2]&&!m[3])) return null;
  const c=(m[1]?-1:1)*(m[2]?Number(m[2]):1); return {c,d:m[3]?(m[3]==='x2'?2:1):0};
}
function fmtTerm(c,d){if(c===0)return '0';const a=Math.abs(c),co=(a===1&&d)?'':N(a);return (c<0?'−':'')+co+(d===2?'x²':d===1?'x':'')}
const tEq=(a,b)=>a&&b&&(near(a.c,b.c)&&(a.c===0||a.d===b.d));
/* p1, p2 = the two middle boxes (numbers), c = the last term */
function combineStep({pre,p1,p2,c,text,ok}){
  const b=p1+p2, two=`${fmtTerm(p1,1)} + ${p2<0?'('+fmtTerm(p2,1)+')':fmtTerm(p2,1)}`;
  return {text:text||'<b>Like terms</b> have the same variable and the same exponent. Combine the like terms (the two highlighted areas). Write the polynomial in <b>standard form</b>, with the largest exponent first.',
    sum:'Combine like terms and write in standard form.', showPrev:true,
    small:'Type the x in the middle term, like 5x or -4x.',
    tpl:`${pre} = x² + [] + []`, raw:true, ans:[b,c], ansText:[fmtTerm(b,1),N(c)],
    show:`The like terms are ${two} = ${fmtTerm(b,1)}. The constant is ${N(c)}.`,
    check:v=>{
      const tm=parseTerm(v[0]), tc=parseTerm(v[1]);
      if(!tm) return {hint:`“${esc(v[0])}” isn’t a term I can read. Type the middle term like 5x or -4x.`};
      if(!tc) return {hint:`“${esc(v[1])}” isn’t a number I can read. Type the constant like 12 or -21.`};
      if(tm.d===0&&tc.d===1&&near(tm.c,c)&&near(tc.c,b)) return {hint:'Standard form goes in order: x², then the x term, then the constant (the number with no variable).'};
      if(tm.d===0) return {hint:near(tm.c,b)?`Include the variable. Write ${fmtTerm(tm.c,1)}, not just ${N(tm.c)}.`:`The middle term has an x. Combine the like terms: ${two}.`};
      if(tm.d===2) return {hint:'The x² is already written. The next term has an x.'};
      if(!near(tm.c,b)){
        if(near(tm.c,c)) return {hint:'That’s the constant. The middle term comes from combining the like terms.'};
        if(near(tm.c,p1)||near(tm.c,p2)) return {hint:`That’s only one of the like terms. Add both: ${two}.`};
        if(near(tm.c,-b)) return {hint:`Check the sign. ${two} = ${fmtTerm(b,1)}.`};
        return {hint:`Combine the like terms: ${two}.`};
      }
      if(tc.d!==0) return {hint:'The last term is the constant, a number with no variable.'};
      if(!near(tc.c,c)){
        if(near(tc.c,-c)) return {hint:`Check the sign of the constant: (${N(p1)})(${N(p2)}) = ?`};
        if(near(tc.c,b)) return {hint:'The constant is the bottom-right area. It comes from multiplying, not adding.'};
        return {hint:'The constant is the area of the bottom-right rectangle.'};
      }
      return {ok:true,msg:ok||'That’s the polynomial in standard form.'};
    }};
}
function parseNum(s){
  s=String(s).trim().replace(/[−–]/g,'-').replace(/\s+/g,'').replace(/[$,]/g,'').replace(/^\+/,'');
  s=s.replace(/^[a-z](\([a-z]\))?=/i,'').replace(/^\((.*)\)$/,'$1').replace(/^\+/,'');   /* also reads x=3, (3) and +3 */
  s=s.replace(/(°|degrees?|deg|feet|foot|ft|yards?|yd|meters?|cm|m|inches|in|units?)\.?$/i,'').replace(/^\((.*)\)$/,'$1');   /* also reads 12 ft and 35° */
  if(s==='') return NaN;
  if(/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)){const [a,b]=s.split('/').map(Number);return b===0?NaN:a/b}
  if(/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return Number(s);
  return NaN;
}
const near=(a,b,tol=1e-6)=>Math.abs(a-b)<=tol;
function rng(seed){let a=seed>>>0;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function R(seed){const r=rng(seed);return {seed,f:r,int:(a,b)=>a+Math.floor(r()*(b-a+1)),pick:arr=>arr[Math.floor(r()*arr.length)],
  deal:(arr,n)=>{const c=arr.slice();for(let i=c.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return c.slice(0,n)}}}

const PCOL=['#c0392b','#d97706','#2563eb','#7c3aed','#0f766e'];
const PW=360,PH=320,PP=30;
function pmap(v){const sx=(PW-2*PP)/(v.xmax-v.xmin), sy=(PH-2*PP)/(v.ymax-v.ymin);
  return {X:x=>PP+(x-v.xmin)*sx, Y:y=>PH-PP-(y-v.ymin)*sy, ix:px=>v.xmin+(px-PP)/sx, iy:py=>v.ymin+(PH-PP-py)/sy}}
function plotSVG(s,vals,done){
  const v=s.view, m=pmap(v); let g='';
  for(let x=Math.ceil(v.xmin);x<=v.xmax;x++) g+=`<line class="gl" x1="${m.X(x)}" y1="${PP}" x2="${m.X(x)}" y2="${PH-PP}"/>`;
  for(let y=Math.ceil(v.ymin/v.ystep)*v.ystep;y<=v.ymax;y+=v.ystep) g+=`<line class="gl" x1="${PP}" y1="${m.Y(y)}" x2="${PW-PP}" y2="${m.Y(y)}"/>`;
  g+=`<line class="ax" x1="${PP}" y1="${m.Y(0)}" x2="${PW-PP}" y2="${m.Y(0)}"/><line class="ax" x1="${m.X(0)}" y1="${PP}" x2="${m.X(0)}" y2="${PH-PP}"/>`;
  const xs=v.xlab||2;
  for(let x=Math.ceil(v.xmin/xs)*xs;x<=v.xmax;x+=xs) if(x!==0) g+=`<text x="${m.X(x)}" y="${m.Y(0)+14}" text-anchor="middle">${N(x)}</text>`;
  const ys=v.ylab||v.ystep*2;
  for(let y=Math.ceil(v.ymin/ys)*ys;y<=v.ymax;y+=ys) if(y!==0) g+=`<text x="${m.X(0)-5}" y="${m.Y(y)+4}" text-anchor="end">${N(y)}</text>`;
  const fs=s.fs||(s.f?[{f:s.f}]:[]);
  if(done&&fs.length){
    g+=`<clipPath id="pc"><rect x="${PP}" y="${PP}" width="${PW-2*PP}" height="${PH-2*PP}"/></clipPath>`;
    const span=v.ymax-v.ymin;
    for(const c of fs){let d='',prev=null,pen=false;
      for(let k=0;k<=300;k++){const x=v.xmin+(v.xmax-v.xmin)*k/300, y=c.f(x);
        const ok=isFinite(y)&&y>=v.ymin-span&&y<=v.ymax+span;
        if(!ok){pen=false;prev=null;continue}
        const jump=prev!=null&&Math.abs(y-prev)>span;
        d+=(pen&&!jump?'L':'M')+m.X(x).toFixed(1)+' '+m.Y(y).toFixed(1); pen=true; prev=y}
      g+=`<path class="curve" clip-path="url(#pc)" d="${d.trim()}" style="${c.color?'stroke:'+c.color+';':''}${c.dash?'stroke-dasharray:6 5;':''}"/>`}
  }
  (vals||[]).forEach((pv,k)=>{const x=parseNum(pv[0]),y=parseNum(pv[1]); if(isNaN(x)||isNaN(y)) return;
    if(x<v.xmin||x>v.xmax||y<v.ymin||y>v.ymax) return;
    g+=`<circle cx="${m.X(x)}" cy="${m.Y(y)}" r="6.5" fill="${pv[2]||PCOL[k%PCOL.length]}" stroke="#fff" stroke-width="2"/>`});
  return `<svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="Coordinate grid">${g}</svg>`;
}
/* italic follow-up questions on the paper test */
const ASK=qs=>`<div class="asks">${qs.map(q=>`<p>${q}</p>`).join('')}</div>`;
/* Questions are numbered straight through the test: section 1 has 1 to 3, section 2 has 4 to 6… */
const firstQ=n=>{let q=1; for(let k=1;k<n;k++) q+=PAPER[k].length; return q};
/* The questions for one version of a section. The app and the paper test both use this, so they always match. */
function questionsFor(n,v){
  const at=LETTERS.indexOf(v), r=R(STUDY.sections[n-1].seeds[at]), all=SECTIONS[n].parts.map(p=>p.make(r));
  return PAPER[n].map(([p,types,o={}],i)=>({q:all[p-1][types[at%types.length]-1],p,o,num:firstQ(n)+i}));
}
/* A similar problem for the Show me how column: same kind of question, different numbers.
   It avoids every number set used in versions a to h when it can. */
function similarTo(n,v,i){
  const at=LETTERS.indexOf(v), [p,types,o={}]=PAPER[n][i], make=SECTIONS[n].parts[p-1].make, seed=STUDY.sections[n-1].seeds[at];
  const id=q=>(q.shared||'')+q.prompt+(q.paperFig||''), mine=id(questionsFor(n,v)[i].q), taken=new Set([...LETTERS].map(l=>id(questionsFor(n,l)[i].q))); let spare=null;
  for(let k=1;k<200;k++){
    const s=seed*7+k*101, type=o.mixHow?types[k*(at+1)%types.length]:types[at%types.length], q=make(R(s))[type-1];
    if(!taken.has(id(q))) return q;
    if(id(q)!==mine) spare=spare||q;
  }
  return spare||make(R(seed+1))[0];
}

/* ---------- probabilities ---------- */
/* reads 3/20, 0.15, .15 or 15% */
function parseProb(s){
  s=String(s).trim().replace(/[−–]/g,'-').replace(/\s+/g,'').replace(/^p\(.*\)=/i,''); const pct=/%$/.test(s); if(pct) s=s.slice(0,-1);
  const n=parseNum(s); if(isNaN(n)) return null;
  const dec=(s.split('.')[1]||'').length+(pct?2:0); return {v:pct?n/100:n, frac:/\//.test(s), dec};
}
/* a fraction must be equal. A decimal can be rounded to the nearest hundredth or closer */
function probOK(p,a){return near(p.v,a)||(!p.frac&&p.dec>=2&&Math.abs(p.v-a)<=.0051&&!(a===0))}

/* ---------- stacked fractions ----------
   After a page is drawn, 3/20 and a ÷ b become stacked fractions.
   They stay flat after the word "type", because that is how students enter them. */
const UP=(()=>{
  const paren='\\((?:[^()]|\\([^()]*\\))*\\)', word='[a-z]+(?:\\([^()]*\\))?', num='−?\\d+(?:,\\d{3})*(?:\\.\\d+)?(?:[a-z]²?)?', piece=`(?:${paren}|${num}|${word})`;
  return new RegExp(`(the number in (?:the event|both)|${piece}) ÷ (the grand total|${piece})|(\\d+)/(\\d+)(?![\\d/])`,'g')})();
function stackFractions(root){
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/÷|\d\/\d/.test(n.data)&&!n.parentElement.closest('svg,textarea,blockquote,.stat,.sfr,.msg')?1:2}), nodes=[]; while(walk.nextNode()) nodes.push(walk.currentNode);
  const bare=x=>x[0]==='('&&x.endsWith(')')?x.slice(1,-1):x;
  for(const n of nodes){
    const box=n.parentElement.closest('p,li,td,button,.tpl,.final,div')||root, before=document.createRange(); before.setStart(box,0); before.setEnd(n,0); const lead=before.toString();
    const out=document.createDocumentFragment(); let last=0;
    for(const m of n.data.matchAll(UP)){
      if(/\btype\b[^.?!]*$/i.test(lead+n.data.slice(0,m.index))) continue;
      const a=bare(m[1]||m[3]), b=bare(m[2]||m[4]), f=document.createElement('span'), end=(n.data.slice(m.index+m[0].length).match(/^[).,°]+/)||[''])[0];
      out.append(n.data.slice(last,m.index)); f.style.whiteSpace='nowrap'; f.innerHTML=SF('',''); const s=f.firstChild; s.setAttribute('role','img'); s.setAttribute('aria-label',`${a} over ${b}`); s.children[0].textContent=a; s.children[1].textContent=b;
      f.append(end); out.append(f); last=m.index+m[0].length+end.length;
    }
    if(last){out.append(n.data.slice(last)); n.replaceWith(out)}
  }
}
