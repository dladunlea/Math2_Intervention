/* Graphs, points and rules that every coordinate section shares. */
const LT='ABCD', PT=p=>`(${N(p[0])},\u00a0${N(p[1])})`, PTS=(p,s=', ')=>p.map((q,i)=>`${LT[i]}${PT(q)}`).join(s);
/* versions a to h use the main list. Show me how uses an example of the same kind, never one from a version */
function fromList(main,ex,r,same){
  if(r.seed<=main.length) return main[r.seed-1];
  const v=main[((r.seed-101)/7-1)%main.length]||main[0]; return (same&&ex.find(e=>same(e,v)))||ex[r.seed%ex.length];
}
/* a graph. shapes = [[points, 'pre' or 'img'], …]. It grows to fit */
function graph(shapes,min=8){
  const all=shapes.flatMap(s=>s[0]).flat().map(Math.abs), m=Math.max(min,...all)+1, L=Math.ceil(m/2)*2, W=340, c=W/2, s=(c-12)/L, X=v=>(c+v*s).toFixed(1), Y=v=>(c-v*s).toFixed(1); let g='';
  for(let i=-L;i<=L;i++) g+=`<path class="gl" d="M${X(i)} ${Y(-L)}V${Y(L)}M${X(-L)} ${Y(i)}H${X(L)}"/>`;
  g+=`<path class="ax" d="M${X(0)} ${Y(-L)}V${Y(L)}M${X(-L)} ${Y(0)}H${X(L)}"/>`;
  const st=L>12?4:2; for(let i=-L+(L%st);i<L;i+=st) if(i) g+=`<text x="${X(i)}" y="${+Y(0)+12}" text-anchor="middle">${N(i)}</text><text x="${+X(0)-4}" y="${+Y(i)+4}" text-anchor="end">${N(i)}</text>`;
  for(const [p,k] of shapes){ const mx=p.reduce((a,q)=>a+q[0],0)/p.length, my=p.reduce((a,q)=>a+q[1],0)/p.length;
    g+=`<polygon class="${k}" points="${p.map(q=>X(q[0])+','+Y(q[1])).join(' ')}"/>`+p.map((q,i)=>{const d=Math.hypot(q[0]-mx,q[1]-my)||1;return `<text class="pt" x="${(+X(q[0])+(q[0]-mx)/d*12).toFixed(1)}" y="${(+Y(q[1])-(q[1]-my)/d*12+5).toFixed(1)}" text-anchor="middle">${LT[i]}</text>`}).join('')}
  return `<svg class="gr" viewBox="0 0 ${W} ${W}" role="img" aria-label="Coordinate grid">${g}</svg>`;
}
const FIG=svg=>`<div class="fig">${svg}</div>`, BLANK=`<div class="fig grid">${graph([],9)}</div>`;

/* ---------- rules ----------
   A rule is [[a, b, c], [d, e, f]]: (x, y) → (ax + by + c, dx + ey + f) */
const RULE={T:(a,b)=>[[1,0,a],[0,1,b]],90:[[0,-1,0],[1,0,0]],180:[[-1,0,0],[0,-1,0]],270:[[0,1,0],[-1,0,0]],x:[[1,0,0],[0,-1,0]],y:[[-1,0,0],[0,1,0]],D:k=>[[k,0,0],[0,k,0]]};
const apply=(r,p)=>r.map(w=>w[0]*p[0]+w[1]*p[1]+w[2]+0);
const then=(r1,r2)=>r2.map(w=>[0,1,2].map(j=>w[0]*r1[0][j]+w[1]*r1[1][j]+(j===2?w[2]:0)+0));   /* do r1 first, then r2 */
const sameE=(a,b)=>a.every((v,i)=>near(v,b[i]));
/* an expression as text, like −2y + 10 */
function TX(e){const t=[[e[0],'x'],[e[1],'y'],[e[2],'']].filter(([c])=>!near(c,0)); if(!t.length) return '0';
  return t.map(([c,v],i)=>{const a=Math.abs(c), b=v&&near(a,1)?v:N(a)+v; return i?(c<0?' − ':' + ')+b:(c<0?'−':'')+b}).join('')}
