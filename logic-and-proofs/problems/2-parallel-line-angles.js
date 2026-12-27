/* Section 2: lessons and problems. a = the angle where the transversal crosses the second line, b = the angle next to the ray,
   s = which four angles to ask, L = the letters, f = flip the picture left to right */
SECTIONS[2]=(()=>{
/* letters in order: line 1 left, line 1 right, line 2 left, line 2 right, transversal end, crossing on line 1, crossing on line 2, other transversal end, ray */
const LT=['PQRSTGHVW','JLXYABCDE','FGHKRSTUV','MPADHKNCB'];
const LIST=[{a:40,b:75,s:0,L:0,f:0},{a:38,b:82,s:1,L:1,f:1},{a:48,b:65,s:0,L:2,f:1},{a:33,b:90,s:1,L:3,f:0},{a:52,b:70,s:0,L:1,f:0},{a:44,b:61,s:1,L:0,f:1},{a:36,b:88,s:0,L:3,f:1},{a:50,b:58,s:1,L:2,f:0}];
const EX=[{a:42,b:68,s:0,L:1,f:0},{a:46,b:72,s:1,L:0,f:0}];   /* used only in Show me how */
function setup(c){
  const [E,K,F_,A,M_,N_,D,C,B]=LT[c.L], n=(...x)=>'∠'+x.join(''), t=8, X=v=>c.f?[420-v[0],v[1]]:v, d=[278,182], q=polar(d,180+t-c.a,118*Math.min(1,.62/Math.sin(c.a*Math.PI/180)+.15));
  const pt={[N_]:q,[D]:d,[M_]:polar(q,180+t-c.a,78),[C]:polar(d,t-c.a,62),[E]:polar(q,180+t,105),[K]:polar(q,t,120),[F_]:polar(d,180+t,150),[A]:polar(d,t,85),[B]:polar(q,180+t-c.a-c.b,78)};
  const far=(v,deg,l)=>X(polar(v,deg,l)), R1=t-c.a;
  function fig(hi){let g=''; if(hi) g+=wedge(X(pt[hi[1]]),X(pt[hi[0]]),X(pt[hi[2]]),'w1',34);
    g+=lineSVG(far(q,180+t,130),far(q,t,148))+lineSVG(far(d,180+t,178),far(d,t,112))+lineSVG(far(q,180+R1,104),far(d,R1,88))+lineSVG(X(q),far(q,180+t-c.a-c.b,104),1);
    for(const k in pt){const p=X(pt[k]), z=k===N_?[c.f?12:-12,17]:k===D?[c.f?14:-14,17]:k===C?[c.f?-13:13,-9]:k===M_?[c.f?-14:14,-11]:k===B?[c.f?14:-14,-3]:[0,-15]; g+=dot(p)+tx(p,k,z[0],z[1])}
    return DG(420,265,g,`Lines ${E}${K} and ${F_}${A} are parallel. Line ${M_}${C} crosses them at ${N_} and ${D}. Ray ${N_}${B} starts at ${N_}.`)}
  const g1=n(A,D,C), g2=n(M_,N_,B), v=n(F_,D,M_), en=n(E,N_,M_), S=180-c.a, bk=180-c.a-c.b;
  const VERT=[`Vertical angles: ${v} and ${g1}`,Yn(DEF.vert,1)];
  const Q={
    v:{h:[F_,D,M_],n:v,a:c.a,from:`${g1} is given. ${v} is also at ${D}.`,name:'Vertical angles',opts:[VERT,[`Linear pair: ${v} and ${g1}`,'A linear pair is next to each other and makes a straight line. These angles are across from each other.'],[`Corresponding angles: ${v} and ${g1}`,`Corresponding angles are at two different points. Both of these angles are at ${D}.`]],big:S},
    l:{h:[F_,D,C],n:n(F_,D,C),a:S,from:`${g1} is given. ${n(F_,D,C)} is next to it on line ${F_}${A}.`,name:'Linear pair',opts:[[`Linear pair: ${n(F_,D,C)} and ${g1}`,Yn(DEF.lin,1)],[`Vertical angles: ${n(F_,D,C)} and ${g1}`,'Vertical angles are across from each other. These angles are next to each other.'],[`Alternate interior angles: ${n(F_,D,C)} and ${g1}`,`Alternate interior angles are at two different points. Both of these angles are at ${D}.`]],big:c.a},
    l2:{h:[A,D,M_],n:n(A,D,M_),a:S,from:`${g1} is given. ${n(A,D,M_)} is next to it on line ${M_}${C}.`,name:'Linear pair',opts:[[`Linear pair: ${n(A,D,M_)} and ${g1}`,Yn(DEF.lin,1)],[`Vertical angles: ${n(A,D,M_)} and ${g1}`,'Vertical angles are across from each other. These angles are next to each other.'],[`Corresponding angles: ${n(A,D,M_)} and ${g1}`,`Corresponding angles are at two different points. Both of these angles are at ${D}.`]],big:c.a},
    c:{h:[E,N_,M_],n:en,a:c.a,from:`${v} is ${c.a}°. ${en} is at the other parallel line.`,name:'Corresponding angles',opts:[[`Corresponding angles: ${en} and ${v}`,Yn(DEF.corr,1)],[`Vertical angles: ${en} and ${v}`,`Vertical angles are at the same point. ${en} is at ${N_} and ${v} is at ${D}.`],[`Linear pair: ${en} and ${v}`,`A linear pair is at the same point. ${en} is at ${N_} and ${v} is at ${D}.`]],big:S},
    i:{h:[K,N_,D],n:n(K,N_,D),a:c.a,from:`${v} is ${c.a}°. ${n(K,N_,D)} is at the other parallel line.`,name:'Alternate interior angles',opts:[[`Alternate interior angles: ${n(K,N_,D)} and ${v}`,Yn(DEF.ai,1)],[`Alternate exterior angles: ${n(K,N_,D)} and ${v}`,'Exterior means outside the parallel lines. These angles are between the lines.'],[`Linear pair: ${n(K,N_,D)} and ${v}`,`A linear pair is at the same point. One angle is at ${N_} and the other is at ${D}.`]],big:S},
    b:{h:[B,N_,K],n:n(B,N_,K),a:bk,name:'Angles on a straight line',opts:[[`${en}, ${g2} and ${n(B,N_,K)} make a straight line, so they add to 180°.`,Yn(`Line ${E}${K} is a straight line, and all three angles are at ${N_}.`,1)],[`Vertical angles: ${n(B,N_,K)} and ${en}`,`Vertical angles are across from each other. Look for the angle across from ${en}.`],[`Corresponding angles: ${n(B,N_,K)} and ${g1}`,'Corresponding angles are made by the parallel lines and the transversal. This angle uses the ray, which is not the transversal.']]}
  };
  const giv=`Line ${E}${K} is parallel to line ${F_}${A}. ${M('m'+g1+' = '+c.a+'°')} and ${M('m'+g2+' = '+c.b+'°')}.`;
  return {c,Q,fig,giv,en,v,g1,g2,N_,E,K,pick:c.s?['v','l2','i','b']:['v','l','c','b'],shared:`<div class="qp story"><div>${giv}</div>${fig()}</div>`,app:`<div class="qp">${giv}</div>`};
}
function ask(r,j){
  const w=setup(fromList(LIST,EX,r)), q=w.Q[w.pick[j]], nm='m'+q.n, c=w.c;
  const step=q.big!==undefined?{text:`${c.a}° is the measure you know. ${DEF[{v:'vert',l:'lin',l2:'lin',c:'corr',i:'ai'}[w.pick[j]]]} Find ${nm}.`,showPrev:true,sum:`Find ${nm}.`,tpl:`${nm} = []°`,ans:[q.a],how:/^l/.test(w.pick[j])?`180° − ${c.a}° = ${q.a}°`:'Congruent angles have the same measure.',ok:`${nm} = ${q.a}°`,
      hint:x=>near(x[0],q.big)?(/^l/.test(w.pick[j])?'A linear pair is not congruent. The two angles add to 180°.':'These angles are congruent. They do not add to 180°.'):near(x[0],c.b)?`${c.b}° is the measure of ${w.g2}. This question uses ${w.g1}.`:/^l/.test(w.pick[j])?`Subtract: 180 − ${c.a}.`:'Congruent angles have the same measure.'}
    :{text:`${w.en}, ${w.g2} and ${q.n} are next to each other and make the straight line ${w.E}${w.K}. The three angles add to 180°. ${w.en} is ${c.a}°, because it is congruent to ${w.g1}. ${w.g2} is ${c.b}°. Find ${nm}.`,sum:`Find ${nm}.`,tpl:`${nm} = []°`,ans:[q.a],how:`180° − ${c.a}° − ${c.b}° = ${q.a}°`,ok:`${nm} = ${q.a}°`,
      hint:x=>near(x[0],180-c.b)?`Subtract ${w.en} too. It is ${c.a}°.`:near(x[0],180-c.a)?`Subtract ${w.g2} too. It is ${c.b}°.`:near(x[0],c.a+c.b)?'That is the sum of the other two angles. Subtract it from 180.':`Subtract both angles from 180: 180 − ${c.a} − ${c.b}.`};
  return {shared:w.app,paperShared:w.shared,label:`Find ${nm}`,prompt:`Find ${M(nm)}. Give a reason.`,figure:()=>w.fig(q.h),final:`${nm} = ${q.a}°. Reason: ${q.opts[0][0].replace(/\.$/,'')}.`,steps:[mc(q.from?`${q.from} Which relationship helps you find ${nm}? This is your <b>reason</b>.`:`Look at the angles at ${w.N_}. Which fact helps you find ${nm}? This is your <b>reason</b>.`,'Give the reason.',q.opts),step]};
}
const pairs=`<table class="shapes"><thead><tr><th>Angle pair</th><th>Definition</th><th>Example</th></tr></thead><tbody>
  <tr><td><b>Vertical</b></td><td>Across from each other where two lines cross</td><td>∠1 and ∠4</td></tr><tr><td><b>Linear pair</b></td><td>Next to each other, making a straight line</td><td>∠1 and ∠2</td></tr><tr><td><b>Corresponding</b></td><td>In the same position at each parallel line</td><td>∠1 and ∠5</td></tr>
  <tr><td><b>Alternate interior</b></td><td>Between the parallel lines, on opposite sides of the transversal</td><td>∠3 and ∠6</td></tr><tr><td><b>Alternate exterior</b></td><td>Outside the parallel lines, on opposite sides of the transversal</td><td>∠1 and ∠8</td></tr></tbody></table>`;
const APP={title:'Angle Measures with Parallel Lines',unit:STUDY.unit,heading:'Find angle measures with parallel lines, and give a reason for each one',
  parts:[
  {name:'Angle 1',
    lesson:`<h2>Angle pairs</h2><p><b>Parallel</b> lines never meet. A <b>transversal</b> is a line that crosses them. The transversal makes pairs of angles.</p>${eight()}${pairs}
      <p>A <b>linear pair</b> is <b>supplementary</b>, which means the angles add to 180°. When the lines are parallel, all of the other pairs in the table are <b>congruent</b>, which means they have the same measure.</p>
      <p class="tip">In an angle name like ∠ABC, the middle letter is the <b>vertex</b>, the corner of the angle.</p>`,make:r=>[ask(r,0)]},
  {name:'Angle 2',
    lesson:`<h2>Vertical angles and linear pairs</h2>${eight([1,2])}<ol class="worked"><li><b>Vertical angles</b> are across from each other. If ∠1 is 118°, then ∠4 is <b>118°</b>.</li><li><b>A linear pair</b> makes a straight line. ∠1 and ∠2 add to 180°. ${M('180° − 118° = 62°')}, so ∠2 is <b>62°</b>.</li></ol><p class="tip">Vertical angles and linear pairs are at the <b>same point</b>. You do not need parallel lines for them.</p>`,make:r=>[ask(r,1)]},
  {name:'Angle 3',
    lesson:`<h2>Corresponding and alternate angles</h2>${eight([3,6])}<p>These pairs are at <b>two different points</b>, one on each parallel line. They are congruent because the lines are parallel.</p><ul class="worked"><li><b>Corresponding:</b> ∠1 and ∠5 are both above a line and to the left of the transversal.</li><li><b>Alternate interior:</b> ∠3 and ∠6 are between the lines, on opposite sides.</li><li><b>Alternate exterior:</b> ∠1 and ∠8 are outside the lines, on opposite sides.</li></ul><p class="tip"><b>Interior</b> means inside. <b>Exterior</b> means outside. <b>Alternate</b> means on opposite sides of the transversal.</p>`,make:r=>[ask(r,2)]},
  {name:'Angle 4',
    lesson:`<h2>Three angles on a line</h2><p>A straight line is 180°. If three angles are next to each other and make a straight line, they add to 180°.</p>${(()=>{const v=[200,130],a=polar(v,180,170),b=polar(v,0,170),c=polar(v,130,105),d=polar(v,60,105);return DG(400,160,wedge(v,d,b,'w1',38)+lineSVG(a,b)+lineSVG(v,c,1)+lineSVG(v,d,1)+tx(polar(v,155,62),'50°')+tx(polar(v,95,58),'70°')+tx(polar(v,30,62),'?'),'Three angles on a line: 50 degrees, 70 degrees and an unknown angle')})()}
      <ol class="worked"><li><b>Find the angles you know.</b> 50° and 70°. Sometimes you need parallel lines to find one of them.</li><li><b>Subtract both from 180°.</b> ${M('180° − 50° − 70° = 60°')}</li></ol>`,make:r=>[ask(r,3)]}]
};
return APP;
})();
