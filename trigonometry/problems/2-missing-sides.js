/* Section 2: lessons and problems. [angle, sin cos or tan, the side you know, letter for the missing side, which corner has the angle] */
SECTIONS[2]=(()=>{
const TOP=[[28,'sin',17,'x','P'],[41,'cos',22,'y','P'],[56,'tan',9,'x','P'],[35,'cos',30,'n','Q'],[62,'sin',14,'w','P'],[24,'tan',40,'x','P'],[47,'sin',25,'y','Q'],[53,'cos',18,'n','P']], TOPX=[[38,'tan',12,'x','P'],[33,'sin',27,'y','P'],[29,'cos',16,'w','P']];
const BOT=[[33,'sin',12,'y','P'],[52,'cos',15,'x','P'],[44,'tan',20,'w','P'],[27,'cos',31,'x','Q'],[58,'sin',26,'n','P'],[36,'tan',11,'y','P'],[49,'cos',19,'w','Q'],[64,'tan',35,'x','P']], BOTX=[[42,'sin',18,'x','P'],[31,'cos',24,'y','P'],[55,'tan',16,'n','P']];
function prob(L,top){
  const [A,fn,k,v,at]=L, p={A,fn,k,v,top}, want=RATIO[fn][top?0:1], know=RATIO[fn][top?1:0];
  const spot=at==='P'?{opp:'vert',adj:'base',hyp:'hyp'}:{opp:'base',adj:'vert',hyp:'hyp'};
  const fig=FIG(triSVG({ang:at==='P'?A:90-A,lab:{[spot[want]]:v,[spot[know]]:String(k)},cls:{[spot[want]]:'want',[spot[know]]:'given'},marks:[{at,lab:A+'°'}],aria:`Right triangle with a ${A}° angle`}));
  return {label:`Find ${v}`,prompt:`Find the length of side ${v}.`,figure:()=>fig,paperFig:fig,final:`${v} ${EQ(sideVal(p))}`,steps:[
    roleStep(`Start at the ${A}° angle. The <b>hypotenuse</b> is across from the right angle. The <b>opposite</b> side is across from the ${A}° angle. The <b>adjacent</b> side touches the ${A}° angle. Which side is ${v}?`,want,`Name side ${v}.`),
    roleStep(`Which side is ${k}?`,know,`Name the side you know, ${k}.`),equationStep(p),isolateStep(p),calcStep(p)]};
}
const same=(a,b)=>a[1]===b[1];
const APP={title:'Finding Missing Sides',unit:STUDY.unit,heading:'Use sine, cosine or tangent to find a missing side',need:'You’ll need a calculator in degree mode.',
  parts:[
  {name:'On top',
    lesson:`<h2>Name the sides, then choose the ratio</h2><p>The names of the sides depend on the angle you use.</p>
      ${FIG(triSVG({ang:40,lab:{vert:'x',hyp:'20'},cls:{vert:'want',hyp:'given'},marks:[{at:'P',lab:'40°'}]}))}
      <ul class="worked"><li><b>Hypotenuse:</b> across from the right angle. It is the longest side.</li><li><b>Opposite:</b> across from the angle.</li><li><b>Adjacent:</b> touches the angle, but it is not the hypotenuse.</li></ul>
      <ol class="worked"><li><b>Name the sides.</b> From the 40° angle, x is opposite and 20 is the hypotenuse.</li><li><b>Choose the ratio.</b> Opposite and hypotenuse are SOH, so use sine. ${M('sin(40°) = ')}${SF('x','20')}</li><li><b>Solve for x.</b> Multiply both sides by 20. ${M('x = 20 × sin(40°) ≈ 12.86')}</li></ol>
      <p class="tip"><b>SOH CAH TOA:</b> sine = opposite ÷ hypotenuse, cosine = adjacent ÷ hypotenuse, tangent = opposite ÷ adjacent.</p>`,
    make:r=>[prob(fromList(TOP,TOPX,r,same),true)]},
  {name:'On bottom',
    lesson:`<h2>When the unknown is on the bottom</h2>${FIG(triSVG({ang:50,lab:{base:'9',hyp:'x'},cls:{base:'given',hyp:'want'},marks:[{at:'P',lab:'50°'}]}))}
      <ol class="worked"><li><b>Name the sides.</b> From the 50° angle, 9 is adjacent and x is the hypotenuse.</li><li><b>Choose the ratio.</b> Adjacent and hypotenuse are CAH, so use cosine. ${M('cos(50°) = ')}${SF('9','x')}</li><li><b>Multiply both sides by x.</b> ${M('x × cos(50°) = 9')}</li><li><b>Divide both sides by cos(50°).</b> ${M('x = 9 ÷ cos(50°) ≈ 14')}</li></ol>
      <p class="tip">Check your answer. The hypotenuse must be the longest side.</p>`,
    make:r=>[prob(fromList(BOT,BOTX,r,same),false)]}]
};
return withStacks(APP);
})();
