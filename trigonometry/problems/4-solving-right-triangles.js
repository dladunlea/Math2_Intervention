/* Section 4: lessons and problems */
SECTIONS[4]=(()=>{
const ONE=[['PR',18,35],['TR',12,41],['PR',24,28],['PR',13,52],['TR',20,33],['PR',30,61],['PR',22.5,44],['TR',9,57]], ONEX=[['PR',16,38],['TR',14,49]];   /* [side you know, length, m∠TRP] */
const TWO=[[4,9],[6.5,12],[8,5],[7,15],[10,11],[3.5,8],[12,9],[5,14]], TWOX=[[9,13],[7.5,6],[6,10]];   /* [AC, BC] */
const T1={R:'T',P:'R',Q:'P'}, T2={R:'C',P:'B',Q:'A'}, KEY1={PR:'hyp',TR:'base',PT:'vert'}, ROLE={PR:'hyp',TR:'adj',PT:'opp'};
function one([g,k,A]){
  const w1=g==='PR'?'TR':'PR', w2='PT', mk=v=>{const fn=fnFor(ROLE[g],ROLE[v]);return {A,fn,k,v,top:RATIO[fn][0]===ROLE[v],u:'cm'}}, s1=mk(w1), s2=mk(w2);
  const fig=FIG(triSVG({ang:A,lab:{[KEY1[g]]:N(k)+' cm'},names:T1,marks:[{at:'P',lab:A+'°'},{at:'Q',lab:'?',cls:'want'}],aria:'Right triangle PTR'})), giv=`In right △PTR, ${g} = ${N(k)} cm and m∠TRP = ${A}°.`, nm=x=>x==='hyp'?'the hypotenuse':SIDE[x];
  const find=p=>[{...equationStep(p),text:`Find ${p.v}. Start at the ${A}° angle at R. ${g} is ${nm(ROLE[g])} and ${p.v} is ${nm(ROLE[p.v])}. Which equation uses these two sides?`,sum:`Write a trig equation for ${p.v}.`},isolateStep(p),calcStep(p)];
  return {label:'Solve the triangle',prompt:`${giv} Find m∠TPR, ${w1} and ${w2}.`,paper:giv,asks:['What is m∠TPR?',`What is ${w1}?`,`What is ${w2}?`],figure:()=>fig,paperFig:fig,
    final:`m∠TPR = ${90-A}°, ${w1} ${EQ(sideVal(s1))} cm, ${w2} ${EQ(sideVal(s2))} cm`,steps:[otherAngle(A,'m∠TPR',true),...find(s1),...find(s2)]};
}
function two([a,b]){
  const h=Math.hypot(a,b), ang=INV.tan(a/b), fig=FIG(triSVG({ang,lab:{vert:N(a),base:N(b),hyp:'?'},cls:{hyp:'want'},names:T2,marks:[{at:'P',lab:'?',cls:'want'},{at:'Q',lab:'?',cls:'want'}],aria:'Right triangle ABC'})), giv=`In right △ABC, AC = ${N(a)} and BC = ${N(b)}.`;
  return {label:'Solve the triangle',prompt:`${giv} Find AB, m∠CBA and m∠CAB.`,paper:giv,asks:['What is AB?','What is m∠CBA?','What is m∠CAB?'],figure:()=>fig,paperFig:fig,final:`AB ${EQ(h)}, m∠CBA ${EQ(ang)}°, m∠CAB ${EQ(90-ang)}°`,steps:[
    numStep({text:`AB is the <b>hypotenuse</b>, because it is across from the right angle. Use the <b>Pythagorean Theorem</b>: ${M('leg² + leg² = hypotenuse²')}.`,sum:'Find the hypotenuse, AB.',small:'Square the legs, add, then take the square root. Round to the nearest hundredth.',tpl:`AB = √(${N(a)}² + ${N(b)}²) = []`,ans:h,how:`√(${N(a*a)} + ${N(b*b)}) = √${N(a*a+b*b)} ${EQ(h)}`,ok:`AB ${EQ(h)}`,hintText:`Find the square root of ${N(a*a)} + ${N(b*b)}.`,
      traps:[[a+b,'Square each leg first. Then add and take the square root.'],[a*a+b*b,'That is AB². Take the square root.'],[Math.sqrt(Math.abs(a*a-b*b)),'Add the squares. Do not subtract.']]}),
    ...inverseSteps('tan',a,b,'m∠CBA',`From angle B, AC is opposite and BC is adjacent`),otherAngle(r2(ang),'m∠CAB')]};
}
const APP={title:'Solving Right Triangles',unit:STUDY.unit,heading:'Find every missing side and angle',need:'You’ll need a calculator in degree mode.',
  parts:[
  {name:'Side and angle',
    lesson:`<h2>Solving a right triangle</h2><p>To <b>solve</b> a triangle, find every missing side and angle.</p>${FIG(triSVG({ang:25,lab:{hyp:'10 cm'},names:T1,marks:[{at:'P',lab:'25°'}]}))}
      <p>In right △PTR, PR = 10 cm and m∠TRP = 25°.</p><ol class="worked"><li><b>Find the other acute angle.</b> The two acute angles add to 90°. ${M('m∠TPR = 90° − 25° = 65°')}</li><li><b>Find TR.</b> From the 25° angle, TR is adjacent and PR is the hypotenuse. Use cosine. ${M('TR = 10 × cos(25°) ≈ 9.06 cm')}</li><li><b>Find PT.</b> From the 25° angle, PT is opposite and PR is the hypotenuse. Use sine. ${M('PT = 10 × sin(25°) ≈ 4.23 cm')}</li></ol>
      <p class="tip">Use the numbers from the problem for every step. If you use a rounded answer, your next answer can be a little off.</p>`,
    make:r=>[one(fromList(ONE,ONEX,r,(a,b)=>a[0]===b[0]))]},
  {name:'Two sides',
    lesson:`<h2>When you know two sides</h2>${FIG(triSVG({ang:26.6,lab:{vert:'3',base:'6',hyp:'?'},cls:{hyp:'want'},names:T2,marks:[{at:'P',lab:'?',cls:'want'},{at:'Q',lab:'?',cls:'want'}]}))}
      <p>In right △ABC, AC = 3 and BC = 6.</p><ol class="worked"><li><b>Find the hypotenuse.</b> Use the Pythagorean Theorem. ${M('AB = √(3² + 6²) = √45 ≈ 6.71')}</li><li><b>Find one acute angle.</b> From angle B, AC is opposite and BC is adjacent. ${M('m∠CBA = tan⁻¹(3 ÷ 6) ≈ 26.57°')}</li><li><b>Find the other acute angle.</b> ${M('m∠CAB = 90° − 26.57° = 63.43°')}</li></ol>`,
    make:r=>[two(fromList(TWO,TWOX,r))]}]
};
return withStacks(APP);
})();
