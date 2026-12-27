/* Section 6: lessons and problems */
SECTIONS[6]=(()=>{
const R2=v=>Math.round(v*100)/100;
const PT=(x,y)=>`(${N(R2(x))}, ${N(R2(y))})`;
const FR=k=>(k<0?'−':'')+SF(Math.abs(k),'x');
const QF=SF('−b ± '+SQ('b² − 4ac'),'2a');
/* m x + q = k/x  →  m x² + q x − k = 0 */
function gen(r,{nice}={},avoid=[]){
  for(let g=0;g<800;g++){
    const m=r.pick([1,1,2,3]), q=r.pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]), k=r.pick([-15,-12,-10,-9,-8,-6,-5,-4,-3,3,4,5,6,8,9,10,12,15,18,20]);
    const D=q*q+4*m*k; if(D<=0) continue;
    const sq=Math.sqrt(D), perfect=Number.isInteger(sq);
    if(nice&&!perfect) continue; if(nice===false&&perfect) continue;
    if(avoid.some(p=>p.m===m&&p.q===q&&p.k===k)) continue;
    const x1=(-q-sq)/(2*m), x2=(-q+sq)/(2*m);
    if(Math.abs(x1)>9||Math.abs(x2)>9||Math.abs(x1)<.3||Math.abs(x2)<.3) continue;
    const lhs=`${L(m,'x')} ${T(q)}`;
    return {m,q,k,a:m,b:q,c:-k,D,sq,perfect,x1,x2,y1:m*x1+q,y2:m*x2+q,lhs,eq:`${lhs} = ${FR(k)}`,quad:`${L(m,'x²')} ${T(q,'x')} ${T(-k)}`};
  }
  return gen(r,{});
}
function view(p){
  const xs=[p.x1,p.x2,0], ys=[p.y1,p.y2,0];
  const xmin=Math.floor(Math.min(...xs))-3, xmax=Math.ceil(Math.max(...xs))+3;
  const lo=Math.min(...ys), hi=Math.max(...ys), pad=Math.max(4,(hi-lo)*.4);
  const ymin=Math.floor(lo-pad), ymax=Math.ceil(hi+pad), span=ymax-ymin;
  const ystep=span>40?5:span>20?2:1;
  return {xmin,xmax,ymin:Math.floor(ymin/ystep)*ystep,ymax:Math.ceil(ymax/ystep)*ystep,ystep,ylab:ystep*2,xlab:xmax-xmin>14?2:1};
}
function graph(p,withQuad){
  const fs=[{f:x=>p.m*x+p.q,color:'#2563eb'},{f:x=>Math.abs(x)<1e-9?NaN:p.k/x,color:'#c0392b'}];
  if(withQuad) fs.push({f:x=>p.m*x*x+p.q*x-p.k,color:'#7c3aed',dash:true});
  const pts=[[R2(p.x1),R2(p.y1),'#1b2b2a'],[R2(p.x2),R2(p.y2),'#1b2b2a']];
  if(withQuad) pts.push([R2(p.x1),0,'#7c3aed'],[R2(p.x2),0,'#7c3aed']);
  const cap=withQuad?`<b style="color:#2563eb">Blue:</b> y = ${p.lhs} · <b style="color:#c0392b">Red:</b> y = ${FR(p.k)} · <b style="color:#7c3aed">Purple dashed:</b> y = ${p.quad}`
    :`<b style="color:#2563eb">Blue:</b> y = ${p.lhs} and <b style="color:#c0392b">Red:</b> y = ${FR(p.k)} intersect when x ≈ ${N(R2(p.x1))} and x ≈ ${N(R2(p.x2))}.`;
  return r=>r.done?`<p style="margin:0">${cap}</p><div class="plot" style="max-width:380px">${plotSVG({view:view(p),fs},pts.map(q=>[N(q[0]),N(q[1]),q[2]]),true)}</div>`:'';
}
const CALC=(what)=>`<ol style="margin:6px 0 0;padding-left:1.3rem;font-size:.9rem;display:grid;gap:2px">
  <li>Go to <b>graphing</b> mode.</li>
  <li>Press <b>TAB</b> to enter each new function.</li>
  <li>Press <b>MENU » ANALYZE » ${what}</b>.</li>
  <li>Click on either side of the ${what==='INTERSECT'?'intersection':'x-intercept'} to tell the graph where to look.</li></ol>`;
