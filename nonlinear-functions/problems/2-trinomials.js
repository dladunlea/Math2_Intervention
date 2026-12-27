/* Section 2: lessons and problems */
SECTIONS[2]=(()=>{
function SB(lab,cells,mid=[1,2]){
  const c=(v,k)=>`<div class="cell${mid.includes(k)?' mid':''}">${v}</div>`, l=v=>`<div class="lab">${v}</div>`;
  return `<div class="boxwrap"><div class="box"><div></div>${l(lab[0])}${l(lab[1])}${l(lab[2])}${c(cells[0],0)}${c(cells[1],1)}${l(lab[3])}${c(cells[2],2)}${c(cells[3],3)}</div></div>`;
}
const SG=n=>n<0?'−'+Math.abs(n):'+'+n;
const BIN=a=>`x ${a<0?'−':'+'} ${Math.abs(a)}`;
const TRI=(b,c)=>`x² ${T(b,'x')} ${T(c)}`.replace(/\s+/g,' ').trim();
/* pairs (a,b): nonzero, different, not opposites */
function onePair(r,kind,avoid=[]){
  for(let g=0;g<500;g++){
    let a=r.int(1,9),b=r.int(1,9);
    if(kind==='neg'){a=-a;b=-b} else if(kind==='mixed'){if(r.f()<.5)a=-a; else b=-b}
    if(a===b||a===-b||Math.abs(a*b)<4||Math.abs(a*b)>48) continue;
    if(avoid.some(p=>p[0]*p[1]===a*b)) continue;
    return r.f()<.5?[a,b]:[b,a];
  }
  return kind==='neg'?[-2,-5]:kind==='mixed'?[3,-6]:[2,5];
}
function pairs(r,n,{bothNeg,mixed}={}){
  const out=[];let guard=0;
  while(out.length<n&&guard++<500){
    let a=r.int(1,9),b=r.int(1,9);
    if(mixed){a=-a} else if(bothNeg){a=-a;b=-b} else if(r.f()<.5){b=-b}
    if(a===b||a===-b||Math.abs(a*b)<4) continue;
    if(out.some(p=>p[0]*p[1]===a*b&&p[0]+p[1]===a+b)) continue;
    out.push(r.f()<.5?[a,b]:[b,a]);
  }
  return out;
}
/* box for multiplying (x + a)(x + b): labels given, student fills the four inside boxes */
function multBox(a,b){return {type:'box',
  text:'The terms outside the box are the <b>dimensions</b> (length and width) of the rectangles. Multiply length × width to find the <b>area</b> of each one.',
  sum:'Find the area of each rectangle.',
  small:'Use the - key for a negative, like -5x.',
  given:{c00:'x²',top0:'x',top1:SG(a),side0:'x',side1:SG(b)},
  want:{c01:{c:a,d:1},c10:{c:b,d:1},c11:{c:a*b,d:0}},
  mid:['c01','c10'],
  hint:(t,bad)=>bad.includes('c11')&&t.c11&&near(t.c11.c,-a*b)?`Bottom-right area: (${N(a)})(${N(b)}). Check the sign.`
    :bad.includes('c11')&&t.c11&&near(t.c11.c,a+b)?`Area means multiply. The bottom-right area is ${N(a)} × ${N(b)}, not ${N(a)} + ${N(b)}.`
    :(bad.includes('c01')||bad.includes('c10'))?'Multiply x by the number. The area has an x in it, like 3x or −7x.':'Area = length × width.',
  ok:`The highlighted areas, ${fmtTerm(a,1)} and ${fmtTerm(b,1)}, are like terms.`,
  show:`x · x = x². x · (${N(a)}) = ${fmtTerm(a,1)}. x · (${N(b)}) = ${fmtTerm(b,1)}. (${N(a)})(${N(b)}) = ${N(a*b)}.`}}

const APP={
  title:'Trinomials',
  unit:STUDY.unit,
  heading:'Expand binomials and factor trinomials with an area model',
  parts:[
  {
    name:'Expand',
    lesson:`<h2>Multiplying two binomials</h2>
      <p>A <b>binomial</b> is a polynomial with two terms, like ${M('x + 3')}. To <b>expand</b>, multiply the factors and write the answer without parentheses.</p>
      <p>To expand ${M('(x + 3)(x − 7)')}, use the factors as the <b>dimensions</b> (length and width) of a large rectangle:</p>
      ${SB(['x','+3','x','−7'],['x²','3x','−7x','−21'])}
      <ol class="worked">
        <li><b>Find each area.</b> Area = length × width: ${M('x², 3x, −7x, −21')}</li>
        <li><b>Combine like terms.</b> They have the same variable and the same exponent. ${M('3x + (−7x) = −4x')}</li>
        <li><b>Write it in standard form,</b> with the largest exponent first. ${M('(x + 3)(x − 7) = x² − 4x − 21')}</li>
      </ol>
      <p class="tip">The answer is a <b>trinomial</b>, a polynomial with three terms. The last term, −21, is the <b>constant</b>. It has no variable.</p>`,
    make(r){
      return pairs(r,3).map(([a,b])=>({
        label:`Expand ${M(`(${BIN(a)})(${BIN(b)})`)}`,
        prompt:`Expand ${M(`(${BIN(a)})(${BIN(b)})`)}`,
        final:`(${BIN(a)})(${BIN(b)}) = ${TRI(a+b,a*b)}`,
        steps:[
          multBox(a,b),
          combineStep({pre:`(${BIN(a)})(${BIN(b)})`,p1:a,p2:b,c:a*b})
        ]}));
    }
  },
  {
    name:'Factor',
    lesson:`<h2>Factoring a trinomial</h2>
      <p>A <b>trinomial</b> is a polynomial with three terms. To <b>factor</b> it, write it as a product of its factors. Factoring is the opposite of expanding.</p>
      <p>In ${M('x² − 6x − 16')}, the <b>coefficient</b> of x is −6 (the number multiplied by x) and the <b>constant</b> is −16 (the number with no variable). Find two numbers that <b>multiply</b> to the constant and <b>add</b> to the coefficient.</p>
      <ol class="worked">
        <li><b>List the factor pairs of −16.</b> A <b>factor pair</b> is two numbers that multiply to −16, like 1 and −16, or 2 and −8. The pair <b>2 and −8</b> works: ${M('2 × (−8) = −16')} and ${M('2 + (−8) = −6')}.</li>
        <li><b>Fill in the areas.</b> The highlighted areas are 2x and −8x.</li>
      </ol>
      ${SB(['x','+2','x','−8'],['x²','2x','−8x','−16'])}
      <ol class="worked" start="3">
        <li><b>Write the factored form.</b> The dimensions are the factors: ${M('x² − 6x − 16 = (x + 2)(x − 8)')}</li>
      </ol>
      <p class="tip">Check the sign of the constant. If it’s negative, one number is positive and one is negative. If it’s positive, both numbers have the same sign as the coefficient of x.</p>`,
    make(r){
      const P1=onePair(r,'pos'), P2=onePair(r,'neg',[P1]), P3=onePair(r,'mixed',[P1,P2]);
      return [P1,P2,P3].map(([m,n])=>{const b=m+n,c=m*n;
        const fpairs=[];for(let k=1;k*k<=Math.abs(c);k++) if(Math.abs(c)%k===0) fpairs.push([k,Math.abs(c)/k]);
        return {
        label:`Factor ${M(TRI(b,c))}`,
        prompt:`Factor ${M(TRI(b,c))}`,
        final:`${TRI(b,c)} = (${BIN(m)})(${BIN(n)})`,
        steps:[
          c<0?{type:'choice', text:`You need two numbers that multiply to the <b>constant</b>, ${M(N(c))}. The constant is negative. What are the signs of the two numbers?`, sum:'Find the signs of the two numbers.', correct:0, options:[
              {t:'One is positive and one is negative.', why:'Right. A positive times a negative is negative.'},
              {t:'Both are negative.', why:'A negative times a negative is positive. The constant is negative.'},
              {t:'Both are positive.', why:'A positive times a positive is positive. The constant is negative.'}]}
            :{type:'choice', text:`You need two numbers that multiply to the <b>constant</b>, ${M(N(c))}, and add to the <b>coefficient</b> of x, ${M(N(b))}. What are the signs of the two numbers?`, sum:'Find the signs of the two numbers.', correct:b<0?1:0, options:[
              {t:'Both are positive.', why:b<0?`Two positive numbers can’t add up to ${N(b)}.`:`Right. Their product is positive and their sum is positive.`},
              {t:'Both are negative.', why:b<0?`Right. Two negative numbers have a positive product and a negative sum.`:`Two negative numbers can’t add up to ${N(b)}.`},
              {t:'One is positive and one is negative.', why:'A positive times a negative is negative. The constant is positive.'}]},
          {text:`A <b>factor pair</b> is two numbers that multiply to a given number. Complete each factor pair of ${M(Math.abs(c))}.`, sum:`List the factor pairs of ${Math.abs(c)}.`, small:'Don’t worry about negative signs yet.',
           tpl:fpairs.map(([k])=>`${k} × [] = ${Math.abs(c)}`).join('\n'), ans:fpairs.map(([,q])=>q),
           hint:v=>{const k=fpairs.findIndex(([x,q],j)=>!near(v[j],q)); return k<0?'':`${fpairs[k][0]} times what number equals ${Math.abs(c)}? Divide: ${Math.abs(c)} ÷ ${fpairs[k][0]}.`},
           ok:'Those are all the factor pairs.'},
          (()=>{
            const lo=Math.min(Math.abs(m),Math.abs(n));
            const opts=[]; let correct=-1;
            const add=(p,q)=>{const ok=near(p*q,c)&&near(p+q,b); if(ok) correct=opts.length;
              opts.push({t:`${N(p)} and ${N(q)}`, why:ok?`Yes: ${N(p)} × ${q<0?'('+N(q)+')':N(q)} = ${N(c)} and ${N(p)} + ${q<0?'('+N(q)+')':N(q)} = ${N(b)}.`:`${N(p)} + ${q<0?'('+N(q)+')':N(q)} = ${N(p+q)}. You need ${N(b)}.`})};
            if(c<0) fpairs.forEach(([x,q])=>{add(x,-q); add(-x,q)});
            else { const sg=b<0?-1:1; fpairs.forEach(([x,q])=>add(sg*x,sg*q)) }
            return {type:'choice', cols:c<0?2:1,
              text:c<0?`One number is positive and one is negative. Which factor pair adds up to the coefficient of x, ${M(N(b))}?`
                :`Both numbers are ${b<0?'negative':'positive'}. Which factor pair adds up to the coefficient of x, ${M(N(b))}?`,
              sum:`Find the factor pair that adds up to ${N(b)}.`, small:`Every pair here multiplies to ${N(c)}.`,
              correct, options:opts};
          })(),
          {type:'box', consistent:true,
           text:`The box shows the trinomial as the area of a large rectangle. Use your factor pair, ${N(m)} and ${N(n)}, to fill in the highlighted areas and the missing dimensions.`,
           sum:'Find the missing areas and dimensions.', small:'Area = length × width. Type the x in the areas, like 5x.',
           given:{c00:'x²',c11:N(c),top0:'x',side0:'x'},
           want:{c01:{c:m,d:1},c10:{c:n,d:1},top1:{c:m,d:0},side1:{c:n,d:0}},
           groups:[['c01','c10'],['top1','side1']], mid:['c01','c10'],
           hint:(t,bad)=>(bad.includes('c01')||bad.includes('c10'))?(t.c01&&t.c10&&near(t.c01.c*t.c10.c,c)&&near(t.c01.c+t.c10.c,-b)?`Those add up to ${fmtTerm(-b,1)}. Change both signs.`:t.c01&&t.c10&&near(Math.abs(t.c01.c*t.c10.c),Math.abs(c))?`Check the signs. The highlighted areas must add up to ${fmtTerm(b,1)}.`:`The highlighted areas use your factor pair: ${fmtTerm(m,1)} and ${fmtTerm(n,1)}.`):`Area = length × width. What number times x gives the area next to it?`,
           ok:`The highlighted areas add up to ${fmtTerm(b,1)}, and the dimensions multiply to ${N(c)}.`,
           show:`The highlighted areas are ${fmtTerm(m,1)} and ${fmtTerm(n,1)}. The missing dimensions are ${SG(m)} and ${SG(n)}.`},
          {text:'The numbers outside the box are the dimensions of the larger rectangle. They are called <b>factors</b>. Write the polynomial in <b>factored form</b>.', sum:'Write the polynomial in factored form.', showPrev:true, small:'For subtraction, type a negative number, like -3.', how:'The dimensions of the large rectangle are the factors.', tpl:`${TRI(b,c)} = (x + [])(x + [])`, ans:[m,n],
           check:v=>((near(v[0],m)&&near(v[1],n))||(near(v[0],n)&&near(v[1],m)))?{ok:true,msg:'Right. You can write the factors in either order.'}
             :((near(v[0],-m)&&near(v[1],-n))||(near(v[0],-n)&&near(v[1],-m)))?{hint:'Check the signs. Use the numbers exactly as they are outside the box.'}
             :{hint:`Use the numbers outside the box: ${SG(m)} and ${SG(n)}.`}}
        ]}});
    }
  },
  {
    name:'Check your factoring',
    lesson:`<h2>Check factoring by expanding</h2>
      <p>Expanding is the opposite of factoring. To check a <b>factored form</b>, expand it. If you get the original trinomial, the factors are correct.</p>
      <p>A student factored ${M('x² − 6x − 16')} as ${M('(x − 2)(x + 8)')}. Is that correct?</p>
      ${SB(['x','−2','x','+8'],['x²','−2x','8x','−16'])}
      <ol class="worked">
        <li><b>Combine like terms.</b> ${M('−2x + 8x = 6x')}</li>
        <li><b>Compare.</b> The factors expand to ${M('x² + 6x − 16')}. The original trinomial is ${M('x² − 6x − 16')}. They are not equal, so the factors are not correct.</li>
      </ol>
      <p class="tip">The constants can match even when the factors are wrong. Check the x term too.</p>`,
    make(r){
      const ps=pairs(r,2);
      return ps.map(([m,n],k)=>{const b=m+n,c=m*n, wrong=k===1;
        const sa=wrong?-m:m, sb=wrong?-n:n, got=sa+sb;
        return {
        label:`Is ${M(`(${BIN(sa)})(${BIN(sb)})`)} right?`,
        prompt:`A student factored ${M(TRI(b,c))} as ${M(`(${BIN(sa)})(${BIN(sb)})`)}. Check it.`,
        final:`(${BIN(sa)})(${BIN(sb)}) = ${TRI(got,c)} ${wrong?`, not ${TRI(b,c)}. The factors are not correct.`:'. The factors are correct.'}`,
        steps:[
          multBox(sa,sb),
          combineStep({pre:`(${BIN(sa)})(${BIN(sb)})`,p1:sa,p2:sb,c,ok:'That’s the expanded form of the student’s factors.'}),
          {type:'choice', text:`The original trinomial is ${M(TRI(b,c))}. Are the student’s factors correct?`, sum:'Compare with the original trinomial.', correct:wrong?1:0, options:[
            {t:'Yes. The two trinomials are equal.', why:wrong?`Compare the x terms. You got ${fmtTerm(got,1)}, but the original has ${fmtTerm(b,1)}.`:`Right. The factors expand to ${TRI(b,c)}, the original trinomial.`},
            {t:'No. The two trinomials are not equal.', why:wrong?`Right. The x term is ${fmtTerm(got,1)}, but it should be ${fmtTerm(b,1)}. The correct factored form is (${BIN(m)})(${BIN(n)}).`:`Compare each term. You got ${TRI(got,c)}, which is equal to the original.`}]}
        ]}});
    }
  }]
};
return APP;
})();
