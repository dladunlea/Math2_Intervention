/* Section 8: lessons and problems */
SECTIONS[8]=(()=>{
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

/* Part 2, problem 2: break-even prices with the quadratic formula, then the I and C intersection */
function quadQ(c,mode){
  const a=-c.B, b=c.A+c.B, cc=-c.F, D=b*b-4*a*cc, sq=Math.sqrt(D), hp=c.hp;
  const pts=[[c.r1,c.I(c.r1),'#1b2b2a'],[c.r2,c.I(c.r2),'#1b2b2a']];
  return {
    label:mode==='pl'?`Profit and loss for ${M('P(t) = '+c.Ps)}`:`Break-even and max-profit price for ${M('P(t) = '+c.Ps)}`,
    prompt:mode==='pl'?`The profit for a concert is shown below, where t is the ticket price in dollars.${FNS([['Profit','P(t) = '+c.Ps]])}Use the quadratic formula to find the break-even prices. Then decide which prices make a profit and which lose money.`
      :`${CONTEXT(c,[['Profit','P(t) = '+c.Ps]])}Use the quadratic formula to find the break-even prices, then find the price for the maximum profit.`,
    final:mode==='pl'?`Profit between $${c.r1} and $${c.r2} · loss below $${c.r1} or above $${c.r2}`:`Break-even is when ticket prices are $${c.r1} and $${c.r2} · Max profit is when ticket prices are ${PR(hp)}`,
    figure:mode==='pl'?cgraph(c,['P'],[[c.r1,0,CCOL.P],[c.r2,0,CCOL.P]]):undefined, figBottom:true,
    steps:[
      {text:`Break-even means the profit is 0: ${M(c.Ps+' = 0')}. Find a, b and c.`, small:'a goes with t², b goes with t, c is the number. Keep the signs.', tpl:'a = []\nb = []\nc = []', ans:[a,b,cc],
       hint:v=>(near(v[0],-a)||near(v[2],-cc))?'Keep the minus signs. a and c are negative here.':'Read the numbers in front of t², in front of t, and the number alone.',
       ok:`a = ${N(a)}, b = ${b}, c = ${N(cc)}`},
      {text:'Find the discriminant, b² − 4ac. First replace each letter with its number.', tpl:'([])²&nbsp;−&nbsp;4([])([])', tight:'mid', ans:[b,a,cc], quiet:true,
       check:v=>(near(v[0],b)&&near(v[1],a)&&near(v[2],cc))?{ok:true}:(near(v[1],-a)||near(v[2],-cc))?{hint:'Keep the signs. a and c are negative, so type them with a minus.'}:{hint:'The first box is b. Then a, then c.'}},
      {showPrev:true, text:'Type it into your calculator.', small:'Remember, two negatives will multiply to a positive. Don’t forget to type the parentheses.', tpl:'b² − 4ac = []', ans:[D], raw:false,
       hint:v=>near(v[0],b*b+4*a*cc)?'Check the signs. −4 times a negative times a negative is negative.':'Check what you typed against the line above, one piece at a time.',
       ok:`b² − 4ac = ${D.toLocaleString('en-US')}`},
      {text:`Take the square root: ${M(SQ(D.toLocaleString('en-US')))}.`, tpl:`${SQ(D.toLocaleString('en-US'))} = []`, ans:[sq],
       hint:v=>near(v[0],D/2)?'Square root, not divide by 2. Use the √ key.':'Use the √ key on your calculator.', ok:`${SQ(D.toLocaleString('en-US'))} = ${sq}`},
      {text:`Now use the formula. ${M('t = '+SF('−b ± '+SQ('b² − 4ac'),'2a'))} becomes ${M('t = '+SF(`−${b} ± ${sq}`,`2(${N(a)})`))}. Find both answers.`, small:'Do the + one, then the − one. Dividing by a negative flips the sign.', tpl:'t = $[]  and  t = $[]', ans:[c.r1,c.r2],
       check:v=>((near(v[0],c.r1)&&near(v[1],c.r2))||(near(v[0],c.r2)&&near(v[1],c.r1)))?{ok:true,msg:`The band breaks even at $${c.r1} and $${c.r2}.`}
         :(near(v[0],-c.r1)||near(v[1],-c.r2)||near(v[0],-c.r2)||near(v[1],-c.r1))?{hint:`Check the sign. The bottom, 2(${N(a)}), is negative, and so is the top, so the answer is positive.`}
         :{hint:`Work out the top two ways: −${b} + ${sq}, and −${b} − ${sq}. Divide each by 2(${N(a)}) = ${N(2*a)}.`}},
    ].concat(mode==='pl'?[
      {type:'choice', text:'Which ticket prices make a profit?', correct:0, options:[
        {t:`Between $${c.r1} and $${c.r2}`, why:'Right. The parabola opens down, so it’s above the t-axis between the break-even prices.'},
        {t:`Below $${c.r1} or above $${c.r2}`, why:`Those lose money. Try a price outside, like $${c.r2+1}: P(${c.r2+1}) = ${$$(c.P(c.r2+1))}.`},
        {t:`Any price above $${c.r1}`, why:`Try a price above $${c.r2}, like $${c.r2+1}: P(${c.r2+1}) = ${$$(c.P(c.r2+1))}. That’s a loss.`}]},
      {type:'choice', text:'Which ticket prices lose money?', correct:1, options:[
        {t:`Between $${c.r1} and $${c.r2}`, why:'Those make a profit. Look outside the break-even prices.'},
        {t:`Below $${c.r1} or above $${c.r2}`, why:'Right. Outside the break-even prices, the parabola is below the t-axis, so profit is negative.'},
        {t:`Only above $${c.r2}`, why:`Very cheap tickets lose money too. Try $${Math.max(0,c.r1-1)}: P(${Math.max(0,c.r1-1)}) = ${$$(c.P(Math.max(0,c.r1-1)))}.`}]}
    ]:[
      {type:'choice', text:`Here are the graphs of income ${M('I(t)')} (blue) and cost ${M('C(t)')} (red). The black points are at the break-even prices, $${c.r1} and $${c.r2}. What is happening at those points?`,
       fig:()=>plotSVG({view:cview(c,['I','C']),fs:[{f:c.I,color:CCOL.I},{f:c.C,color:CCOL.C}]},pts.map(p=>[N(p[0]),N(p[1]),p[2]]),true)+'<p class="muted" style="font-size:.8rem;margin:0">Horizontal axis: ticket price t in dollars. Vertical axis: dollars.</p>',
       correct:0, options:[
        {t:'Income equals cost, so the graphs cross and the profit is $0.', why:`Right. P(t) = I(t) − C(t), so P = 0 exactly when I = C. The zeros of P are the same t values as where the I and C graphs intersect.`},
        {t:'Income is $0.', why:`The income is ${$$(c.I(c.r1))} at $${c.r1}, not $0. It’s the profit that’s $0.`},
        {t:'The band makes its most money.', why:'The most profit is between the break-even prices, not at them.'}]},
      {text:`The break-even points were t = ${c.r1} and t = ${c.r2}. The maximum profit occurs halfway between. What ticket price is halfway between ${c.r1} and ${c.r2}?`, small:'Average the two break-even prices by adding them and then dividing by 2. That will be the middle number.', tpl:'t = $[]', ans:[hp],
       hint:v=>near(v[0],c.h)?'That’s the max income price. Average the break-even prices instead.':near(v[0],c.r2-c.r1)?'That’s the distance between them. Add them, then divide by 2.':`Add ${c.r1} and ${c.r2}, then divide by 2.`,
       ok:`The maximum profit is at ${PR(hp)}, halfway between $${c.r1} and $${c.r2}.`}
    ])};
}

const APP={
  title:'Profit',
  unit:STUDY.unit,
  heading:'Find the profit function, the break-even prices, and the most profitable price',
  intro:'Each question starts with a short lesson, then walks you through the problem one step at a time. A wrong answer gets you a hint. Each version has different numbers. Keep a calculator and scratch paper handy.',
  parts:[
  {
    name:'Profit function',
    lesson:`<h2>Profit is income minus cost</h2>
      <p><b>Profit is the money the band gets to keep.</b> Income is the money coming in from tickets. Cost is the money going out to run the concert. Whatever comes in, minus whatever goes out, is what’s left.</p>
      <p>Say tickets cost $6. The band brings in ${M('I(6) = $960')} and spends ${M('C(6) = $480')}. It keeps ${M('960 − 480 = $480')}. That’s the profit, ${M('P(6) = $480')}.</p>
      <div class="rule">Profit = Income − Cost &nbsp;&nbsp;→&nbsp;&nbsp; P(t) = I(t) − C(t)</div>
      <p>To get the profit for <b>any</b> ticket price t, subtract the whole functions. With ${M('I(t) = 400t − 40t²')} and ${M('C(t) = 720 − 40t')}:</p>
      <ol class="worked">
        <li><b>Subtract.</b> ${M('P(t) = I(t) − C(t) = (400t − 40t²) − (720 − 40t)')}</li>
        <li><b>Distribute the minus sign</b> to everything in the cost. ${M('400t − 40t² − 720 + 40t')}</li>
        <li><b>Combine like terms.</b> ${M('P(t) = −40t² + 440t − 720')}</li>
      </ol>
      <p class="tip">The most common mistake is forgetting to distribute the minus. −(720 − 40t) is −720 <b>+</b> 40t.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const c=concert(r,used); used.push(c); c.t6=c.r1+2;
        return {
        label:`Find P(t) from ${M('I(t) = '+c.Is)}`,
        prompt:`${CONTEXT(c)}Find the profit function ${M('P(t)')} in standard form.`,
        final:`P(t) = ${c.Ps}`,
        figure:cgraph(c,['I','C','P'],[[c.r1,0,CCOL.P],[c.r2,0,CCOL.P]]), figBottom:true,
        steps:[
          {text:`Start with one ticket price. If tickets cost $${c.t6}, the band brings in ${M('I('+c.t6+') = '+$$(c.I(c.t6)))} and spends ${M('C('+c.t6+') = '+$$(c.C(c.t6)))}. How much money does the band keep?`, tpl:'Profit = $[]', ans:[c.I(c.t6)-c.C(c.t6)],
           hint:v=>near(v[0],c.I(c.t6)+c.C(c.t6))?'The cost is money going out, so subtract it. Don’t add.':near(v[0],c.C(c.t6)-c.I(c.t6))?'Start with the money coming in, then take away the money going out.':`Money in minus money out: ${c.I(c.t6)} − ${c.C(c.t6)}.`,
           ok:`The band keeps ${$$(c.I(c.t6)-c.C(c.t6))}. That’s the profit.`},
          {type:'choice', text:'So which formula gives the profit for any ticket price t?', correct:0, options:[
            {t:M('P(t) = I(t) − C(t)'), why:'Right. Money coming in minus money going out.'},
            {t:M('P(t) = C(t) − I(t)'), why:'That’s backwards. Start with the income, then take away the cost.'},
            {t:M('P(t) = I(t) + C(t)'), why:'The cost is money the band spends, so it gets subtracted, not added.'},
            {t:M('P(t) = I(t) × C(t)'), why:'You just found the profit by subtracting. Multiplying would give a huge number that means nothing.'}]},
          {text:`Profit is income minus cost. Write the subtraction, with each function in parentheses.`, small:'Type the number from each function. The t’s are already there.', tpl:`P(t) = ([]t&nbsp;−&nbsp;[]t²)|− ([]&nbsp;−&nbsp;[]t)`, tight:'mid', ans:[c.A,c.B,c.F,c.B],
           check:v=>(near(v[0],c.A)&&near(v[1],c.B)&&near(v[2],c.F)&&near(v[3],c.B))?{ok:true,msg:`P(t) = (${c.Is}) − (${c.Cs})`}
             :(near(v[0],c.F)||near(v[2],c.A))?{hint:'Income comes first, then subtract the cost. P(t) = I(t) − C(t).'}
             :{hint:`I(t) = ${c.Is} goes in the first parentheses and C(t) = ${c.Cs} goes in the second.`}},
          {type:'choice', cols:2, text:`Distribute the minus sign to <b>both</b> terms in the cost. What is ${M(`−(${c.Cs})`)}?`, correct:0, options:[
            {t:`−${c.F} + ${c.B}t`, why:`Right. The minus changes the sign of both terms: −${c.F}, and −(−${c.B}t) = +${c.B}t.`},
            {t:`−${c.F} − ${c.B}t`, why:`The minus has to reach the second term too. −(−${c.B}t) is +${c.B}t.`},
            {t:`${c.F} − ${c.B}t`, why:'That’s the cost without the minus. The minus changes the sign of every term.'},
            {t:`${c.F} + ${c.B}t`, why:`The ${c.F} has to change sign too: −(${c.F}) = −${c.F}.`}]},
          {text:'Combine like terms and write it in standard form.', small:`${M(`P(t) = ${c.A}t − ${c.B}t² − ${c.F} + ${c.B}t`)}. Type a negative number for a minus sign.`, tpl:'P(t) = []t² + []t|+&nbsp;[]', tight:'mid', ans:[-c.B,c.A+c.B,-c.F],
           hint:v=>near(v[1],c.A-c.B)?`The t terms are +${c.A}t and +${c.B}t. Add them.`:near(v[0],c.B)?`The t² term is −${c.B}t².`:near(v[2],c.F)?`The number is −${c.F}.`:`Put the t² term first, then the t terms combined, then the number.`,
           ok:`P(t) = ${c.Ps}`}
        ]}});
    }
  },
  {
    name:'Profit or loss',
    lesson:`<h2>Profit, loss and break-even</h2>
      <p>Example: ${M('I(t) = 400t − 40t²')}, ${M('C(t) = 720 − 40t')}, and ${M('P(t) = −40t² + 440t − 720')}. Drag the slider (or tap either graph) to change the ticket price.</p>
      <div class="bew">
        <label class="bew-sl">Ticket price: <b id="bewT"></b><input type="range" id="bewR" min="0" max="11" step="0.5" value="5"></label>
        <div class="duo">
          <figure><figcaption><b style="color:#2563eb">I(t)</b> income and <b style="color:#c0392b">C(t)</b> cost</figcaption><div class="plot" id="bewA"></div><p class="bew-v" id="bewVA"></p><p class="bew-c" id="bewCA"></p></figure>
          <figure><figcaption><b style="color:#2e7d4f">P(t)</b> profit</figcaption><div class="plot" id="bewB"></div><p class="bew-v" id="bewVB"></p><p class="bew-c" id="bewCB"></p></figure>
        </div>
      </div>
      <p>To find the break-even prices, use the quadratic formula (or factoring) to find when ${M('P(t) = 0')}.</p>
      <div class="rule">t = ${SF('−b ± '+SQ('b² − 4ac'),'2a')}</div>`,
    init(card){
      const B=40,A=400,F=720, I=t=>A*t-B*t*t, C=t=>F-B*t, P=t=>I(t)-C(t);
      const vA={xmin:-1,xmax:11,ymin:-400,ymax:1200,ystep:200,ylab:400,xlab:1}, vB={xmin:-1,xmax:11,ymin:-1200,ymax:800,ystep:200,ylab:400,xlab:1};
      const el=id=>card.querySelector('#'+id), R=el('bewR');
      const vline=(v,t)=>{const m=pmap(v);return `<line x1="${m.X(t)}" y1="${PP}" x2="${m.X(t)}" y2="${PH-PP}" stroke="#a87a1f" stroke-width="2" stroke-dasharray="4 4"/>`};
      const money=x=>$$(x);
      function draw(t){
        const i=I(t),c=C(t),p=P(t), z=Math.abs(p)<1e-9;
        el('bewT').textContent=PR(t);
        el('bewA').innerHTML=plotSVG({view:vA,fs:[{f:I,color:'#2563eb'},{f:C,color:'#c0392b'}]},[[t,i,'#2563eb'],[t,c,'#c0392b']],true).replace('</svg>',vline(vA,t)+'</svg>');
        el('bewB').innerHTML=plotSVG({view:vB,fs:[{f:P,color:'#2e7d4f'}]},[[t,p,'#2e7d4f']],true).replace('</svg>',vline(vB,t)+'</svg>');
        el('bewVA').innerHTML=`<span style="color:#2563eb">I(${t}) = ${money(i)}</span><br><span style="color:#c0392b">C(${t}) = ${money(c)}</span>`;
        el('bewVB').innerHTML=`<span style="color:#2e7d4f">P(${t}) = ${money(i)} − ${money(c)}</span><br><b style="color:#2e7d4f">= ${money(p)}</b>`;
        const ca=el('bewCA'), cb=el('bewCB');
        ca.className=cb.className='bew-c '+(z?'even':p>0?'gain':'loss');
        ca.textContent=z?'Break-even is where income and cost cross.':p>0?'Income is more than cost = making money.':'Cost is more than income = losing money.';
        cb.textContent=z?'The break-even prices are where P(t) = 0.':p>0?'Positive profit = making money.':'Negative profit = losing money.';
      }
      R.addEventListener('input',()=>draw(+R.value));
      ['bewA','bewB'].forEach(id=>{const box=el(id);
        const set=e=>{const svg=box.querySelector('svg'); if(!svg) return; const rc=svg.getBoundingClientRect();
          const px=(e.clientX-rc.left)/rc.width*PW, t=Math.min(11,Math.max(0,Math.round(pmap(vA).ix(px)*2)/2)); R.value=t; draw(t)};
        box.addEventListener('pointerdown',e=>{set(e);box.setPointerCapture&&box.setPointerCapture(e.pointerId)});
        box.addEventListener('pointermove',e=>{if(e.buttons) set(e)});
      });
      draw(+R.value);
    },
    make(r){
      const used=[]; return [0,1].map(k=>{const c=concert(r,used); used.push(c); return quadQ(c,k===0?'pl':'cross')});
    }
  },
  {
    name:'Max profit vs. max income',
    lesson:`<h2>The best price for profit isn’t the best price for income</h2>
      <p>With ${M('P(t) = −40t² + 440t − 720')}, the break-even prices are $2 and $9:</p>
      <ol class="worked">
        <li><b>Max profit is halfway between the break-even prices.</b> ${M('(2 + 9) ÷ 2 = 5.5')}, so the best price is <b>$5.50</b>.</li>
        <li><b>Find the profit there.</b> ${M('P(5.5) = −40(5.5)² + 440(5.5) − 720 = 490')}, so the max profit is <b>$490</b>.</li>
        <li><b>Compare.</b> The max income was at $5, but the max profit is at $5.50.</li>
      </ol>
      <p class="tip">Why? The cost, ${M('C(t) = 720 − 40t')}, goes <b>down</b> as the ticket price goes up, because fewer people come. Subtracting a cost that shrinks pushes the best profit price a little higher than the best income price.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const c=concert(r,used); used.push(c); const Pm=c.P(c.hp), Im=c.I(c.h);
        return {
        label:`Max profit for ${M('P(t) = '+c.Ps)}`,
        prompt:`${CONTEXT(c,[['Profit','P(t) = '+c.Ps]])}The break-even prices are $${c.r1} and $${c.r2}. The maximum income is at $${c.h}. Find the price that gives the maximum profit.`,
        final:`Max profit ${$$(Pm)} at ${PR(c.hp)} · max income ${$$(Im)} at $${c.h}`,
        figure:cgraph(c,['I','C','P'],[[c.h,Im,CCOL.I],[c.hp,Pm,CCOL.P]],`Max income at $${c.h}; max profit at ${PR(c.hp)}.`), figBottom:true,
        steps:[
          {text:`The break-even points are t = ${c.r1} and t = ${c.r2}. The maximum profit occurs halfway between. What ticket price is halfway between ${c.r1} and ${c.r2}?`, small:'Average the two break-even prices by adding them and then dividing by 2. That will be the middle number.', tpl:'t = $[]', ans:[c.hp],
           hint:v=>near(v[0],c.h)?`That’s the max income price. For profit, average the break-even prices, ${c.r1} and ${c.r2}.`:`(${c.r1} + ${c.r2}) ÷ 2 = ?`, ok:`The max profit is at ${PR(c.hp)}.`},
          {sum:'Replace every t with the input.', text:`t is a placeholder. Replace every t with the input, ${c.hp}.`, tpl:`P([]) = −${c.B}([])²|+ ${c.A+c.B}([])&nbsp;−&nbsp;${c.F}`, tight:'mid', ans:[c.hp,c.hp,c.hp], quiet:true,
           check:v=>v.every(x=>near(x,c.hp))?{ok:true}:{hint:`All three boxes get the same number: the ticket price, ${c.hp}.`}},
          {showPrev:true, text:`Type it into your calculator to find the maximum profit, ${M('P('+c.hp+')')}.`, small:'Type it in yourself, with the parentheses. Use the x² or ^ key for the square.', tpl:`P(${c.hp}) = $[]`, ans:[Pm],
           hint:v=>near(v[0],-c.B*c.hp*2+(c.A+c.B)*c.hp-c.F)?'The ² means multiply the number by itself, not by 2.':near(v[0],-((c.B*c.hp)**2)+(c.A+c.B)*c.hp-c.F)||near(v[0],(c.B*c.hp)**2+(c.A+c.B)*c.hp-c.F)?`Only the ${c.hp} is squared, not the −${c.B}. Keep the parentheses around just the ${c.hp}.`:'Check what you typed against the line above, one piece at a time.',
           ok:`The maximum profit is ${$$(Pm)}.`},
          {type:'choice', text:`Why isn’t the max-profit price ($${c.hp.toFixed(2)}) the same as the max-income price ($${c.h})?`, correct:1, options:[
            {t:'It should be the same. The difference is a rounding error.', why:`The numbers are exact. ${PR(c.hp)} really is a different price.`},
            {t:'Profit also depends on the cost, not just income. You may bring in a little less money, but it also costs much less to run the event.', why:'Right. Higher ticket prices mean fewer people come, so it costs less to run the concert. That savings makes a slightly higher price the best for profit.'},
            {t:'Profit is always at a lower price than income.', why:`Here it’s at a higher price: ${PR(c.hp)} is more than $${c.h}.`}]}
        ]}});
    }
  }]
};
return APP;
})();
