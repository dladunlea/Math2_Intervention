/* Section 1: lessons and problems */
SECTIONS[1]=(()=>{
/* static box for lessons: labels [top0,top1,side0,side1], cells [c00,c01,c10,c11], mid = indexes of cells to highlight */
function SB(lab,cells,mid=[1,2]){
  const c=(v,k)=>`<div class="cell${mid.includes(k)?' mid':''}">${v}</div>`, l=v=>`<div class="lab">${v}</div>`;
  return `<div class="boxwrap"><div class="box"><div></div>${l(lab[0])}${l(lab[1])}${l(lab[2])}${c(cells[0],0)}${c(cells[1],1)}${l(lab[3])}${c(cells[2],2)}${c(cells[3],3)}</div></div>`;
}
const SG=n=>n<0?'−'+Math.abs(n):'+'+n;
function squareBox(sb,b){return {type:'box', consistent:false,
  text:'The terms outside the box are the <b>dimensions</b> (length and width) of the rectangles. Multiply length × width to find the <b>area</b> of each one.',
  sum:'Find the area of each rectangle.',
  small:'Use the - key for a negative, like -5x.',
  given:{c00:'x²',top0:'x',top1:SG(sb),side0:'x',side1:SG(sb)},
  want:{c01:{c:sb,d:1},c10:{c:sb,d:1},c11:{c:b*b,d:0}},
  mid:['c01','c10'],
  hint:(t,bad)=>bad.includes('c11')&&t.c11&&near(t.c11.c,-b*b)?`Bottom-right area: (${N(sb)})(${N(sb)}). A negative times a negative is positive.`
    :bad.includes('c11')&&t.c11&&near(Math.abs(t.c11.c),2*b)?`Bottom-right area: multiply ${N(sb)} by itself, not by 2.`
    :(bad.includes('c01')||bad.includes('c10'))&&t.c01&&near(t.c01.c,-sb)?`Check the sign: x × (${N(sb)}) = ${fmtTerm(sb,1)}.`:'Area = length × width. Multiply the term on top by the term on the side.',
  ok:`The highlighted areas, ${fmtTerm(sb,1)} and ${fmtTerm(sb,1)}, are like terms.`,
  show:`x · x = x². x · (${N(sb)}) = ${fmtTerm(sb,1)}, two times. (${N(sb)})(${N(sb)}) = ${b*b}.`}}

const APP={
  title:'Special Products',
  unit:STUDY.unit,
  heading:'Factor a difference of squares and expand a perfect square',
  parts:[
  {
    name:'Difference of squares',
    lesson:`<h2>Factoring a difference of squares</h2>
      <p>A <b>perfect square</b> is a number or term multiplied by itself, like x² or 36. A <b>difference</b> is the answer to a subtraction problem. So ${M('x² − 36')} is a <b>difference of squares</b>.</p>
      <p><b>Factors</b> are what you multiply to get a product. To <b>factor</b> a polynomial, write it as a product of its factors.</p>
      <div class="rule">x² − b² = (x − b)(x + b)</div>
      <p>Think of ${M('x² − 36')} as the area of a large rectangle. Its factors are the dimensions (length and width).</p>
      ${SB(['x','+6','x','−6'],['x²','6x','−6x','−36'])}
      <ol class="worked">
        <li><b>Find the square root of 36.</b> ${M('6 × 6 = 36')}, so the square root is 6.</li>
        <li><b>Find the highlighted areas.</b> There is no x term in ${M('x² − 36')}, so these areas add up to 0: ${M('6x + (−6x) = 0')}</li>
        <li><b>Write the factored form.</b> The dimensions are the factors: ${M('x² − 36 = (x − 6)(x + 6)')}</li>
      </ol>
      <p class="tip">This pattern only works for a <b>difference</b> (subtraction). You can’t factor x² + 36 this way.</p>`,
    make(r){
      return r.deal([3,4,5,7,8,9,10,11,12,13],3).map(b=>{const sq=b*b;return {
        label:`Factor ${M('x² − '+sq)}`,
        prompt:`Factor ${M('x² − '+sq)}`,
        final:`x² − ${sq} = (x − ${b})(x + ${b})`,
        steps:[
          {text:`The <b>square root</b> of a number is what you multiply by itself to get that number. What is the square root of ${M(sq)}?`, sum:`Find the square root of ${sq}.`, tpl:`[]² = ${sq}`, ans:[b],
           check:n=>near(Math.abs(n[0]),b)?{ok:true,msg:`Yes. ${b} × ${b} = ${sq}.`}:{hint:near(n[0]*2,sq)?`That’s half of ${sq}. The square root is the number you multiply by <b>itself</b>.`:`What number times itself equals ${sq}? Perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.`},
           show:`${b} × ${b} = ${sq}, so the square root is ${b}.`},
          {type:'box', consistent:true,
           text:`The box shows ${M('x² − '+sq)} as the area of a large rectangle. There is no x term, so the two highlighted areas must add up to 0. Fill in the highlighted areas and the missing dimensions.`,
           sum:'Find the missing areas and dimensions.', small:`Use ${b} and -${b}. Type the x in the areas, like ${b}x.`,
           given:{c00:'x²',c11:'−'+sq,top0:'x',side0:'x'},
           want:{c01:{c:b,d:1},c10:{c:-b,d:1},top1:{c:b,d:0},side1:{c:-b,d:0}},
           groups:[['c01','c10'],['top1','side1']], mid:['c01','c10'],
           hint:(t,bad)=>(bad.includes('c01')||bad.includes('c10'))?`The highlighted areas are opposites, so they add up to 0: ${b}x and −${b}x.`:`The missing dimensions multiply to −${sq}. One is ${b} and the other is −${b}.`,
           ok:`${b}x + (−${b}x) = 0, so there is no x term.`,
           show:`The highlighted areas are ${b}x and −${b}x. They add up to 0. The missing dimensions are ${b} and −${b}.`},
          {text:'The numbers outside the box are the dimensions of the larger rectangle. They are called <b>factors</b>. Write the polynomial in <b>factored form</b>.', sum:'Write the polynomial in factored form.', showPrev:true, tpl:`x² − ${sq} = (x − [])(x + [])`, ans:[b,b],
           hint:n=>(near(n[0],b)||near(n[1],b))?`Use the same number in both factors: ${b}.`:`Use the number outside the box, ${b}.`,
           ok:'Right. One factor has subtraction and the other has addition.', show:`The dimensions are x − ${b} and x + ${b}, so those are the factors.`}
        ]}});
    }
  },
  {
    name:'Perfect squares',
    lesson:`<h2>Squaring a binomial</h2>
      <p>A <b>binomial</b> is a polynomial with two terms, like ${M('x − 4')}. To <b>square</b> it, multiply it by itself: ${M('(x − 4)² = (x − 4)(x − 4)')}</p>
      <p>To <b>expand</b>, multiply the factors and write the answer without parentheses. Use the factors as the dimensions of a large rectangle:</p>
      ${SB(['x','−4','x','−4'],['x²','−4x','−4x','16'])}
      <ol class="worked">
        <li><b>Find each area.</b> Area = length × width: ${M('x², −4x, −4x, 16')}</li>
        <li><b>Combine like terms.</b> They have the same variable and the same exponent. ${M('−4x + (−4x) = −8x')}</li>
        <li><b>Write it in standard form,</b> with the largest exponent first. ${M('(x − 4)² = x² − 8x + 16')}</li>
      </ol>
      <p class="tip">The answer is a <b>trinomial</b>, a polynomial with three terms. The last term is always positive because it’s a number times itself.</p>`,
    make(r){
      const bs=r.deal([2,3,4,5,6,7,8,9],3), sg=[-1,1,-1];
      return bs.map((b,k)=>{const s=sg[k], sb=s*b, sym=s<0?'−':'+';return {
        label:`Expand ${M(`(x ${sym} ${b})²`)}`,
        prompt:`Expand ${M(`(x ${sym} ${b})²`)}`,
        final:`(x ${sym} ${b})² = x² ${T(2*sb,'x')} ${T(b*b)}`,
        steps:[
          {type:'choice', text:`To <b>square</b> something, multiply it by itself. Which one is equal to ${M(`(x ${sym} ${b})²`)}?`, sum:'Write the square as a product.', correct:0, options:[
            {t:M(`(x ${sym} ${b})(x ${sym} ${b})`), why:'Yes. The whole binomial is multiplied by itself, so both dimensions are the same.'},
            {t:M(`x² ${sym} ${b}²`), why:'You have to multiply the whole binomial by itself, not square each term.'},
            {t:M(`2(x ${sym} ${b})`), why:'Squaring means multiplying by itself, not by 2.'}]},
          squareBox(sb,b),
          combineStep({pre:`(x ${sym} ${b})²`,p1:sb,p2:sb,c:b*b})
        ]}});
    }
  },
  {
    name:'Spot the mistake',
    lesson:`<h2>A common mistake: squaring each term</h2>
      <p>Many students write ${M('(x + 5)² = x² + 25')}. But squaring means multiplying the whole binomial by itself: ${M('(x + 5)(x + 5)')}</p>
      ${SB(['x','+5','x','+5'],['x²','5x','5x','25'])}
      <p>The student found the areas x² and 25 but missed the two highlighted areas. Those are like terms: ${M('5x + 5x = 10x')}. The correct answer is ${M('(x + 5)² = x² + 10x + 25')}.</p>
      <p class="tip">To check, substitute a number for x. If x = 1, then (1 + 5)² = 36, but 1² + 25 = 26. They are not equal.</p>`,
    make(r){
      return [r.int(3,9),r.int(3,9)].map((k,j)=>{const s=j===0?1:-1, sk=s*k, sym=s<0?'−':'+', wrong=`(x ${sym} ${k})² = x² + ${k*k}`;return {
        label:`What’s wrong with ${M(wrong)}?`,
        prompt:`A student wrote ${M(wrong)}. What did they miss?`,
        final:`(x ${sym} ${k})² = x² ${T(2*sk,'x')} ${T(k*k)}`,
        steps:[
          squareBox(sk,k),
          combineStep({pre:`(x ${sym} ${k})²`,p1:sk,p2:sk,c:k*k,ok:'That’s the correct polynomial in standard form.'}),
          {type:'choice', text:'Compare your polynomial with the student’s answer. Which term did the student miss?', sum:'Find the missing term.', correct:1, options:[
            {t:`The ${M('x²')} term`, why:'The student has x². Look for a term that isn’t in their answer.'},
            {t:`The middle term, ${M(fmtTerm(2*sk,1))}`, why:`Right. The student missed the two highlighted areas. ${fmtTerm(sk,1)} + ${sk<0?'('+fmtTerm(sk,1)+')':fmtTerm(sk,1)} = ${fmtTerm(2*sk,1)}.`},
            {t:`The constant should be ${M(String(2*k))}`, why:`The constant is correct: ${k} × ${k} = ${k*k}. Look for a term that isn’t in their answer.`}]}
        ]}});
    }
  }]
};
return APP;
})();
