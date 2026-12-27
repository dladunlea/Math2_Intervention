/* Section 1: lessons and problems */
SECTIONS[1]=(()=>{
/* static box for lessons: labels [top0,top1,side0,side1], cells [c00,c01,c10,c11], mid = indexes of cells to highlight */
function SB(lab,cells,mid=[1,2]){
  const c=(v,k)=>`<div class="cell${mid.includes(k)?' mid':''}">${v}</div>`, l=v=>`<div class="lab">${v}</div>`;
  return `<div class="boxwrap"><div class="box"><div></div>${l(lab[0])}${l(lab[1])}${l(lab[2])}${c(cells[0],0)}${c(cells[1],1)}${l(lab[3])}${c(cells[2],2)}${c(cells[3],3)}</div></div>`;
}
const SG=n=>n<0?'−'+Math.abs(n):'+'+n;
function squareBox(sb,b){return {type:'box', consistent:false,
  text:'Fill in the box. Each inside box is its top label × its side label.',
  small:'Type x² as x^2 or use the x² button.',
  given:{top0:'x',top1:SG(sb),side0:'x',side1:SG(sb)},
  want:{c00:{c:1,d:2},c01:{c:sb,d:1},c10:{c:sb,d:1},c11:{c:b*b,d:0}},
  mid:['c01','c10'],
  hint:(t,bad)=>bad.includes('c11')&&t.c11&&near(t.c11.c,-b*b)?`Bottom right: (${N(sb)})(${N(sb)}). A negative times a negative is positive.`
    :bad.includes('c11')&&t.c11&&near(Math.abs(t.c11.c),2*b)?`Bottom right is ${N(sb)} × ${N(sb)}, not × 2.`
    :(bad.includes('c01')||bad.includes('c10'))&&t.c01&&near(t.c01.c,-sb)?`Check the sign: x × (${N(sb)}) = ${fmtTerm(sb,1)}.`
    :bad.includes('c00')?'Top left is x × x.':'',
  ok:`The two highlighted boxes are the middle terms: ${fmtTerm(sb,1)} and ${fmtTerm(sb,1)}.`,
  show:`x·x = x², x·(${N(sb)}) = ${fmtTerm(sb,1)} twice, and (${N(sb)})(${N(sb)}) = ${b*b}.`}}

const APP={
  title:'Special Products',
  unit:STUDY.unit,
  heading:'Factor a difference of squares and expand a perfect square',
  intro:'Each question starts with a short lesson, then walks you through the problem one step at a time using a box (area model). A wrong answer gets you a hint. Each version has different numbers.',
  parts:[
  {
    name:'Difference of squares',
    lesson:`<h2>A difference of two squares factors into a pair of opposites</h2>
      <p>When something squared is subtracted from something else squared, it always factors the same way:</p>
      <div class="rule">x² − b² = (x − b)(x + b)</div>
      <p>The box shows why. Put x² and −36 in opposite corners. Since ${M('x² − 36')} has <b>no x term</b>, the other two corners must cancel out:</p>
      ${SB(['x','+6','x','−6'],['x²','6x','−6x','−36'])}
      <ol class="worked">
        <li><b>The middle boxes cancel.</b> ${M('6x + (−6x) = 0x')}, so there’s no x term left.</li>
        <li><b>Read the factors off the outside.</b> ${M('x² − 36 = (x − 6)(x + 6)')}</li>
      </ol>
      <p class="tip">This only works for a <b>difference</b> (subtraction). x² + 36 does not factor this way.</p>`,
    make(r){
      return r.deal([3,4,5,6,7,9,10,11,12],3).map(b=>{const sq=b*b;return {
        label:`Factor ${M('x² − '+sq)}`,
        prompt:`Factor ${M('x² − '+sq)}`,
        final:`x² − ${sq} = (x − ${b})(x + ${b})`,
        steps:[
          {text:`What number times itself makes ${M(sq)}?`, tpl:`[]² = ${sq}`, ans:[b],
           check:n=>near(Math.abs(n[0]),b)?{ok:true,msg:`Yes: ${b} × ${b} = ${sq}.`}:{hint:near(n[0]*2,sq)?`That’s half of ${sq}. You need a number that times <b>itself</b> makes ${sq}.`:`Try squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144…`},
           show:`${b} × ${b} = ${sq}, so the number is ${b}.`},
          {type:'box', consistent:true,
           text:`Fill in the box. x² and −${sq} are in opposite corners. The other two corners must add up to 0x, because ${M('x² − '+sq)} has no x term.`,
           small:`Then fill in the outside labels. Use ${b} from step 1, with one positive and one negative.`,
           given:{c00:'x²',c11:'−'+sq,top0:'x',side0:'x'},
           want:{c01:{c:b,d:1},c10:{c:-b,d:1},top1:{c:b,d:0},side1:{c:-b,d:0}},
           groups:[['c01','c10'],['top1','side1']], mid:['c01','c10'],
           hint:(t,bad)=>(bad.includes('c01')||bad.includes('c10'))?`The two corners need to cancel, like ${b}x and −${b}x.`:`The outside labels multiply to −${sq}: one is ${b} and one is −${b}.`,
           ok:`${b}x + (−${b}x) = 0x. The middle terms cancel, which is why ${M('x² − '+sq)} has no x term.`,
           show:`The corners are ${b}x and −${b}x, which cancel. The outside labels are +${b} and −${b}.`},
          {text:'Read the factors off the outside of the box.', tpl:'(x − [])(x + [])', ans:[b,b],
           hint:n=>(near(n[0],b)||near(n[1],b))?`Both blanks get the same number, ${b}.`:`Use the number on the outside of the box, ${b}.`,
           ok:'Right. One factor subtracts and one adds.'}
        ]}});
    }
  },
  {
    name:'Perfect squares',
    lesson:`<h2>Squaring a binomial gives three terms, not two</h2>
      <p>Squaring means multiplying the whole binomial by itself. Put the same binomial on the top and the side of the box:</p>
      ${SB(['x','−4','x','−4'],['x²','−4x','−4x','16'])}
      <ol class="worked">
        <li><b>Fill each box.</b> Top label × side label: ${M('x² , −4x , −4x , 16')}</li>
        <li><b>Combine the two middle boxes.</b> ${M('−4x + (−4x) = −8x')}</li>
        <li><b>Write it out.</b> ${M('(x − 4)² = x² − 8x + 16')}</li>
      </ol>
      <p class="tip">The two highlighted boxes are always the same, so the middle term is 2 times x times the number. The last term is the number squared, and it’s always positive.</p>`,
    make(r){
      const bs=r.deal([2,3,4,5,6,7,8,9],3), sg=[-1,1,-1];
      return bs.map((b,k)=>{const s=sg[k], sb=s*b, sym=s<0?'−':'+';return {
        label:`Expand ${M(`(x ${sym} ${b})²`)}`,
        prompt:`Expand ${M(`(x ${sym} ${b})²`)}`,
        final:`(x ${sym} ${b})² = x² ${T(2*sb,'x')} ${T(b*b)}`,
        steps:[
          {type:'choice', text:`What does ${M(`(x ${sym} ${b})²`)} mean?`, correct:0, options:[
            {t:M(`(x ${sym} ${b})(x ${sym} ${b})`), why:'Yes. Squared means multiply the whole thing by itself, so it goes on both the top and the side of the box.'},
            {t:M(`x² ${sym} ${b}²`), why:'Squaring a binomial does not square each piece separately. You would lose the middle terms.'},
            {t:M(`2(x ${sym} ${b})`), why:'Squared means times itself, not times 2.'}]},
          squareBox(sb,b),
          combineStep({pre:`(x ${sym} ${b})²`,p1:sb,p2:sb,c:b*b})
        ]}});
    }
  },
  {
    name:'Spot the mistake',
    lesson:`<h2>The most common mistake: squaring each piece</h2>
      <p>A lot of students write ${M('(x + 5)² = x² + 25')}. The box shows what that leaves out:</p>
      ${SB(['x','+5','x','+5'],['x²','5x','5x','25'])}
      <p>The student kept the two corner boxes (x² and 25) and skipped the two highlighted ones. Those add up to ${M('10x')}, so ${M('(x + 5)² = x² + 10x + 25')}.</p>
      <p class="tip">Quick check: plug in x = 1. (1 + 5)² = 36, but 1² + 25 = 26. They don’t match, so x² + 25 can’t be right.</p>`,
    make(r){
      return [r.int(3,9),r.int(3,9)].map((k,j)=>{const s=j===0?1:-1, sk=s*k, sym=s<0?'−':'+', wrong=`(x ${sym} ${k})² = x² + ${k*k}`;return {
        label:`What’s wrong with ${M(wrong)}?`,
        prompt:`A student wrote ${M(wrong)}. What did they miss?`,
        final:`(x ${sym} ${k})² = x² ${T(2*sk,'x')} ${T(k*k)}`,
        steps:[
          squareBox(sk,k),
          combineStep({pre:`(x ${sym} ${k})²`,p1:sk,p2:sk,c:k*k,text:'Combine the boxes to get the correct expansion.',ok:'That’s the correct expansion.'}),
          {type:'choice', text:'Compare it with the student’s answer. What did they leave out?', correct:1, options:[
            {t:`The ${M('x²')} term`, why:'They have x². Look at which boxes they skipped.'},
            {t:`The middle term, ${M(fmtTerm(2*sk,1))}`, why:`Right. They skipped the two highlighted boxes, ${fmtTerm(sk,1)} and ${fmtTerm(sk,1)}, which add up to ${fmtTerm(2*sk,1)}.`},
            {t:`The last term should be ${M(String(2*k))}`, why:`The bottom-right box really is ${k*k}. Look at which boxes they skipped.`}]}
        ]}});
    }
  }]
};
return APP;
})();
