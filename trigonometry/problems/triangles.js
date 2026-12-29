/* Trig helpers and drawings that every trigonometry section shares. */
const DG=Math.PI/180;
const F={sin:a=>Math.sin(a*DG),cos:a=>Math.cos(a*DG),tan:a=>Math.tan(a*DG)}, FRAD={sin:Math.sin,cos:Math.cos,tan:Math.tan};
const INV={sin:x=>Math.asin(x)/DG,cos:x=>Math.acos(x)/DG,tan:x=>Math.atan(x)/DG}, INVRAD={sin:Math.asin,cos:Math.acos,tan:Math.atan};
const r2=x=>Math.round(x*100)/100, H=x=>N(r2(x)), EQ=x=>near(r2(x),x,1e-9)?`= ${H(x)}`:`≈ ${H(x)}`;
const SIDE={opp:'opposite',adj:'adjacent',hyp:'hypotenuse'}, RATIO={sin:['opp','hyp'],cos:['adj','hyp'],tan:['opp','adj']};
const FULL={sin:'Sine',cos:'Cosine',tan:'Tangent'}, SOH={sin:'SOH: sine = opposite ÷ hypotenuse',cos:'CAH: cosine = adjacent ÷ hypotenuse',tan:'TOA: tangent = opposite ÷ adjacent'};
const fnFor=(a,b)=>{const s=[a,b].sort().join();return s==='hyp,opp'?'sin':s==='adj,hyp'?'cos':'tan'};
/* versions a to h use the main list. Show me how uses an example of the same kind, never one from a version */
function fromList(main,ex,r,same){
  if(r.seed<=main.length) return main[r.seed-1];
  const v=main[((r.seed-101)/7-1)%main.length]||main[0]; return (same&&ex.find(e=>same(e,v)))||ex[r.seed%ex.length];
}
const DEFS={opp:'The opposite side is across from the angle. It does not touch the angle.',adj:'The adjacent side touches the angle, but it is not the hypotenuse.',hyp:'The hypotenuse is across from the right angle. It is the longest side.'};
/* a number to type. traps = [[wrong value, hint], …]. angle:true also takes the nearest degree */
function numStep(o){
  const a=o.ans;
  return {raw:true,ans:[a],ansText:[H(a)],...o,ans:[a],check:v=>{
    const x=parseNum(v[0]); if(isNaN(x)) return {hint:'Type a number, like 12.86.'};
    if(near(x,a,.0101)||(!o.exact&&!o.angle&&near(x,a,.0501))||(o.angle&&Number.isInteger(x)&&x===Math.round(a))) return {ok:true,msg:o.ok};
    for(const [w,m] of o.traps||[]) if(isFinite(w)&&near(x,w,Math.max(.06,Math.abs(w)*.006))) return {hint:m};
    if(near(x,a,Math.max(.3,Math.abs(a)*.01))) return {hint:'Very close. Do not round until the end. Type the whole problem into your calculator, then round to the nearest hundredth.'};
    return {hint:o.hintText||'Check your calculator and try again.'}}};
}
function roleStep(text,role,sum){return {type:'choice',noShuffle:true,text,sum,correct:['opp','adj','hyp'].indexOf(role),
  options:['opp','adj','hyp'].map(k=>({t:k==='opp'?'Opposite':k==='adj'?'Adjacent':'Hypotenuse',why:(k===role?'Right. ':'')+DEFS[k]}))}}
