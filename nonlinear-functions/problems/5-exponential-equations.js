/* Section 5: lessons and problems */
SECTIONS[5]=(()=>{
const PW_=(b,n)=>Math.pow(b,n);
const EX=(m,c)=>`${L(m,'x')} ${T(c)}`.trim();
/* one problem: a(b)^(mx + c) + k = rhs, solution x = s, with b^(ms+c) = b^n */
function gen(r,opt={}){
  for(let g=0;g<500;g++){
    const b=opt.b||r.pick([2,3,5,10]), maxn={2:5,3:4,5:3,10:2}[b];
    const n=opt.n!=null?opt.n:r.int(2,maxn), m=r.pick([1,2,3]), s=r.int(-2,4);
    const c=n-m*s; if(Math.abs(c)>6||(m===1&&c===0)) continue;
    const a=opt.a!=null?opt.a:r.pick([2,3,4,5]), k=opt.k!=null?opt.k:r.pick([-9,-7,-5,-4,-3,3,4,5,6,7,8,9]);
    if(a===b) continue;
    const V=PW_(b,n), rhs=a*V+k;
    return {b,n,m,c,s,a,k,V,rhs,E:EX(m,c)};
  }
  return {b:10,n:1,m:2,c:-1,s:1,a:2,k:3,V:10,rhs:23,E:'2x − 1'};
}
const POW=(b,E)=>`(${b})<sup>${E}</sup>`;
const EQ=p=>`${p.a===1?'':p.a}${POW(p.b,p.E)} ${T(p.k)} = ${p.rhs}`;

/* reusable steps */
function firstChoice(p){return {type:'choice', text:'What should you do first?', correct:0, options:[
  {t:p.k>0?`Subtract ${p.k} from both sides.`:`Add ${-p.k} to both sides.`, why:`Right. Undo the ${p.k>0?'+ '+p.k:'− '+(-p.k)} first. You work backward through the order of operations, so addition and subtraction come off before multiplication.`},
  {t:`Divide both sides by ${p.b}.`, why:`The ${p.b} is the base of a power, not a number being multiplied. (${p.b})<sup>${p.E}</sup> means ${p.b} multiplied by itself (${p.E}) times, so dividing by one ${p.b} doesn’t undo it.`},
  {t:`Divide both sides by ${p.a}.`, why:`Close, but the ${p.k>0?'+ '+p.k:'− '+(-p.k)} is still in the way. Undo the addition or subtraction first, then divide by ${p.a}.`}]}}
function subStep(p){return {text:p.k>0?`Subtract ${p.k} from both sides.`:`Add ${-p.k} to both sides.`, tpl:`${p.a}${POW(p.b,p.E)} = []`, ans:[p.a*p.V],
  hint:v=>near(v[0],p.rhs+p.k)?(p.k>0?`Subtract ${p.k}, don’t add it.`:`Add ${-p.k}, don’t subtract it.`):near(v[0],p.rhs/p.a)?'Undo the addition or subtraction first, then divide.':`${p.rhs} ${p.k>0?'−':'+'} ${Math.abs(p.k)} = ?`,
  ok:`${p.a}${POW(p.b,p.E)} = ${p.a*p.V}`}}
function divStep(p){return {text:`Divide both sides by ${p.a}.`, small:`The power is now by itself on the left.`, tpl:`${POW(p.b,p.E)} = []`, ans:[p.V],
  hint:v=>near(v[0],p.a*p.V/p.b)?`Divide by ${p.a}, the number in front. The ${p.b} is the base, so leave it alone.`:near(v[0],p.a*p.V-p.a)?`Divide by ${p.a}, don’t subtract it.`:`${p.a*p.V} ÷ ${p.a} = ?`,
  ok:`${POW(p.b,p.E)} = ${p.V}`}}
const LOG=(b,V)=>`log<sub>${b}</sub>(${V})`;
function logStep(p){return {text:`Rewrite ${M(`${p.b}<sup>${p.E}</sup> = ${p.V}`)} in log form.`, small:`Base<sup>exponent</sup> = result means log<sub>Base</sub>(result) = exponent. The small box is the base.`,
  tpl:`log[] ( [] ) = ${p.E}`, subs:[0], ans:[p.b,p.V],
  hint:v=>near(v[0],p.V)&&near(v[1],p.b)?'Those are switched. The base of the power is the base of the log, and the other number goes inside.'
    :!near(v[0],p.b)?`The base of the log is the base of the power, ${p.b}.`:`The number inside the log is the other side of the equation, ${p.V}.`,
  ok:`${p.E} = ${LOG(p.b,p.V)}`}}
function calcStep(p){return {text:`Use a calculator to find ${M(LOG(p.b,p.V))}.`, small:p.n===1?`Fun fact: ${p.b}<sup>1</sup> = ${p.b}, so you may not need the calculator.`:p.n===0?`Fun fact: ${p.b}<sup>0</sup> = 1, so you may not need the calculator.`:`Use the log base ${p.b} button on your calculator.`,
  tpl:`${p.E} = []`, ans:[p.n], tol:.01,
  check:v=>near(v[0],p.n,.01)?{ok:true,msg:`${LOG(p.b,p.V)} = ${p.n}, so ${p.E} = ${p.n}.`}
    :near(v[0],p.V/p.b,.01)?{hint:`That’s ${p.V} ÷ ${p.b}. Use the log button instead: ${LOG(p.b,p.V)}.`}
    :near(v[0],Math.log10(p.V),.01)?{hint:`That’s log base 10. Make sure your calculator uses base ${p.b}.`}
    :{hint:`Find ${LOG(p.b,p.V)}: what power of ${p.b} gives ${p.V}?`},
  show:`${LOG(p.b,p.V)} = ${p.n}.`}}
function solveStep(p){const mid=p.n-p.c;return {text:`Solve ${M(`${p.E} = ${p.n}`)} for x.`, small:p.c===0?`Divide both sides by ${p.m}.`:`${p.c>0?'Subtract '+p.c:'Add '+(-p.c)} on both sides, then divide by ${p.m}.`.replace(', then divide by 1',''), tpl:'x = []', ans:[p.s],
  hint:v=>near(v[0],(p.n+p.c)/p.m)?`Check the sign. ${p.c>0?'Subtract':'Add'} ${Math.abs(p.c)}.`:near(v[0],mid)&&p.m!==1?`Now divide by ${p.m}.`:`${p.E} = ${p.n} → ${L(p.m,'x')} = ${N(mid)} → x = ?`,
  ok:`x = ${N(p.s)}`}}
function checkStep(p){const e=p.m*p.s+p.c;return {text:`Check: plug x = ${N(p.s)} back into the original equation.`, small:`The exponent becomes ${p.m===1?(p.s<0?'('+N(p.s)+')':N(p.s)):p.m+'('+N(p.s)+')'} ${T(p.c)} = ${N(e)}, so you get ${p.a}(${p.b})<sup>${N(e)}</sup> ${T(p.k)}.`, tpl:'left side = []', ans:[p.rhs],
  hint:()=>`${p.b}<sup>${N(e)}</sup> = ${p.V}, then ${p.a} × ${p.V} ${T(p.k)} = ?`, ok:`It equals ${p.rhs}, the right side. x = ${N(p.s)} checks out.`}}

const APP={
  title:'Exponential Equations',
  unit:STUDY.unit,
  heading:'Solve an exponential equation with log form',
  intro:'Each question starts with a short lesson, then walks you through the problem one step at a time. A wrong answer gets you a hint. Each version has different numbers. Keep scratch paper handy.',
  parts:[
  {
    name:'Get the power alone',
    lesson:`<h2>Undo the outside first, working backward</h2>
      <p>Solve ${M('3(2)<sup>x + 1</sup> − 5 = 43')}. The first goal is to get the power by itself.</p>
      <p>Think about how you would solve ${M('3x − 5 = 43')}. This equation has the same shape: a number times something, minus 5. Treat the power ${M('(2)<sup>x + 1</sup>')} like the x and make the same moves.</p>
      <ol class="worked">
        <li><b>Add 5 to both sides.</b> ${M('3(2)<sup>x + 1</sup> = 48')}</li>
        <li><b>Divide both sides by 3.</b> ${M('(2)<sup>x + 1</sup> = 16')}</li>
      </ol>
      <p>Now the power is by itself, and you can solve for x in the next question.</p>
      <p class="tip"><b>Why not divide by 2?</b> The 2 is the base of a power, not a number being multiplied. (2)<sup>x + 1</sup> means 2 multiplied by itself (x + 1) times, so dividing by one 2 doesn’t get rid of it.</p>`,
    make(r){
      return [0,1].map(()=>{const p=gen(r);return {
        label:`Isolate the power in ${M(EQ(p))}`,
        prompt:`Get the power by itself: ${M(EQ(p))}`,
        final:`${POW(p.b,p.E)} = ${p.V}`,
        steps:[firstChoice(p),subStep(p),divStep(p)]}});
    }
  },
  {
    name:'Log form',
    lesson:`<h2>Rewrite in log form, then use a calculator</h2>
      <p>In the last lesson, we had ${M('(2)<sup>x + 1</sup> = 16')}. To get the exponent down, rewrite the equation in log form.</p>
      <p>Think of it as undoing. Subtraction undoes addition, division undoes multiplication, and a <b>log undoes an exponent</b>.</p>
      <div class="rule">Base<sup>exponent</sup> = result &nbsp;means&nbsp; log<sub>Base</sub>(result) = exponent</div>
      <ol class="worked">
        <li><b>Rewrite in log form.</b> The base 2 becomes the base of the log: ${M('x + 1 = log<sub>2</sub>(16)')}</li>
        <li><b>Use a calculator.</b> ${M('log<sub>2</sub>(16) = 4')}, so ${M('x + 1 = 4')}</li>
        <li><b>Solve.</b> ${M('x = 3')}</li>
      </ol>
      <p class="tip"><b>Fun facts:</b> any number to the first power is itself (${M('5<sup>1</sup> = 5')}), so ${M('log<sub>5</sub>(5) = 1')}. Any nonzero number to the power 0 is 1 (${M('5<sup>0</sup> = 1')}), so ${M('log<sub>5</sub>(1) = 0')}. You don’t even need a calculator for those.</p>`,
    make(r){
      return [{},{},{n:0}].map(o=>{const p=gen(r,o);return {
        label:`Solve ${M(`${p.b}<sup>${p.E}</sup> = ${p.V}`)}`,
        prompt:`Solve ${M(`${POW(p.b,p.E)} = ${p.V}`)}`,
        final:`x = ${N(p.s)}`,
        steps:[logStep(p),calcStep(p),solveStep(p)]}});
    }
  },
  {
    name:'Put it together',
    lesson:`<h2>The whole method, start to finish</h2>
      <ol class="worked">
        <li><b>Undo the addition or subtraction.</b></li>
        <li><b>Divide by the number in front</b> to get the power alone.</li>
        <li><b>Rewrite in log form</b> and use a calculator to find the exponent.</li>
        <li><b>Solve for x.</b></li>
        <li><b>Check</b> by plugging your answer back in.</li>
      </ol>
      <p class="tip">Work it out on scratch paper as you go. Don’t do it in your head.</p>`,
    make(r){
      return [0,1].map(j=>{const p=gen(r,j===0?{b:10,n:2}:{});
        const steps=[firstChoice(p),subStep(p),divStep(p),logStep(p),calcStep(p),solveStep(p),checkStep(p)];
        if(j===0) steps.push({type:'choice', text:`Why can’t you just divide both sides by ${p.b} at the start?`, correct:1, options:[
          {t:`You can. It works the same either way.`, why:`Try it: ${p.rhs} ÷ ${p.b} doesn’t remove the power, because the ${p.b} is raised to an exponent.`},
          {t:`The ${p.b} is a base with an exponent, not a number being multiplied, so dividing by ${p.b} doesn’t undo it.`, why:`Right. You have to get the power alone first, then rewrite it in log form.`},
          {t:`Because ${p.rhs} isn’t divisible by ${p.b}.`, why:'Even when it divides evenly, dividing by the base doesn’t undo an exponent.'}]});
        return {
        label:`Solve ${M(EQ(p))}`,
        prompt:`Solve ${M(EQ(p))}`,
        final:`x = ${N(p.s)}`,
        steps}});
    }
  }]
};
return APP;
})();
