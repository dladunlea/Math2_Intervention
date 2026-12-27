/* Section 6: lessons and problems */
SECTIONS[6]=(()=>{
const R2=v=>Math.round(v*100)/100;
const PT=(x,y)=>`(${N(R2(x))}, ${N(R2(y))})`;
/* = when the rounded value is exact, ≈ when it isn’t */
const XE=v=>`x ${near(v,R2(v))?'=':'≈'} ${N(R2(v))}`;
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
    :`<b style="color:#2563eb">Blue:</b> y = ${p.lhs} and <b style="color:#c0392b">Red:</b> y = ${FR(p.k)} intersect at ${XE(p.x1)} and ${XE(p.x2)}.`;
  return r=>r.done?`<p style="margin:0">${cap}</p><div class="plot" style="max-width:380px">${plotSVG({view:view(p),fs},pts.map(q=>[N(q[0]),N(q[1]),q[2]]),true)}</div>`:'';
}
const CALC=(what)=>`<ol style="margin:6px 0 0;padding-left:1.3rem;font-size:.9rem;display:grid;gap:2px">
  <li>Open <b>graphing</b> mode.</li>
  <li>Enter each function. Press <b>TAB</b> to add another.</li>
  <li>Press <b>MENU » ANALYZE » ${what}</b>.</li>
  <li>Click on both sides of the ${what==='INTERSECT'?'point':'x-intercept'}. Repeat for the other one.</li></ol>`;
const pairOK=(v,a,b,tol)=>(near(v[0],a,tol)&&near(v[1],b,tol))||(near(v[0],b,tol)&&near(v[1],a,tol));

/* algebra steps */
function mulStep(p){return {text:'The <b>denominator</b> is the bottom of a fraction. Multiply both sides by the denominator, x, so there is no fraction.', sum:'Multiply both sides by the denominator.', small:`x · (${p.lhs}) = x · ${FR(p.k)}. For subtraction, type a negative number, like -3.`, how:`x · ${L(p.m,'x')} = ${L(p.m,'x²')}, x · (${N(p.q)}) = ${L(p.q,'x')}, and x · ${FR(p.k)} = ${N(p.k)}.`,
  tpl:'[]x² + []x = []', ans:[p.m,p.q,p.k],
  hint:v=>!near(v[0],p.m)||!near(v[1],p.q)?`Multiply each term by x: x · ${L(p.m,'x')} = ${L(p.m,'x²')} and x · (${N(p.q)}) = ${L(p.q,'x')}.`:`On the right side, x · ${FR(p.k)} = ${N(p.k)}.`,
  ok:`${L(p.m,'x²')} ${T(p.q,'x')} = ${N(p.k)}`}}
function zeroStep(p){return {text:'A <b>quadratic equation</b> in <b>standard form</b> is ax² + bx + c = 0. Write the equation in standard form.', sum:'Write the equation in standard form.', small:`${p.k>0?`Subtract ${p.k} from`:`Add ${-p.k} to`} both sides so one side equals 0.`, how:`${p.k>0?`Subtract ${p.k} from`:`Add ${-p.k} to`} both sides: ${p.quad} = 0`,
  tpl:'[]x² + []x + [] = 0', ans:[p.m,p.q,-p.k],
  hint:v=>near(v[2],p.k)?`Check the sign of the constant. It should be ${N(-p.k)}.`:'The x² and x terms stay the same. Only the constant moves.',
  ok:`${p.quad} = 0 is in standard form.`}}
function abcStep(p){return {text:'In ax² + bx + c = 0, a and b are <b>coefficients</b> (numbers multiplied by a variable) and c is the <b>constant</b> (the number with no variable). Write the values of a, b and c.', sum:'Identify a, b and c.', small:`From ${p.quad} = 0. Include negative signs.`,
  tpl:'a = []\nb = []\nc = []', ans:[p.a,p.b,p.c],
  hint:v=>near(v[2],-p.c)?'Check the sign of c.':'a is the coefficient of x², b is the coefficient of x and c is the constant.',
  ok:`a = ${N(p.a)}, b = ${N(p.b)}, c = ${N(p.c)}`}}
function discStep(p){return {text:'The <b>discriminant</b> is b² − 4ac, the part of the quadratic formula under the square root. Substitute a, b and c, then simplify.', sum:'Find the discriminant.', small:`(${N(p.b)})² − 4(${N(p.a)})(${N(p.c)})`, how:`(${N(p.b)})² − 4(${N(p.a)})(${N(p.c)}) = ${p.b*p.b} − (${N(4*p.a*p.c)}) = ${N(p.D)}`,
  tpl:'b² − 4ac = []', ans:[p.D],
  hint:v=>near(v[0],p.b*p.b+4*p.a*p.c)?'Check the signs. Subtract 4ac.':near(v[0],-p.b*p.b-4*p.a*p.c)?'b² is always positive.':`(${N(p.b)})² = ${p.b*p.b}, and 4(${N(p.a)})(${N(p.c)}) = ${N(4*p.a*p.c)}. Subtract.`,
  ok:`b² − 4ac = ${p.D}`}}
function formulaStep(p){return {text:`The <b>quadratic formula</b> gives the solutions of a quadratic equation: ${M('x = '+QF)}. Find both solutions.`, sum:'Use the quadratic formula.',
  small:`± means there are two solutions. Add to find one, and subtract to find the other.${p.perfect&&near(p.x1,R2(p.x1))&&near(p.x2,R2(p.x2))?'':' Round to the nearest hundredth.'}`,
  tpl:'x = []  and  x = []', ans:[R2(p.x1),R2(p.x2)],
  check:v=>{if(pairOK(v,p.x1,p.x2,.011)) return {ok:true,msg:`${XE(p.x1)} and ${XE(p.x2)}`};
    const s=Math.sqrt(p.D);
    if(pairOK(v,(-p.b+s),(-p.b-s),.011)) return {hint:`Divide by 2a, which is ${2*p.a}.`};
    if(p.a!==1&&pairOK(v,(-p.b+s)/2,(-p.b-s)/2,.011)) return {hint:`Divide by 2a, which is ${2*p.a}, not 2.`};
    if(pairOK(v,(p.b+s)/(2*p.a),(p.b-s)/(2*p.a),.011)) return {hint:`Check the sign. The formula starts with −b, which is ${N(-p.b)}.`};
    if(near(v[0],p.x1,.011)||near(v[0],p.x2,.011)||near(v[1],p.x1,.011)||near(v[1],p.x2,.011)) return {hint:'One solution is correct. If you added for that one, subtract for the other one.'};
    return {hint:`x = ${SF(N(-p.b)+' ± '+SQ(p.D),2*p.a)}. Find ${SQ(p.D)} first.`}},
  show:`x = ${SF(N(-p.b)+' ± '+SQ(p.D),2*p.a)}, so ${XE(p.x1)} and ${XE(p.x2)}.`}}
function interStep(p){return {text:`A <b>point of intersection</b> is where two graphs cross. Graph ${M('y = '+p.lhs)} and ${M('y = '+FR(p.k))} on your graphing calculator. Find both points of intersection.`+CALC('INTERSECT'), sum:'Find the points of intersection.',
  small:'Round to the nearest hundredth.',
  tpl:'( [] , [] )  and  ( [] , [] )', ans:[R2(p.x1),R2(p.y1),R2(p.x2),R2(p.y2)],
  check:v=>{const A=[v[0],v[1]],B=[v[2],v[3]], is=(P,x,y)=>near(P[0],x,.02)&&near(P[1],y,.03);
    if((is(A,p.x1,p.y1)&&is(B,p.x2,p.y2))||(is(A,p.x2,p.y2)&&is(B,p.x1,p.y1))) return {ok:true,msg:`The points of intersection are ${PT(p.x1,p.y1)} and ${PT(p.x2,p.y2)}.`};
    if((near(A[0],p.x1,.02)||near(A[0],p.x2,.02))&&(near(B[0],p.x1,.02)||near(B[0],p.x2,.02))) return {hint:`The x-coordinates are correct. Substitute each one into ${p.lhs} to find the y-coordinate.`};
    return {hint:'There are two points of intersection. Check that you entered both functions correctly.'}},
  show:`The points of intersection are ${PT(p.x1,p.y1)} and ${PT(p.x2,p.y2)}.`}}

const APP={
  title:'Rational Equations',
  unit:STUDY.unit,
  heading:'Solve rational equations with algebra and with a graph',
  need:'You’ll need a calculator, a graphing calculator and scratch paper.',
  parts:[
  {
    name:'Solve with algebra',
    lesson:`<h2>Solving a rational equation with algebra</h2>
      <p>A <b>rational equation</b> has a variable in a <b>denominator</b>, the bottom of a fraction. A <b>solution</b> is a value of x that makes the equation true.</p>
      <p>Solve ${M('2x − 1 = '+SF(8,'x'))}.</p>
      <ol class="worked">
        <li><b>Multiply both sides by the denominator, x.</b> ${M('x · (2x − 1) = x · '+SF(8,'x'))}, so ${M('2x² − x = 8')}</li>
        <li><b>Write the quadratic equation in standard form.</b> ${M('2x² − x − 8 = 0')}</li>
        <li><b>Identify a, b and c.</b> ${M('a = 2, b = −1, c = −8')}</li>
        <li><b>Find the discriminant.</b> ${M('b² − 4ac = (−1)² − 4(2)(−8) = 65')}</li>
        <li><b>Use the quadratic formula.</b> ${M('x = '+SF('1 ± '+SQ(65),4))}, so ${M('x ≈ 2.27')} and ${M('x ≈ −1.77')}</li>
      </ol>
      <div class="rule">x = ${QF}</div>`,
    make(r){
      const used=[]; return [{nice:true},{nice:false},{nice:false}].map(o=>{const p=gen(r,o,used); used.push(p);
        return {label:`Solve ${M(p.eq)}`, prompt:`Solve ${M(p.eq)} algebraically.`, figure:graph(p,false), figBottom:true,
          final:`${XE(p.x1)} and ${XE(p.x2)}`,
          steps:[mulStep(p),zeroStep(p),abcStep(p),discStep(p),formulaStep(p)]}});
    }
  },
  {
    name:'Solve with a graph',
    lesson:`<h2>Solving a rational equation with a graph</h2>
      <p>A <b>point of intersection</b> is where two graphs cross. Its x-coordinate is a <b>solution</b> of the equation.</p>
      <p>To solve ${M('2x − 1 = '+SF(8,'x'))}, graph each side as its own function: ${M('y = 2x − 1')} and ${M('y = '+SF(8,'x'))}.</p>
      <ol class="worked">
        <li><b>Graph both functions</b> on your graphing calculator.${CALC('INTERSECT')}</li>
        <li><b>Find the points of intersection:</b> about ${M('(2.27, 3.53)')} and ${M('(−1.77, −4.53)')}.</li>
        <li><b>Graph the quadratic function</b> from the standard form of the equation, ${M('y = 2x² − x − 8')}. Its x-intercepts are ${M('x ≈ 2.27')} and ${M('x ≈ −1.77')}.</li>
      </ol>
      <p class="tip">The x-intercepts of the quadratic are the same as the x-coordinates of the points of intersection. Both show the solutions.</p>`,
    make(r){
      const used=[]; return [{nice:true},{nice:false}].map(o=>{const p=gen(r,o,used); used.push(p);
        return {label:`Graph ${M(p.eq)}`, prompt:`Solve ${M(p.eq)} with a graphing calculator.`, figure:graph(p,true), figBottom:true,
          final:`Points of intersection ${PT(p.x1,p.y1)} and ${PT(p.x2,p.y2)} · x-intercepts of ${p.quad}: ${N(R2(p.x1))} and ${N(R2(p.x2))}`,
          steps:[interStep(p),
            {text:`In standard form, the equation is ${M(p.quad+' = 0')}. An <b>x-intercept</b> is a point where a graph crosses the x-axis. Graph ${M('y = '+p.quad)} and find both x-intercepts.`+CALC('ZERO'), sum:'Find the x-intercepts of the quadratic.', small:'Type the x-coordinates. Round to the nearest hundredth.',
             tpl:'x = []  and  x = []', ans:[R2(p.x1),R2(p.x2)],
             check:v=>pairOK(v,p.x1,p.x2,.02)?{ok:true,msg:`The x-intercepts are ${N(R2(p.x1))} and ${N(R2(p.x2))}.`}:{hint:`Graph y = ${p.quad}. The x-intercepts are where y = 0.`}},
            {type:'choice', text:'Compare the points of intersection with the x-intercepts. What is the same?', sum:'Compare the two graphs.', correct:0, options:[
              {t:'The x-intercepts are the same as the x-coordinates of the points of intersection.', why:'Right. Both graphs show the solutions of the same equation.'},
              {t:'The x-intercepts are the same as the y-coordinates of the points of intersection.', why:`Compare the x-coordinates: ${N(R2(p.x1))} and ${N(R2(p.x2))} are in both.`},
              {t:'Nothing is the same.', why:`Look again: ${N(R2(p.x1))} and ${N(R2(p.x2))} are in both.`}]}]}});
    }
  },
  {
    name:'Solve and check',
    lesson:`<h2>Solve with algebra, then check with a graph</h2>
      <p>A <b>solution</b> is a value of x that makes the equation true. Find the solutions with algebra, then check them on a graph.</p>
      <ol class="worked">
        <li><b>Multiply both sides by the denominator, x.</b></li>
        <li><b>Write the quadratic equation in standard form:</b> ax² + bx + c = 0</li>
        <li><b>Use the quadratic formula.</b> ${M('x = '+QF)}</li>
        <li><b>Check with a graph.</b> The x-coordinates of the points of intersection should match your solutions.</li>
      </ol>
      <p class="tip">x can’t be 0 in this kind of equation. Dividing by 0 is <b>undefined</b>, which means it has no answer.</p>`,
    make(r){
      const used=[]; return [{nice:false},{nice:true}].map((o,j)=>{const p=gen(r,o,used); used.push(p);
        const steps=[mulStep(p),zeroStep(p),abcStep(p),discStep(p),formulaStep(p),interStep(p)];
        if(j===0) steps.push({type:'choice', text:`Why can’t x equal 0 in ${M(p.eq)}?`, sum:'Explain why x can’t equal 0.', correct:1, options:[
          {t:'Because 0 isn’t one of the answers.', why:'That’s true, but it isn’t the reason. Look at the denominator.'},
          {t:`Because ${FR(p.k)} would be division by 0, which is undefined.`, why:'Right. A denominator can’t equal 0.'},
          {t:'Because x has to be positive.', why:'x can be negative. Look at the denominator.'}]});
        return {label:`Solve ${M(p.eq)}`, prompt:`Solve ${M(p.eq)}.`, figure:graph(p,false), figBottom:true,
          final:`${XE(p.x1)} and ${XE(p.x2)}`, steps}});
    }
  }]
};
return APP;
})();