/* choices where the first one is correct */
const mc=(text,sum,opts,extra={})=>({type:'choice',text,sum,correct:0,options:opts.map(([t,why])=>({t,why})),...extra});
/* p: angle A, fn, k = the known side, v = name of the unknown side, top = is the unknown on top, u = unit, kn = name of the known side */
const sideVal=p=>p.top?p.k*F[p.fn](p.A):p.k/F[p.fn](p.A);
const others=fn=>['sin','cos','tan'].filter(f=>f!==fn);
function equationStep(p){
  const {fn,A,k,v,top}=p, nu=top?v:N(k), de=top?N(k):v, [a,b]=RATIO[fn], o=others(fn)[0], say=`${N(k)} is the ${SIDE[top?b:a]} side and ${v} is the ${SIDE[top?a:b]} side`.replace(/hypotenuse side/g,'hypotenuse');
  return mc(`<b>Sine</b> = opposite ÷ hypotenuse. <b>Cosine</b> = adjacent ÷ hypotenuse. <b>Tangent</b> = opposite ÷ adjacent. Which equation matches the two sides?`,'Write the trig equation.',[
    [M(`${fn}(${A}°) = `)+SF(nu,de),`Right. ${say}, so use ${FULL[fn].toLowerCase()}.`],
    [M(`${fn}(${A}°) = `)+SF(de,nu),`The fraction is upside down. ${SOH[fn]}.`],
    [M(`${o}(${A}°) = `)+SF(nu,de),`${SOH[o]}. Those are not your two sides.`]]);
}
function isolateStep(p){
  const {fn,A,k,v,top}=p, K=N(k), mul=M(`${v} = ${K} × ${fn}(${A}°)`), div=M(`${v} = ${K} ÷ ${fn}(${A}°)`), bad=M(`${v} = ${fn}(${A}°) ÷ ${K}`);
  return top?mc(`Solve for ${v}. The ${v} is on <b>top</b> of the fraction, so multiply both sides by ${K}.`,`Solve the equation for ${v}.`,[
      [mul,`Right. Multiply both sides by ${K}.`],[div,`${v} is on top, so multiply.`],[bad,`${v} is divided by ${K}. The inverse operation is multiplying by ${K}.`]])
    :mc(`Solve for ${v}. The ${v} is on the <b>bottom</b> of the fraction. Multiply both sides by ${v}, then divide both sides by ${fn}(${A}°).`,`Solve the equation for ${v}.`,[
      [div,`Right. After you multiply by ${v}, you have ${v} × ${fn}(${A}°) = ${K}. Then divide.`],[mul,`${v} is on the bottom, so you divide by ${fn}(${A}°).`],[bad,`Divide ${K} by ${fn}(${A}°), not the other way around.`]]);
}
function calcStep(p,extra={}){
  const {fn,A,k,v,top,u=''}=p, val=sideVal(p), op=top?'×':'÷', T=v.length===1?'the side':v;
  return numStep({showPrev:true,text:`Use a calculator in <b>degree mode</b>. Type ${M(`${N(k)} ${op} ${fn}(${A})`)}.`,sum:`Calculate ${v}.`,small:'Round to the nearest hundredth (two decimal places).',tpl:`${v} = []${u?' '+u:''}`,ans:val,
    how:`${N(k)} ${op} ${fn}(${A}°) ${EQ(val)}`,ok:`${v} ${EQ(val)}${u?' '+u:''}`,hintText:`Type ${N(k)} ${op} ${fn}(${A}). Check that your calculator is in degree mode.`,
    traps:[[top?k/F[fn](A):k*F[fn](A),top?'Multiply. Do not divide.':'Divide. Do not multiply.'],[top?k*FRAD[fn](A):k/FRAD[fn](A),'Your calculator is in radian mode. Change it to degree mode.'],
      ...others(fn).flatMap(f=>[[k*F[f](A),`That uses ${f}. This equation uses ${fn}.`],[k/F[f](A),`That uses ${f}. This equation uses ${fn}.`]])],...extra});
}
/* inverse trig: th = name of the angle, a and b = the top and bottom sides */
function inverseSteps(fn,a,b,th,say){
  const ang=INV[fn](a/b), o=others(fn)[0], A=N(a), B=N(b);
  return [mc(`An <b>inverse</b> trig function finds an angle when you know the ratio of two sides. Which one finds ${th}?`,`Choose the inverse function for ${th}.`,[
      [M(`${th} = ${fn}⁻¹(${A} ÷ ${B})`),`Right. ${say}, so use ${fn}⁻¹.`],[M(`${th} = ${fn}⁻¹(${B} ÷ ${A})`),`The fraction is upside down. ${SOH[fn]}.`],[M(`${th} = ${o}⁻¹(${A} ÷ ${B})`),`${SOH[o]}. Those are not your two sides.`]]),
    numStep({showPrev:true,angle:true,text:`Use a calculator in <b>degree mode</b> to find ${th}.`,sum:`Calculate ${th}.`,small:`On most calculators, ${fn}⁻¹ is the 2nd key and then ${fn}. Round to the nearest hundredth.`,tpl:`${th} = []°`,ans:ang,how:`${fn}⁻¹(${A} ÷ ${B}) ${EQ(ang)}°`,ok:`${th} ${EQ(ang)}°`,
      hintText:`Type ${fn}⁻¹(${A} ÷ ${B}). Check that your calculator is in degree mode.`,traps:[[INVRAD[fn](a/b),'Your calculator is in radian mode. Change it to degree mode.'],[a/b,`That is the ratio. Use ${fn}⁻¹ to find the angle.`],[F[fn](a/b),`Use the inverse, ${fn}⁻¹, not ${fn}.`],[90-ang,'That is the other acute angle. Check which side is opposite.']]})];
}
/* the two acute angles add to 90° */
function otherAngle(known,name,first){
  return numStep({angle:true,text:`The three angles of a triangle add to 180°. One angle is 90°, so the two <b>acute</b> angles add to 90°. Subtract to find ${name}.`,sum:`Find ${name}.`,small:first?'':'Use your answer from the last step.',tpl:`${name} = []°`,ans:90-known,how:`90° − ${H(known)}° = ${H(90-known)}°`,ok:`${name} ${EQ(90-known)}°`,hintText:`90 − ${H(known)} = ?`,
    traps:[[180-known,'Subtract the 90° right angle too.'],[known,'That is the angle you already have. Subtract it from 90.']]});
}
/* ---------- right triangle figure ----------
   R = right-angle vertex (bottom), P = other bottom vertex, Q = top vertex (above R).
   ang = angle at P in degrees (sets the shape). flip mirrors left/right.
   lab = {base, vert, hyp} side labels, cls = {base:'given'|'want'} colors.
   marks = [{at:'P'|'Q', lab:'30°', cls}] angle arcs. names = {R,P,Q} vertex letters. */