const pairOK=(v,a,b,tol)=>(near(v[0],a,tol)&&near(v[1],b,tol))||(near(v[0],b,tol)&&near(v[1],a,tol));

/* algebra steps */
function mulStep(p){return {text:'Multiply both sides by x to clear the fraction.', small:`x · (${p.lhs}) = x · ${FR(p.k)}. Type a negative number for a minus sign.`,
  tpl:'[]x² + []x = []', ans:[p.m,p.q,p.k],
  hint:v=>!near(v[0],p.m)||!near(v[1],p.q)?`Distribute the x: x · ${L(p.m,'x')} = ${L(p.m,'x²')} and x · (${N(p.q)}) = ${L(p.q,'x')}.`:`On the right side, x · ${FR(p.k)} = ${N(p.k)}. The x’s cancel.`,
  ok:`${L(p.m,'x²')} ${T(p.q,'x')} = ${N(p.k)}`}}
function zeroStep(p){return {text:'Move everything to one side so the equation equals 0.', small:`${p.k>0?'Subtract '+p.k:'Add '+(-p.k)} on both sides.`,
  tpl:'[]x² + []x + [] = 0', ans:[p.m,p.q,-p.k],
  hint:v=>near(v[2],p.k)?`Check the sign of the last number. ${p.k>0?'Subtracting':'Adding'} ${Math.abs(p.k)} gives ${N(-p.k)}.`:'Keep the x² and x terms the same. Only the number moves.',
  ok:`${p.quad} = 0. Now it’s a quadratic.`}}
function abcStep(p){return {text:'Name a, b and c.', small:'In ax² + bx + c = 0, a goes with x², b goes with x, and c is the number.',
  tpl:'a = []\nb = []\nc = []', ans:[p.a,p.b,p.c],
  hint:v=>near(v[2],-p.c)?'Check the sign of c. Use the number exactly as it appears, including its sign.':'Read them straight off the equation, signs included.',
  ok:`a = ${N(p.a)}, b = ${N(p.b)}, c = ${N(p.c)}`}}
function discStep(p){return {text:'Find the discriminant, b² − 4ac.', small:`(${N(p.b)})² − 4(${N(p.a)})(${N(p.c)}). Use a calculator if you like.`,
  tpl:'b² − 4ac = []', ans:[p.D],
  hint:v=>near(v[0],p.b*p.b+4*p.a*p.c)?'Check the sign. Minus 4ac, and c is negative, so it turns into a plus.':near(v[0],-p.b*p.b-4*p.a*p.c)?'(b)² is always positive.':`(${N(p.b)})² = ${p.b*p.b}, and 4(${N(p.a)})(${N(p.c)}) = ${4*p.a*p.c}. Subtract.`,
  ok:`b² − 4ac = ${p.D}`}}
function formulaStep(p){return {text:`Use the quadratic formula, ${M('x = '+QF)}.`,
  small:p.perfect?`${SQ(p.D)} = ${p.sq}. Find both answers: one with +, one with −.`:'Use a calculator. Round to the nearest hundredth. Find both answers: one with +, one with −.',
  tpl:'x = []  and  x = []', ans:[R2(p.x1),R2(p.x2)],
  check:v=>{if(pairOK(v,p.x1,p.x2,.011)) return {ok:true,msg:`x = ${N(R2(p.x1))} and x = ${N(R2(p.x2))}`};
    const s=Math.sqrt(p.D);
    if(pairOK(v,(-p.b+s),(-p.b-s),.011)) return {hint:`Don’t forget to divide by 2a = ${2*p.a}.`};
    if(p.a!==1&&pairOK(v,(-p.b+s)/2,(-p.b-s)/2,.011)) return {hint:`Divide by 2a = ${2*p.a}, not 2.`};
    if(pairOK(v,(p.b+s)/(2*p.a),(p.b-s)/(2*p.a),.011)) return {hint:`Check the sign: the formula starts with −b, which is ${N(-p.b)}.`};
    if(near(v[0],p.x1,.011)||near(v[0],p.x2,.011)||near(v[1],p.x1,.011)||near(v[1],p.x2,.011)) return {hint:'One is right. Now do the other sign: if you used +, use −.'};
    return {hint:`x = ${SF(N(-p.b)+' ± '+SQ(p.D),2*p.a)}. Work out ${SQ(p.D)} first.`}},
  show:`x = ${SF(N(-p.b)+' ± '+SQ(p.D),2*p.a)}, so x ≈ ${N(R2(p.x1))} and x ≈ ${N(R2(p.x2))}.`}}
