/* Section 3: lessons and problems. Each list is the vertices of one shape. */
SECTIONS[3]=(()=>{
const LIST=[[[2,1],[6,3],[3,7]],[[-6,1],[-2,2],[-3,6],[-7,5]],[[-5,-2],[-1,-4],[-3,-8]],[[1,-2],[5,-1],[6,-5],[2,-6]],[[-4,3],[2,5],[-1,8]],[[3,2],[7,4],[5,8],[1,6]],[[-6,-3],[-2,1],[-1,-5]],[[-1,-3],[3,-2],[4,-7],[1,-8]]];
const EX=[[[1,3],[5,2],[4,6]],[[-6,3],[-3,1],[-2,4],[-5,6]]];   /* used only in Show me how */
const WORD={90:'Switch x and y. Then the first number becomes its opposite.',180:'Do not switch. Both numbers become their opposites.',270:'Switch x and y. Then the second number becomes its opposite.'};
const txt=p=>`${p.length===4?'Quadrilateral ABCD':'Triangle ABC'} has the coordinates ${PTS(p)}.`;
function rot(p,d){
  const R0=RULE[d], I=p.map(q=>apply(R0,q)), o=[90,180,270].filter(x=>x!==d);
  return {shared:`<div class="qp">${txt(p)}</div>`,paperShared:`<div class="qp story"><div>${txt(p)}<br><br>Draw each image on the grid. Start each rotation from the original ${p.length===4?'quadrilateral':'triangle'}.</div>${BLANK}</div>`,
    label:`Rotate ${d}°`,prompt:`Rotate the original ${p.length===4?'quadrilateral':'triangle'} ${d}° counterclockwise about the origin.`,asks:[`What are the coordinates after the ${d}° rotation?`,`What is the rule for a ${d}° counterclockwise rotation?`],
    figure:q=>FIG(graph(q.done?[[p,'pre'],[I,'img']]:[[p,'pre']])),final:`Image: ${PTS(I)}<br>Rule: (x, y) → ${RS(R0)}`,steps:[
    {type:'choice',text:`A <b>rotation</b> turns a shape around a point. The <b>origin</b> is (0, 0). <b>Counterclockwise</b> is the opposite direction from the hands of a clock. What happens to x and y in a ${d}° counterclockwise rotation?`,sum:`Remember what a ${d}° rotation does.`,noShuffle:true,correct:[90,180,270].indexOf(d),options:[90,180,270].map(k=>({t:WORD[k],why:k===d?`Right. This is ${d}° counterclockwise.`:`That is a ${k}° counterclockwise rotation.`}))},
    ruleStep(R0,{text:`Write the rule for a ${d}° counterclockwise rotation.`,sum:'Write the rule.',small:'Type an opposite with a hyphen, like -y.',how:WORD[d],traps:o.map(k=>[RULE[k],`That is the rule for ${k}°. ${WORD[d]}`]).concat([[[[0,1,0],[1,0,0]],'You switched x and y. One of the numbers also becomes its opposite.']]),hintText:WORD[d]}),
    pointsStep(p,R0,{showPrev:true,text:'<b>Substitute</b> each point into the rule.',sum:'Find the coordinates of the image.',small:'Start from the original shape.',how:`For A${PT(p[0])}: x is ${N(p[0][0])} and y is ${N(p[0][1])}, so ${RS(R0)} is ${PT(I[0])}.`})]};
}
const pick=r=>fromList(LIST,EX,r,(a,b)=>a.length===b.length), T0=[[1,2],[5,1],[4,4]], les=d=>FIG(graph([[T0,'pre'],[T0.map(q=>apply(RULE[d],q)),'img']],5));
const table=`<table class="shapes"><thead><tr><th>Counterclockwise</th><th>Rule</th></tr></thead><tbody><tr><td>90°</td><td class="math">(x, y) → (−y, x)</td></tr><tr><td>180°</td><td class="math">(x, y) → (−x, −y)</td></tr><tr><td>270°</td><td class="math">(x, y) → (y, −x)</td></tr></tbody></table>`;
const APP={title:'Rotations',unit:STUDY.unit,heading:'Rotate a shape about the origin, and write the rule',need:'You’ll need graph paper.',
  parts:[
  {name:'Rotate 90°',
    lesson:`<h2>Rotations</h2><p>A <b>rotation</b> turns a shape around a point. On this test, the point is the <b>origin</b>, (0, 0). <b>Counterclockwise</b> is the opposite direction from the hands of a clock.</p>${table}${les(90)}
      <p>Rotate A(1, 2) 90° counterclockwise.</p><ol class="worked"><li><b>Write the rule.</b> ${M('(x, y) → (−y, x)')}</li><li><b>Substitute.</b> x is 1 and y is 2. The new point is ${M('(−2, 1)')}.</li></ol><p class="tip">Turn your paper to check. The shape keeps the same size.</p>`,make:r=>[rot(pick(r),90)]},
  {name:'Rotate 180°',
    lesson:`<h2>180° rotations</h2><p>A 180° rotation is a half turn. Do not switch x and y. Both numbers become their <b>opposites</b>.</p>${les(180)}
      <ol class="worked"><li><b>Write the rule.</b> ${M('(x, y) → (−x, −y)')}</li><li><b>Substitute A(1, 2).</b> The new point is ${M('(−1, −2)')}.</li></ol><p class="tip">Clockwise and counterclockwise give the same image for 180°.</p>`,make:r=>[rot(pick(r),180)]},
  {name:'Rotate 270°',
    lesson:`<h2>270° rotations</h2><p>A 270° counterclockwise rotation is three quarter turns. Switch x and y. Then the <b>second</b> number becomes its opposite.</p>${les(270)}
      <ol class="worked"><li><b>Write the rule.</b> ${M('(x, y) → (y, −x)')}</li><li><b>Substitute A(1, 2).</b> The new point is ${M('(2, −1)')}.</li></ol><p class="tip">90° and 270° both switch x and y. For 90°, the first number becomes its opposite. For 270°, the second number does.</p>`,make:r=>[rot(pick(r),270)]}]
};
return APP;
})();