function triSVG(o){
  const W=o.w||340,H=o.h||230,pad=o.pad||40;
  const a=Math.min(56,Math.max(32,o.ang))*DG;
  let bw=W-2*pad-20, bh=bw*Math.tan(a);
  if(bh>H-2*pad){bh=H-2*pad;bw=bh/Math.tan(a)}
  const x0=(W-bw)/2, yt=(H-bh)/2, yb=yt+bh, fx=x=>o.flip?W-x:x;
  const V={R:[fx(x0),yb],P:[fx(x0+bw),yb],Q:[fx(x0),yt]};
  const cen=[(V.R[0]+V.P[0]+V.Q[0])/3,(V.R[1]+V.P[1]+V.Q[1])/3];
  const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]], un=v=>{const l=Math.hypot(v[0],v[1])||1;return [v[0]/l,v[1]/l]}, f=n=>n.toFixed(1);
  const pts=['R','P','Q'].map(k=>V[k].map(f).join(',')).join(' ');
  let g=`<polygon class="fillt" points="${pts}"/><polygon class="edge" points="${pts}"/>`;
  const u=un(sub(V.P,V.R)), v=un(sub(V.Q,V.R)), q=13;
  g+=`<path class="ra" d="M${f(V.R[0]+u[0]*q)} ${f(V.R[1]+u[1]*q)} L${f(V.R[0]+u[0]*q+v[0]*q)} ${f(V.R[1]+u[1]*q+v[1]*q)} L${f(V.R[0]+v[0]*q)} ${f(V.R[1]+v[1]*q)}"/>`;
  for(const m of (o.marks||[])){
    const p=V[m.at], nb=m.at==='P'?['R','Q']:['R','P'];
    const ua=un(sub(V[nb[0]],p)), ub=un(sub(V[nb[1]],p)), rad=26;
    const s=[p[0]+ua[0]*rad,p[1]+ua[1]*rad], e=[p[0]+ub[0]*rad,p[1]+ub[1]*rad], cr=ua[0]*ub[1]-ua[1]*ub[0];
    g+=`<path class="arc" d="M${f(s[0])} ${f(s[1])} A${rad} ${rad} 0 0 ${cr>0?1:0} ${f(e[0])} ${f(e[1])}"/>`;
    const half=Math.acos(Math.max(-1,Math.min(1,ua[0]*ub[0]+ua[1]*ub[1])))/2, bis=un([ua[0]+ub[0],ua[1]+ub[1]]);
    const lr=Math.max(rad+18,14/Math.sin(half)+6);
    g+=`<text x="${f(p[0]+bis[0]*lr)}" y="${f(p[1]+bis[1]*lr)}" class="${m.cls||'given'}" text-anchor="middle" dominant-baseline="middle">${m.lab}</text>`;
  }
  const sides={base:['R','P'],vert:['R','Q'],hyp:['P','Q']};
  for(const k in sides){ const t=o.lab&&o.lab[k]; if(t==null||t==='') continue;
    const [A,B]=sides[k].map(z=>V[z]), mid=[(A[0]+B[0])/2,(A[1]+B[1])/2], d=un(sub(B,A));
    let n=[-d[1],d[0]]; const tc=sub(mid,cen); if(n[0]*tc[0]+n[1]*tc[1]<0) n=[-n[0],-n[1]];
    const off=12, x=mid[0]+n[0]*off, y=mid[1]+n[1]*off+(Math.abs(n[1])>0.5?(n[1]>0?6:-2):0);
    const anc=n[0]>0.35?'start':n[0]<-0.35?'end':'middle';
    g+=`<text x="${f(x)}" y="${f(y)}" class="${(o.cls&&o.cls[k])||'given'}" text-anchor="${anc}" dominant-baseline="middle">${t}</text>`;
  }
  if(o.names) for(const k of ['R','P','Q']){const d=un(sub(V[k],cen)); g+=`<text class="vn" x="${f(V[k][0]+d[0]*16)}" y="${f(V[k][1]+d[1]*16)}" text-anchor="middle" dominant-baseline="middle">${o.names[k]}</text>`}
  if(o.extra) g+=o.extra(V,f);
  return `<svg class="tri" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria||'Right triangle'}">${g}</svg>`;
}
const FIG=svg=>`<div class="fig">${svg}</div>`;

