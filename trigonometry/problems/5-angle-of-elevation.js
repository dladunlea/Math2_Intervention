/* Section 5: lessons and problems */
SECTIONS[5]=(()=>{
/* the survey problem. across = what they measure, far = what is on the other side */
const RIV=[
  {across:'river',far:'tree',d:300,A:34},{across:'lake',far:'dock',d:150,A:48},{across:'canyon',far:'large rock',d:600,A:27},{across:'river',far:'cabin',d:250,A:52},
  {across:'lake',far:'tree',d:450,A:39},{across:'river',far:'large rock',d:350,A:44},{across:'canyon',far:'tree',d:200,A:29},{across:'lake',far:'cabin',d:180,A:56}], RIVX=[{across:'river',far:'boat dock',d:500,A:36},{across:'canyon',far:'flag',d:320,A:47}];
/* the height problem. e = height of the eyes */
const HT=[
  {who:'Maria',thing:'tree',d:20,A:62,e:5},{who:'Jordan',thing:'house',d:45,A:38,e:5.5},{who:'Luis',thing:'flagpole',d:35,A:51,e:5},{who:'Ana',thing:'school building',d:80,A:29,e:6},
  {who:'Marcus',thing:'water tower',d:60,A:44,e:5.5},{who:'Sofia',thing:'street light',d:25,A:58,e:6},{who:'Kenji',thing:'tree',d:70,A:33,e:5},{who:'Andre',thing:'statue',d:40,A:47,e:6}], HTX=[{who:'Nina',thing:'billboard',d:55,A:41,e:5.5},{who:'Omar',thing:'palm tree',d:30,A:49,e:5}];
/* the slanted side is known */
const SL=[
  {t:'A kite string is 90 feet long. The string makes a 50° angle with the ground.',q:'How high in the air is the kite?',s:'kite string',k:90,A:50},{t:'A 20-foot ladder leans against a wall. The ladder makes a 68° angle with the ground.',q:'How high on the wall does the ladder reach?',s:'ladder',k:20,A:68},
  {t:'A zip line is 200 feet long. The angle of elevation from the end on the ground to the top is 24°.',q:'How high is the top of the zip line?',s:'zip line',k:200,A:24},{t:'A ramp is 30 feet long. The ramp makes a 12° angle with the ground.',q:'How high is the top of the ramp?',s:'ramp',k:30,A:12},
  {t:'A 120-foot cable goes from the ground to the top of a tower. The cable makes a 57° angle with the ground.',q:'How tall is the tower?',s:'cable',k:120,A:57},{t:'A kite string is 110 feet long. The angle of elevation to the kite is 43°.',q:'How high in the air is the kite?',s:'kite string',k:110,A:43},
  {t:'A slide is 14 feet long. The slide makes a 37° angle with the ground.',q:'How high is the top of the slide?',s:'slide',k:14,A:37},{t:'An escalator is 45 feet long. The escalator makes a 31° angle with the floor.',q:'How high is the top of the escalator?',s:'escalator',k:45,A:31}],
  SLX=[{t:'A 16-foot ladder leans against a tree. The ladder makes a 72° angle with the ground.',q:'How high on the tree does the ladder reach?',s:'ladder',k:16,A:72},{t:'A kite string is 65 feet long. The angle of elevation to the kite is 55°.',q:'How high in the air is the kite?',s:'kite string',k:65,A:55}];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const rivFig=c=>FIG(triSVG({ang:c.A,w:360,pad:46,lab:{base:`${c.d} meters`},marks:[{at:'P',lab:c.A+'°'}],aria:'Survey triangle',extra:(V,f)=>`<text class="vn" x="${f(V.Q[0])}" y="${f(V.Q[1]-14)}" text-anchor="middle">${cap(c.far)}</text><text class="vn" x="${f(V.R[0])}" y="${f(V.R[1]+34)}" text-anchor="middle">Survey post</text><text class="vn" x="${f(V.P[0])}" y="${f(V.P[1]+34)}" text-anchor="middle">Sighting point</text>`}));
const riv=c=>`<div class="qp story"><div>A survey team wants to know the distance across a ${c.across}. They put a survey post directly across from a ${c.far}. Then they walk ${c.d} meters along the edge to a sighting point. At the sighting point, the angle between the survey post and the ${c.far} is ${c.A}°.</div>${rivFig(c)}</div>`;
const pic=(k,A,lab,at='P')=>triSVG({w:240,h:170,pad:32,ang:at==='Q'?90-A:Math.min(48,A),lab,marks:[{at,lab:A+'°'}],aria:'Triangle picture'});
/* steps for one side of the survey triangle */
const rv=(c,want)=>{const p={A:c.A,k:c.d,v:'x',fn:want==='opp'?'tan':'cos',top:want==='opp',u:'meters'};
  return [roleStep(`Start at the ${c.A}° angle. The side from the survey post to the sighting point (${c.d} meters) <b>touches</b> the angle. What is its name?`,'adj',`Name the ${c.d}-meter side.`),
    roleStep(want==='opp'?`Let x be the distance from the survey post to the ${c.far}. This side is <b>across from</b> the ${c.A}° angle. What is its name?`:`Let x be the distance from the sighting point to the ${c.far}. This side is across from the <b>right angle</b>. What is its name?`,want,'Name the side you want to find, x.'),equationStep(p),isolateStep(p),calcStep(p)]};
const APP={title:'Angle of Elevation',unit:STUDY.unit,heading:'Draw a right triangle for a word problem, then solve',need:'You’ll need a calculator in degree mode and scratch paper.',
  parts:[
  {name:'Distance',
    lesson:`<h2>Survey problems</h2><p>Surveyors can use a right triangle to measure a distance they cannot walk across.</p><p>A team puts a survey post directly across a pond from a tree. They walk 100 meters to a sighting point. The angle there is 40°. How far is the survey post from the tree?</p>${rivFig({far:'tree',d:100,A:40})}
      <ol class="worked"><li><b>Name the sides from the 40° angle.</b> 100 is adjacent. The distance to the tree is opposite.</li><li><b>Choose the ratio.</b> Opposite and adjacent are TOA, so use tangent. ${M('tan(40°) = ')}${SF('x','100')}</li><li><b>Solve for x.</b> ${M('x = 100 × tan(40°) ≈ 83.91 meters')}</li></ol>`,
    make(r){const c=fromList(RIV,RIVX,r), v=c.d*F.tan(c.A);return [{shared:riv(c),label:`Survey post to the ${c.far}`,prompt:`Find the distance from the survey post to the ${c.far}.`,final:`The distance from the survey post to the ${c.far} is about ${H(v)} meters.`,steps:rv(c,'opp')}]}},
  {name:'Sight line',
    lesson:`<h2>The distance from the sighting point</h2><p>In the same triangle, find the distance from the sighting point to the tree.</p>${rivFig({far:'tree',d:100,A:40})}
      <ol class="worked"><li><b>Name the sides from the 40° angle.</b> 100 is adjacent. The distance from the sighting point to the tree is across from the right angle, so it is the hypotenuse.</li><li><b>Choose the ratio.</b> Adjacent and hypotenuse are CAH, so use cosine. ${M('cos(40°) = ')}${SF('100','x')}</li><li><b>Solve for x.</b> The x is on the bottom, so divide. ${M('x = 100 ÷ cos(40°) ≈ 130.54 meters')}</li></ol>
      <p class="tip">Use the numbers from the problem, not a rounded answer.</p>`,
    make(r){const c=fromList(RIV,RIVX,r), v=c.d/F.cos(c.A);return [{shared:riv(c),label:`Sighting point to the ${c.far}`,prompt:`Find the distance from the sighting point to the ${c.far}.`,final:`The distance from the sighting point to the ${c.far} is about ${H(v)} meters.`,steps:rv(c,'hyp')}]}},
  {name:'Height',
    lesson:`<h2>Angle of elevation</h2><p>The <b>angle of elevation</b> is the angle from a horizontal line <b>up</b> to an object.</p><p>Eva stands 50 feet from a building. She looks up at a 35° angle to see the top. Her eyes are 5 feet above the ground. How tall is the building?</p>${FIG(triSVG({ang:35,lab:{base:'50 ft',vert:'x'},cls:{vert:'want'},marks:[{at:'P',lab:'35°'}]}))}
      <ol class="worked"><li><b>Draw a right triangle.</b> The triangle starts at Eva’s eyes. From the 35° angle, 50 is adjacent and x is opposite.</li><li><b>Use tangent.</b> ${M('x = 50 × tan(35°) ≈ 35.01 feet')}</li><li><b>Add the height of her eyes.</b> ${M('35.01 + 5 = 40.01 feet')}</li></ol>
      <p class="tip">The <b>angle of depression</b> is the angle from a horizontal line <b>down</b> to an object.</p>`,
    make(r){const c=fromList(HT,HTX,r), p={A:c.A,k:c.d,v:'x',fn:'tan',top:true,u:'feet'}, v=sideVal(p), tot=r2(v)+c.e, ft=c.d+' ft';
      return [{label:`Height of the ${c.thing}`,prompt:`${c.who} wants to find the height of a ${c.thing}. ${c.who} stands ${c.d} feet from the ${c.thing} and looks up at an angle of ${c.A}° to see the top. ${c.who}’s eyes are ${N(c.e)} feet above the ground. How tall is the ${c.thing}?`,figure:q=>q.step>=1||q.done?FIG(triSVG({ang:c.A,lab:{base:ft,vert:'x'},cls:{vert:'want'},marks:[{at:'P',lab:c.A+'°'}]})):'',
        final:`The ${c.thing} is about ${H(tot)} feet tall.`,steps:[
        mc(`The <b>angle of elevation</b> is where the person looks up from. Which triangle matches the problem?`,'Draw the triangle.',[[pic(0,c.A,{base:ft,vert:'x'}),`Right. The ${c.A}° angle is at ${c.who}’s eyes, and ${c.d} feet is the distance to the ${c.thing}.`],[pic(0,c.A,{base:ft,vert:'x'},'Q'),`The angle is at ${c.who}’s eyes, not at the top of the ${c.thing}.`],[pic(0,c.A,{hyp:ft,vert:'x'}),`${c.d} feet is the distance along the ground, not the slanted side.`]],{cols:2}),
        equationStep(p),isolateStep(p),calcStep(p),
        numStep({text:`The triangle starts at ${c.who}’s eyes, ${N(c.e)} feet above the ground. <b>Add</b> the height of the eyes.`,sum:'Add the height of the eyes.',small:'Use your answer from the last step.',tpl:`Height = [] feet`,ans:tot,how:`${H(v)} + ${N(c.e)} = ${H(tot)}`,ok:`The ${c.thing} is about ${H(tot)} feet tall.`,hintText:`${H(v)} + ${N(c.e)} = ?`,traps:[[v,'That is only the part above the eyes. Add the height of the eyes.'],[v-c.e,'Add the height of the eyes. Do not subtract.']]})]}]}},
  {name:'Slanted',
    lesson:`<h2>When you know the slanted side</h2><p>A string, a ladder or a ramp is the slanted side. It is across from the right angle, so it is the <b>hypotenuse</b>.</p><p>A ladder is 10 feet long and makes a 70° angle with the ground. How high does it reach?</p>${FIG(triSVG({ang:66,lab:{hyp:'10 ft',vert:'x'},cls:{vert:'want'},marks:[{at:'P',lab:'70°'}]}))}
      <ol class="worked"><li><b>Name the sides from the 70° angle.</b> 10 is the hypotenuse. The height is opposite.</li><li><b>Choose the ratio.</b> Opposite and hypotenuse are SOH, so use sine. ${M('sin(70°) = ')}${SF('x','10')}</li><li><b>Solve for x.</b> ${M('x = 10 × sin(70°) ≈ 9.4 feet')}</li></ol>`,
    make(r){const c=fromList(SL,SLX,r), p={A:c.A,k:c.k,v:'x',fn:'sin',top:true,u:'feet'}, v=sideVal(p), ft=c.k+' ft';
      return [{label:c.q.replace('?',''),prompt:`${c.t} ${c.q}`,figure:q=>q.step>=1||q.done?FIG(triSVG({ang:c.A,lab:{hyp:ft,vert:'x'},cls:{vert:'want'},marks:[{at:'P',lab:c.A+'°'}]})):'',final:`The height is about ${H(v)} feet.`,steps:[
        mc(`The ${c.s} is the <b>slanted</b> side. The height goes straight up. Which triangle matches the problem?`,'Draw the triangle.',[[pic(0,c.A,{hyp:ft,vert:'x'}),`Right. The ${c.s} is the hypotenuse, and the height is opposite the ${c.A}° angle.`],[pic(0,c.A,{base:ft,vert:'x'}),`The ${c.s} is the slanted side. It is not flat on the ground.`],[pic(0,c.A,{hyp:ft,vert:'x'},'Q'),'The angle is at the bottom, next to the ground.']],{cols:2}),
        equationStep(p),isolateStep(p),calcStep(p)]}]}}]
};
return withStacks(APP);
})();