const RS=r=>`(${TX(r[0])}, ${TX(r[1])})`;
/* words */
const units=n=>`${n} unit${n===1?'':'s'}`, tWords=(a,b)=>`Translate ${units(Math.abs(b))} ${b>0?'up':'down'} and ${units(Math.abs(a))} ${a>0?'right':'left'}`, kWords=k=>k===.5?'1/2':String(k);
/* ---------- parsing a linear expression like −2y + 10 or 2(x − 3) ---------- */
function parseLin(src){
  const s=src.replace(/[−–]/g,"-").replace(/[×·]/g,"*").replace(/½/g,"0.5").replace(/\s+/g,"").toLowerCase();
  if(!s)return null;let i=0,paren=false;
  const A=(a,b)=>a.map((v,k)=>v+b[k]),Sb=(a,b)=>a.map((v,k)=>v-b[k]),K=a=>!a[0]&&!a[1];
  const mul=(a,b)=>K(a)?b.map(v=>v*a[2]):K(b)?a.map(v=>v*b[2]):null;
  function expr(){let v=term();while(s[i]==="+"||s[i]==="-"){const op=s[i++];const t=term();v=op==="+"?A(v,t):Sb(v,t)}return v}
  function term(){let v=factor();while(i<s.length&&/[*\/\dxy(.]/.test(s[i])){
      if(s[i]==="/"){i++;const f=factor();if(!K(f)||!f[2])throw 0;v=v.map(x=>x/f[2]);continue}
      if(s[i]==="*")i++;const f=factor();v=mul(v,f);if(!v)throw 0}return v}
  function factor(){const c=s[i];
    if(c==="-"){i++;return factor().map(v=>-v)} if(c==="+"){i++;return factor()}
    if(c==="("){i++;const v=expr();if(s[i++]!==")")throw 0;if(v[0]||v[1])paren=true;return v}
    if(c==="x"){i++;return [1,0,0]} if(c==="y"){i++;return [0,1,0]}
    const m=s.slice(i).match(/^\d+(\.\d+)?|^\.\d+/);if(!m)throw 0;i+=m[0].length;return [0,0,+m[0]]}
  try{const v=expr();if(i!==s.length)return null;
    const xs=(s.match(/x/g)||[]).length,ys=(s.match(/y/g)||[]).length;
    return {v,messy:paren||xs>1||ys>1}}catch(e){return null}}
/* type a rule. r = the rule. traps = [[wrong rule, hint], …] */
function ruleStep(r,o){
  return {raw:true,tight:'wide',tpl:'(x, y) → ( [] , [] )',ansText:r.map(TX),show:`The rule is (x, y) → ${RS(r)}.`,...o,check:v=>{
    const p=v.map(parseLin), nb=p.findIndex(x=>!x); if(nb>=0) return {hint:`“${esc(v[nb])}” is not an expression I can read. Use x, y and numbers, like -y + 5.`};
    const e=p.map(x=>x.v); if(sameE(e[0],r[0])&&sameE(e[1],r[1])) return {ok:true,msg:`(x, y) → ${RS(r)}`};
    for(const [w,m] of o.traps||[]) if(sameE(e[0],w[0])&&sameE(e[1],w[1])) return {hint:m};
    if(sameE(e[0],r[1])&&sameE(e[1],r[0])) return {hint:'The two parts are switched. The new x goes first.'};
    const a=sameE(e[0],r[0]), b=sameE(e[1],r[1]); return {hint:a?`The new x is correct. ${o.hintY||'Check the new y.'}`:b?`The new y is correct. ${o.hintX||'Check the new x.'}`:(o.hintText||'Check both parts of the rule.')}}};
}
/* type the coordinates of every vertex */
function pointsStep(from,r,o){
  const to=from.map(p=>apply(r,p)), flat=to.flat();
  return {tpl:from.map((_,i)=>`${LT[i]} ( [] , [] )`).join('\n'),ans:flat,how:`For A${PT(from[0])}: (x, y) → ${RS(r)}, so A is at ${PT(to[0])}.`,...o,
    check:v=>{const bad=to.map((p,i)=>near(v[2*i],p[0])&&near(v[2*i+1],p[1])?-1:i).filter(i=>i>=0); if(!bad.length) return {ok:true,msg:PTS(to)};
      const i=bad[0], q=[v[2*i],v[2*i+1]], p=to[i], w=bad.map(j=>LT[j]).join(', ').replace(/, (\w)$/,' and $1'); let h=`Use the rule ${RS(r)} with ${PT(from[i])}.`;
      if(near(q[0],p[1])&&near(q[1],p[0])) h='The two numbers are switched. The new x goes first.'; else if(near(Math.abs(q[0]),Math.abs(p[0]))&&near(Math.abs(q[1]),Math.abs(p[1]))) h=`Check the sign. The opposite of a negative number is positive. ${h}`;
      return {hint:`Check ${w}. For ${LT[i]}: ${h}`}}};
}
