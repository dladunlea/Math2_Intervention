/* Section 3: lessons and problems */
SECTIONS[3]=(()=>{
const BIN=a=>`x ${a<0?'−':'+'} ${Math.abs(a)}`;
const TRI=(b,c)=>`x² ${T(b,'x')} ${T(c)}`.replace(/\s+/g,' ').trim();
const P=(x,y)=>`(${N(x)}, ${N(y)})`;
/* roots r1<r2 with an even gap, so the minimum lands on whole numbers */
function roots(r,avoid=[]){
  for(let g=0;g<500;g++){
    const r1=r.int(-8,4), r2=r.int(-4,9);
    if(r2-r1<2||(r2-r1)%2||r1===0||r2===0||r1===-r2) continue;
    const c=r1*r2, h=(r1+r2)/2, k=(h-r1)*(h-r2);
    if(Math.abs(c)>40||k<-36) continue;
    if(avoid.some(a=>a[0]===r1&&a[1]===r2)) continue;
    return [r1,r2];
  }
  return [-2,8];
}
/* f(x) = (x − r1)(x − r2) = x² + bx + c ; factors written as (x + m)(x + n) with m = −r1, n = −r2 */
function info(r1,r2){const b=-(r1+r2), c=r1*r2, h=(r1+r2)/2, k=(h-r1)*(h-r2);
  return {r1,r2,b,c,h,k,fac:`(${BIN(-r1)})(${BIN(-r2)})`,tri:TRI(b,c)}}
function view(I){
  const xmin=Math.min(I.r1,0)-2, xmax=Math.max(I.r2,0)+2;
  const lo=Math.min(I.k,I.c,0), hi=Math.max(I.c,0,4);
  const span=hi-lo, ystep=span>30?5:span>14?2:1;
  return {xmin,xmax,ymin:Math.floor((lo-3)/ystep)*ystep,ymax:Math.ceil((hi+3)/ystep)*ystep,ystep,ylab:ystep*(ystep===1?2:2),xlab:xmax-xmin>14?2:1,snap:1};
}

const APP={
  title:'Sketching Parabolas',
  unit:STUDY.unit,
  heading:'Find the intercepts and the minimum, then sketch the parabola',
  intro:'Each question starts with a short lesson, then walks you through the problem one step at a time. In the last question you plot the points on a graph. A wrong answer gets you a hint. Each version has different numbers.',
  parts:[
  {
    name:'x-intercepts',
    lesson:`<h2>Factor first, then each factor gives an x-intercept</h2>
      <p>The x-intercepts are where the graph crosses the x-axis, so y = 0. Factored form makes them easy to find.</p>
      <ol class="worked">
        <li><b>Factor.</b> ${M('x² − 6x − 16')}: two numbers that multiply to −16 and add to −6 are −8 and 2, so ${M('f(x) = (x − 8)(x + 2)')}.</li>
        <li><b>Set each factor equal to 0.</b> If a product is 0, one of the factors must be 0.<br>${M('x − 8 = 0 → x = 8')}<br>${M('x + 2 = 0 → x = −2')}</li>
        <li><b>Write the points.</b> The x-intercepts are ${M('(8, 0)')} and ${M('(−2, 0)')}.</li>
      </ol>
      <p class="tip">Watch the signs: the factor (x + 2) gives x = −2, not 2. Each intercept has the <b>opposite</b> sign of the number in its factor.</p>`,
    make(r){
      const used=[]; return [0,1,2].map(()=>{const [r1,r2]=roots(r,used); used.push([r1,r2]); const I=info(r1,r2); const m=-r1,n=-r2;
        return {
        label:`x-intercepts of ${M(I.tri)}`,
        prompt:`Find the x-intercepts of ${M('f(x) = '+I.tri)}`,
        final:`f(x) = ${I.fac} → x-intercepts ${P(r1,0)} and ${P(r2,0)}`,
        steps:[
          {text:`Factor ${M(I.tri)}.`, small:`Find two numbers that multiply to ${N(I.c)} and add to ${N(I.b)}. Type a negative number for a minus sign.`, tpl:'f(x) = (x + [])(x + [])', ans:[m,n],
           check:v=>((near(v[0],m)&&near(v[1],n))||(near(v[0],n)&&near(v[1],m)))?{ok:true,msg:`Yes: f(x) = ${I.fac}.`}
             :near(v[0]*v[1],I.c)&&near(v[0]+v[1],-I.b)?{hint:`Those add to ${N(-I.b)}. Switch both signs to get ${N(I.b)}.`}
             :near(v[0]*v[1],I.c)?{hint:`${N(v[0])} × ${N(v[1])} = ${N(I.c)}, good, but they add to ${N(v[0]+v[1])}. You need ${N(I.b)}.`}
             :{hint:`You need two numbers that multiply to ${N(I.c)} and add to ${N(I.b)}.`},
           show:`${N(m)} × ${N(n)} = ${N(I.c)} and ${N(m)} + ${N(n)} = ${N(I.b)}, so f(x) = ${I.fac}.`},
          {text:'Set each factor equal to 0 and solve.', small:'Type a negative number for a minus sign.', tpl:`${BIN(m)} = 0 → x = []\n${BIN(n)} = 0 → x = []`, ans:[r1,r2],
           hint:v=>near(v[0],m)||near(v[1],n)?`Check the sign. To solve ${BIN(m)} = 0, ${m>0?'subtract':'add'} ${Math.abs(m)} on both sides.`:`Solve each one: what x makes the factor equal 0?`,
           ok:'Right. Each x-intercept has the opposite sign of the number in its factor.'},
          {text:'Write the x-intercepts as points.', small:'Points on the x-axis have y = 0.', tpl:'([], []) and ([], [])', ans:[r1,0,r2,0],
           check:v=>{const pts=[[v[0],v[1]],[v[2],v[3]]], ok=p=>near(p[1],0)&&(near(p[0],r1)||near(p[0],r2));
             if(ok(pts[0])&&ok(pts[1])&&!near(pts[0][0],pts[1][0])) return {ok:true,msg:`The graph crosses the x-axis at ${P(r1,0)} and ${P(r2,0)}.`};
             if(!near(pts[0][1],0)||!near(pts[1][1],0)) return {hint:'An x-intercept is on the x-axis, so its y-value is 0.'};
             return {hint:`Use the x-values from the last step: ${N(r1)} and ${N(r2)}.`}}}
        ]}});
    }
  },
  {
    name:'y-intercept and vertex',
    lesson:`<h2>Find the y-intercept, then the minimum or maximum</h2>
      <p>Example: ${M('f(x) = x² − 6x − 16 = (x − 8)(x + 2)')}. From the last question’s lesson, its x-intercepts are ${M('8')} and ${M('−2')}.</p>
      <p>The <b>y-intercept</b> is where the graph crosses the y-axis, so x = 0. The <b>vertex</b> is the parabola’s turning point: its lowest point (a minimum) or highest point (a maximum). A parabola is symmetric, so the vertex sits exactly halfway between the two x-intercepts.</p>
      <ol class="worked">
        <li><b>y-intercept:</b> plug in x = 0. ${M('f(0) = 0² − 6(0) − 16 = −16')}, so the y-intercept is ${M('(0, −16)')}. In standard form it’s always the constant term.</li>
        <li><b>x of the vertex:</b> average the x-intercepts. ${M('(8 + (−2)) ÷ 2 = 3')}</li>
        <li><b>y of the vertex:</b> plug x = 3 into the function. ${M('f(3) = (3 − 8)(3 + 2) = (−5)(5) = −25')}</li>
        <li><b>Minimum or maximum?</b> The x² term is positive, so the parabola opens up and this point is a <b>minimum</b>: ${M('(3, −25)')}.</li>
      </ol>
      <p class="tip">Plugging into the factored form is often easier than the standard form, and you get the same answer.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const [r1,r2]=roots(r,used); used.push([r1,r2]); const I=info(r1,r2);
        return {
        label:`Vertex of ${M(I.tri)}`,
        prompt:`${M('f(x) = '+I.tri+' = '+I.fac)}. Its x-intercepts are ${M(N(r1))} and ${M(N(r2))}. Find the y-intercept and the vertex.`,
        final:`y-intercept ${P(0,I.c)} · vertex ${P(I.h,I.k)}, a minimum`,
        steps:[
          {text:'Find the y-intercept by plugging in x = 0.', tpl:'f(0) = []', ans:[I.c],
           hint:v=>near(v[0],0)?'f(0) is the y-value when x = 0. It isn’t always 0.':near(v[0],-I.c)?`Check the sign. ${N(-r1)} × ${N(-r2)} = ${N(I.c)}.`:`Plug in 0: 0² ${T(I.b,'(0)')} ${T(I.c)}. Only the constant term is left.`,
           ok:`The y-intercept is ${P(0,I.c)}. It’s the constant term.`},
          {text:'Find the x-value of the vertex. It’s halfway between the x-intercepts.', small:`Average them: (${N(r1)} + ${N(r2)}) ÷ 2`, tpl:'x = []', ans:[I.h],
           hint:v=>near(v[0],(r2-r1)/2)?`That’s half the distance between them. Add the two x-intercepts, then divide by 2.`:near(v[0],r1+r2)?'Now divide by 2.':`Add ${N(r1)} + ${r2<0?'('+N(r2)+')':N(r2)}, then divide by 2.`,
           ok:`The vertex is on the line x = ${N(I.h)}, halfway between ${N(r1)} and ${N(r2)}.`},
          {text:`Find the y-value of the vertex by plugging x = ${N(I.h)} into the function.`, small:`Use the factored form: f(${N(I.h)}) = (${N(I.h)} ${T(-r1)})(${N(I.h)} ${T(-r2)})`, tpl:`f(${N(I.h)}) = []`, ans:[I.k],
           hint:v=>near(v[0],-I.k)?`Check the sign. (${N(I.h-r1)})(${N(I.h-r2)}) is a positive times a negative.`:`Work out each factor first: ${N(I.h)} ${T(-r1)} = ${N(I.h-r1)} and ${N(I.h)} ${T(-r2)} = ${N(I.h-r2)}. Then multiply.`,
           ok:`f(${N(I.h)}) = (${N(I.h-r1)})(${N(I.h-r2)}) = ${N(I.k)}, so the vertex is ${P(I.h,I.k)}.`},
          {type:'choice', text:`Is the vertex ${M(P(I.h,I.k))} a minimum or a maximum?`, correct:0, options:[
            {t:'A minimum. The x² term is positive, so the parabola opens up.', why:'Right. A parabola that opens up has a lowest point, its minimum.'},
            {t:'A maximum. The x² term is positive, so the parabola opens down.', why:'A positive x² term makes the parabola open up, like a cup. Its turning point is the lowest point.'},
            {t:'A maximum, because it’s the vertex.', why:'Every parabola has a vertex. Whether it’s a minimum or maximum depends on which way it opens.'}]}
        ]}});
    }
  },
  {
    name:'Sketch the graph',
    lesson:`<h2>Four points are enough to sketch the parabola</h2>
      <p>Plot both x-intercepts, the y-intercept and the minimum. Then draw a smooth U-shape through them.</p>
      <p class="tip"><b>Get out a separate sheet of paper.</b> Work out each point there, showing your factoring and your math. Don’t do it in your head.</p>
      <ol class="worked">
        <li>Find the x-intercepts by factoring.</li>
        <li>Find the y-intercept by plugging in x = 0.</li>
        <li>Find the minimum halfway between the x-intercepts, then plug in that x.</li>
        <li>Plot all four points. The graph draws the curve once your points are right.</li>
      </ol>
      <p class="tip">On the graph, tap a spot to fill in the highlighted point, or type the numbers in the boxes.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const [r1,r2]=roots(r,used); used.push([r1,r2]); const I=info(r1,r2);
        const f=x=>(x-r1)*(x-r2);
        return {
        label:`Sketch ${M(I.tri)}`,
        prompt:`Sketch ${M('f(x) = '+I.tri)}`,
        final:`x-intercepts ${P(r1,0)} and ${P(r2,0)} · y-intercept ${P(0,I.c)} · minimum ${P(I.h,I.k)}`,
        steps:[
          {type:'plot', f, view:view(I),
           text:'Plot the four key points. Work out your solution on a separate sheet of paper first. Don’t do it in your head.', small:`Start by factoring: ${M('f(x) = '+I.tri)} = (x + ?)(x + ?).`,
           rows:[
             {label:'x-intercept', group:'x', want:[r1,0], hint:p=>!near(p[1],0)?'An x-intercept is on the x-axis, so y = 0.':`Factor ${I.tri} and set each factor to 0. Watch the signs.`},
             {label:'x-intercept', group:'x', want:[r2,0], hint:p=>!near(p[1],0)?'An x-intercept is on the x-axis, so y = 0.':`Factor ${I.tri} and set each factor to 0. Watch the signs.`},
             {label:'y-intercept', want:[0,I.c], hint:p=>!near(p[0],0)?'A y-intercept is on the y-axis, so x = 0.':'Plug in x = 0. The y-intercept is the constant term.'},
             {label:'Minimum', want:[I.h,I.k], hint:p=>!near(p[0],I.h)?'The minimum is halfway between the two x-intercepts. Average them.':`Plug x = ${N(I.h)} into the function to get its y-value.`}],
           ok:'All four points are right. Here’s the parabola through them.',
           show:`x-intercepts ${P(r1,0)} and ${P(r2,0)}, y-intercept ${P(0,I.c)}, minimum ${P(I.h,I.k)}.`},
          {type:'choice', text:'How could you know where the minimum is without graphing?', correct:1, options:[
            {t:'It’s always at the y-intercept.', why:`The y-intercept is ${P(0,I.c)}, but the minimum is ${P(I.h,I.k)}. They’re different points.`},
            {t:'It’s halfway between the x-intercepts, because a parabola is symmetric.', why:`Right. The parabola is a mirror image on each side, so its lowest point is at the average of ${N(r1)} and ${N(r2)}, which is ${N(I.h)}.`},
            {t:'It’s where x = 0.', why:'x = 0 gives the y-intercept, not the minimum.'},
            {t:'You have to graph it and look for the lowest point.', why:'You can find it exactly with algebra: average the x-intercepts, then plug in.'}]}
        ]}});
    }
  }]
};
return APP;
})();
