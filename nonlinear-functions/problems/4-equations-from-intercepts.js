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
function factorStep(r1,r2){return {text:'Each x-intercept matches one <b>factor</b>. The factor equals 0 at that x-value. Write the factor for each x-intercept.', sum:'Write a factor for each x-intercept.', small:'For subtraction, type a negative number, like -3.',
  tpl:`x = ${N(r1)} → (x + [])\nx = ${N(r2)} → (x + [])`, ans:[-r1,-r2],
  hint:v=>(near(v[0],r1)||near(v[1],r2))?`Check the signs. The factor must equal 0 when x = ${N(r1)}: (${BIN(-r1)}).`:`Substitute ${N(r1)} for x. What number do you add to ${N(r1)} to get 0?`,
  ok:`The factors are (${BIN(-r1)}) and (${BIN(-r2)}).`}}

/* step: multiply the factors with the unknown a in front */
function aStep(fn,r1,r2){return {text:'<b>Factored form</b> of a quadratic is a(x − p)(x − q). The number ‘a’ is called the <b>leading coefficient</b>. Write the function in factored form. Leave ‘a’ as a letter for now.', sum:'Write the function in factored form.',
  small:'For subtraction, type a negative number, like -3.',
  tpl:`${fn} = a(x + [])(x + [])`, ans:[-r1,-r2],
  check:v=>((near(v[0],-r1)&&near(v[1],-r2))||(near(v[0],-r2)&&near(v[1],-r1)))?{ok:true,msg:`${fn} = a${FAC(r1,r2)}`}
    :((near(v[0],r1)&&near(v[1],r2))||(near(v[0],r2)&&near(v[1],r1)))?{hint:'Check the signs. Use the same factors as step 1.'}
    :{hint:`Use the factors from step 1: (${BIN(-r1)}) and (${BIN(-r2)}).`}}}