function interStep(p){return {text:`On your graphing calculator, graph ${M('y = '+p.lhs)} and ${M('y = '+FR(p.k))} on the same screen. Where do they cross?`+CALC('INTERSECT'),
  small:'Do this for each crossing point. Round to the nearest hundredth.',
  tpl:'( [] , [] )  and  ( [] , [] )', ans:[R2(p.x1),R2(p.y1),R2(p.x2),R2(p.y2)],
  check:v=>{const A=[v[0],v[1]],B=[v[2],v[3]], is=(P,x,y)=>near(P[0],x,.02)&&near(P[1],y,.03);
    if((is(A,p.x1,p.y1)&&is(B,p.x2,p.y2))||(is(A,p.x2,p.y2)&&is(B,p.x1,p.y1))) return {ok:true,msg:`They cross at ${PT(p.x1,p.y1)} and ${PT(p.x2,p.y2)}.`};
    if((near(A[0],p.x1,.02)||near(A[0],p.x2,.02))&&(near(B[0],p.x1,.02)||near(B[0],p.x2,.02))) return {hint:`The x-values are right. For each y-value, plug x into either side, like ${p.lhs}.`};
    return {hint:'There are two crossing points, one on each branch of the red curve. Check that you typed both sides correctly.'}},
  show:`They cross at ${PT(p.x1,p.y1)} and ${PT(p.x2,p.y2)}.`}}

