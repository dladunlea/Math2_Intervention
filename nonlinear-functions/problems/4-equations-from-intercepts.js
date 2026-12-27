/* Section 4: lessons and problems */
SECTIONS[4]=(()=>{
const BIN=a=>`x ${a<0?'−':'+'} ${Math.abs(a)}`;
const P=(x,y)=>`(${N(x)}, ${N(y)})`;
const FAC=(r1,r2)=>`(${BIN(-r1)})(${BIN(-r2)})`;
const AF=(a,r1,r2)=>`${a===1?'':a===-1?'−':N(a)}${FAC(r1,r2)}`;
function roots(r,avoid=[]){
  for(let g=0;g<500;g++){
    const r1=r.int(-8,5), r2=r.int(-5,8);
    if(r2-r1<3||r1===0||r2===0||r1===-r2||Math.abs(r1*r2)>40) continue;
    if(avoid.some(a=>a[0]===r1&&a[1]===r2)) continue;
    return [r1,r2];
  }
  return [-6,3];
}
function view(r1,r2,a,extra=[]){
  const h=(r1+r2)/2, k=a*(h-r1)*(h-r2);
  const ys=[0,k,...extra.map(p=>p[1])];
  const lo=Math.min(...ys), hi=Math.max(...ys,2), span=hi-lo;
  const ystep=span>60?10:span>30?5:span>14?2:1;
  const xmin=Math.min(r1,0,...extra.map(p=>p[0]))-2, xmax=Math.max(r2,0,...extra.map(p=>p[0]))+2;
  return {xmin,xmax,ymin:Math.floor((lo-3)/ystep)*ystep,ymax:Math.ceil((hi+3)/ystep)*ystep,ystep,ylab:ystep*2,xlab:xmax-xmin>14?2:1};
}
function fig(v,f,pts){return r=>`<div class="plot" style="max-width:340px">${plotSVG({view:v,f},pts.map(p=>[N(p[0]),N(p[1])]),r.done)}</div>`}
/* step: write the factor for each x-intercept */
function factorStep(r1,r2){return {text:'Each x-intercept gives a factor. If x = r is an intercept, then (x − r) is a factor.', small:'Type a negative number for a minus sign.',
  tpl:`x = ${N(r1)} → (x + [])\nx = ${N(r2)} → (x + [])`, ans:[-r1,-r2],
  hint:v=>(near(v[0],r1)||near(v[1],r2))?`Check the sign. If x = ${N(r1)}, the factor is the one that equals 0 when x = ${N(r1)}: (${BIN(-r1)}).`:`What number makes x + ? equal 0 when x = ${N(r1)}?`,
  ok:`Right. (${BIN(-r1)}) is 0 when x = ${N(r1)}, and (${BIN(-r2)}) is 0 when x = ${N(r2)}.`}}

/* step: multiply the factors with the unknown a in front */
function aStep(fn,r1,r2){return {text:'Multiply the factors together, with the unknown ‘a’ in front.',
  small:'‘a’ is a number we don’t know yet. It can stretch or flip the parabola, but the x-intercepts stay the same. Type a negative number for a minus sign.',
  tpl:`${fn} = a(x + [])(x + [])`, ans:[-r1,-r2],
  check:v=>((near(v[0],-r1)&&near(v[1],-r2))||(near(v[0],-r2)&&near(v[1],-r1)))?{ok:true,msg:`${fn} = a${FAC(r1,r2)}`}
    :((near(v[0],r1)&&near(v[1],r2))||(near(v[0],r2)&&near(v[1],r1)))?{hint:'Check the signs. Use the factors from step 1 exactly as you wrote them.'}
    :{hint:`Use your two factors from step 1: (${BIN(-r1)}) and (${BIN(-r2)}).`}}}

const APP={
  title:'Equations from Intercepts',
  unit:STUDY.unit,
  heading:'Write a quadratic from its x-intercepts',
  intro:'Each question starts with a short lesson, then walks you through the problem one step at a time. A wrong answer gets you a hint. Each version has different numbers.',
  parts:[
  {
    name:'Minimum',
    lesson:`<h2>Each x-intercept gives you a factor</h2>
      <p>If a parabola crosses the x-axis at x = 3, then (x − 3) is a factor, because it equals 0 when x = 3.</p>
      <ol class="worked">
        <li><b>Turn each intercept into a factor.</b> (3, 0) gives ${M('(x − 3)')}. (−6, 0) gives ${M('(x + 6)')}, because x + 6 = 0 when x = −6.</li>
        <li><b>Multiply the factors together, with the unknown ‘a’ in front.</b> ${M('f(x) = a(x − 3)(x + 6)')}</li>
        <li><b>Choose the sign of ‘a’.</b> A <b>positive</b> ‘a’ opens up, so the vertex is a minimum.</li>
        <li><b>Pick a value for ‘a’.</b> Here the problem only asks for a minimum, so any parabola that opens up will do. That means you can choose any positive number. The simplest choice is ‘a’ = 1: ${M('f(x) = (x − 3)(x + 6)')}</li>
      </ol>
      <p class="tip">Choosing any positive ‘a’ only works when nothing else pins the parabola down. If the problem gives another point it must pass through, only one value of ‘a’ works (you’ll see this in a later question).</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const [r1,r2]=roots(r,used); used.push([r1,r2]); const v=view(r1,r2,1), f=x=>(x-r1)*(x-r2);
        return {
        label:`Minimum through ${M(P(r1,0))} and ${M(P(r2,0))}`,
        prompt:`Write an equation for a parabola with x-intercepts ${M(P(r1,0))} and ${M(P(r2,0))} and a <b>minimum</b>.`,
        figure:fig(v,f,[[r1,0],[r2,0]]),
        final:`f(x) = ${FAC(r1,r2)}`,
        steps:[
          factorStep(r1,r2),
          aStep('f(x)',r1,r2),
          {type:'choice', text:`For a <b>minimum</b>, what kind of number is ‘a’?`, correct:0, options:[
            {t:'Positive, so the parabola opens up.', why:'Right. Opening up makes the vertex the lowest point.'},
            {t:'Negative, so the parabola opens down.', why:'Opening down makes the vertex the highest point, a maximum.'},
            {t:'Zero.', why:'If ‘a’ = 0, the whole function is 0 and there’s no parabola.'}]},
          {text:'The problem only asks for a minimum, so any parabola that opens up will do. Pick any positive value for ‘a’ and write the equation.', small:'The simplest choice is ‘a’ = 1. Type a negative number for a minus sign.', tpl:'f(x) = [] · (x + [])(x + [])', ans:[1,-r1,-r2],
           check:v=>{const fac=(near(v[1],-r1)&&near(v[2],-r2))||(near(v[1],-r2)&&near(v[2],-r1));
             if(!fac) return {hint:`Use your factors from step 1: (${BIN(-r1)}) and (${BIN(-r2)}).`};
             if(!(v[0]>0)) return {hint:'For a minimum, ‘a’ has to be positive.'};
             return {ok:true,msg:near(v[0],1)?'Right. ‘a’ = 1 is the simplest choice.':`Right. Any positive ‘a’ works, so ${AF(v[0],r1,r2)} is correct. The simplest is ${FAC(r1,r2)}.`}}}
        ]}});
    }
  },
  {
    name:'Maximum',
    lesson:`<h2>A negative ‘a’ flips the parabola upside down</h2>
      <p>Same intercepts, (3, 0) and (−6, 0), but now we want a <b>maximum</b>.</p>
      <ol class="worked">
        <li><b>Turn each intercept into a factor.</b> They don’t change: ${M('(x − 3)')} and ${M('(x + 6)')}.</li>
        <li><b>Multiply the factors together, with the unknown ‘a’ in front.</b> ${M('g(x) = a(x − 3)(x + 6)')}</li>
        <li><b>Choose the sign of ‘a’.</b> A <b>negative</b> ‘a’ opens the parabola down, so the vertex is the highest point.</li>
        <li><b>Pick a value for ‘a’.</b> Any parabola that opens down will do, so you can choose any negative number. The simplest choice is ‘a’ = −1: ${M('g(x) = −(x − 3)(x + 6)')}</li>
      </ol>
      <p class="tip">The minus sign goes in front, outside both factors. Changing the signs inside the factors would move the intercepts instead.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const [r1,r2]=roots(r,used); used.push([r1,r2]); const v=view(r1,r2,-1), f=x=>-(x-r1)*(x-r2);
        return {
        label:`Maximum through ${M(P(r1,0))} and ${M(P(r2,0))}`,
        prompt:`Write an equation for a parabola with x-intercepts ${M(P(r1,0))} and ${M(P(r2,0))} and a <b>maximum</b>.`,
        figure:fig(v,f,[[r1,0],[r2,0]]),
        final:`g(x) = −${FAC(r1,r2)}`,
        steps:[
          factorStep(r1,r2),
          aStep('g(x)',r1,r2),
          {type:'choice', text:'For a <b>maximum</b>, ‘a’ must be negative. Which equation has these intercepts and a maximum?', correct:1, options:[
            {t:M(`g(x) = ${FAC(r1,r2)}`), why:'Right intercepts, but ‘a’ = 1 is positive, so it opens up and has a minimum.'},
            {t:M(`g(x) = −${FAC(r1,r2)}`), why:'Right. The minus sign in front makes ‘a’ negative, so the parabola opens down.'},
            {t:M(`g(x) = ${FAC(-r1,-r2)}`), why:`Those factors give intercepts at ${N(-r1)} and ${N(-r2)}. Flipping the signs inside moves the intercepts.`},
            {t:M(`g(x) = −${FAC(-r1,-r2)}`), why:`This opens down, but its intercepts are ${N(-r1)} and ${N(-r2)}. Keep the factors from step 1.`}]},
          {text:'The problem only asks for a maximum, so any parabola that opens down will do. Pick any negative value for ‘a’ and write the equation.', small:'The simplest choice is ‘a’ = −1. Type a negative number for a minus sign.', tpl:'g(x) = [] · (x + [])(x + [])', ans:[-1,-r1,-r2],
           check:v=>{const fac=(near(v[1],-r1)&&near(v[2],-r2))||(near(v[1],-r2)&&near(v[2],-r1));
             if(!fac) return {hint:`Use your factors from step 1: (${BIN(-r1)}) and (${BIN(-r2)}).`};
             if(!(v[0]<0)) return {hint:'For a maximum, ‘a’ has to be negative.'};
             return {ok:true,msg:near(v[0],-1)?'Right. ‘a’ = −1 is the simplest choice.':`Right. Any negative ‘a’ works, so ${AF(v[0],r1,r2)} is correct. The simplest is −${FAC(r1,r2)}.`}}}
        ]}});
    }
  },
  {
    name:'Through a point',
    lesson:`<h2>A third point tells you exactly what ‘a’ is</h2>
      <p>Intercepts (3, 0) and (−6, 0), passing through (0, 36).</p>
      <ol class="worked">
        <li><b>Turn each intercept into a factor.</b> ${M('(x − 3)')} and ${M('(x + 6)')}</li>
        <li><b>Multiply the factors together, with the unknown ‘a’ in front.</b> ${M('y = a(x − 3)(x + 6)')}</li>
        <li><b>Plug in the point.</b> ${M('36 = a(0 − 3)(0 + 6)')}</li>
        <li><b>Simplify.</b> ${M('36 = a(−18)')}</li>
        <li><b>Solve for ‘a’.</b> ${M('a = 36 ÷ (−18) = −2')}</li>
        <li><b>Write it.</b> ${M('y = −2(x − 3)(x + 6)')}. Since ‘a’ is negative, it has a maximum.</li>
      </ol>
      <p class="tip">This time only one value of ‘a’ works, because the parabola has to pass through that exact point.</p>`,
    make(r){
      const used=[]; return [0,1].map(j=>{const [r1,r2]=roots(r,used); used.push([r1,r2]);
        let a=r.pick([-3,-2,2,3]), x0=0;
        if(j===1){for(let g=0;g<50;g++){x0=r.int(r1-2,r2+2); if(x0!==r1&&x0!==r2&&x0!==0&&Math.abs(a*(x0-r1)*(x0-r2))<=80) break}}
        const pr=(x0-r1)*(x0-r2), y0=a*pr, v=view(r1,r2,a,[[x0,y0]]), f=x=>a*(x-r1)*(x-r2);
        return {
        label:`Through ${M(P(r1,0))}, ${M(P(r2,0))} and ${M(P(x0,y0))}`,
        prompt:`Write an equation for a parabola with x-intercepts ${M(P(r1,0))} and ${M(P(r2,0))} that passes through ${M(P(x0,y0))}.`,
        figure:fig(v,f,[[r1,0],[r2,0],[x0,y0]]),
        final:`y = ${AF(a,r1,r2)}`,
        steps:[
          factorStep(r1,r2),
          aStep('y',r1,r2),
          {text:`Plug in the point ${M(P(x0,y0))}: ${M(`${N(y0)} = a(${N(x0)} ${T(-r1)})(${N(x0)} ${T(-r2)})`)}. Simplify the factors.`, small:`Work out (${N(x0)} ${T(-r1)}) and (${N(x0)} ${T(-r2)}), then multiply them.`, tpl:`${N(y0)} = a · []`, ans:[pr],
           hint:v=>near(v[0],-pr)?`Check the sign: (${N(x0-r1)})(${N(x0-r2)}) = ?`:`(${N(x0)} ${T(-r1)}) = ${N(x0-r1)} and (${N(x0)} ${T(-r2)}) = ${N(x0-r2)}. Multiply them.`,
           ok:`So ${N(y0)} = a · (${N(pr)}).`},
          {text:'Solve for ‘a’.', small:`Divide both sides by ${N(pr)}.`, tpl:'a = []', ans:[a],
           hint:v=>near(v[0],-a)?'Check the sign. A positive divided by a negative is negative.':near(v[0],1/a)?`Upside down. ‘a’ = ${N(y0)} ÷ ${N(pr)}.`:`‘a’ = ${N(y0)} ÷ ${pr<0?'('+N(pr)+')':N(pr)}`,
           ok:`‘a’ = ${N(y0)} ÷ ${pr<0?'('+N(pr)+')':N(pr)} = ${N(a)}.`},
          {text:'Write the equation.', small:'Type a negative number for a minus sign.', tpl:'y = [] · (x + [])(x + [])', ans:[a,-r1,-r2],
           check:v=>{const fac=(near(v[1],-r1)&&near(v[2],-r2))||(near(v[1],-r2)&&near(v[2],-r1));
             if(!near(v[0],a)) return {hint:`Use the value of ‘a’ you found: ${N(a)}.`};
             if(!fac) return {hint:`Use your factors from step 1: (${BIN(-r1)}) and (${BIN(-r2)}).`};
             return {ok:true,msg:`y = ${AF(a,r1,r2)}`}}},
          {type:'choice', text:'Does this parabola have a minimum or a maximum?', correct:a<0?1:0, options:[
            {t:'A minimum', why:a<0?`‘a’ = ${N(a)} is negative, so the parabola opens down.`:`Right. ‘a’ = ${N(a)} is positive, so it opens up.`},
            {t:'A maximum', why:a<0?`Right. ‘a’ = ${N(a)} is negative, so it opens down.`:`‘a’ = ${N(a)} is positive, so the parabola opens up.`}]}
        ]}});
    }
  }]
};
return APP;
})();
