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
  heading:'Find the intercepts and the vertex, then sketch the parabola',
  parts:[
  {
    name:'x-intercepts',
    lesson:`<h2>Finding x-intercepts</h2>
      <p>A <b>parabola</b> is the U-shaped graph of a quadratic function. An <b>x-intercept</b> is a point where the graph crosses the x-axis. At an x-intercept, y = 0.</p>
      <p>Find the x-intercepts of ${M('f(x) = x² − 6x − 16')}.</p>
      <ol class="worked">
        <li><b>Write it in factored form.</b> −8 and 2 multiply to −16 and add to −6, so ${M('f(x) = (x − 8)(x + 2)')}</li>
        <li><b>Set each factor equal to 0.</b> If two factors multiply to 0, one of them must equal 0. This is the <b>zero product property</b>.<br>${M('x − 8 = 0 → x = 8')}<br>${M('x + 2 = 0 → x = −2')}</li>
        <li><b>Write the x-intercepts as points.</b> ${M('(8, 0)')} and ${M('(−2, 0)')}</li>
      </ol>
      <p class="tip">Check the signs. The factor (x + 2) gives x = −2, not 2.</p>`,
    make(r){
      const used=[]; return [0,1,2].map(()=>{const [r1,r2]=roots(r,used); used.push([r1,r2]); const I=info(r1,r2); const m=-r1,n=-r2;
        return {
        label:`x-intercepts of ${M(I.tri)}`,
        prompt:`Find the x-intercepts of ${M('f(x) = '+I.tri)}`,
        final:`f(x) = ${I.fac} → x-intercepts ${P(r1,0)} and ${P(r2,0)}`,
        steps:[
          {text:`<b>Factored form</b> shows a polynomial as a product of its factors. Write ${M(I.tri)} in factored form.`, sum:'Write the function in factored form.', small:`Find two numbers that multiply to ${N(I.c)} and add to ${N(I.b)}. For subtraction, type a negative number, like -3.`, tpl:'f(x) = (x + [])(x + [])', ans:[m,n],
           check:v=>((near(v[0],m)&&near(v[1],n))||(near(v[0],n)&&near(v[1],m)))?{ok:true,msg:`Yes. f(x) = ${I.fac}`}
             :near(v[0]*v[1],I.c)&&near(v[0]+v[1],-I.b)?{hint:`Those add up to ${N(-I.b)}. Change both signs to get ${N(I.b)}.`}
             :near(v[0]*v[1],I.c)?{hint:`Those multiply to ${N(I.c)}, but they add up to ${N(v[0]+v[1])}. They need to add up to ${N(I.b)}.`}
             :{hint:`You need two numbers that multiply to ${N(I.c)} and add to ${N(I.b)}.`},
           show:`${N(m)} × ${n<0?'('+N(n)+')':N(n)} = ${N(I.c)} and ${N(m)} + ${n<0?'('+N(n)+')':N(n)} = ${N(I.b)}, so f(x) = ${I.fac}`},
          {text:'At an x-intercept, y = 0. If two factors multiply to 0, one of them must equal 0. Set each factor equal to 0 and solve for x.', sum:'Set each factor equal to 0 and solve.', how:'Each solution has the opposite sign of the number in its factor.', tpl:`${BIN(m)} = 0 → x = []\n${BIN(n)} = 0 → x = []`, ans:[r1,r2],
           hint:v=>near(v[0],m)||near(v[1],n)?`Check the sign. To solve ${BIN(m)} = 0, ${m>0?'subtract':'add'} ${Math.abs(m)} on both sides.`:`What value of x makes each factor equal 0?`,
           ok:'Right. These are the x-values of the x-intercepts.'},
          {text:'An <b>x-intercept</b> is a point where the graph crosses the x-axis. Its y-coordinate is always 0. Write the x-intercepts as points (x, y).', sum:'Write the x-intercepts as points.', tpl:'([], []) and ([], [])', ans:[r1,0,r2,0],
           check:v=>{const pts=[[v[0],v[1]],[v[2],v[3]]], ok=p=>near(p[1],0)&&(near(p[0],r1)||near(p[0],r2));
             if(ok(pts[0])&&ok(pts[1])&&!near(pts[0][0],pts[1][0])) return {ok:true,msg:`The graph crosses the x-axis at ${P(r1,0)} and ${P(r2,0)}.`};
             if(!near(pts[0][1],0)||!near(pts[1][1],0)) return {hint:'An x-intercept is on the x-axis, so its y-coordinate is 0.'};
             return {hint:`Use the x-values from the last step: ${N(r1)} and ${N(r2)}.`}}}
        ]}});
    }
  },
  {
    name:'y-intercept and vertex',
    lesson:`<h2>Finding the y-intercept and the vertex</h2>
      <p>The <b>y-intercept</b> is the point where the graph crosses the y-axis. At the y-intercept, x = 0.</p>
      <p>The <b>vertex</b> is the highest or lowest point on a parabola. The lowest point is called the <b>minimum</b>. The highest point is called the <b>maximum</b>. The vertex is halfway between the x-intercepts.</p>
      <p>Example: ${M('f(x) = x² − 6x − 16 = (x − 8)(x + 2)')} has x-intercepts at x = 8 and x = −2.</p>
      <ol class="worked">
        <li><b>y-intercept:</b> substitute 0 for x. ${M('f(0) = 0² − 6(0) − 16 = −16')}, so the y-intercept is ${M('(0, −16)')}.</li>
        <li><b>x-coordinate of the vertex:</b> find the average of the x-intercepts. ${M('(8 + (−2)) ÷ 2 = 3')}</li>
        <li><b>y-coordinate of the vertex:</b> substitute 3 for x. ${M('f(3) = (3 − 8)(3 + 2) = (−5)(5) = −25')}</li>
        <li><b>Minimum or maximum?</b> The x² term is positive, so the parabola opens up. The vertex is a <b>minimum</b>: ${M('(3, −25)')}.</li>
      </ol>
      <p class="tip">To <b>substitute</b> means to replace a variable with a number.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const [r1,r2]=roots(r,used); used.push([r1,r2]); const I=info(r1,r2);
        return {
        label:`Vertex of ${M(I.tri)}`,
        prompt:`${M('f(x) = '+I.tri+' = '+I.fac)}. Its x-intercepts are ${M(N(r1))} and ${M(N(r2))}. Find the y-intercept and the vertex.`,
        final:`y-intercept ${P(0,I.c)} · vertex ${P(I.h,I.k)}, a minimum`,
        steps:[
          {text:'The <b>y-intercept</b> is the point where the graph crosses the y-axis, where x = 0. Substitute 0 for x to find it.', sum:'Find the y-intercept.', tpl:'f(0) = []', ans:[I.c],
           hint:v=>near(v[0],0)?'f(0) means the y-value when x = 0. It isn’t always 0.':near(v[0],-I.c)?`Check the sign. ${N(-r1)} × ${N(-r2)} = ${N(I.c)}.`:`Substitute 0 for x: 0² ${T(I.b,'(0)')} ${T(I.c)}. Only the constant is left.`,
           ok:`The y-intercept is ${P(0,I.c)}. The y-coordinate is the same as the constant.`},
          {text:`The <b>vertex</b> is the highest or lowest point on a parabola. It is halfway between the x-intercepts. Find the average of ${N(r1)} and ${N(r2)} to get its x-coordinate.`, sum:'Find the x-coordinate of the vertex.', small:'Average: add the two numbers, then divide by 2.', tpl:'x = []', ans:[I.h],
           hint:v=>near(v[0],(r2-r1)/2)?`For the average, <b>add</b> the two x-intercepts, then divide by 2.`:near(v[0],r1+r2)?'Now divide by 2.':`Add ${N(r1)} + ${r2<0?'('+N(r2)+')':N(r2)}, then divide by 2.`,
           ok:`The x-coordinate of the vertex is ${N(I.h)}.`},
          {text:`Substitute ${N(I.h)} for x to find the y-coordinate of the vertex.`, sum:'Find the y-coordinate of the vertex.', small:`f(${N(I.h)}) = (${N(I.h)} ${T(-r1)})(${N(I.h)} ${T(-r2)})`, tpl:`f(${N(I.h)}) = []`, ans:[I.k],
           hint:v=>near(v[0],-I.k)?`Check the sign. (${N(I.h-r1)})(${N(I.h-r2)}): a positive times a negative is negative.`:`Simplify each factor first: ${N(I.h)} ${T(-r1)} = ${N(I.h-r1)} and ${N(I.h)} ${T(-r2)} = ${N(I.h-r2)}. Then multiply.`,
           ok:`f(${N(I.h)}) = (${N(I.h-r1)})(${N(I.h-r2)}) = ${N(I.k)}, so the vertex is ${P(I.h,I.k)}.`},
          {type:'choice', text:`The <b>minimum</b> is the lowest point on a graph. The <b>maximum</b> is the highest point. Which one is the vertex ${M(P(I.h,I.k))}?`, sum:'Decide if the vertex is a minimum or a maximum.', correct:0, options:[
            {t:'A minimum. The x² term is positive, so the parabola opens up.', why:'Right. When a parabola opens up, the vertex is the lowest point.'},
            {t:'A maximum. The x² term is positive, so the parabola opens down.', why:'When the x² term is positive, the parabola opens up. The vertex is the lowest point.'},
            {t:'A maximum, because it’s the vertex.', why:'The vertex can be a minimum or a maximum. It depends on whether the parabola opens up or down.'}]}
        ]}});
    }
  },
  {
    name:'Sketch the graph',
    lesson:`<h2>Sketching a parabola</h2>
      <p>To sketch a <b>parabola</b>, plot four key points: both x-intercepts, the y-intercept and the vertex. Then draw a smooth curve through them.</p>
      ${plotSVG({f:x=>(x-1)*(x-5),view:{xmin:-2,xmax:7,ymin:-6,ymax:8,ystep:1,ylab:2,xlab:1}},[['1','0'],['5','0'],['0','5'],['3','-4']],true).replace('<svg','<svg style="max-width:320px;width:100%;height:auto;background:var(--paper);border:1px solid var(--rule);border-radius:8px"').replace(/^/,'<div class="plot" style="max-width:320px">')}</div>
      <p>This is ${M('f(x) = x² − 6x + 5')}.</p>
      <ol class="worked">
        <li><b>x-intercepts</b> (where y = 0): factor. ${M('(x − 1)(x − 5)')}, so ${M('(1, 0)')} and ${M('(5, 0)')}</li>
        <li><b>y-intercept</b> (where x = 0): substitute 0 for x. ${M('(0, 5)')}</li>
        <li><b>Vertex</b> (the lowest point, or minimum): halfway between the x-intercepts, x = 3. Then ${M('f(3) = (2)(−2) = −4')}, so ${M('(3, −4)')}</li>
      </ol>
      <p class="tip">Work out all four points on paper before you plot them.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const [r1,r2]=roots(r,used); used.push([r1,r2]); const I=info(r1,r2);
        const f=x=>(x-r1)*(x-r2);
        return {
        label:`Sketch ${M(I.tri)}`,
        prompt:`Sketch ${M('f(x) = '+I.tri)}`,
        final:`x-intercepts ${P(r1,0)} and ${P(r2,0)} · y-intercept ${P(0,I.c)} · minimum ${P(I.h,I.k)}`,
        steps:[
          {type:'plot', f, view:view(I),
           text:'Find the x-intercepts, the y-intercept and the vertex on paper. Then plot all four points.', sum:'Plot the four key points.', small:'Start by writing the function in factored form.', how:`<b>x-intercepts:</b> ${I.tri} = ${I.fac}, so x = ${N(r1)} and x = ${N(r2)}.<br><b>y-intercept:</b> f(0) = ${N(I.c)}.<br><b>Vertex:</b> (${N(r1)} + ${r2<0?'('+N(r2)+')':N(r2)}) ÷ 2 = ${N(I.h)}, and f(${N(I.h)}) = (${N(I.h-r1)})(${N(I.h-r2)}) = ${N(I.k)}.`,
           rows:[
             {label:'x-intercept', group:'x', want:[r1,0], hint:p=>!near(p[1],0)?'An x-intercept is on the x-axis, so y = 0.':`Factor ${I.tri}, then set each factor equal to 0. Check the signs.`},
             {label:'x-intercept', group:'x', want:[r2,0], hint:p=>!near(p[1],0)?'An x-intercept is on the x-axis, so y = 0.':`Factor ${I.tri}, then set each factor equal to 0. Check the signs.`},
             {label:'y-intercept', want:[0,I.c], hint:p=>!near(p[0],0)?'A y-intercept is on the y-axis, so x = 0.':'Substitute 0 for x. The y-coordinate is the same as the constant.'},
             {label:'Vertex (minimum)', want:[I.h,I.k], hint:p=>!near(p[0],I.h)?'The vertex is halfway between the x-intercepts. Find their average.':`Substitute ${N(I.h)} for x to find the y-coordinate of the vertex.`}],
           ok:'All four points are correct. Here is the parabola.',
           show:`x-intercepts ${P(r1,0)} and ${P(r2,0)}, y-intercept ${P(0,I.c)}, vertex ${P(I.h,I.k)}.`},
          {type:'choice', text:'How can you find the x-coordinate of the vertex without graphing?', sum:'Explain how to find the vertex.', correct:1, options:[
            {t:'It’s always the same as the y-intercept.', why:`The y-intercept is ${P(0,I.c)}, but the vertex is ${P(I.h,I.k)}. They are different points.`},
            {t:'It’s halfway between the x-intercepts, because a parabola is symmetric (both sides match).', why:`Right. The average of ${N(r1)} and ${N(r2)} is ${N(I.h)}.`},
            {t:'It’s where x = 0.', why:'The point where x = 0 is the y-intercept, not the vertex.'},
            {t:'You can’t. You have to look at the graph.', why:'You can find it with algebra. Find the average of the x-intercepts.'}]}
        ]}});
    }
  }]
};
return APP;
})();
