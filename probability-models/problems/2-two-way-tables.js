/* Section 2: lessons and problems. The tables are in tables.js */
SECTIONS[2]=(()=>{
const L=twt(LESSON_TABLE), pick=r=>twt(fromList(TABLES,EXAMPLES,r));
/* P(A) or P(B): one total over the grand total */
function oneEvent(t,k){
  const nm=t[k], is=t[k+'is'], n=k==='A'?t.nA:t.nB, line=k==='A'?'row':'column';
  return {shared:t.shared,label:Pr(nm),prompt:`Find ${Pr(nm)}.`,final:`${Pr(nm)} = ${n}/${t.N} ${HUND(n/t.N)}`,
    steps:[{text:`${Pr(nm)} means the probability that the ${t.one} ${is}. The <b>total</b> for ${nm} is at the end of its ${line}. The <b>grand total</b> counts every ${t.one}.`,sum:'Find the two totals.',tpl:`${nm} total = []\nGrand total = []`,ans:[n,t.N],
        howFig:t.table((k==='A'?'a':'b')+' n'),hint:v=>near(v[0],t.N)&&near(v[1],n)?'These are switched.':near(v[0],t.both)?`That is only one cell. Use the total of the whole ${line}.`:near(v[0],n)?'The grand total is in the bottom right corner of the table.':`Find ${nm} in the table. Go to the end of that ${line}.`},
      probStep({showPrev:true,text:`<b>Probability</b> = the number in the event ÷ the grand total.`,sum:'Write the probability.',small:'Type a fraction, or a decimal rounded to the nearest hundredth.',tpl:`${Pr(nm)} = []`,how:`${n} ÷ ${t.N} ${HUND(n/t.N)}`,ok:`${Pr(nm)} = ${n}/${t.N} ${HUND(n/t.N)}`,hintText:`Divide the ${nm} total by the grand total.`},[[`${n}/${t.N}`,n/t.N]])]};
}
const F=s=>M(s);
const APP={title:'Two-Way Tables: AND / OR',unit:STUDY.unit,heading:'Use a two-way table to find probabilities',need:'You’ll need a calculator.',
  parts:[
  {name:'P(A)',
    lesson:`<h2>Two-way tables</h2><p>A <b>two-way table</b> sorts each person into one row and one column.</p><p>${LESSON_TABLE.intro} One customer is chosen at random. Find ${Pr('Cone')}.</p>${L.table('a n')}
      <ol class="worked"><li><b>Read the notation.</b> ${Pr('Cone')} means the probability that the customer orders a cone.</li><li><b>Find the total for Cone.</b> It is at the end of the row: 120.</li><li><b>Find the grand total.</b> It is in the bottom right corner: 200.</li><li><b>Divide.</b> ${F('120/200 = 0.6')}</li></ol>`,
    make:r=>[oneEvent(pick(r),'A')]},
  {name:'P(B)',
    lesson:`<h2>Totals in a column</h2><p>Some events are in a <b>column</b>. The column total is at the bottom. Find ${Pr('Kid')}.</p>${L.table('b n')}
      <ol class="worked"><li><b>Find the total for Kid.</b> It is at the bottom of the column: 110.</li><li><b>Find the grand total:</b> 200.</li><li><b>Divide.</b> ${F('110/200 = 0.55')}</li></ol>`,
    make:r=>[oneEvent(pick(r),'B')]},
  {name:'AND',
    lesson:`<h2>AND</h2><p><b>AND</b> means both events happen. In a table, use the <b>one cell</b> where the row and the column meet. Find ${Pr('Cone AND Kid')}.</p>${L.table('ab n')}
      <ol class="worked"><li><b>Find the cell where Cone and Kid meet:</b> 80. These customers order a cone and are kids.</li><li><b>Divide by the grand total.</b> ${F('80/200 = 0.4')}</li></ol>`,
    make(r){const t=pick(r), nm=`${t.A} AND ${t.B}`;return [{shared:t.shared,label:Pr(nm),prompt:`Find ${Pr(nm)}.`,final:`${Pr(nm)} = ${t.both}/${t.N} ${HUND(t.both/t.N)}`,steps:[
      {type:'choice',text:`What does ${Pr(nm)} mean?`,sum:'Read the notation.',correct:0,options:[
        {t:`The probability that the ${t.one} ${t.Ais} and ${t.Bis}.`,why:'Right. AND means both events happen.'},{t:`The probability that the ${t.one} ${t.Ais} or ${t.Bis}.`,why:'That is OR. AND means both events happen.'},{t:`The probability that the ${t.one} ${t.Ais}.`,why:'That is only one event. AND means both events happen.'}]},
      {text:`Find the <b>cell</b> where the ${t.A} row and the ${t.B} column meet. How many ${t.many} are in both?`,sum:'Find the cell for both events.',tpl:'Number in both = []',ans:[t.both],howFig:t.table('ab'),hint:v=>near(v[0],t.nA)||near(v[0],t.nB)?'That is a total. Find the one cell where the row and column meet.':near(v[0],t.nA+t.nB)?'Do not add the totals. Find the one cell where the row and column meet.':`Put one finger on ${t.A} and one finger on ${t.B}. Find where they meet.`},
      probStep({showPrev:true,text:'<b>Probability</b> = the number in both ÷ the grand total.',sum:'Write the probability.',small:'Type a fraction, or a decimal rounded to the nearest hundredth.',tpl:`P(A AND B) = []`,how:`${t.both} ÷ ${t.N} ${HUND(t.both/t.N)}`,ok:`${t.both}/${t.N} ${HUND(t.both/t.N)}`,wrong:v=>near(v[0],t.both/t.nA)||near(v[0],t.both/t.nB)?`Divide by the grand total, ${t.N}. The ${t.one} is chosen from everyone.`:'',hintText:`Divide ${t.both} by the grand total.`},[[`${t.both}/${t.N}`,t.both/t.N]])]}]}},
  {name:'OR',
    lesson:`<h2>OR</h2><p><b>OR</b> means at least one of the events happens: A, B, or both. Use the <b>addition rule</b>:</p>
      <p>${F('P(A OR B) = P(A) + P(B) − P(A AND B)')}</p><p>Find ${Pr('Cone OR Kid')}.</p>${L.table('row col ab')}
      <ol class="worked"><li><b>Add the two totals.</b> ${F('120 + 110')} counts the 80 kids with cones <b>twice</b>, once in each total.</li><li><b>Subtract the 80 one time.</b> ${F('120 + 110 − 80 = 150')}</li><li><b>Divide by the grand total.</b> ${F('150/200 = 0.75')}</li></ol>
      <p class="tip"><b>What if nothing is in both?</b> Roll one die. You cannot roll a 2 and a 5 at the same time. These events are <b>mutually exclusive</b>, so there is nothing to subtract: ${F('P(2 OR 5) = 1/6 + 1/6 = 2/6')}. You will see this word again in Section 4.</p>`,
    make(r){const t=pick(r), nm=`${t.A} OR ${t.B}`, sum=t.nA+t.nB;return [{shared:t.shared,label:Pr(nm),prompt:`Find ${Pr(nm)}.`,final:`${Pr(nm)} = ${t.or}/${t.N} ${HUND(t.or/t.N)}`,steps:[
      {type:'choice',text:`<b>OR</b> means at least one event happens. Which ${t.many} count for ${Pr(nm)}?`,sum:'Decide who counts for OR.',correct:0,options:[
        {t:`Each ${t.one} that ${t.Ais}, ${t.Bis}, or both.`,why:'Right. OR includes A, B, and both.'},{t:`Only each ${t.one} that ${t.Ais} and ${t.Bis}.`,why:'That is AND. OR means at least one of the events happens.'},{t:`Each ${t.one} that ${t.Ais} or ${t.Bis}, but not both.`,why:'OR includes both. Those are counted too.'}]},
      {text:`Add the two totals. The ${t.many} in both are counted <b>twice</b>, so subtract that cell one time.`,sum:'Add the totals, then subtract the ones in both.',tpl:`[] + [] − [] = []`,ans:[t.nA,t.nB,t.both,t.or],howFig:t.table('row col ab'),how:`${t.A} total + ${t.B} total − the cell for both.`,ok:`${t.or} ${t.many} are in at least one of the events.`,
        check:v=>{const tot=(near(v[0],t.nA)&&near(v[1],t.nB))||(near(v[0],t.nB)&&near(v[1],t.nA));
          if(!tot) return {hint:`Start with the ${t.A} total and the ${t.B} total.`}; if(!near(v[2],t.both)) return {hint:`Subtract the cell where ${t.A} and ${t.B} meet.`};
          if(!near(v[3],t.or)) return {hint:near(v[3],sum)?`Subtract the ${t.both} that were counted twice.`:'Add the first two numbers, then subtract the third.'}; return {ok:true,msg:`${t.or} ${t.many} are in at least one of the events.`}}},
      probStep({showPrev:true,text:'<b>Probability</b> = the number in the event ÷ the grand total.',sum:'Write the probability.',small:'Type a fraction, or a decimal rounded to the nearest hundredth.',tpl:'P(A OR B) = []',how:`${t.or} ÷ ${t.N} ${HUND(t.or/t.N)}`,ok:`${t.or}/${t.N} ${HUND(t.or/t.N)}`,hintText:`Divide ${t.or} by the grand total, ${t.N}.`},[[`${t.or}/${t.N}`,t.or/t.N]])]}]}}]
};
return APP;
})();
