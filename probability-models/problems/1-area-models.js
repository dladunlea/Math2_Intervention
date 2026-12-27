/* Section 1: lessons and problems */
SECTIONS[1]=(()=>{
/* one situation: A and B = [title, top, bottom], yes and no = labels in the model,
   both, none, one, oneNot = how each question reads */
const LIST=[
  {text:'At Cedar High School, about 25% or 1 in 4 students play a sport. Two students are chosen at random.',A:['1st student',1,4],B:['2nd student',1,4],yes:'Sport',no:'No sport',both:'both students play a sport',none:'both students do NOT play a sport',one:'only one of the two students plays a sport',oneNot:'only one of the two students does NOT play a sport'},
  {text:'At Maple High School, about 30% or 3 in 10 students have a part-time job. Two students are chosen at random.',A:['1st student',3,10],B:['2nd student',3,10],yes:'Job',no:'No job',both:'both students have a part-time job',none:'both students do NOT have a part-time job',one:'only one of the two students has a part-time job',oneNot:'only one of the two students does NOT have a part-time job'},
  {text:'At Cedar Middle School, about 75% or 3 in 4 students ride the bus. At Maple Middle School, about 20% or 1 in 5 students ride the bus. One student is chosen at random from each school.',A:['Cedar',3,4],B:['Maple',1,5],yes:'Bus',no:'No bus',both:'both students ride the bus',none:'both students do NOT ride the bus',one:'only one of the two students rides the bus',oneNot:'only one of the two students does NOT ride the bus'},
  {text:'In Bay City, about 60% or 3 in 5 adults have a library card. Two adults are chosen at random.',A:['1st adult',3,5],B:['2nd adult',3,5],yes:'Card',no:'No card',both:'both adults have a library card',none:'both adults do NOT have a library card',one:'only one of the two adults has a library card',oneNot:'only one of the two adults does NOT have a library card'},
  {text:'About 10% or 1 in 10 people are left-handed. Two people are chosen at random.',A:['1st person',1,10],B:['2nd person',1,10],yes:'Left',no:'Right',both:'both people write with the left hand',none:'both people do NOT write with the left hand',one:'only one of the two people writes with the left hand',oneNot:'only one of the two people does NOT write with the left hand'},
  {text:'At Oak High School, about 75% or 3 in 4 students bring lunch from home. Two students are chosen at random.',A:['1st student',3,4],B:['2nd student',3,4],yes:'Brings',no:'Buys',both:'both students bring lunch from home',none:'both students do NOT bring lunch from home',one:'only one of the two students brings lunch from home',oneNot:'only one of the two students does NOT bring lunch from home'},
  {text:'On Elm Street, about 40% or 2 in 5 families have a dog. On Pine Street, about 70% or 7 in 10 families have a dog. One family is chosen at random from each street.',A:['Elm',2,5],B:['Pine',7,10],yes:'Dog',no:'No dog',both:'both families have a dog',none:'both families do NOT have a dog',one:'only one of the two families has a dog',oneNot:'only one of the two families does NOT have a dog'},
  {text:'In Hill Town, about 70% or 7 in 10 families have a pet. Two families are chosen at random.',A:['1st family',7,10],B:['2nd family',7,10],yes:'Pet',no:'No pet',both:'both families have a pet',none:'both families do NOT have a pet',one:'only one of the two families has a pet',oneNot:'only one of the two families does NOT have a pet'}
];
/* used only in Show me how. The first one has two people from the same group */
const EX=[
  {text:'At Pine High School, about 80% or 4 in 5 students have a phone. Two students are chosen at random.',A:['1st student',4,5],B:['2nd student',4,5],yes:'Phone',no:'No phone',both:'both students have a phone',none:'both students do NOT have a phone',one:'only one of the two students has a phone',oneNot:'only one of the two students does NOT have a phone'},
  {text:'At the Corner Market, about 50% or 1 in 2 customers pay with cash. At the Food Barn, about 30% or 3 in 10 customers pay with cash. One customer is chosen at random from each store.',A:['Market',1,2],B:['Food Barn',3,10],yes:'Cash',no:'No cash',both:'both customers pay with cash',none:'both customers do NOT pay with cash',one:'only one of the two customers pays with cash',oneNot:'only one of the two customers does NOT pay with cash'},
  {text:'At Star Theater, about 60% or 3 in 5 customers buy popcorn. At Moon Theater, about 75% or 3 in 4 customers buy popcorn. One customer is chosen at random from each theater.',A:['Star',3,5],B:['Moon',3,4],yes:'Popcorn',no:'No popcorn',both:'both customers buy popcorn',none:'both customers do NOT buy popcorn',one:'only one of the two customers buys popcorn',oneNot:'only one of the two customers does NOT buy popcorn'}
];
const LES={text:'',A:['North High',4,5],B:['South High',3,4],yes:'Pet',no:'No pet'};
function sit(c){
  const [a,n,d]=c.A,[b,m,e]=c.B, T=d*e, area=(x,y)=>({f:`${x*y}/${T}`,a:x*y/T,n:x*y,l:x,w:y});
  return {...c,T,a,b,n,d,m,e,pA:[`${n}/${d}`,n/d],qA:[`${d-n}/${d}`,1-n/d],pB:[`${m}/${e}`,m/e],qB:[`${e-m}/${e}`,1-m/e],
    want:{yy:area(n,m),ny:area(d-n,m),yn:area(n,e-m),nn:area(d-n,e-m)},p:[n/d,m/e],
    EA:{title:a,yes:c.yes,no:c.no,fp:`${n}/${d}`,fq:`${d-n}/${d}`},EB:{title:b,yes:c.yes,no:c.no,fp:`${m}/${e}`,fq:`${e-m}/${e}`}};
}
const NUM={yy:1,ny:2,yn:3,nn:4};
/* the finished model: numbered areas, or with the probabilities filled in */
function model(c,show){
  const w=x=>Math.max(30,Math.min(70,x*100)), lab=(e,k)=>`<span>${k?e.no:e.yes}<b>${k?e.fq:e.fp}</b></span>`,
    cell=k=>`<div class="am ${k}"><span><small>Area ${NUM[k]}</small>${show?`<b class="math">${c.want[k].f}</b>`:''}</span></div>`, [p,q]=c.p;
  return `<div class="amodel" style="grid-template-columns:auto ${w(p)}fr ${100-w(p)}fr;grid-template-rows:auto auto ${Math.round(w(q)*2)}px ${Math.round((100-w(q))*2)}px">
    <div></div><div class="amt">${c.a}</div><div></div><div class="aml">${lab(c.EA,0)}</div><div class="aml">${lab(c.EA,1)}</div>
    <div class="aml side"><em>${c.b}</em>${lab(c.EB,0)}</div>${cell('yy')}${cell('ny')}<div class="aml side">${lab(c.EB,1)}</div>${cell('yn')}${cell('nn')}</div>`;
}
/* Show me how matches the kind of situation: one group or two groups */
const one=c=>c.A[0].startsWith('1st'), pick=r=>{const c=fromList(LIST,EX,r); return sit(r.seed<=LIST.length?c:one(LIST[(r.seed-101)/7-1])?EX[0]:EX[1+r.seed%2])}, S1=c=>({shared:`<div class="qp">${c.text}</div>`,figure:r=>model(c,r.done)});
const who={yy:c=>`${c.a}: ${c.yes}, ${c.b}: ${c.yes}`,ny:c=>`${c.a}: ${c.no}, ${c.b}: ${c.yes}`,yn:c=>`${c.a}: ${c.yes}, ${c.b}: ${c.no}`,nn:c=>`${c.a}: ${c.no}, ${c.b}: ${c.no}`};
/* choose one rectangle */
function whichArea(c,k,text){
  return {type:'choice',noShuffle:true,cols:2,text,sum:'Find the area that matches the words.',correct:NUM[k]-1,options:['yy','ny','yn','nn'].map(j=>({t:`Area ${NUM[j]}`,why:(j===k?'Right. ':'')+`Area ${NUM[j]} is ${who[j](c)}.`}))};
}
/* length × width = area, in either order */
function areaStep(c,k){
  const A=k[0]==='y'?c.pA:c.qA, B=k[1]==='y'?c.pB:c.qB, w=c.want[k];
  return {...probStep({text:`Area = length × width. The length and width are the probabilities on the sides. Find Area ${NUM[k]}.`,sum:`Find Area ${NUM[k]}.`,tpl:`[] × [] = []`,how:`Multiply the tops: ${w.l} × ${w.w} = ${w.n}. Multiply the bottoms: ${c.d} × ${c.e} = ${c.T}.`,ok:`Area ${NUM[k]} = ${w.f}`},[A,B,[w.f,w.a]]),
    check:v=>{const p=v.map(parseProb); if(p.some(x=>!x)) return {hint:'Type a fraction or a decimal, like 3/20 or 0.15.'};
      const sides=(probOK(p[0],A[1])&&probOK(p[1],B[1]))||(probOK(p[0],B[1])&&probOK(p[1],A[1]));
      if(!sides) return {hint:`Look at the top and the left side of Area ${NUM[k]}. Use those two probabilities.`};
      if(probOK(p[2],w.a)) return {ok:true,msg:`Area ${NUM[k]} = ${w.f}`};
      return {hint:near(p[2].v,A[1]+B[1])?'Multiply the length and width. Do not add.':'Multiply the tops, then multiply the bottoms.'}}};
}
const lesFig=k=>model(sit(LES),k);

const APP={
  title:'Area Models',unit:STUDY.unit,heading:'Use an area model to find probabilities',need:'You’ll need a calculator and scratch paper.',
  parts:[
  {name:'Area model',
    lesson:`<h2>Area models</h2>
      <p><b>Probability</b> is how likely something is to happen. It is a number from 0 to 1.</p>
      <p>An <b>area model</b> is a square that shows the probabilities of two events. The total area is 1.</p>
      <p>At North High, 4 in 5 students have a pet. At South High, 3 in 4 students have a pet. One student is chosen at random from each school.</p>
      ${lesFig(true)}
      <ol class="worked">
        <li><b>Find the probability that each event does not happen.</b> The two probabilities add to 1. This is called the <b>complement</b>. ${M('1 − 4/5 = 1/5')} and ${M('1 − 3/4 = 1/4')}</li>
        <li><b>Label the sides.</b> North High goes across the top. South High goes down the side.</li>
        <li><b>Find each area.</b> Area = length × width. ${M('4/5 × 3/4 = 12/20')}</li>
      </ol>
      <p><b>Two people from the same group?</b> The two sides of the square are the same. Label one side “1st student” and the other side “2nd student.”</p>
      <p class="tip">Check your work: the four areas add to 1. ${M('12/20 + 3/20 + 4/20 + 1/20 = 20/20')}</p>`,
    make(r){const c=pick(r), side=(t,p,q,n,d)=>probStep({text:`<b>${t}:</b> “${n} in ${d}” is the fraction ${n}/${d}. The <b>complement</b> is the probability that the event does not happen. The two probabilities add to 1.`,sum:`Find the probabilities for ${t}.`,small:'You can type a fraction or a decimal.',tpl:`P(${c.yes}) = []\nP(${c.no}) = []`,how:`1 − ${p[0]} = ${q[0]}`,
        ok:`${p[0]} + ${q[0]} = 1`,wrong:v=>near(v[0],q[1])&&near(v[1],p[1])?'These are switched. Read the problem again.':!near(v[0],p[1])?`“${n} in ${d}” means ${n} out of ${d}.`:near(v[1],p[1])?'That is the same number. The two probabilities must add to 1.':`Subtract from 1: 1 − ${p[0]} = ?`},[p,q]);
      return [{shared:S1(c).shared,label:'Draw an area model',prompt:'Draw an area model for this situation.',
        asks:[`What are P(${c.yes}) and P(${c.no}) for ${c.a}?`,`What are P(${c.yes}) and P(${c.no}) for ${c.b}?`],
        final:`${who.yy(c)} = ${c.want.yy.f}<br>${who.ny(c)} = ${c.want.ny.f}<br>${who.yn(c)} = ${c.want.yn.f}<br>${who.nn(c)} = ${c.want.nn.f}`,
        steps:[side(c.a,c.pA,c.qA,c.n,c.d),side(c.b,c.pB,c.qB,c.m,c.e),
          {type:'area',A:c.EA,B:c.EB,p:c.p,want:c.want,text:'<b>Area = length × width.</b> The length and width are the probabilities on the sides. Find the area of each rectangle.',sum:'Find each area.',small:'To multiply fractions, multiply the tops and multiply the bottoms.',
           ok:'Every area is correct. The four areas add to 1.',show:'Multiply the two probabilities on the sides of each rectangle.',how:`Multiply the tops and multiply the bottoms. The four areas add to ${c.T}/${c.T} = 1.`,
           hint:(v,bad)=>{const j=bad[0],k=AREAPOS[j],A=k[0]==='y'?c.pA:c.qA,B=k[1]==='y'?c.pB:c.qB;return near(v[j],A[1]+B[1])?'Multiply the length and width. Do not add.':`Check the red areas. For the first one, multiply ${A[0]} × ${B[0]}.`}}]}]}},
  {name:'Both',
    lesson:`<h2>Both events happen</h2>
      <p>Two events are <b>independent</b> when one event does not change the probability of the other. A student from North High does not affect a student from South High.</p>
      <p>To find the probability that two independent events <b>both</b> happen, <b>multiply</b> their probabilities. This is the area of one rectangle.</p>${lesFig(false)}
      <ol class="worked"><li><b>Find the rectangle where both students have a pet.</b> This is Area 1.</li><li><b>Multiply the length and width.</b> ${M('4/5 × 3/4 = 12/20')}, or 0.6</li></ol>`,
    make(r){const c=pick(r);return [{...S1(c),label:'P(both)',prompt:`Find the probability that ${c.both}.`,final:`The probability that ${c.both} is ${c.want.yy.f}.`,
      steps:[whichArea(c,'yy',`Both means the first event happens <b>and</b> the second event happens. Which area shows that ${c.both}?`),areaStep(c,'yy')]}]}},
  {name:'Neither',
    lesson:`<h2>Both events do not happen</h2>
      <p>“Both do NOT” means the first event does not happen <b>and</b> the second event does not happen. This is also called <b>neither</b>.</p>${lesFig(false)}
      <ol class="worked"><li><b>Find the rectangle where both students do NOT have a pet.</b> This is Area 4.</li><li><b>Multiply the length and width.</b> ${M('1/5 × 1/4 = 1/20')}, or 0.05</li></ol>
      <p class="tip">This is not the same as 1 − P(both). “Not both” also includes the areas where only one happens.</p>`,
    make(r){const c=pick(r);return [{...S1(c),label:'P(neither)',prompt:`Find the probability that ${c.none}.`,final:`The probability that ${c.none} is ${c.want.nn.f}.`,
      steps:[whichArea(c,'nn',`This means the first event does not happen <b>and</b> the second event does not happen. Which area shows that ${c.none}?`),areaStep(c,'nn')]}]}},
  {name:'Only one',
    lesson:`<h2>Only one event happens</h2>
      <p>“Only one” can happen in two ways, so it uses <b>two rectangles</b>.</p>${lesFig(false)}
      <ol class="worked"><li><b>Find the two rectangles.</b> Area 2: only the South High student has a pet. Area 3: only the North High student has a pet.</li>
      <li><b>Find each area.</b> ${M('1/5 × 3/4 = 3/20')} and ${M('4/5 × 1/4 = 4/20')}</li><li><b>Add the two areas.</b> ${M('3/20 + 4/20 = 7/20')}, or 0.35</li></ol>
      <p class="tip">“Only one has a pet” and “only one does NOT have a pet” mean the same thing. If one has a pet, the other does not.</p>`,
    make(r){const c=pick(r), x=c.want.ny, y=c.want.yn, tot=[`${x.n+y.n}/${c.T}`,x.a+y.a];
      return ['one','oneNot'].map(k=>({...S1(c),label:'P(only one)',prompt:`Find the probability that ${c[k]}.`,final:`The probability that ${c[k]} is ${tot[0]}.`,
      steps:[{type:'choice',text:`Only one can happen in <b>two</b> ways. Which two areas show that ${c[k]}?`,sum:'Find the two areas that match the words.',correct:1,options:[
          {t:'Area 1 and Area 4',why:`In Area 1 both are “${c.yes}.” In Area 4 both are “${c.no}.”`},{t:'Area 2 and Area 3',why:`Right. In each of these areas, one is “${c.yes}” and the other is “${c.no}.”`},
          {t:'Area 1 and Area 2',why:`In Area 1 both are “${c.yes}.” Look for one of each.`},{t:'Area 3 and Area 4',why:`In Area 4 both are “${c.no}.” Look for one of each.`}]},
        areaStep(c,'ny'),areaStep(c,'yn'),
        probStep({showPrev:true,text:'Area 2 and Area 3 are two different ways for this to happen. <b>Add</b> the two areas.',sum:'Add the two areas.',tpl:`P(only one) = []`,how:`${x.f} + ${y.f} = ${tot[0]}. When the bottoms are the same, add the tops.`,ok:`${x.f} + ${y.f} = ${tot[0]}`,
          wrong:v=>near(v[0],x.a*y.a)?'Add the two areas. Do not multiply.':near(v[0],(x.n+y.n)/(2*c.T))?`Add only the tops. The bottom stays ${c.T}.`:near(v[0],x.a)||near(v[0],y.a)?'That is only one of the areas. Add both.':`Add: ${x.f} + ${y.f}.`},[tot])]}))}}]
};
return APP;
})();
