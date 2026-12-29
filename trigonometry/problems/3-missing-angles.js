/* Section 3: lessons and problems. In triangle ABC, C is the right angle. */
SECTIONS[3]=(()=>{
const LEGS=[[9,14],[13,8],[6,17],[20,11],[15,16],[5,12.5],[18,10],[7.5,13]], LEGSX=[[11,19],[16,9],[8,15]];   /* [AC, BC] */
const HYP=[['sin',9,20],['cos',14,25],['sin',11,15],['cos',7,18],['sin',24,30],['cos',16.5,22],['sin',5,13],['cos',19,28]], HYPX=[['sin',12,17],['cos',10,21]];   /* sin: [AC, AB], cos: [BC, AB] */
const NM={R:'C',P:'B',Q:'A'}, BN='m∠CBA', AN='m∠CAB';
function prob(fn,a,b){
  const ang=INV[fn](a/b), names=fn==='tan'?['AC','BC']:fn==='sin'?['AC','AB']:['BC','AB'], key={AC:'vert',BC:'base',AB:'hyp'};
  const fig=FIG(triSVG({ang,lab:{[key[names[0]]]:N(a),[key[names[1]]]:N(b)},names:NM,marks:[{at:'P',lab:'?',cls:'want'},{at:'Q',lab:'?',cls:'want'}],aria:'Right triangle ABC'})), [ra,rb]=RATIO[fn];
  const giv=`In right △ABC, ${names[0]} = ${N(a)} and ${names[1]} = ${N(b)}.`;
  return {label:'Find the two acute angles',prompt:`${giv} Find ${BN} and ${AN}.`,paper:giv,asks:[`What is ${BN}?`,`What is ${AN}?`],figure:()=>fig,paperFig:fig,final:`${BN} ${EQ(ang)}° and ${AN} ${EQ(90-ang)}°`,steps:[
    mc(`In ${BN}, the middle letter is the <b>vertex</b>, the corner of the angle. Start at angle B. Which names are correct?`,'Name the two sides from angle B.',[
      [`${names[0]} is the ${SIDE[ra]} and ${names[1]} is the ${SIDE[rb]}.`,`Right. ${DEFS[ra]}`],
      fn==='tan'?['AC is the adjacent and BC is the opposite.','Those are the names from angle A. Start at angle B.']:[`${names[0]} is the ${SIDE[ra==='opp'?'adj':'opp']} and ${names[1]} is the hypotenuse.`,`Those are the names from angle A. Start at angle B.`],
      fn==='tan'?['AC is the opposite and BC is the hypotenuse.','The hypotenuse is across from the right angle. It is AB.']:[`${names[0]} is the hypotenuse and ${names[1]} is the ${SIDE[ra]}.`,'The hypotenuse is across from the right angle. It is AB.']].map(([t,w])=>[t.replace(/the (opposite|adjacent)/g,'$1'),w])),
    ...inverseSteps(fn,a,b,BN,`${names[0]} is ${ra==='hyp'?'the hypotenuse':SIDE[ra]} and ${names[1]} is ${rb==='hyp'?'the hypotenuse':SIDE[rb]}`),otherAngle(r2(ang),AN)]};
}
const APP={title:'Finding Missing Angles',unit:STUDY.unit,heading:'Use an inverse trig function to find a missing angle',need:'You’ll need a calculator in degree mode.',
  parts:[
  {name:'Two legs',
    lesson:`<h2>Inverse trig functions</h2><p>Sine, cosine and tangent start with an angle and give a ratio. An <b>inverse</b> trig function starts with a ratio and gives the <b>angle</b>.</p>${FIG(triSVG({ang:32,lab:{vert:'5',base:'8'},names:NM,marks:[{at:'P',lab:'?',cls:'want'}]}))}
      <p>Find ${BN}. The middle letter, B, is the <b>vertex</b>.</p><ol class="worked"><li><b>Name the sides from angle B.</b> AC = 5 is opposite. BC = 8 is adjacent.</li><li><b>Choose the ratio.</b> Opposite and adjacent are TOA, so use tangent.</li><li><b>Use the inverse.</b> ${M('m∠CBA = tan⁻¹(5 ÷ 8) ≈ 32.01°')}</li><li><b>Find the other acute angle.</b> The two acute angles add to 90°. ${M('90° − 32.01° = 57.99°')}</li></ol>`,
    make(r){const [a,b]=fromList(LEGS,LEGSX,r);return [prob('tan',a,b)]}},
  {name:'With the hypotenuse',
    lesson:`<h2>When you know the hypotenuse</h2><p>If one of your sides is the hypotenuse, use sin⁻¹ or cos⁻¹.</p>${FIG(triSVG({ang:36.9,lab:{vert:'6',hyp:'10'},names:NM,marks:[{at:'P',lab:'?',cls:'want'}]}))}
      <ol class="worked"><li><b>Name the sides from angle B.</b> AC = 6 is opposite. AB = 10 is the hypotenuse.</li><li><b>Choose the ratio.</b> Opposite and hypotenuse are SOH, so use sine.</li><li><b>Use the inverse.</b> ${M('m∠CBA = sin⁻¹(6 ÷ 10) ≈ 36.87°')}</li><li><b>Find the other acute angle.</b> ${M('90° − 36.87° = 53.13°')}</li></ol>
      <p class="tip">If your calculator shows an error, the fraction is upside down. The hypotenuse goes on the bottom.</p>`,
    make(r){return [prob(...fromList(HYP,HYPX,r,(a,b)=>a[0]===b[0]))]}}]
};
return withStacks(APP);
})();
