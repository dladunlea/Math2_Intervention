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
  text:'Fill in the box. Each inside box is its top label × its side label.',
  small:'Type x² as x^2 or use the x² button.',
  given:{top0:'x',top1:SG(a),side0:'x',side1:SG(b)},
  want:{c00:{c:1,d:2},c01:{c:a,d:1},c10:{c:b,d:1},c11:{c:a*b,d:0}},
  mid:['c01','c10'],
  hint:(t,bad)=>bad.includes('c11')&&t.c11&&near(t.c11.c,-a*b)?`Bottom right: (${N(a)})(${N(b)}). Check the sign.`
    :bad.includes('c11')&&t.c11&&near(t.c11.c,a+b)?`Bottom right is ${N(a)} × ${N(b)}, not ${N(a)} + ${N(b)}.`
    :bad.includes('c00')?'Top left is x × x.'
    :(bad.includes('c01')||bad.includes('c10'))?'The middle boxes are x times a number, like 3x or −7x.':'',
  ok:`The highlighted boxes are the middle terms: ${fmtTerm(a,1)} and ${fmtTerm(b,1)}.`,
  show:`x·x = x², x·(${N(a)}) = ${fmtTerm(a,1)}, (${N(b)})·x = ${fmtTerm(b,1)}, and (${N(a)})(${N(b)}) = ${N(a*b)}.`}}