/* ---------- point on the coordinate plane with its reference triangle ---------- */
function ptSVG(x,y,o={}){
  const Lm=Math.max(6,Math.abs(x)+3,Math.abs(y)+1), W=320, c=W/2, s=(W/2-20)/Lm;
  const X=v=>c+v*s, Y=v=>c-v*s, f=n=>n.toFixed(1);
  let g='';
  for(let i=-Lm;i<=Lm;i++) g+=`<line class="gl" x1="${f(X(i))}" y1="${f(Y(-Lm))}" x2="${f(X(i))}" y2="${f(Y(Lm))}"/><line class="gl" x1="${f(X(-Lm))}" y1="${f(Y(i))}" x2="${f(X(Lm))}" y2="${f(Y(i))}"/>`;
  g+=`<line class="ax" x1="${f(X(-Lm))}" y1="${c}" x2="${f(X(Lm))}" y2="${c}"/><line class="ax" x1="${c}" y1="${f(Y(-Lm))}" x2="${c}" y2="${f(Y(Lm))}"/>`;
  g+=`<text class="tick" x="${f(X(Lm)-4)}" y="${c-6}" text-anchor="end">x</text><text class="tick" x="${c+6}" y="${f(Y(Lm)+10)}">y</text>`;
  if(o.tri) g+=`<polygon class="fillt" points="${c},${c} ${f(X(x))},${c} ${f(X(x))},${f(Y(y))}"/><line class="drop" x1="${f(X(x))}" y1="${c}" x2="${f(X(x))}" y2="${f(Y(y))}"/>`;
  g+=`<line class="term" x1="${c}" y1="${c}" x2="${f(X(x))}" y2="${f(Y(y))}"/>`;
  let th=Math.atan2(y,x)/DG; if(th<0) th+=360;
  const ar=18, ex=c+ar*Math.cos(th*DG), ey=c-ar*Math.sin(th*DG);
  g+=`<path class="arc" d="M${c+ar} ${c} A${ar} ${ar} 0 ${th>180?1:0} 0 ${f(ex)} ${f(ey)}"/>`;
  const lt=th/2, lx=c+(ar+11)*Math.cos(lt*DG), ly=c-(ar+11)*Math.sin(lt*DG);
  g+=`<text class="want" x="${f(lx)}" y="${f(ly)}" text-anchor="middle" dominant-baseline="middle" style="font-size:13px">θ</text>`;
  if(o.ref&&!(x>0&&y>0)){
    const base=x<0?180:360, rr=Math.min(40,Math.hypot(x,y)*s*0.45);
    const a1=base===180?180:0, sx=c+rr*Math.cos(a1*DG), sy=c;
    const tx=c+rr*Math.cos(th*DG), ty=c-rr*Math.sin(th*DG);
    const ccw=(base===180)?(th<180):(th>180); /* from axis toward the terminal side */
    g+=`<path class="arc ref" d="M${f(sx)} ${f(sy)} A${rr} ${rr} 0 0 ${x<0?(y>0?1:0):1} ${f(tx)} ${f(ty)}"/>`;
  }
  if(o.tri){
    const bx=X(x/2), by=c+(y>0?15:-9);
    g+=`<text class="given" x="${f(bx)}" y="${f(by)}" text-anchor="middle" dominant-baseline="middle" style="font-size:13px">x = ${N(x)}</text>`;
    g+=`<text class="given" x="${f(X(x)+(x>0?7:-7))}" y="${f(Y(y/2))}" text-anchor="${x>0?'start':'end'}" dominant-baseline="middle" style="font-size:13px">y = ${N(y)}</text>`;
    const mx=X(x/2), my=Y(y/2); let nx=-(Y(y)-c), ny=(X(x)-c); const l=Math.hypot(nx,ny); nx/=l; ny/=l;
    const tx=X(x)-mx, ty=c-my; if(nx*tx+ny*ty>0){nx=-nx;ny=-ny}
    g+=`<text class="want" x="${f(mx+nx*13)}" y="${f(my+ny*13)}" text-anchor="middle" dominant-baseline="middle" style="font-size:14px">r</text>`;
  }
  g+=`<circle class="dot" cx="${f(X(x))}" cy="${f(Y(y))}" r="6"/>`;
  g+=`<text x="${f(X(x)+(x>0?4:-4))}" y="${f(Y(y)+(y>0?-12:20))}" text-anchor="${x>0?'end':'start'}" style="font-size:13px">(${N(x)}, ${N(y)})</text>`;
  return `<svg class="tri" viewBox="0 0 ${W} ${W}" role="img" aria-label="Point (${N(x)}, ${N(y)}) on the coordinate plane">${g}</svg>`;
}