const APP={
  title:'Rational Equations',
  unit:STUDY.unit,
  heading:'Solve a rational equation two ways: with algebra and with a graph',
  intro:'Each question starts with a short lesson, then walks you through the problem one step at a time. You’ll need a calculator, and a graphing calculator for some questions. Work things out on scratch paper. A wrong answer gets you a hint. Each version has different numbers.',
  parts:[
  {
    name:'Solve with algebra',
    lesson:`<h2>Clear the fraction, then it’s a quadratic</h2>
      <p>Solve ${M('2x − 1 = '+SF(8,'x'))}.</p>
      <ol class="worked">
        <li><b>Multiply both sides by x.</b> ${M('x · (2x − 1) = x · '+SF(8,'x'))}, so ${M('x · (2x − 1) = 8')}, so ${M('2x² − x = 8')}</li>
        <li><b>Set it equal to 0.</b> ${M('2x² − x − 8 = 0')}</li>
        <li><b>Name a, b and c.</b> ${M('a = 2, b = −1, c = −8')}</li>
        <li><b>Find the discriminant.</b> ${M('b² − 4ac = (−1)² − 4(2)(−8) = 65')}</li>
        <li><b>Use the quadratic formula.</b> ${M('x = '+SF('1 ± '+SQ(65),4))}, so ${M('x ≈ 2.27')} and ${M('x ≈ −1.77')}</li>
      </ol>
      <div class="rule">x = ${QF}</div>`,
    make(r){
      const used=[]; return [{nice:true},{nice:false},{nice:false}].map(o=>{const p=gen(r,o,used); used.push(p);
        return {label:`Solve ${M(p.eq)}`, prompt:`Solve ${M(p.eq)} algebraically.`, figure:graph(p,false), figBottom:true,
          final:`x ≈ ${N(R2(p.x1))} and x ≈ ${N(R2(p.x2))}`,
          steps:[mulStep(p),zeroStep(p),abcStep(p),discStep(p),formulaStep(p)]}});
    }
  },
  {
    name:'Solve with a graph',
    lesson:`<h2>The solutions are where the two sides cross</h2>
      <p>Each side of ${M('2x − 1 = '+SF(8,'x'))} is a function you can graph: ${M('y = 2x − 1')} (a line) and ${M('y = '+SF(8,'x'))} (a curve with two branches).</p>
      <ol class="worked">
        <li><b>Graph both sides on the same screen</b> of your graphing calculator.${CALC('INTERSECT')}</li>
        <li><b>Find where they cross</b> with the intersect feature: about ${M('(2.27, 3.53)')} and ${M('(−1.77, −4.53)')}.</li>
        <li><b>Now graph the quadratic</b> from the algebra, ${M('y = 2x² − x − 8')}. Its x-intercepts are ${M('x ≈ 2.27')} and ${M('x ≈ −1.77')}.</li>
      </ol>
      <p class="tip">Notice: the x-intercepts of the quadratic are the same as the x-values where the two sides cross. Both are solutions to the same equation.</p>`,
    make(r){
      const used=[]; return [{nice:true},{nice:false}].map(o=>{const p=gen(r,o,used); used.push(p);
        return {label:`Graph ${M(p.eq)}`, prompt:`Solve ${M(p.eq)} with a graphing calculator.`, figure:graph(p,true), figBottom:true,
          final:`Crossing points ${PT(p.x1,p.y1)} and ${PT(p.x2,p.y2)} · x-intercepts of ${p.quad}: ${N(R2(p.x1))} and ${N(R2(p.x2))}`,
          steps:[interStep(p),
            {text:`Clearing the fraction turns this into ${M(p.quad+' = 0')}. Graph ${M('y = '+p.quad)}. Where does it cross the x-axis?`+CALC('ZERO'), small:'Do this for each x-intercept. Round to the nearest hundredth.',
             tpl:'x = []  and  x = []', ans:[R2(p.x1),R2(p.x2)],
             check:v=>pairOK(v,p.x1,p.x2,.02)?{ok:true,msg:`The x-intercepts are ${N(R2(p.x1))} and ${N(R2(p.x2))}.`}:{hint:`Graph y = ${p.quad} and find where it crosses the x-axis (where y = 0).`}},
            {type:'choice', text:'Compare the crossing points with the x-intercepts. What do you notice?', correct:0, options:[
              {t:'The x-intercepts of the quadratic are the same as the x-values where the two sides cross.', why:'Right. Both graphs show the solutions to the same equation, so the x-values match.'},
              {t:'The y-values of the crossing points are the x-intercepts.', why:`Compare the x-values instead: ${N(R2(p.x1))} and ${N(R2(p.x2))} show up in both.`},
              {t:'They aren’t related.', why:`Look again: ${N(R2(p.x1))} and ${N(R2(p.x2))} show up in both.`}]}]}});
    }
  },
  {
    name:'Put it together',
    lesson:`<h2>Solve with algebra, then check with a graph</h2>
      <ol class="worked">
        <li>Multiply both sides by x and set the equation equal to 0.</li>
        <li>Use the quadratic formula.</li>
        <li>Graph both sides on your calculator to check that they cross at your answers.</li>
      </ol>
      <p class="tip"><b>Why can’t x be 0?</b> The right side has x in the denominator. If x = 0, you’d be dividing by 0, which is undefined.</p>`,
    make(r){
      const used=[]; return [{nice:false},{nice:true}].map((o,j)=>{const p=gen(r,o,used); used.push(p);
        const steps=[mulStep(p),zeroStep(p),abcStep(p),discStep(p),formulaStep(p),interStep(p)];
        if(j===0) steps.push({type:'choice', text:`Why can’t x be 0 in ${M(p.eq)}?`, correct:1, options:[
          {t:'Because 0 isn’t one of the answers.', why:'That’s true here, but it isn’t the reason. x = 0 is never allowed in this equation.'},
          {t:`Because ${FR(p.k)} would mean dividing by 0, which is undefined.`, why:'Right. Any x in a denominator can’t be 0.'},
          {t:'Because x has to be positive.', why:'Negative values of x are fine. The only value that causes a problem is 0.'}]});
        return {label:`Solve ${M(p.eq)}`, prompt:`Solve ${M(p.eq)}.`, figure:graph(p,false), figBottom:true,
          final:`x ≈ ${N(R2(p.x1))} and x ≈ ${N(R2(p.x2))}`, steps}});
    }
  }]
};
return APP;
})();
