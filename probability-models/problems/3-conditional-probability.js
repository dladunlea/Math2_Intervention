/* Section 3: lessons and problems. The tables are in tables.js */
SECTIONS[3]=(()=>{
const L=twt(LESSON_TABLE), pick=r=>twt(fromList(TABLES,EXAMPLES,r,3));
/* P(E | G): G is the condition */
function given(t,E,G){
  const g=t[G], e=t[E], n=G==='A'?t.nA:t.nB, other=G==='A'?t.nB:t.nA, line=G==='A'?'row':'column', nm=`${e} | ${g}`, P=`P(<i>${e}</i> | <i>${g}</i>)`;
  return {shared:t.shared,label:P,prompt:`Find ${P}.`,final:`${P} = ${t.both}/${n} ${HUND(t.both/n)}`,steps:[
    {type:'choice',text:`The bar | means <b>given</b>. What comes after the bar is the <b>condition</b>, the part you already know is true. What does ${P} mean?`,sum:'Read the notation.',correct:0,options:[
      {t:`The probability that a ${t.one} ${t[E+'is']}, if you know the ${t.one} ${t[G+'is']}.`,why:`Right. The condition is ${g}.`},
      {t:`The probability that a ${t.one} ${t[G+'is']}, if you know the ${t.one} ${t[E+'is']}.`,why:`This is switched. The condition comes after the bar: ${g}.`},
      {t:`The probability that a ${t.one} ${t[E+'is']} and ${t[G+'is']}, out of everyone.`,why:'That is AND. The bar | means given.'}].map(o=>({...o,t:o.t.replace(/\ba (?=[aeiou])/g,'an ')}))},
    {text:`Use only the ${g} ${line}. Ignore the rest of the table. The total of this ${line} is the <b>bottom</b> of the fraction. What is the total?`,sum:'Find the total for the condition.',tpl:`${g} total = []`,ans:[n],howFig:t.table(G==='A'?'row':'col'),hint:v=>near(v[0],t.N)?`That is the grand total. You know the condition is ${g}, so use only that ${line}.`:near(v[0],other)?`That is the ${e} total. The condition comes after the bar: ${g}.`:`Find the total of the ${g} ${line}.`},
    {text:`Stay in the ${g} ${line}. How many of these ${t.many} are also in ${e}? This number is the <b>top</b> of the fraction.`,sum:'Find the number in both.',tpl:'Number in both = []',ans:[t.both],howFig:t.table((G==='A'?'row':'col')+' ab'),hint:v=>near(v[0],other)?`That is the total for ${e}. Use the one cell in the ${g} ${line}.`:`Find the cell where ${e} and ${g} meet.`},
    probStep({showPrev:true,text:'Write the <b>conditional probability</b>. Divide the number in both by the total for the condition.',sum:'Write the conditional probability.',small:'Type a fraction, or a decimal rounded to the nearest hundredth.',tpl:`${P.replace('|','&#124;')} = []`,how:`${t.both} ÷ ${n} ${HUND(t.both/n)}`,ok:`${P} = ${t.both}/${n} ${HUND(t.both/n)}`,
      wrong:v=>near(v[0],t.both/t.N)?`Divide by the ${g} total, ${n}, not the grand total.`:near(v[0],t.both/other)?`You used the ${e} total. The condition is ${g}.`:'',hintText:`Divide ${t.both} by ${n}.`},[[`${t.both}/${n}`,t.both/n]])]};
}
const APP={title:'Conditional Probability',unit:STUDY.unit,heading:'Find a probability when you already know something',need:'You’ll need a calculator.',
  parts:[
  {name:'P(B | A)',
    lesson:`<h2>Conditional probability</h2><p><b>Conditional probability</b> is the probability of an event when you already know that something else is true.</p>
      <p>${M('P(B | A)')} is read “the probability of B, <b>given</b> A.” The part after the bar is the <b>condition</b>.</p><p>Find P(<i>Kid</i> | <i>Cone</i>). You know the customer orders a cone. What is the probability that the customer is a kid?</p>${L.table('row ab')}
      <ol class="worked"><li><b>Find the condition.</b> Cone is after the bar, so use only the Cone row.</li><li><b>Bottom:</b> the Cone total is 120.</li><li><b>Top:</b> 80 of these customers are kids.</li><li><b>Divide.</b> ${M('80/120 ≈ 0.67')}</li></ol>
      <p class="tip">Do not use the grand total. You already know the customer is in the Cone row.</p>`,
    make:r=>[given(pick(r),'B','A')]},
  {name:'P(A | B)',
    lesson:`<h2>Switching the condition</h2><p>${M('P(A | B)')} and ${M('P(B | A)')} have the same top number, but the condition is different. The bottom number changes.</p><p>Find P(<i>Cone</i> | <i>Kid</i>). Now you know the customer is a kid.</p>${L.table('col ab')}
      <ol class="worked"><li><b>Find the condition.</b> Kid is after the bar, so use only the Kid column.</li><li><b>Bottom:</b> the Kid total is 110.</li><li><b>Top:</b> 80 of these customers order a cone.</li><li><b>Divide.</b> ${M('80/110 ≈ 0.73')}</li></ol>
      <p>P(<i>Kid</i> | <i>Cone</i>) was 80/120. The answers are different because the condition is different.</p>`,
    make:r=>[given(pick(r),'A','B')]}]
};
return APP;
})();
