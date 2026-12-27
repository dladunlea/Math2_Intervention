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
      {text:`<b>Break-even</b> means the profit is 0, so ${M(c.Ps+' = 0')}. This is a <b>quadratic equation</b>, at² + bt + c = 0. Identify the <b>coefficients</b> a and b and the <b>constant</b> c.`, sum:'Identify a, b and c.', small:'Include negative signs. Use the - key.', tpl:'a = []\nb = []\nc = []', ans:[a,b,cc],
       hint:v=>(near(v[0],-a)||near(v[2],-cc))?'Check the signs. a and c are negative.':'a is the coefficient of t², b is the coefficient of t and c is the constant.',
       ok:`a = ${N(a)}, b = ${b}, c = ${N(cc)}`},
      {text:'The <b>discriminant</b> is b² − 4ac, the part of the quadratic formula under the square root. <b>Substitute</b> (replace) each letter with its number.', sum:'Substitute into the discriminant.', small:'The order is b, then a, then c.', tpl:'([])²&nbsp;−&nbsp;4([])([])', tight:'mid', ans:[b,a,cc], quiet:true,
       check:v=>(near(v[0],b)&&near(v[1],a)&&near(v[2],cc))?{ok:true}:(near(v[1],-a)||near(v[2],-cc))?{hint:'Check the signs. a and c are negative.'}:{hint:'The first box is b. Then a, then c.'}},
      {showPrev:true, text:'Use a calculator to <b>evaluate</b> the discriminant. Evaluate means find the value.', sum:'Evaluate the discriminant.', small:'Enter it with the parentheses.', how:`${N(b*b)} − ${N(4*a*cc)} = ${N(D)}`, tpl:'b² − 4ac = []', ans:[D], raw:false,
       hint:v=>near(v[0],b*b+4*a*cc)?'Check the signs. Subtract 4ac.':'Check that your calculator matches the line above.',
       ok:`b² − 4ac = ${D.toLocaleString('en-US')}`},
      {text:`The <b>square root</b> of a number is what you multiply by itself to get that number. Use a calculator to find ${M(SQ(D.toLocaleString('en-US')))}.`, sum:'Find the square root of the discriminant.', show:`${N(sq)} × ${N(sq)} = ${D.toLocaleString('en-US')}`, tpl:`${SQ(D.toLocaleString('en-US'))} = []`, ans:[sq],
       hint:v=>near(v[0],D/2)?'That’s half. Use the square root key on your calculator.':'Use the square root key on your calculator.', ok:`${SQ(D.toLocaleString('en-US'))} = ${sq}`},
      {text:`The <b>quadratic formula</b> gives the solutions of a quadratic equation. ${M('t = '+SF('−b ± '+SQ('b² − 4ac'),'2a'))} becomes ${M('t = '+SF(`−${b} ± ${sq}`,`2(${N(a)})`))}. Find both solutions.`, sum:'Use the quadratic formula.', small:'± means there are two solutions. Add to find one, and subtract to find the other.', how:`(−${b} + ${sq}) ÷ (${N(2*a)}) = ${c.r1}, and (−${b} − ${sq}) ÷ (${N(2*a)}) = ${c.r2}. These are the break-even prices.`, tpl:'t = $[]  and  t = $[]', ans:[c.r1,c.r2],
       check:v=>((near(v[0],c.r1)&&near(v[1],c.r2))||(near(v[0],c.r2)&&near(v[1],c.r1)))?{ok:true,msg:`The break-even prices are $${c.r1} and $${c.r2}.`}
         :(near(v[0],-c.r1)||near(v[1],-c.r2)||near(v[0],-c.r2)||near(v[1],-c.r1))?{hint:`Check the sign. A negative divided by a negative is positive.`}
         :{hint:`Find −${b} + ${sq} and −${b} − ${sq}. Then divide each one by ${N(2*a)}.`}},
    ].concat(mode==='pl'?[
      {type:'choice', text:'The band makes a <b>profit</b> when P(t) is positive. Which ticket prices make a profit?', sum:'Find the prices that make a profit.', correct:0, options:[
        {t:`Between $${c.r1} and $${c.r2}`, why:'Right. The parabola opens down, so P(t) is positive between the break-even prices.'},
        {t:`Below $${c.r1} or above $${c.r2}`, why:`Those prices lose money. For example, substitute ${c.r2+1}: P(${c.r2+1}) = ${$$(c.P(c.r2+1))}.`},
        {t:`Any price above $${c.r1}`, why:`Substitute a price above $${c.r2}: P(${c.r2+1}) = ${$$(c.P(c.r2+1))}. That’s a loss.`}]},
      {type:'choice', text:'The band has a <b>loss</b> (loses money) when P(t) is negative. Which ticket prices lose money?', sum:'Find the prices that lose money.', correct:1, options:[
        {t:`Between $${c.r1} and $${c.r2}`, why:'Those prices make a profit.'},
        {t:`Below $${c.r1} or above $${c.r2}`, why:`Right. P(t) is negative below $${c.r1} and above $${c.r2}.`},
        {t:`Only above $${c.r2}`, why:`Very low prices lose money too. Substitute ${Math.max(0,c.r1-1)}: P(${Math.max(0,c.r1-1)}) = ${$$(c.P(Math.max(0,c.r1-1)))}.`}]}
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
  heading:'Find the profit function, the break-even prices and the maximum profit',
  need:'You’ll need a calculator and scratch paper.',
  parts:[
  {
    name:'Profit function',
    lesson:`<h2>Writing the profit function</h2>
      <p><b>Income</b> is the money coming in. <b>Cost</b> is the money going out. <b>Profit</b> is the money left after you pay the cost.</p>
      <div class="rule">Profit = Income − Cost<br>P(t) = I(t) − C(t)</div>
      <p>Find the profit function for ${M('I(t) = 400t − 40t²')} and ${M('C(t) = 720 − 40t')}.</p>
      <ol class="worked">
        <li><b>Substitute</b> the income and cost functions. ${M('P(t) = (400t − 40t²) − (720 − 40t)')}</li>
        <li><b>Distribute</b> the negative sign to both terms of the cost. ${M('400t − 40t² − 720 + 40t')}</li>
        <li><b>Combine like terms</b> and write the function in <b>standard form</b>, with the largest exponent first. ${M('P(t) = −40t² + 440t − 720')}</li>
      </ol>
      <p class="tip">To <b>distribute</b> the negative sign, change the sign of every term in the parentheses: −(720 − 40t) = −720 <b>+</b> 40t</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const c=concert(r,used); used.push(c); c.t6=c.r1+2;
        return {
        label:`Find P(t) from ${M('I(t) = '+c.Is)}`,
        prompt:`${CONTEXT(c)}Find the profit function ${M('P(t)')} in standard form.`,
        final:`P(t) = ${c.Ps}`,
        figure:cgraph(c,['I','C','P'],[[c.r1,0,CCOL.P],[c.r2,0,CCOL.P]]), figBottom:true,
        steps:[
          {text:`<b>Profit</b> is the money left after you pay the cost. If tickets cost $${c.t6}, the income is ${$$(c.I(c.t6))} and the cost is ${$$(c.C(c.t6))}. What is the profit?`, sum:'Find the profit for one ticket price.', show:`${c.I(c.t6)} − ${c.C(c.t6)} = ${c.I(c.t6)-c.C(c.t6)}`, tpl:'Profit = $[]', ans:[c.I(c.t6)-c.C(c.t6)],
           hint:v=>near(v[0],c.I(c.t6)+c.C(c.t6))?'Cost is money going out. Subtract it from the income.':near(v[0],c.C(c.t6)-c.I(c.t6))?'Start with the income, then subtract the cost.':`Income minus cost: ${c.I(c.t6)} − ${c.C(c.t6)}`,
           ok:`The profit is ${$$(c.I(c.t6)-c.C(c.t6))}.`},
          {type:'choice', text:'Which function gives the profit for any ticket price t?', sum:'Choose the profit function.', correct:0, options:[
            {t:M('P(t) = I(t) − C(t)'), why:'Right. Profit is income minus cost.'},
            {t:M('P(t) = C(t) − I(t)'), why:'Start with the income, then subtract the cost.'},
            {t:M('P(t) = I(t) + C(t)'), why:'Cost is money going out, so subtract it.'},
            {t:M('P(t) = I(t) × C(t)'), why:'You found the profit by subtracting, not multiplying.'}]},
          {text:`<b>Substitute</b> means replace. Substitute the income and cost functions into P(t) = I(t) − C(t).`, sum:'Substitute the income and cost functions.', small:`I(t) = ${c.Is} and C(t) = ${c.Cs}`, tpl:`P(t) = ([]t&nbsp;−&nbsp;[]t²)|− ([]&nbsp;−&nbsp;[]t)`, tight:'mid', ans:[c.A,c.B,c.F,c.B],
           check:v=>(near(v[0],c.A)&&near(v[1],c.B)&&near(v[2],c.F)&&near(v[3],c.B))?{ok:true,msg:`P(t) = (${c.Is}) − (${c.Cs})`}
             :(near(v[0],c.F)||near(v[2],c.A))?{hint:'The income function goes first: P(t) = I(t) − C(t).'}
             :{hint:`I(t) = ${c.Is} goes in the first parentheses and C(t) = ${c.Cs} goes in the second.`}},
          {type:'choice', cols:2, text:`To <b>distribute</b> the negative sign, change the sign of every term in the parentheses. What is ${M(`−(${c.Cs})`)}?`, sum:'Distribute the negative sign.', correct:0, options:[
            {t:`−${c.F} + ${c.B}t`, why:`Right. Both signs change: ${c.F} becomes −${c.F}, and −${c.B}t becomes +${c.B}t.`},
            {t:`−${c.F} − ${c.B}t`, why:`Change the sign of the second term too: −${c.B}t becomes +${c.B}t.`},
            {t:`${c.F} − ${c.B}t`, why:'Those are the same signs as before. Change the sign of every term.'},
            {t:`${c.F} + ${c.B}t`, why:`Change the sign of the first term too: ${c.F} becomes −${c.F}.`}]},
          {text:'<b>Like terms</b> have the same variable and the same exponent. Combine the like terms. Write the function in <b>standard form</b>, with the largest exponent first.', sum:'Combine like terms and write in standard form.', how:`The like terms are ${c.A}t and ${c.B}t: ${c.A}t + ${c.B}t = ${c.A+c.B}t. So P(t) = ${c.Ps}`, small:`${M(`P(t) = ${c.A}t − ${c.B}t² − ${c.F} + ${c.B}t`)}. For subtraction, type a negative number, like -3.`, tpl:'P(t) = []t² + []t|+&nbsp;[]', tight:'mid', ans:[-c.B,c.A+c.B,-c.F],
           hint:v=>near(v[1],c.A-c.B)?`The like terms are ${c.A}t and ${c.B}t. Add them.`:near(v[0],c.B)?`The t² term is −${c.B}t².`:near(v[2],c.F)?`The constant is −${c.F}.`:`Standard form goes in order: the t² term, the t term, then the constant.`,
           ok:`P(t) = ${c.Ps}`}
        ]}});
    }
  },
  {
    name:'Profit or loss',
    lesson:`<h2>Profit, loss and break-even</h2>
      <p>The band makes a <b>profit</b> when income is greater than cost. It has a <b>loss</b> when cost is greater than income. <b>Break-even</b> means income equals cost, so the profit is 0.</p>
      <p>Example: ${M('I(t) = 400t − 40t²')}, ${M('C(t) = 720 − 40t')}, and ${M('P(t) = −40t² + 440t − 720')}. Move the slider to change the ticket price.</p>
      <div class="bew">
        <label class="bew-sl">Ticket price: <b id="bewT"></b><input type="range" id="bewR" min="0" max="11" step="0.5" value="5"></label>
        <div class="duo">
          <figure><figcaption><b style="color:#2563eb">I(t)</b> income and <b style="color:#c0392b">C(t)</b> cost</figcaption><div class="plot" id="bewA"></div><p class="bew-v" id="bewVA"></p><p class="bew-c" id="bewCA"></p></figure>
          <figure><figcaption><b style="color:#2e7d4f">P(t)</b> profit</figcaption><div class="plot" id="bewB"></div><p class="bew-v" id="bewVB"></p><p class="bew-c" id="bewCB"></p></figure>
        </div>
      </div>
      <p>The break-even prices are the solutions of ${M('P(t) = 0')}. Find them with the <b>quadratic formula</b>:</p>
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
        ca.textContent=z?'Break-even: income equals cost.':p>0?'Profit: income is greater than cost.':'Loss: cost is greater than income.';
        cb.textContent=z?'Break-even: P(t) = 0.':p>0?'Profit: P(t) is positive.':'Loss: P(t) is negative.';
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
    name:'Maximum profit',
    lesson:`<h2>Finding the maximum profit</h2>
      <p>The <b>maximum profit</b> is the greatest profit the band can make. It’s at the <b>vertex</b>, the highest point on the parabola. The vertex is halfway between the <b>break-even prices</b>, where the profit is 0.</p>
      <p>For ${M('P(t) = −40t² + 440t − 720')}, the break-even prices are $2 and $9.</p>
      <ol class="worked">
        <li><b>Find the average of the break-even prices.</b> ${M('(2 + 9) ÷ 2 = 5.5')}, so the ticket price is <b>$5.50</b>.</li>
        <li><b>Evaluate the profit function.</b> ${M('P(5.5) = −40(5.5)² + 440(5.5) − 720 = 490')}, so the maximum profit is <b>$490</b>.</li>
        <li><b>Compare.</b> The maximum income is at $5, but the maximum profit is at $5.50.</li>
      </ol>
      <p class="tip">The prices are different because profit depends on income <b>and</b> cost.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const c=concert(r,used); used.push(c); const Pm=c.P(c.hp), Im=c.I(c.h);
        return {
        label:`Max profit for ${M('P(t) = '+c.Ps)}`,
        prompt:`${CONTEXT(c,[['Profit','P(t) = '+c.Ps]])}The break-even prices are $${c.r1} and $${c.r2}. The maximum income is at ${PR(c.h)}. Find the price that gives the maximum profit.`,
        final:`The maximum profit is ${$$(Pm)}, when tickets cost ${PR(c.hp)}.`,
        figure:cgraph(c,['I','C','P'],[[c.h,Im,CCOL.I],[c.hp,Pm,CCOL.P]],`Maximum income at ${PR(c.h)}. Maximum profit at ${PR(c.hp)}.`), figBottom:true,
        steps:[
          {text:`The maximum profit is at the <b>vertex</b>, the highest point on the parabola. The vertex is halfway between the break-even prices. Find the <b>average</b> of ${c.r1} and ${c.r2}.`, sum:'Find the ticket price at the vertex.', small:'Average: add the two numbers, then divide by 2. Decimals are okay.', how:`(${c.r1} + ${c.r2}) ÷ 2 = ${c.hp}`, tpl:'t = $[]', ans:[c.hp],
           hint:v=>near(v[0],c.h)?`That’s the price for the maximum income. For profit, find the average of the break-even prices, ${c.r1} and ${c.r2}.`:`(${c.r1} + ${c.r2}) ÷ 2 = ?`, ok:`The maximum profit is when tickets cost ${PR(c.hp)}.`},
          {sum:`Substitute ${c.hp} for t.`, text:`<b>Substitute</b> means replace a variable with a number. Substitute ${c.hp} for every t.`, tpl:`P([]) = −${c.B}([])²|+ ${c.A+c.B}([])&nbsp;−&nbsp;${c.F}`, tight:'mid', ans:[c.hp,c.hp,c.hp], quiet:true,
           check:v=>v.every(x=>near(x,c.hp))?{ok:true}:{hint:`Use the ticket price, ${c.hp}, in every box.`}},
          {showPrev:true, text:`Use a calculator to <b>evaluate</b> ${M('P('+c.hp+')')}. This is the maximum profit.`, sum:'Evaluate to find the maximum profit.', small:'Enter it with the parentheses. Use the x² key on your calculator to square.', how:`−${c.B}(${c.hp})² + ${c.A+c.B}(${c.hp}) − ${c.F} = ${N(Pm)}`, tpl:`P(${c.hp}) = $[]`, ans:[Pm],
           hint:v=>near(v[0],-c.B*c.hp*2+(c.A+c.B)*c.hp-c.F)?'To square a number, multiply it by itself, not by 2.':near(v[0],-((c.B*c.hp)**2)+(c.A+c.B)*c.hp-c.F)||near(v[0],(c.B*c.hp)**2+(c.A+c.B)*c.hp-c.F)?`Only ${c.hp} is squared, not −${c.B}. Put parentheses around ${c.hp} only.`:'Check that your calculator matches the line above.',
           ok:`The maximum profit is ${$$(Pm)}.`},
          {type:'choice', text:`The maximum profit is at ${PR(c.hp)}, but the maximum income is at ${PR(c.h)}. Why are the prices different?`, sum:'Explain why the prices are different.', correct:1, options:[
            {t:'They should be the same. It’s a rounding error.', why:`Both prices are exact. ${PR(c.hp)} and ${PR(c.h)} are different prices.`},
            {t:'Profit depends on both income and cost.', why:'Right. When the ticket price is a little higher, the cost goes down, so the profit is greater.'},
            {t:'The maximum profit is always at a lower price.', why:`Here it’s at a higher price. ${PR(c.hp)} is greater than ${PR(c.h)}.`}]}
        ]}});
    }
  }]
};
return APP;
})();
