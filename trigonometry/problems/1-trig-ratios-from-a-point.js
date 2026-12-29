/* Section 1: lessons and problems */
SECTIONS[1]=(()=>{
/* points (x, y) for versions a to h, then for Show me how */
const LIST=[[5,2],[4,9],[6,5],[2,7],[9,4],[7,8],[3,5],[8,6]], EX=[[4,5],[7,2],[2,5]];
const axes=`<div class="fig" style="width:1.9in"><svg class="tri" viewBox="0 0 200 200" role="img" aria-label="Blank axes"><line class="ax" x1="5" y1="100" x2="195" y2="100"/><line class="ax" x1="100" y1="5" x2="100" y2="195"/><text class="tick" x="188" y="94">x</text><text class="tick" x="106" y="14">y</text></svg></div>`;
const sh=(x,y)=>`<div class="qp">The <b>terminal side</b> of an angle θ in <b>standard position</b> contains the point ${M(`(${x}, ${y})`)}.</div>`;
const APP={title:'Trig Ratios from a Point',unit:STUDY.unit,heading:'Use a point to find sin θ, cos θ, tan θ and θ',need:'You’ll need a calculator in degree mode.',
  parts:[
  {name:'Sin, cos, tan',
    lesson:`<h2>Trig ratios from a point</h2>
      <p>An angle in <b>standard position</b> starts at the positive x-axis. The side where the angle ends is the <b>terminal side</b>. The symbol θ (theta) is the name of the angle.</p>
      <p>The terminal side contains the point (3, 4). Find sin θ, cos θ and tan θ.</p>${FIG(ptSVG(3,4,{tri:true}))}
      <ol class="worked"><li><b>Draw a right triangle.</b> Go straight down from the point to the x-axis. The <b>adjacent</b> side is x = 3. The <b>opposite</b> side is y = 4.</li>
      <li><b>Find the hypotenuse, r.</b> Use the Pythagorean Theorem. ${M('r = √(3² + 4²) = √25 = 5')}</li>
      <li><b>Write the ratios.</b> ${M('sin θ = 4 ÷ 5 = 0.8')}, ${M('cos θ = 3 ÷ 5 = 0.6')}, ${M('tan θ = 4 ÷ 3 ≈ 1.33')}</li></ol>
      <p class="tip"><b>SOH CAH TOA:</b> sine = opposite ÷ hypotenuse, cosine = adjacent ÷ hypotenuse, tangent = opposite ÷ adjacent.</p>`,
    make(r){const [x,y]=fromList(LIST,EX,r), h=Math.hypot(x,y), rr=H(h), S=y/h, C=x/h, Tn=y/x;
      return [{shared:sh(x,y),label:'sin θ, cos θ and tan θ',prompt:'Find sin θ, cos θ and tan θ.',paper:'Plot the point and draw a right triangle.',asks:['What is sin θ?','What is cos θ?','What is tan θ?'],paperFig:axes,
        figure:q=>FIG(ptSVG(x,y,{tri:q.step>=1||q.done})),final:`sin θ ${EQ(S)}, cos θ ${EQ(C)}, tan θ ${EQ(Tn)}`,
        steps:[
          {text:'Draw a line straight down from the point to the x-axis. This makes a right triangle. The <b>adjacent</b> side is the distance across (x). The <b>opposite</b> side is the distance up (y).',sum:'Find the two sides of the triangle.',tpl:'Adjacent = []\nOpposite = []',ans:[x,y],ok:'These are the legs of the right triangle.',how:`In a point (x, y), the first number is x and the second number is y.`,hint:v=>near(v[0],y)&&near(v[1],x)?'These are switched. x is the first number in the point.':`The point is (${x}, ${y}).`},
          numStep({text:`The <b>hypotenuse</b> is the longest side. It goes from the origin to the point, and it is called r. Use the <b>Pythagorean Theorem</b>: ${M('r² = x² + y²')}.`,sum:'Find the hypotenuse, r.',small:'Square x and y, add, then take the square root. Round to the nearest hundredth.',tpl:`r = √(${x}² + ${y}²) = []`,ans:h,exact:true,how:`√(${x*x} + ${y*y}) = √${x*x+y*y} ${EQ(h)}`,ok:`r ${EQ(h)}`,hintText:`Find the square root of ${x*x} + ${y*y}.`,
            traps:[[x+y,'Square each number first. Then add and take the square root.'],[x*x+y*y,'That is r². Take the square root.'],[Math.sqrt(Math.abs(y*y-x*x)),'Add the squares. Do not subtract.']]}),
          {text:`<b>Sine</b> = opposite ÷ hypotenuse. <b>Cosine</b> = adjacent ÷ hypotenuse. <b>Tangent</b> = opposite ÷ adjacent. The adjacent side is ${x}, the opposite side is ${y} and the hypotenuse is ${rr}.`,sum:'Write the three ratios.',small:'Round to the nearest hundredth, or type a fraction.',tpl:'sin θ = []\ncos θ = []\ntan θ = []',ans:[S,C,Tn],ansText:[H(S),H(C),H(Tn)],
            how:`${y} ÷ ${rr} ${EQ(S)}, ${x} ÷ ${rr} ${EQ(C)}, ${y} ÷ ${x} ${EQ(Tn)}`,
            check:v=>{const t=.0066, one=(n,w,nm,a,b,alts)=>near(n,w,t)?'':(alts.find(z=>near(n,z[0],t))||[0,`${nm} θ = ${a} ÷ ${b}.`])[1];
              const m=one(v[0],S,'sin','opposite','hypotenuse',[[C,'sin θ uses the opposite side, not the adjacent side.'],[h/y,'sin θ is upside down. Divide by the hypotenuse.']])||one(v[1],C,'cos','adjacent','hypotenuse',[[S,'cos θ uses the adjacent side, not the opposite side.'],[h/x,'cos θ is upside down. Divide by the hypotenuse.']])||one(v[2],Tn,'tan','opposite','adjacent',[[x/y,'tan θ is upside down. It is opposite ÷ adjacent.'],[S,'tan θ does not use the hypotenuse.']]);
              return m?{hint:m}:{ok:true,msg:'All three ratios are correct.'}}}]}]}},
  {name:'Find θ',
    lesson:`<h2>Finding the angle θ</h2><p>An <b>inverse</b> trig function works backward. It finds the angle when you know the ratio.</p><p>The terminal side contains the point (3, 4). Find θ.</p>${FIG(ptSVG(3,4,{tri:true}))}
      <ol class="worked"><li><b>Write the tangent ratio.</b> ${M('tan θ = 4 ÷ 3')}</li><li><b>Use the inverse.</b> ${M('θ = tan⁻¹(4 ÷ 3) ≈ 53.13°')}</li></ol>
      <p class="tip">On most calculators, tan⁻¹ is the 2nd key and then tan. Your calculator must be in <b>degree mode</b>.</p>`,
    make(r){const [x,y]=fromList(LIST,EX,r), a=INV.tan(y/x);return [{shared:sh(x,y),label:'The angle θ',prompt:'Find the measure of angle θ.',figure:()=>FIG(ptSVG(x,y,{tri:true})),final:`θ ${EQ(a)}°`,
      steps:inverseSteps('tan',y,x,'θ',`The opposite side is ${y} and the adjacent side is ${x}`)}]}}]
};
return withStacks(APP);
})();