const APP={
  title:'Equations from Intercepts',
  unit:STUDY.unit,
  heading:'Write a quadratic function from its x-intercepts',
  parts:[
  {
    name:'Minimum',
    lesson:`<h2>Writing a function with a minimum</h2>
      <p>An <b>x-intercept</b> is a point where the graph crosses the x-axis. Each x-intercept matches one <b>factor</b> of the function.</p>
      <p>The <b>leading coefficient</b>, ‘a’, is the number in front of the factors. If ‘a’ is positive, the parabola opens up and has a <b>minimum</b> (a lowest point).</p>
      <p>Write a function with x-intercepts (3, 0) and (−6, 0) and a minimum.</p>
      <ol class="worked">
        <li><b>Write a factor for each x-intercept.</b> ${M('(x − 3)')} equals 0 when x = 3. ${M('(x + 6)')} equals 0 when x = −6.</li>
        <li><b>Write the function in factored form.</b> ${M('f(x) = a(x − 3)(x + 6)')}</li>
        <li><b>Choose the sign of ‘a’.</b> For a minimum, ‘a’ is <b>positive</b>.</li>
        <li><b>Pick a value for ‘a’.</b> Any positive number works. The simplest is 1: ${M('f(x) = (x − 3)(x + 6)')}</li>
      </ol>
      <p class="tip">Many parabolas have the same x-intercepts. That’s why more than one value of ‘a’ is correct here.</p>`,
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
          {type:'choice', text:`The <b>minimum</b> is the lowest point on a graph. For the parabola to have a minimum, what kind of number is ‘a’?`, sum:'Choose the sign of ‘a’.', correct:0, options:[
            {t:'Positive, so the parabola opens up.', why:'Right. When the parabola opens up, the vertex is the lowest point.'},
            {t:'Negative, so the parabola opens down.', why:'When the parabola opens down, the vertex is the highest point, a maximum.'},
            {t:'Zero.', why:'If ‘a’ = 0, the function equals 0 everywhere. There is no parabola.'}]},
          {text:'Choose any <b>positive</b> number for ‘a’. Write the function in factored form.', sum:'Write the function with a value for ‘a’.', how:'Any positive number works for ‘a’. The simplest is 1.', small:'The simplest value for ‘a’ is 1. For subtraction, type a negative number, like -3.', tpl:'f(x) = [] · (x + [])(x + [])', ans:[1,-r1,-r2],
           check:v=>{const fac=(near(v[1],-r1)&&near(v[2],-r2))||(near(v[1],-r2)&&near(v[2],-r1));
             if(!fac) return {hint:`Use the factors from step 1: (${BIN(-r1)}) and (${BIN(-r2)}).`};
             if(!(v[0]>0)) return {hint:'For a minimum, ‘a’ has to be positive.'};
             return {ok:true,msg:near(v[0],1)?'Right. 1 is the simplest value for ‘a’.':`Right. Any positive ‘a’ works, so ${AF(v[0],r1,r2)} is correct. The simplest is ${FAC(r1,r2)}.`}}}
        ]}});
    }
  },
  {
    name:'Maximum',
    lesson:`<h2>Writing a function with a maximum</h2>
      <p>The <b>leading coefficient</b>, ‘a’, is the number in front of the factors. If ‘a’ is negative, the parabola opens down and has a <b>maximum</b> (a highest point).</p>
      <p>Write a function with x-intercepts (3, 0) and (−6, 0) and a maximum.</p>
      <ol class="worked">
        <li><b>Write a factor for each x-intercept.</b> ${M('(x − 3)')} and ${M('(x + 6)')}</li>
        <li><b>Write the function in factored form.</b> ${M('g(x) = a(x − 3)(x + 6)')}</li>
        <li><b>Choose the sign of ‘a’.</b> For a maximum, ‘a’ is <b>negative</b>.</li>
        <li><b>Pick a value for ‘a’.</b> Any negative number works. The simplest is −1: ${M('g(x) = −(x − 3)(x + 6)')}</li>
      </ol>
      <p class="tip">Put the negative sign in front of the factors. If you change the signs inside the factors, you change the x-intercepts.</p>`,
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
          {type:'choice', text:'The <b>maximum</b> is the highest point on a graph. For a maximum, ‘a’ is negative. Which function has the correct x-intercepts and a maximum?', sum:'Choose the function with a maximum.', correct:1, options:[
            {t:M(`g(x) = ${FAC(r1,r2)}`), why:'The x-intercepts are correct, but ‘a’ is positive. This parabola has a minimum.'},
            {t:M(`g(x) = −${FAC(r1,r2)}`), why:'Right. ‘a’ is negative, so the parabola opens down and has a maximum.'},
            {t:M(`g(x) = ${FAC(-r1,-r2)}`), why:`The x-intercepts of this function are ${N(-r1)} and ${N(-r2)}. Check the signs in the factors.`},
            {t:M(`g(x) = −${FAC(-r1,-r2)}`), why:`This has a maximum, but its x-intercepts are ${N(-r1)} and ${N(-r2)}. Check the signs in the factors.`}]},
          {text:'Choose any <b>negative</b> number for ‘a’. Write the function in factored form.', sum:'Write the function with a value for ‘a’.', how:'Any negative number works for ‘a’. The simplest is −1.', small:'The simplest value for ‘a’ is -1. For subtraction, type a negative number, like -3.', tpl:'g(x) = [] · (x + [])(x + [])', ans:[-1,-r1,-r2],
           check:v=>{const fac=(near(v[1],-r1)&&near(v[2],-r2))||(near(v[1],-r2)&&near(v[2],-r1));
             if(!fac) return {hint:`Use the factors from step 1: (${BIN(-r1)}) and (${BIN(-r2)}).`};
             if(!(v[0]<0)) return {hint:'For a maximum, ‘a’ has to be negative.'};
             return {ok:true,msg:near(v[0],-1)?'Right. −1 is the simplest value for ‘a’.':`Right. Any negative ‘a’ works, so ${AF(v[0],r1,r2)} is correct. The simplest is −${FAC(r1,r2)}.`}}}
        ]}});
    }
  },
  {
    name:'Through a point',
    lesson:`<h2>Finding the leading coefficient</h2>
      <p>The <b>leading coefficient</b>, ‘a’, is the number in front of the factors. If you know one more point on the parabola, you can find the exact value of ‘a’.</p>
      <p>Write an equation for the parabola with x-intercepts (3, 0) and (−6, 0) that passes through (0, 36).</p>
      <ol class="worked">
        <li><b>Write a factor for each x-intercept.</b> ${M('(x − 3)')} and ${M('(x + 6)')}</li>
        <li><b>Write the equation in factored form.</b> ${M('y = a(x − 3)(x + 6)')}</li>
        <li><b>Substitute</b> 0 for x and 36 for y. ${M('36 = a(0 − 3)(0 + 6)')}</li>
        <li><b>Simplify.</b> ${M('36 = a(−18)')}</li>
        <li><b>Solve for ‘a’.</b> ${M('a = 36 ÷ (−18) = −2')}</li>
        <li><b>Write the equation.</b> ${M('y = −2(x − 3)(x + 6)')}. ‘a’ is negative, so the vertex is a maximum.</li>
      </ol>
      <p class="tip">To <b>substitute</b> means to replace a variable with a number. In the point (0, 36), x = 0 and y = 36.</p>`,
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
          {text:`<b>Substitute</b> means replace a variable with a number. The point ${M(P(x0,y0))} means x = ${N(x0)} and y = ${N(y0)}. Substitute both: ${M(`${N(y0)} = a(${N(x0)} ${T(-r1)})(${N(x0)} ${T(-r2)})`)}`, sum:'Substitute the point and simplify.', small:`Simplify each factor, then multiply: (${N(x0)} ${T(-r1)})(${N(x0)} ${T(-r2)})`, show:`(${N(x0-r1)})(${N(x0-r2)}) = ${N(pr)}`, tpl:`${N(y0)} = a · []`, ans:[pr],
           hint:v=>near(v[0],-pr)?`Check the sign: (${N(x0-r1)})(${N(x0-r2)}) = ?`:`(${N(x0)} ${T(-r1)}) = ${N(x0-r1)} and (${N(x0)} ${T(-r2)}) = ${N(x0-r2)}. Multiply them.`,
           ok:`So ${N(y0)} = a · (${N(pr)}).`},
          {text:`Solve for the <b>leading coefficient</b>, ‘a’. Divide both sides by ${N(pr)}.`, sum:'Solve for ‘a’.', show:`${N(y0)} ÷ ${pr<0?'('+N(pr)+')':N(pr)} = ${N(a)}`, tpl:'a = []', ans:[a],
           hint:v=>near(v[0],-a)?'Check the sign of your answer.':near(v[0],1/a)?`Divide in the other order: ${N(y0)} ÷ ${N(pr)}.`:`‘a’ = ${N(y0)} ÷ ${pr<0?'('+N(pr)+')':N(pr)}`,
           ok:`‘a’ = ${N(y0)} ÷ ${pr<0?'('+N(pr)+')':N(pr)} = ${N(a)}.`},
          {text:'Write the equation in <b>factored form</b> with your value for ‘a’.', sum:'Write the equation in factored form.', small:'For subtraction, type a negative number, like -3.', tpl:'y = [] · (x + [])(x + [])', ans:[a,-r1,-r2],
           check:v=>{const fac=(near(v[1],-r1)&&near(v[2],-r2))||(near(v[1],-r2)&&near(v[2],-r1));
             if(!near(v[0],a)) return {hint:`Use the value of ‘a’ you found: ${N(a)}.`};
             if(!fac) return {hint:`Use the factors from step 1: (${BIN(-r1)}) and (${BIN(-r2)}).`};
             return {ok:true,msg:`y = ${AF(a,r1,r2)}`}}},
          {type:'choice', text:'A parabola that opens up has a <b>minimum</b>. A parabola that opens down has a <b>maximum</b>. Which does this parabola have?', sum:'Decide if it has a minimum or a maximum.', correct:a<0?1:0, options:[
            {t:'A minimum', why:a<0?`‘a’ = ${N(a)} is negative, so the parabola opens down.`:`Right. ‘a’ = ${N(a)} is positive, so it opens up.`},
            {t:'A maximum', why:a<0?`Right. ‘a’ = ${N(a)} is negative, so it opens down.`:`‘a’ = ${N(a)} is positive, so the parabola opens up.`}]}
        ]}});
    }
  }]
};
return APP;
})();
