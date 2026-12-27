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
  heading:'Evaluate and explain functions, and find the maximum income',
  need:'You’ll need a calculator and scratch paper.',
  parts:[
  {
    name:'Input and output',
    lesson:`<h2>Inputs and outputs</h2>
      <p>A <b>function</b> gives one output for each input. The <b>input</b> is the number you put in. The <b>output</b> is the number you get out.</p>
      <p><b>Income</b> is money coming in. <b>Cost</b> is money going out. A band uses two functions to plan a concert. In both, the input is t, the ticket price in dollars.</p>
      <div class="boxwrap" style="overflow-x:auto"><table style="border-collapse:collapse;font-size:.95rem;min-width:420px">
        <thead><tr><th style="text-align:left;padding:6px 10px;border-bottom:2px solid var(--rule)">Function</th><th style="text-align:left;padding:6px 10px;border-bottom:2px solid var(--rule)">Input</th><th style="text-align:left;padding:6px 10px;border-bottom:2px solid var(--rule)">Output</th></tr></thead>
        <tbody>
          <tr><td style="padding:6px 10px;border-bottom:1px solid var(--rule)"><b>I(t)</b>, income</td><td style="padding:6px 10px;border-bottom:1px solid var(--rule)">t = ticket price ($)</td><td style="padding:6px 10px;border-bottom:1px solid var(--rule)">money coming in ($)</td></tr>
          <tr><td style="padding:6px 10px"><b>C(t)</b>, cost</td><td style="padding:6px 10px">t = ticket price ($)</td><td style="padding:6px 10px">money spent to run the concert ($)</td></tr>
        </tbody></table></div>
      <ol class="worked">
        <li><b>The letter names the function.</b> I is income and C is cost.</li>
        <li><b>The number in parentheses is the input,</b> the ticket price.</li>
        <li><b>The number after the equal sign is the output,</b> the income or cost in dollars.</li>
      </ol>
      <p>${M('I(6) = 960')} means that if tickets cost <b>$6</b>, the income is <b>$960</b>. ${M('C(6) = 480')} means that if tickets cost <b>$6</b>, the cost is <b>$480</b>.</p>
      <p class="tip">Read ${M('I(6)')} as “I of 6.” It does not mean I times 6.</p>`,
    make(r){
      const c=concert(r), ta=r.int(2,2*c.h-1); let tb=r.int(2,2*c.h-1); if(tb===ta) tb=ta===2?3:ta-1;
      const Xa=c.I(ta), Yb=c.C(tb);
      return [{
        label:'What do t, I(t) and C(t) mean?',
        prompt:`${CONTEXT(c)}What do the parts of each function mean?`,
        final:`t is the input (ticket price). I(t) is income and C(t) is cost, both outputs in dollars.`,
        steps:[
          {type:'choice', text:'The <b>input</b> of a function is the number you put in. What does the input <b>t</b> represent?', sum:'Identify the input, t.', correct:0, options:[
            {t:'The input: the ticket price in dollars.', why:'Right. t is the input of both functions.'},
            {t:'The output: the income in dollars.', why:'Income is an output. t is the input.'},
            {t:'The number of tickets sold.', why:'Read the problem again. t is the ticket price, not the number of tickets.'}]},
          {type:'choice', text:`The <b>output</b> of a function is the number you get out. What does the output ${M('I(t)')} represent?`, sum:'Identify the output of I(t).', correct:1, options:[
            {t:'The ticket price.', why:'The ticket price is the input, t. I(t) is the output.'},
            {t:'The income: money coming in, in dollars.', why:'Right. I(t) is the income when the ticket price is t.'},
            {t:'The cost of running the concert.', why:'The cost is C(t). The letter names the function.'}]},
          {type:'choice', text:'<b>Cost</b> is the money spent to run the concert. Which function gives the cost?', sum:'Identify the cost function.', correct:1, options:[
            {t:M('I(t) = '+c.Is), why:'I(t) is the income, the money coming in.'},
            {t:M('C(t) = '+c.Cs), why:'Right. C(t) is the cost when the ticket price is t.'}]}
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
    lesson:`<h2>Evaluating a function</h2>
      <p>To <b>evaluate</b> a function, <b>substitute</b> a number for the variable and simplify. Substitute means replace.</p>
      <p>A band’s <b>income</b> (money coming in) is ${M('I(t) = 400t − 40t²')}. Its <b>cost</b> (money going out) is ${M('C(t) = 720 − 40t')}. The input t is the ticket price in dollars.</p>
      <ol class="worked">
        <li><b>Evaluate I(6).</b> ${M('I(6) = 400(6) − 40(6)² = 2400 − 1440 = 960')}</li>
        <li><b>Explain it.</b> If tickets cost $6, the income is <b>$960</b>.</li>
        <li><b>Evaluate C(6).</b> ${M('C(6) = 720 − 40(6) = 720 − 240 = 480')}</li>
        <li><b>Explain it.</b> If tickets cost $6, the cost of the concert is <b>$480</b>.</li>
      </ol>
      <p class="tip">The number in parentheses is the <b>input</b>, the ticket price. The answer is the <b>output</b>, the income or cost in dollars.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const c=concert(r,used); used.push(c);
        let t0=c.h; for(let g=0;g<20&&(t0===c.h);g++) t0=r.int(2,2*c.h-1);
        const X=c.I(t0), Y=c.C(t0);
        return {
        label:`I(${t0}) and C(${t0})`,
        prompt:`${CONTEXT(c)}Find ${M('I('+t0+')')} and ${M('C('+t0+')')}, and explain what they mean.`,
        final:`I(${t0}) = ${$$(X)} and C(${t0}) = ${$$(Y)}`,
        steps:[
          {sum:`Substitute ${t0} for t.`, text:`<b>Substitute</b> means replace a variable with a number. Substitute the input, ${t0}, for every t.`, tpl:`I([]) = ${c.A}([]) − ${c.B}([])²`, tight:true, ans:[t0,t0,t0],
           quiet:true,
           check:v=>v.every(x=>near(x,t0))?{ok:true}
             :{hint:`Use the ticket price, ${t0}, in every box.`}},
          {showPrev:true, text:`<b>Evaluate</b> means find the value. Use a calculator to evaluate ${M('I('+t0+')')}.`, sum:`Evaluate I(${t0}).`, small:'Enter it with the parentheses. Use the x² key on your calculator to square.', how:`${c.A}(${t0}) − ${c.B}(${t0})² = ${N(c.A*t0)} − ${N(c.B*t0*t0)} = ${N(X)}`, tpl:`I(${t0}) = $[]`, ans:[X],
           hint:v=>near(v[0],c.A*t0-c.B*t0*2)?'To square a number, multiply it by itself, not by 2.':near(v[0],c.A*t0-(c.B*t0)**2)?`Only ${t0} is squared, not ${c.B}. Put parentheses around ${t0} only.`:near(v[0],c.A*t0+c.B*t0*t0)?'Check the sign. Subtract.':'Check that your calculator matches the line above.',
           ok:`I(${t0}) = ${$$(X)}`},
          {type:'choice', text:`The input is the ticket price and the output is the income. What does ${M('I('+t0+') = '+N(X))} mean?`, sum:`Explain I(${t0}).`, correct:0, options:[
            {t:`If tickets cost $${t0}, the income is ${$$(X)}.`, why:`Right. The input is $${t0} and the output is ${$$(X)}.`},
            {t:`If tickets cost ${$$(X)}, the income is $${t0}.`, why:`The input and output are switched. ${t0} is in the parentheses, so it’s the ticket price.`},
            {t:`The concert sells ${t0} tickets for ${$$(X)}.`, why:'t is the ticket price, not the number of tickets.'},
            {t:`The profit is ${$$(X)}.`, why:'I is income, the money coming in. Profit is income minus cost.'}]},
          {sum:`Substitute ${t0} for t in C(t).`, text:`Substitute the input, ${t0}, for every t in the cost function.`, tpl:`C([]) = ${c.F} − ${c.B}([])`, tight:true, ans:[t0,t0],
           quiet:true,
           hint:()=>`Use the ticket price, ${t0}, in both boxes.`},
          {showPrev:true, text:`Use a calculator to evaluate ${M('C('+t0+')')}.`, sum:`Evaluate C(${t0}).`, how:`${c.F} − ${c.B}(${t0}) = ${c.F} − ${N(c.B*t0)} = ${N(Y)}`, tpl:`C(${t0}) = $[]`, ans:[Y],
           hint:v=>near(v[0],c.F+c.B*t0)?'Check the sign. Subtract.':'Check that your calculator matches the line above.',
           ok:`C(${t0}) = ${$$(Y)}`},
          {type:'choice', text:`The input is the ticket price and the output is the cost. What does ${M('C('+t0+') = '+N(Y))} mean?`, sum:`Explain C(${t0}).`, correct:1, options:[
            {t:`One ticket costs ${$$(Y)}.`, why:`The ticket price is the input, $${t0}. The output is the cost of the concert.`},
            {t:`If tickets cost $${t0}, the cost of the concert is ${$$(Y)}.`, why:`Right. The input is $${t0} and the output is ${$$(Y)}.`},
            {t:`If tickets cost $${t0}, the income is ${$$(Y)}.`, why:'C is cost, the money going out. I is income.'}]},
          {type:'choice', text:`A function with t² is <b>quadratic</b>, and its graph is a <b>parabola</b>. A function with only t is <b>linear</b>, and its graph is a <b>line</b>. Which graph is ${M('I(t) = '+c.Is)} and which is ${M('C(t) = '+c.Cs)}?`, sum:'Match each function to its graph.',
           fig:()=>plotSVG({view:cview(c,['I','C']),fs:[{f:c.I,color:CCOL.I},{f:c.C,color:CCOL.C}]},[[N(t0),N(X),CCOL.I],[N(t0),N(Y),CCOL.C]],true)+'<p class="muted" style="font-size:.8rem;margin:0">Horizontal axis: ticket price t in dollars. Vertical axis: dollars.</p>',
           correct:0, options:[
            {t:'The parabola is I(t) and the line is C(t).', why:`Right. I(t) has a t² term. C(t) does not.`},
            {t:'The line is I(t) and the parabola is C(t).', why:`Look for t². I(t) = ${c.Is} has a t² term, so its graph is a parabola.`}]}
        ]}});
    }
  },
  {
    name:'Maximum income',
    lesson:`<h2>Finding the maximum income</h2>
      <p>The <b>maximum</b> is the greatest value of a function. On a parabola that opens down, the maximum is at the <b>vertex</b>, the highest point.</p>
      <p>${M('I(t) = 400t − 40t²')} opens down because the t² term is negative. Find the ticket price with the maximum income.</p>
      <ol class="worked">
        <li><b>Find where the income is 0.</b> Factor out t, the <b>common factor</b>: ${M('I(t) = t(400 − 40t)')}. So ${M('t = 0')} or ${M('400 − 40t = 0')}, which gives ${M('t = 10')}.</li>
        <li><b>Find the average.</b> The vertex is halfway between 0 and 10. ${M('(0 + 10) ÷ 2 = 5')}</li>
        <li><b>Evaluate the function</b> to find the maximum income. ${M('I(5) = 400(5) − 40(5)² = 2000 − 1000 = 1000')}</li>
      </ol>
      <p>The maximum income is <b>$1,000</b>, when tickets cost <b>$5</b>.</p>
      <p class="tip">When the price is too high, fewer people buy tickets, so the income goes down.</p>`,
    make(r){
      const used=[]; return [0,1].map(()=>{const c=concert(r,used); used.push(c); const z=c.A/c.B, Im=c.I(c.h);
        return {
        label:`Maximum of ${M('I(t) = '+c.Is)}`,
        prompt:`${CONTEXT(c)}Which ticket price gives the maximum income?`,
        final:`The maximum income is ${$$(Im)}, when tickets cost ${PR(c.h)}.`,
        figure:cgraph(c,['I'],[[0,0,CCOL.I],[z,0,CCOL.I],[c.h,Im,'#1b2b2a']]), figBottom:true,
        steps:[
          {type:'choice', text:`A function with t² is <b>quadratic</b>, and its graph is a <b>parabola</b>. If the t² term is negative, the parabola opens down. Describe the graph of ${M('I(t) = '+c.Is)}.`, sum:'Describe the graph.', correct:0, options:[
            {t:'A parabola that opens down, so it has a maximum.', why:`Right. The t² term is −${c.B}t². It’s negative, so the vertex is the highest point.`},
            {t:'A parabola that opens up, so it has a minimum.', why:`Look at the sign of the t² term: −${c.B}t². Negative means the parabola opens down.`},
            {t:'A line.', why:'The function has a t² term, so the graph is a parabola.'}]},
          {text:`A <b>common factor</b> is a factor that every term has. Both terms of ${M(c.Is)} have the common factor t. Factor out t.`, sum:'Factor out the common factor, t.', small:'Divide each term by t. Write the results in the parentheses.', how:`${c.A}t ÷ t = ${c.A}, and ${c.B}t² ÷ t = ${c.B}t.`, tpl:`I(t) = t([]&nbsp;−&nbsp;[]t)`, tight:'mid', ans:[c.A,c.B],
           check:v=>(near(v[0],c.A)&&near(v[1],c.B))?{ok:true,msg:`I(t) = t(${c.A} − ${c.B}t)`}
             :(near(v[1],-c.B))?{hint:'The subtraction sign is already there. Type a positive number.'}
             :{hint:`Divide each term by t: ${c.A}t ÷ t = ?, and ${c.B}t² ÷ t = ?t.`}},
          {text:`If two factors multiply to 0, one of them must equal 0. The first factor gives t = 0. Set the second factor equal to 0 and solve for t.`, sum:'Set each factor equal to 0 and solve.', small:`Add ${c.B}t to both sides, then divide both sides by ${c.B}.`, how:`${c.A} = ${c.B}t, so t = ${c.A} ÷ ${c.B} = ${z}.`, tpl:`First factor: t = 0\nSecond factor: ${c.A} − ${c.B}t = 0\nt = []`, ans:[z],
           hint:v=>near(v[0],-z)?'Check the sign. A ticket price is positive.':near(v[0],c.A-c.B)?`Divide: ${c.A} ÷ ${c.B}.`:`${c.A} = ${c.B}t, so t = ${c.A} ÷ ${c.B}.`,
           ok:`The income is 0 when t = 0 and when t = ${z}.`},
          {type:'choice', text:`t is the ticket price. What do t = 0 and t = ${z} mean? The income is $0 when…`, sum:'Explain what the solutions mean.', correct:0, options:[
            {t:`tickets are free ($0), or tickets cost $${z}.`, why:`Right. If tickets are free, there is no income. At $${z}, nobody buys a ticket.`},
            {t:`the band sells 0 tickets or ${z} tickets.`, why:'t is the ticket price, not the number of tickets.'},
            {t:`the cost of the concert is $0 or $${z}.`, why:'These are inputs of I(t), so they are ticket prices. Cost is a different function.'}]},
          {text:`The maximum is at the <b>vertex</b>, the highest point on this parabola. The vertex is halfway between 0 and ${z}. Find the <b>average</b> of 0 and ${z}.`, sum:'Find the ticket price at the vertex.', small:'Average: add the two numbers, then divide by 2.', how:`(0 + ${z}) ÷ 2 = ${c.h}`, tpl:'t = $[]', ans:[c.h],
           hint:v=>near(v[0],z)?'That’s where the income is 0. Find the average of 0 and '+z+'.':`(0 + ${z}) ÷ 2 = ?`, ok:`The maximum income is when tickets cost ${PR(c.h)}.`},
          {sum:`Substitute ${c.h} for t.`, text:`<b>Substitute</b> means replace a variable with a number. Substitute ${c.h} for every t.`, tpl:`I([]) = ${c.A}([]) − ${c.B}([])²`, tight:true, ans:[c.h,c.h,c.h], quiet:true,
           check:v=>v.every(x=>near(x,c.h))?{ok:true}:{hint:`Use the ticket price, ${c.h}, in every box.`}},
          {showPrev:true, text:`Use a calculator to <b>evaluate</b> ${M('I('+c.h+')')}. This is the maximum income.`, sum:'Evaluate to find the maximum income.', small:'Enter it with the parentheses. Use the x² key on your calculator to square.', how:`${c.A}(${c.h}) − ${c.B}(${c.h})² = ${N(c.A*c.h)} − ${N(c.B*c.h*c.h)} = ${N(Im)}`, tpl:`I(${c.h}) = $[]`, ans:[Im],
           hint:v=>near(v[0],c.A*c.h-c.B*c.h*2)?'To square a number, multiply it by itself, not by 2.':near(v[0],c.A*c.h-(c.B*c.h)**2)?`Only ${c.h} is squared, not ${c.B}.`:'Check that your calculator matches the line above.',
           ok:`The maximum income is ${$$(Im)}.`},
          {type:'choice', text:`How do you know that ${PR(c.h)} gives the maximum income?`, sum:'Explain why it’s the maximum.', correct:0, options:[
            {t:`It’s at the vertex, the highest point on the parabola.`, why:`Right. The parabola opens down, so the vertex is the maximum.`},
            {t:`It’s the highest price people will pay.`, why:`People still buy tickets above ${PR(c.h)}, but the income goes down because fewer people come.`},
            {t:`The cost is lowest at that price.`, why:'This question is about income, I(t), not cost.'}]}
        ]}});
    }
  }]
};
return APP;
})();
