/* Diagrams, proof tables and helpers that every section shares. */
/* versions a to h use the main list. Show me how uses the examples, so it never shows a version's answers */
const fromList=(main,ex,r)=>r.seed<=main.length?main[r.seed-1]:ex[r.seed%ex.length];
/* choices where the first one is correct */
const mc=(text,sum,opts,extra={})=>({type:'choice',text,sum,correct:0,options:opts.map(([t,why])=>({t,why})),...extra});
const Yn=(s,ok)=>(ok?'Right. ':'')+s;
/* the names used on the Ultimate Line Proofs Notecard */
const REASON={given:'Given',vert:'Vertical Angles Theorem',lin:'Linear Pair Postulate',corr:'Corresponding Angles Assumption',ai:'Alternate Interior Angles Theorem',ae:'Alternate Exterior Angles Theorem',trans:'Transitive Property / Substitution'};
const DEF={vert:'Vertical angles are across from each other where two lines cross. They are congruent.',lin:'A linear pair is two angles next to each other that make a straight line. They add to 180°.',
  corr:'Corresponding angles are in the same position at each parallel line. They are congruent.',ai:'Alternate interior angles are between the parallel lines, on opposite sides of the transversal. They are congruent.',ae:'Alternate exterior angles are outside the parallel lines, on opposite sides of the transversal. They are congruent.',
  trans:'If two angles are both congruent to the same angle, they are congruent to each other.',given:'Given means the problem tells you it is true.'};

/* ---------- drawing ---------- */
const polar=(v,deg,d)=>[v[0]+d*Math.cos(deg*Math.PI/180),v[1]-d*Math.sin(deg*Math.PI/180)], fx=n=>n.toFixed(1);
function lineSVG(a,b,ends=2){   /* a line with arrows on both ends, or a ray with an arrow at b */
  const t=Math.atan2(b[1]-a[1],b[0]-a[0]), head=(p,q)=>{const w=[p[0]-9*Math.cos(q-.42),p[1]-9*Math.sin(q-.42)],z=[p[0]-9*Math.cos(q+.42),p[1]-9*Math.sin(q+.42)];return `<path class="ah" d="M${fx(p[0])} ${fx(p[1])}L${fx(w[0])} ${fx(w[1])}L${fx(z[0])} ${fx(z[1])}Z"/>`};
  return `<path class="ln" d="M${fx(a[0])} ${fx(a[1])}L${fx(b[0])} ${fx(b[1])}"/>`+head(b,t)+(ends===2?head(a,t+Math.PI):'');
}
const angOf=(v,p)=>(Math.atan2(v[1]-p[1],p[0]-v[0])*180/Math.PI+360)%360;
function wedge(v,p,q,cls,rad=30){let a=angOf(v,p),b=angOf(v,q); if((b-a+360)%360>180)[a,b]=[b,a]; const s=polar(v,a,rad),e=polar(v,b,rad);return `<path class="${cls}" d="M${fx(v[0])} ${fx(v[1])}L${fx(s[0])} ${fx(s[1])}A${rad} ${rad} 0 0 0 ${fx(e[0])} ${fx(e[1])}Z"/>`}
const dot=p=>`<circle class="dot" cx="${fx(p[0])}" cy="${fx(p[1])}" r="3.4"/>`, tx=(p,s,dx=0,dy=0)=>`<text x="${fx(p[0]+dx)}" y="${fx(p[1]+dy)}" text-anchor="middle" dominant-baseline="middle">${s}</text>`;
const DG=(w,h,g,label)=>`<div class="fig"><svg class="dg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${g}</svg></div>`;
/* eight angles: lines l and m, transversal t. hi = angle numbers to color */
function eight(hi=[]){
  const T=[215,75],B=[165,165],a=Math.atan2(90,50)*180/Math.PI, dirs=[[a,180],[0,a],[180,180+a],[180+a,360]]; let g='';
  hi.forEach((n,k)=>{const v=n<5?T:B,[p,q]=dirs[(n-1)%4]; g+=wedge(v,polar(v,p,50),polar(v,q,50),k?'w2':'w1')});
  g+=lineSVG([30,75],[340,75])+lineSVG([30,165],[340,165])+lineSVG([120,246],[250,12])+tx([352,75],'l')+tx([352,165],'m')+tx([262,16],'t');
  for(let n=1;n<9;n++){const v=n<5?T:B,[p,q]=dirs[(n-1)%4]; g+=tx(polar(v,(p+q)/2,(q-p)<90?27:22),n)}
  return DG(370,256,g,'Parallel lines l and m with transversal t. The angles are numbered 1 to 4 at the top and 5 to 8 at the bottom.');
}

/* ---------- proof tables ----------
   rows = [[statement, reason], …]. show(row, column) = 'text', 'blank', 'now' or 'new' */
const proofTable=(rows,show)=>`<table class="proof"><thead><tr><th>Statements</th><th>Reasons</th></tr></thead><tbody>${rows.map((r,i)=>`<tr>${[0,1].map(c=>{const k=show(i,c);return `<td class="${k==='now'?'cur':k==='new'?'got':''}">${c?'':`${i+1}. `}${k==='text'||k==='new'?r[c]:k==='now'?'?':''}</td>`}).join('')}</tr>`).join('')}</tbody></table>`;
