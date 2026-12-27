/* Section 7: lessons and problems */
SECTIONS[7]=(()=>{
/* Shared concert model. Income I(t) = A·t − B·t², cost C(t) = F − B·t, profit P(t) = −B(t − r1)(t − r2).
   Matches the test version when B = 40, r1 = 2, r2 = 9: I = 400t − 40t², C = 720 − 40t. */
const $$=v=>{const n=Math.round(v*100)/100, a=Math.abs(n), s=a.toLocaleString('en-US',{minimumFractionDigits:Number.isInteger(a)?0:2,maximumFractionDigits:2});return (n<0?'−$':'$')+s};
const PR=t=>'$'+(Number.isInteger(t)?t:t.toFixed(2));
function concert(r,avoid=[]){
  for(let g=0;g<500;g++){
    const B=r.pick([20,40]), r1=r.pick([2,3]), r2=r.int(6,12);
    if((r1+r2)%2===0) continue;
    if(avoid.some(c=>c.r1===r1&&c.r2===r2)) continue;
    const A=B*(r1+r2-1), F=B*r1*r2, h=(r1+r2-1)/2, hp=(r1+r2)/2;
    return {B,r1,r2,A,F,h,hp,I:t=>A*t-B*t*t,C:t=>F-B*t,P:t=>-B*(t-r1)*(t-r2),
      Is:`${A}t − ${B}t²`, Cs:`${F} − ${B}t`, Ps:`−${B}t² + ${A+B}t − ${F}`, Pf:`−${B}(t − ${r1})(t − ${r2})`};
  }
  return concert(r,[]);
}
function cview(c,keys){
  const xmax=c.r2+1, vals=[];
  for(let t=0;t<=xmax;t+=.25) keys.forEach(k=>vals.push(c[k](t)));
  const lo=Math.min(0,...vals), hi=Math.max(...vals), span=hi-lo;
  const ystep=span>2400?400:span>1200?200:span>600?100:50;
  return {xmin:-1,xmax,ymin:Math.floor(lo/ystep)*ystep-ystep,ymax:Math.ceil(hi/ystep)*ystep+ystep,ystep,ylab:ystep*2,xlab:1};
}
const CCOL={I:'#2563eb',C:'#c0392b',P:'#2e7d4f'};
function cgraph(c,keys,pts,cap){
  return r=>r.done?`<p style="margin:0;font-size:.9rem">${keys.map(k=>`<b style="color:${CCOL[k]}">${k}(t)</b> = ${c[k+'s']}`).join(' · ')}${cap?'<br>'+cap:''}</p>
    <div class="plot" style="max-width:420px">${plotSVG({view:cview(c,keys),fs:keys.map(k=>({f:c[k],color:CCOL[k]}))},pts.map(p=>[N(p[0]),N(p[1]),p[2]||'#1b2b2a']),true)}</div>
    <p class="muted" style="font-size:.8rem;margin:0">Horizontal axis: ticket price t in dollars. Vertical axis: dollars.</p>`:'';
}
const FNS=rows=>`<div class="fns">${rows.map(([l,f])=>`<div><span class="fl">${l}</span> ${f}</div>`).join('')}</div>`;
const CONTEXT=(c,extra=[])=>`A band is planning a concert. If tickets cost <b>t</b> dollars:${FNS([['Income','I(t) = '+c.Is],['Cost','C(t) = '+c.Cs],...extra])}`;

const APP={
  title:'Cost and Income',
  unit:STUDY.unit,
  heading:'Tell two functions apart, read their inputs and outputs, and find the most income',
  intro:'Each question starts with a short lesson, then walks you through the problem one step at a time. A wrong answer gets you a hint. Each version has different numbers. Keep a calculator and scratch paper handy.',
  parts:[
  {
    name:'Input and output',
    lesson:`<h2>Two functions, same input, different outputs</h2>
      <p>A band uses two functions to plan a concert. Both use the same input, <b>t</b>, the ticket price in dollars.</p>
      <div class="boxwrap" style="overflow-x:auto"><table style="border-collapse:collapse;font-size:.95rem;min-width:420px">
        <thead><tr><th style="text-align:left;padding:6px 10px;border-bottom:2px solid var(--rule)">Function</th><th style="text-align:left;padding:6px 10px;border-bottom:2px solid var(--rule)">Input (what goes in)</th><th style="text-align:left;padding:6px 10px;border-bottom:2px solid var(--rule)">Output (what comes out)</th></tr></thead>
        <tbody>
          <tr><td style="padding:6px 10px;border-bottom:1px solid var(--rule)"><b>I(t)</b>, <b>I</b>ncome</td><td style="padding:6px 10px;border-bottom:1px solid var(--rule)">t = ticket price ($)</td><td style="padding:6px 10px;border-bottom:1px solid var(--rule)">money coming in ($)</td></tr>
          <tr><td style="padding:6px 10px"><b>C(t)</b>, <b>C</b>ost</td><td style="padding:6px 10px">t = ticket price ($)</td><td style="padding:6px 10px">money it takes to run the concert ($)</td></tr>
        </tbody></table></div>
      <ol class="worked">
        <li><b>The letter in front tells you which function.</b> I is income, C is cost.</li>
        <li><b>The number inside the parentheses is the input,</b> the ticket price.</li>
        <li><b>The number after the equals sign is the output,</b> dollars of income or cost.</li>
      </ol>
      <p>So ${M('I(6) = 960')} means: if tickets cost <b>$6</b>, the income is <b>$960</b>. And ${M('C(6) = 480')} means: if tickets cost <b>$6</b>, it costs <b>$480</b> to run the concert.</p>
      <p class="tip">Read it out loud as a sentence: “I of 6 equals 960” → “when the ticket price is 6, the income is 960.”</p>`,
    make(r){
      const c=concert(r), ta=r.int(2,2*c.h-1); let tb=r.int(2,2*c.h-1); if(tb===ta) tb=ta===2?3:ta-1;
      const Xa=c.I(ta), Yb=c.C(tb);
      return [{
        label:'What do t, I(t) and C(t) mean?',
        prompt:`${CONTEXT(c)}What do the parts of each function mean?`,
        final:`t is the input (ticket price). I(t) is income and C(t) is cost, both outputs in dollars.`,
        steps:[
          {type:'choice', text:'In both functions, what is <b>t</b>?', correct:0, options:[
            {t:'The input: the ticket price in dollars.', why:'Right. t goes into both functions.'},
            {t:'The output: the income in dollars.', why:'Income is what comes out of I(t). t is what goes in.'},
            {t:'The number of tickets sold.', why:'Read the setup again: t is the ticket price, not how many tickets.'}]},
          {type:'choice', text:`What does ${M('I(t)')} give you?`, correct:1, options:[
            {t:'The ticket price.', why:'The ticket price is the input, t. I(t) is what comes out.'},
            {t:'The income: money coming in, in dollars.', why:'Right. I is for income.'},
            {t:'The cost of running the concert.', why:'That’s C(t). The letter in front tells you which function.'}]},
          {type:'choice', text:'Which function tells you how much it costs to run the concert?', correct:1, options:[
            {t:M('I(t) = '+c.Is), why:'I(t) is income, the money coming in.'},
            {t:M('C(t) = '+c.Cs), why:'Right. C is for cost.'}]}
        ]},{
        label:'Match sentences and function notation',
        prompt:`${CONTEXT(c)}Match each sentence to the right function notation.`,
        final:`I(${ta}) = ${Xa} and C(${tb}) = ${Yb}`,
        steps:[
          {type:'choice', text:`“If tickets cost $${ta}, the concert brings in ${$$(Xa)}.” Which notation says this?`, correct:0, options:[
            {t:M(`I(${ta}) = ${Xa}`), why:`Right. Income function, input $${ta}, output ${$$(Xa)}.`},
            {t:M(`I(${Xa}) = ${ta}`), why:`Input and output are switched. The ticket price, ${ta}, goes inside the parentheses.`},
            {t:M(`C(${ta}) = ${Xa}`), why:'“Brings in” is income, so use I, not C.'},
            {t:M(`C(${Xa}) = ${ta}`), why:'Wrong function, and the input and output are switched.'}]},
          {type:'choice', text:`“If tickets cost $${tb}, it costs ${$$(Yb)} to run the concert.” Which notation says this?`, correct:2, options:[
            {t:M(`I(${tb}) = ${Yb}`), why:'“Costs to run” is cost, so use C, not I.'},
            {t:M(`C(${Yb}) = ${tb}`), why:`Input and output are switched. The ticket price, ${tb}, goes inside the parentheses.`},
            {t:M(`C(${tb}) = ${Yb}`), why:`Right. Cost function, input $${tb}, output ${$$(Yb)}.`},
            {t:M(`I(${Yb}) = ${tb}`), why:'Wrong function, and the input and output are switched.'}]},
          {type:'choice', text:`What does ${M(`C(${ta}) = ${c.C(ta)}`)} mean?`, correct:1, options:[
            {t:`If tickets cost ${$$(c.C(ta))}, the cost is $${ta}.`, why:`That’s backwards. The ${ta} is inside the parentheses, so it’s the ticket price.`},
            {t:`If tickets cost $${ta}, it costs ${$$(c.C(ta))} to run the concert.`, why:'Right. C is cost, the input is the price, and the output is the cost.'},
            {t:`If tickets cost $${ta}, the concert brings in ${$$(c.C(ta))}.`, why:'“Brings in” is income. C is the cost of running the concert.'}]}
        ]}];
    }
  },
  {
    name:'Income and cost',
    lesson:`<h2>Plug in the ticket price, then say what the number means</h2>
      <p>A band’s income is ${M('I(t) = 400t − 40t²')} and its operating cost is ${M('C(t) = 720 − 40t')}, where t is the ticket price in dollars.</p>
      <ol class="worked">
        <li><b>Find I(6).</b> ${M('I(6) = 400(6) − 40(6)² = 2400 − 1440 = 960')}</li>
        <li><b>Say what it means.</b> If tickets cost $6, the concert brings in <b>$960</b> in income.</li>
        <li><b>Find C(6).</b> ${M('C(6) = 720 − 40(6) = 720 − 240 = 480')}</li>
        <li><b>Say what it means.</b> If tickets cost $6, it costs <b>$480</b> to run the concert.</li>
      </ol>
      <p class="tip">The number inside the parentheses is the <b>input</b> (the ticket price). The answer is the <b>output</b> (dollars of income or cost). Replace every t with the input, then type it into your calculator.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const c=concert(r,used); used.push(c);
        let t0=c.h; for(let g=0;g<20&&(t0===c.h);g++) t0=r.int(2,2*c.h-1);
        const X=c.I(t0), Y=c.C(t0);
        return {
        label:`I(${t0}) and C(${t0})`,
        prompt:`${CONTEXT(c)}Find ${M('I('+t0+')')} and ${M('C('+t0+')')}, and explain what they mean.`,
        final:`I(${t0}) = ${$$(X)} and C(${t0}) = ${$$(Y)}`,
        steps:[
          {sum:'Replace every t with the input.', text:`t is a placeholder. Replace every t with the input, ${t0}.`, small:'The input is the ticket price. It goes everywhere you see a t, including inside I( ).', tpl:`I([]) = ${c.A}([]) − ${c.B}([])²`, tight:true, ans:[t0,t0,t0],
           quiet:true,
           check:v=>v.every(x=>near(x,t0))?{ok:true}
             :{hint:`All three boxes get the same number: the ticket price, ${t0}.`}},
          {showPrev:true, text:`Type it into your calculator to find ${M('I('+t0+')')}.`, small:'Type it in yourself, with the parentheses. Use the x² or ^ key for the square.', tpl:`I(${t0}) = $[]`, ans:[X],
           hint:v=>near(v[0],c.A*t0-c.B*t0*2)?'The ² means multiply the number by itself, not by 2. Use the x² or ^2 key.':near(v[0],c.A*t0-(c.B*t0)**2)?`Only the ${t0} is squared, not the ${c.B}. Keep the parentheses around just the ${t0}.`:near(v[0],c.A*t0+c.B*t0*t0)?'Check the sign. It’s minus.':'Check what you typed against the line above, one piece at a time.',
           ok:`I(${t0}) = ${$$(X)}`},
          {type:'choice', text:`What does ${M('I('+t0+') = '+X)} mean?`, correct:0, options:[
            {t:`If tickets cost $${t0}, the concert brings in ${$$(X)} in income.`, why:'Right. The input is the ticket price and the output is the income.'},
            {t:`If tickets cost ${$$(X)}, the concert brings in $${t0}.`, why:`That’s backwards. The ${t0} goes in, so it’s the ticket price.`},
            {t:`The concert sells ${t0} tickets for ${$$(X)}.`, why:'t is the ticket price, not the number of tickets.'},
            {t:`The band makes ${$$(X)} in profit.`, why:'That’s income, the money coming in. Profit would subtract the cost.'}]},
          {sum:'Replace every t with the input.', text:`t is a placeholder. Replace every t with the input, ${t0}.`, tpl:`C([]) = ${c.F} − ${c.B}([])`, tight:true, ans:[t0,t0],
           quiet:true,
           hint:()=>`Both boxes get the same number: the ticket price, ${t0}.`},
          {showPrev:true, text:`Type it into your calculator to find ${M('C('+t0+')')}.`, small:'Type it in yourself, with the parentheses.', tpl:`C(${t0}) = $[]`, ans:[Y],
           hint:v=>near(v[0],c.F+c.B*t0)?'Check the sign. It’s minus.':'Check what you typed against the line above.',
           ok:`C(${t0}) = ${$$(Y)}`},
          {type:'choice', text:`What does ${M('C('+t0+') = '+Y)} mean?`, correct:1, options:[
            {t:`One ticket costs ${$$(Y)}.`, why:`The ticket price is the input, $${t0}. The output is what it costs to run the concert.`},
            {t:`If tickets cost $${t0}, it costs ${$$(Y)} to run the concert.`, why:'Right. C is the operating cost at that ticket price.'},
            {t:`If tickets cost $${t0}, the band makes ${$$(Y)}.`, why:'C is a cost, money going out, not money the band makes.'}]},
          {type:'choice', text:`Here are the graphs of ${M('I(t) = '+c.Is)} and ${M('C(t) = '+c.Cs)}. Which is which?`,
           small:'Look at the highest power of t in each function.',
           fig:()=>plotSVG({view:cview(c,['I','C']),fs:[{f:c.I,color:CCOL.I},{f:c.C,color:CCOL.C}]},[[N(t0),N(X),CCOL.I],[N(t0),N(Y),CCOL.C]],true)+'<p class="muted" style="font-size:.8rem;margin:0">Horizontal axis: ticket price t in dollars. Vertical axis: dollars.</p>',
           correct:0, options:[
            {t:'The curve is I(t) and the straight line is C(t).', why:`Right. I(t) has a t² term, so its graph is a parabola. C(t) only has t to the first power, so its graph is a line.`},
            {t:'The straight line is I(t) and the curve is C(t).', why:`Switched. I(t) = ${c.Is} has a t², so it makes a parabola. C(t) = ${c.Cs} only has t to the first power, so it makes a line.`}]}
        ]}});
    }
  },
  {
    name:'Maximum income',
    lesson:`<h2>The best price for income is at the vertex</h2>
      <p>${M('I(t) = 400t − 40t²')} is a parabola that opens <b>down</b>, because the t² term is negative. Its vertex is the highest point: the maximum income.</p>
      <ol class="worked">
        <li><b>Find where income is 0.</b> Factor out t: ${M('I(t) = t(400 − 40t)')}. So ${M('t = 0')} or ${M('400 − 40t = 0')}, which gives ${M('t = 10')}.</li>
        <li><b>The vertex is halfway between.</b> ${M('(0 + 10) ÷ 2 = 5')}</li>
        <li><b>Find the income there.</b> ${M('I(5) = 400(5) − 40(5)² = 2000 − 1000 = 1000')}</li>
      </ol>
      <p>So a ticket price of <b>$5</b> gives the maximum income, <b>$1,000</b>.</p>
      <p class="tip">Why does income go back down? Raising the price brings in more per ticket, but fewer people buy tickets. At $10 nobody comes.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const c=concert(r,used); used.push(c); const z=c.A/c.B, Im=c.I(c.h);
        return {
        label:`Maximum of ${M('I(t) = '+c.Is)}`,
        prompt:`${CONTEXT(c)}Which ticket price gives the maximum income?`,
        final:`A ticket price of $${c.h} gives the maximum income, ${$$(Im)}.`,
        figure:cgraph(c,['I'],[[0,0,CCOL.I],[z,0,CCOL.I],[c.h,Im,'#1b2b2a']]), figBottom:true,
        steps:[
          {type:'choice', text:`What shape is the graph of ${M('I(t) = '+c.Is)}?`, correct:0, options:[
            {t:'A parabola that opens down, so it has a maximum.', why:`Right. The t² term, −${c.B}t², is negative, so it opens down.`},
            {t:'A parabola that opens up, so it has a minimum.', why:`Look at the sign of the t² term: −${c.B}t². Negative means it opens down.`},
            {t:'A straight line.', why:'It has a t² term, so it’s a parabola, not a line.'}]},
          {text:`To find where the income is 0, start by factoring out t.`, small:`Both terms in ${c.Is} have a t. Pull one t out front and write what’s left inside the parentheses.`, tpl:`I(t) = t([]&nbsp;−&nbsp;[]t)`, tight:'mid', ans:[c.A,c.B],
           check:v=>(near(v[0],c.A)&&near(v[1],c.B))?{ok:true,msg:`I(t) = t(${c.A} − ${c.B}t)`}
             :(near(v[1],-c.B))?{hint:'The minus sign is already there. Type the number without a minus.'}
             :{hint:`Divide each term by t: ${c.A}t ÷ t = ?, and ${c.B}t² ÷ t = ?t.`}},
          {text:`Split up the factors and set each one equal to 0. Factor 1, t, is already solved: t = 0. Solve factor 2 for t.`, small:`Add ${c.B}t to both sides, then divide by ${c.B}.`, tpl:`Factor 1:  t = 0  ✓\nFactor 2:  ${c.A} − ${c.B}t = 0\nt = []`, ans:[z],
           hint:v=>near(v[0],-z)?'Check the sign. The price should be positive.':near(v[0],c.A-c.B)?`Divide, don’t subtract: ${c.A} ÷ ${c.B}.`:`${c.A} = ${c.B}t, so t = ${c.A} ÷ ${c.B}.`,
           ok:`The two solutions are t = 0 and t = ${z}.`},
          {type:'choice', text:'What do t = 0 and t = '+z+' mean in context? The band brings in $0 income when…', correct:0, options:[
            {t:`tickets are free ($0), or tickets cost $${z}.`, why:`Right. Free tickets bring in nothing, and at $${z} nobody buys a ticket.`},
            {t:`the band sells 0 tickets or ${z} tickets.`, why:'t is the ticket price, not the number of tickets.'},
            {t:`the operating cost is $0 or $${z}.`, why:'These are inputs to I(t), so they’re ticket prices. Cost is a different function.'}]},
          {text:'The maximum is halfway between those two prices. Find the ticket price.', tpl:'t = $[]', ans:[c.h],
           hint:v=>near(v[0],z)?'That’s where income is 0. Take the average of 0 and '+z+'.':`(0 + ${z}) ÷ 2 = ?`, ok:`The maximum is at t = $${c.h}.`},
          {sum:'Replace every t with the input.', text:`t is a placeholder. Replace every t with the input, ${c.h}.`, tpl:`I([]) = ${c.A}([]) − ${c.B}([])²`, tight:true, ans:[c.h,c.h,c.h], quiet:true,
           check:v=>v.every(x=>near(x,c.h))?{ok:true}:{hint:`All three boxes get the same number: the ticket price, ${c.h}.`}},
          {showPrev:true, text:`Type it into your calculator to find the maximum income, ${M('I('+c.h+')')}.`, small:'Type it in yourself, with the parentheses. Use the x² or ^ key for the square.', tpl:`I(${c.h}) = $[]`, ans:[Im],
           hint:v=>near(v[0],c.A*c.h-c.B*c.h*2)?'The ² means multiply the number by itself, not by 2. Use the x² or ^2 key.':near(v[0],c.A*c.h-(c.B*c.h)**2)?`Only the ${c.h} is squared, not the ${c.B}.`:'Check what you typed against the line above, one piece at a time.',
           ok:`The maximum income is ${$$(Im)}.`},
          {type:'choice', text:`How do you know $${c.h} gives the most income?`, correct:0, options:[
            {t:`It’s the vertex of the parabola, halfway between the prices where income is 0, so I(t) is highest there.`, why:`Right. The parabola opens down, so its vertex at t = ${c.h} is the highest point.`},
            {t:`It’s the highest price people will pay.`, why:`People still buy tickets above $${c.h}, but income starts going down because fewer people come.`},
            {t:`The operating cost is lowest there.`, why:'This question is only about income, I(t). Cost doesn’t affect it.'}]}
        ]}});
    }
  }]
};
return APP;
})();