const APP={
  title:'Trinomials',
  unit:STUDY.unit,
  heading:'Multiply binomials and factor trinomials with the box',
  intro:'Each question starts with a short lesson, then walks you through the problem one step at a time using a box (area model). A wrong answer gets you a hint. Each version has different numbers.',
  parts:[
  {
    name:'Expand',
    lesson:`<h2>Multiplying two binomials fills a 2 × 2 box</h2>
      <p>Put one binomial across the top and the other down the side. Each inside box is its top label times its side label.</p>
      ${SB(['x','+3','x','−7'],['x²','3x','−7x','−21'])}
      <ol class="worked">
        <li><b>Fill the boxes.</b> ${M('x·x = x²')}, ${M('x·3 = 3x')}, ${M('−7·x = −7x')}, ${M('−7·3 = −21')}</li>
        <li><b>Combine the two highlighted boxes.</b> ${M('3x + (−7x) = −4x')}</li>
        <li><b>Write it out.</b> ${M('(x + 3)(x − 7) = x² − 4x − 21')}</li>
      </ol>
      <p class="tip">The middle term comes from <b>adding</b> the two numbers. The last term comes from <b>multiplying</b> them.</p>`,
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
    lesson:`<h2>Factoring runs the box backward</h2>
      <p>To factor ${M('x² − 6x − 16')}, you need two numbers that <b>multiply</b> to the last term and <b>add</b> to the middle number.</p>
      <ol class="worked">
        <li><b>Multiply to −16, add to −6.</b> Try factor pairs of −16: 1 and −16, 2 and −8, 4 and −4… The pair <b>2 and −8</b> works: ${M('2 × (−8) = −16')} and ${M('2 + (−8) = −6')}.</li>
        <li><b>Fill the box.</b> x² and −16 go in opposite corners. The two numbers become the middle boxes, 2x and −8x.</li>
      </ol>
      ${SB(['x','+2','x','−8'],['x²','2x','−8x','−16'])}
      <ol class="worked" start="3">
        <li><b>Read the factors off the outside.</b> ${M('x² − 6x − 16 = (x + 2)(x − 8)')}</li>
      </ol>
      <p class="tip">Signs: if the last term is negative, one number is positive and one is negative. If it’s positive, both numbers have the same sign as the middle term.</p>`,
    make(r){
      const P1=onePair(r,'pos'), P2=onePair(r,'neg',[P1]), P3=onePair(r,'mixed',[P1,P2]);
      return [P1,P2,P3].map(([m,n])=>{const b=m+n,c=m*n;
        const fpairs=[];for(let k=1;k*k<=Math.abs(c);k++) if(Math.abs(c)%k===0) fpairs.push([k,Math.abs(c)/k]);
        return {
        label:`Factor ${M(TRI(b,c))}`,
        prompt:`Factor ${M(TRI(b,c))}`,
        final:`${TRI(b,c)} = (${BIN(m)})(${BIN(n)})`,
        steps:[
          c<0?{type:'choice', text:`Start with the signs. The last term, ${M(N(c))}, is negative. What does that tell you about the two numbers?`, correct:0, options:[
              {t:'One is positive and one is negative.', why:'Right. Only a positive times a negative gives a negative.'},
              {t:'Both are negative.', why:'A negative times a negative is positive, not negative.'},
              {t:'Both are positive.', why:'A positive times a positive is positive, not negative.'}]}
            :{type:'choice', text:`Start with the signs. The last term, ${M(N(c))}, is positive, and the middle number is ${M(N(b))}. What does that tell you about the two numbers?`, correct:b<0?1:0, options:[
              {t:'Both are positive.', why:b<0?`Two positives can’t add up to a negative like ${N(b)}.`:`Right. They multiply to a positive and add to a positive, so both are positive.`},
              {t:'Both are negative.', why:b<0?`Right. Two negatives multiply to a positive and add to a negative, like ${N(b)}.`:`Two negatives would add up to a negative, but the middle number is ${N(b)}.`},
              {t:'One is positive and one is negative.', why:'A positive times a negative gives a negative, but the last term is positive.'}]},
          {text:`List the factor pairs of ${M(Math.abs(c))}. Ignore the signs for now.`, small:'Fill in the partner for each number.',
           tpl:fpairs.map(([k])=>`${k} × [] = ${Math.abs(c)}`).join('\n'), ans:fpairs.map(([,q])=>q),
           hint:v=>{const k=fpairs.findIndex(([x,q],j)=>!near(v[j],q)); return k<0?'':`What times ${fpairs[k][0]} makes ${Math.abs(c)}? Divide: ${Math.abs(c)} ÷ ${fpairs[k][0]}.`},
           ok:'Those are all the factor pairs.'},
          (()=>{
            const lo=Math.min(Math.abs(m),Math.abs(n));
            const opts=[]; let correct=-1;
            const add=(p,q)=>{const ok=near(p*q,c)&&near(p+q,b); if(ok) correct=opts.length;
              opts.push({t:`${N(p)} and ${N(q)}`, why:ok?`Yes: ${N(p)} × ${q<0?'('+N(q)+')':N(q)} = ${N(c)} and ${N(p)} + ${q<0?'('+N(q)+')':N(q)} = ${N(b)}.`:`${N(p)} + ${q<0?'('+N(q)+')':N(q)} = ${N(p+q)}. You need ${N(b)}.`})};
            if(c<0) fpairs.forEach(([x,q])=>{add(x,-q); add(-x,q)});
            else { const sg=b<0?-1:1; fpairs.forEach(([x,q])=>add(sg*x,sg*q)) }
            return {type:'choice', cols:c<0?2:1,
              text:c<0?`One number is negative, so each factor pair can get its signs two ways. Which pair adds to ${M(N(b))}?`
                :`Both numbers are ${b<0?'negative':'positive'}, so each pair ${b<0?'gets a minus sign':'stays positive'}. Which pair adds to ${M(N(b))}?`,
              small:'Every pair on this list multiplies to '+N(c)+'. Only one adds to '+N(b)+'.',
              correct, options:opts};
          })(),
          {type:'box', consistent:true,
           text:`Fill in the box. x² and ${N(c)} go in opposite corners. Put your pair, ${N(m)} and ${N(n)}, in the middle boxes as x terms. Then fill in the outside labels.`,
           small:'Each inside box must equal its top label × its side label.',
           given:{c00:'x²',c11:N(c),top0:'x',side0:'x'},
           want:{c01:{c:m,d:1},c10:{c:n,d:1},top1:{c:m,d:0},side1:{c:n,d:0}},
           groups:[['c01','c10'],['top1','side1']], mid:['c01','c10'],
           hint:(t,bad)=>(bad.includes('c01')||bad.includes('c10'))?(t.c01&&t.c10&&near(t.c01.c*t.c10.c,c)&&near(t.c01.c+t.c10.c,-b)?`Those add to ${fmtTerm(-b,1)}. Switch both signs.`:t.c01&&t.c10&&near(Math.abs(t.c01.c*t.c10.c),Math.abs(c))?`Check the signs. The middle boxes must multiply to ${N(c)} and add to ${fmtTerm(b,1)}.`:`Use your pair from the last step as x terms: ${fmtTerm(m,1)} and ${fmtTerm(n,1)}.`):`Each outside label times x must give the box next to it.`,
           ok:`The middle boxes add to ${fmtTerm(b,1)}, the middle term. The bottom-right box is ${N(c)}.`,
           show:`Middle boxes: ${fmtTerm(m,1)} and ${fmtTerm(n,1)}. Outside labels: ${SG(m)} and ${SG(n)}.`},
          {text:'Read the factors off the outside of the box.', small:'Type a negative number for a minus sign.', tpl:'(x + [])(x + [])', ans:[m,n],
           check:v=>((near(v[0],m)&&near(v[1],n))||(near(v[0],n)&&near(v[1],m)))?{ok:true,msg:'Right. Either order works.'}
             :((near(v[0],-m)&&near(v[1],-n))||(near(v[0],-n)&&near(v[1],-m)))?{hint:'Check the signs. Use the labels exactly as they appear on the outside of the box.'}
             :{hint:`Use the outside labels of the box: ${SG(m)} and ${SG(n)}.`}}
        ]}});
    }
  },
  {
    name:'Check your factoring',
    lesson:`<h2>Check factoring by multiplying back</h2>
      <p>You don’t need a calculator. Multiply your factors with a box. If you get the original trinomial back, your factoring is right.</p>
      <p>Did a student factor ${M('x² − 6x − 16')} correctly as ${M('(x − 2)(x + 8)')}?</p>
      ${SB(['x','−2','x','+8'],['x²','−2x','8x','−16'])}
      <ol class="worked">
        <li><b>Combine the middle boxes.</b> ${M('−2x + 8x = 6x')}</li>
        <li><b>Compare.</b> The box gives ${M('x² + 6x − 16')}, but the original was ${M('x² − 6x − 16')}. The signs are switched, so the factoring is wrong.</li>
      </ol>
      <p class="tip">The last term can match even when the factoring is wrong. Always check the middle term too.</p>`,
    make(r){
      const ps=pairs(r,2);
      return ps.map(([m,n],k)=>{const b=m+n,c=m*n, wrong=k===1;
        const sa=wrong?-m:m, sb=wrong?-n:n, got=sa+sb;
        return {
        label:`Is ${M(`(${BIN(sa)})(${BIN(sb)})`)} right?`,
        prompt:`A student factored ${M(TRI(b,c))} as ${M(`(${BIN(sa)})(${BIN(sb)})`)}. Check it.`,
        final:`(${BIN(sa)})(${BIN(sb)}) = ${TRI(got,c)} → ${wrong?'not':''} the same as ${TRI(b,c)}`,
        steps:[
          multBox(sa,sb),
          combineStep({pre:`(${BIN(sa)})(${BIN(sb)})`,p1:sa,p2:sb,c,text:'Combine the boxes.',ok:'That’s what the student’s factors multiply out to.'}),
          {type:'choice', text:`Compare with the original, ${M(TRI(b,c))}. Is the student’s factoring correct?`, correct:wrong?1:0, options:[
            {t:'Yes, the factors multiply back to the original.', why:wrong?`Look at the middle term. The box gives ${fmtTerm(got,1)}, but the original has ${fmtTerm(b,1)}.`:`Right. The factors multiply back to ${TRI(b,c)}, so the factoring checks out.`},
            {t:'No, it does not match.', why:wrong?`Right. The last term matches, but the middle term is ${fmtTerm(got,1)} instead of ${fmtTerm(b,1)}. The signs are switched: it should be (${BIN(m)})(${BIN(n)}).`:`Compare every term. The box gives ${TRI(got,c)}, which matches.`}]}
        ]}});
    }
  }]
};
return APP;
})();