/* ---------- stacked fractions ----------
   Write a ÷ b in any lesson, step or hint, and it shows as a stacked fraction.
   After the word "Type" it stays as ÷, because that is what students press on the calculator. */
const PIECE='(?:(?:sin|cos|tan)\\(\\d+(?:\\.\\d+)?°?\\)|\\d+(?:\\.\\d+)?|[a-z]+)', DIV=new RegExp(`(${PIECE}) ÷ (${PIECE})(\\)?[.,]?)( <b>)?`,'g');
const stack=s=>s.replace(/<b>(Sine|Cosine|Tangent)<\/b> = [a-z]+ ÷ [a-z]+\. ?/g,(m,w,at)=>`<span style="white-space:nowrap">${m.replace(/\. ?$/,'')}</span>${s.startsWith('<b>',at+m.length)?'&emsp;':''} `).replace(DIV,(all,a,b,end,bold,at)=>/Type (<span class="math">)?([a-z]+⁻¹\()?$/.test(s.slice(0,at))?all:end==='.'&&bold?SF(a,b)+'&emsp;<b>':`<span style="white-space:nowrap">${SF(a,b)}${end}</span>${bold||''}`);
function stackAll(x){
  if(typeof x==='string') return stack(x);
  if(Array.isArray(x)) return x.map(stackAll);
  if(x&&typeof x==='object') return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,k==='check'?a=>stackAll(v(a)):stackAll(v)]));
  return x;
}
/* used at the end of each section's file */
const withStacks=app=>({...app,parts:app.parts.map(p=>({...p,lesson:stack(p.lesson),make:r=>p.make(r).map(stackAll)}))});
