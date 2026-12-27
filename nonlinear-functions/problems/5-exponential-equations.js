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
function firstChoice(p){return {type:'choice', text:`To <b>isolate</b> the power means to get it by itself on one side. What should you do first?`, sum:'Choose the first step.', correct:0, options:[
  {t:p.k>0?`Subtract ${p.k} from both sides.`:`Add ${-p.k} to both sides.`, why:`Right. Use <b>inverse operations</b> (opposites). ${p.k>0?'Subtraction is the opposite of addition':'Addition is the opposite of subtraction'}.`},
  {t:`Divide both sides by ${p.b}.`, why:`${p.b} is the <b>base</b> of the power. Dividing by the base does not remove the exponent.`},
  {t:`Divide both sides by ${p.a}.`, why:`That’s the second step. First ${p.k>0?'subtract '+p.k:'add '+(-p.k)}, then divide by ${p.a}.`}]}}
function subStep(p){return {sum:p.k>0?`Subtract ${p.k} from both sides.`:`Add ${-p.k} to both sides.`, show:`${p.rhs} ${p.k>0?'−':'+'} ${Math.abs(p.k)} = ${p.a*p.V}`, text:p.k>0?`Subtract ${p.k} from both sides.`:`Add ${-p.k} to both sides.`, tpl:`${p.a}${POW(p.b,p.E)} = []`, ans:[p.a*p.V],
  hint:v=>near(v[0],p.rhs+p.k)?(p.k>0?`Subtract ${p.k}, don’t add it.`:`Add ${-p.k}, don’t subtract it.`):near(v[0],p.rhs/p.a)?(p.k>0?'Subtract':'Add')+' first. You’ll divide in the next step.':`${p.rhs} ${p.k>0?'−':'+'} ${Math.abs(p.k)} = ?`,
  ok:`${p.a}${POW(p.b,p.E)} = ${p.a*p.V}`}}
function divStep(p){return {text:`The <b>coefficient</b> is the number multiplied by the power. Divide both sides by the coefficient, ${p.a}, to isolate the power.`, sum:`Divide both sides by ${p.a}.`, show:`${p.a*p.V} ÷ ${p.a} = ${p.V}`, tpl:`${POW(p.b,p.E)} = []`, ans:[p.V],
  hint:v=>near(v[0],p.a*p.V/p.b)?`Divide by the coefficient, ${p.a}. The ${p.b} is the base.`:near(v[0],p.a*p.V-p.a)?`Divide by ${p.a}, don’t subtract it.`:`${p.a*p.V} ÷ ${p.a} = ?`,
  ok:`${POW(p.b,p.E)} = ${p.V}`}}
const LOG=(b,V)=>`log<sub>${b}</sub>(${V})`;
function logStep(p){return {text:`A <b>logarithm</b> (log) tells you the exponent. base<sup>exponent</sup> = result means log<sub>base</sub>(result) = exponent. Rewrite ${M(`${p.b}<sup>${p.E}</sup> = ${p.V}`)} in log form.`, sum:'Rewrite the equation in log form.', small:'Type the base in the small box.', show:`The base is ${p.b}, the result is ${p.V} and the exponent is ${p.E}.`,
  tpl:`log[] ( [] ) = ${p.E}`, subs:[0], ans:[p.b,p.V],
  hint:v=>near(v[0],p.V)&&near(v[1],p.b)?'Those are in the wrong order. The base goes in the small box. The result goes in the parentheses.'
    :!near(v[0],p.b)?`The base is the same in both forms: ${p.b}.`:`The result goes in the parentheses: ${p.V}.`,
  ok:`${p.E} = ${LOG(p.b,p.V)}`}}
function calcStep(p){return {text:`Use a calculator to find ${M(LOG(p.b,p.V))}. The answer is the exponent.`, sum:'Find the value of the log.', small:p.n===1?`Hint: ${p.b}<sup>1</sup> = ${p.b}.`:p.n===0?`Hint: any nonzero number to the power of 0 equals 1.`:`Use the log base ${p.b} button on your calculator.`,
  tpl:`${p.E} = []`, ans:[p.n], tol:.01,
  check:v=>near(v[0],p.n,.01)?{ok:true,msg:`${LOG(p.b,p.V)} = ${p.n}, so ${p.E} = ${p.n}.`}
    :near(v[0],p.V/p.b,.01)?{hint:`That’s ${p.V} ÷ ${p.b}. Use the log button: ${LOG(p.b,p.V)}.`}
    :near(v[0],Math.log10(p.V),.01)?{hint:`That’s log base 10. Make sure your calculator uses base ${p.b}.`}
    :{hint:`Find ${LOG(p.b,p.V)}: ${p.b} to what exponent equals ${p.V}?`},
  show:`${LOG(p.b,p.V)} = ${p.n} because ${p.b}<sup>${p.n}</sup> = ${p.V}.`}}
function solveStep(p){const mid=p.n-p.c;return {text:`Solve ${M(`${p.E} = ${p.n}`)} for x.`, sum:'Solve for x.', small:p.c===0?`Divide both sides by ${p.m}.`:`${p.c>0?`Subtract ${p.c} from`:`Add ${-p.c} to`} both sides${p.m===1?'':`, then divide both sides by ${p.m}`}.`, show:p.c===0?`${N(p.n)} ÷ ${p.m} = ${N(p.s)}`:`${L(p.m,'x')} = ${N(mid)}${p.m===1?'':`, so x = ${N(p.s)}`}`, tpl:'x = []', ans:[p.s],
  hint:v=>near(v[0],(p.n+p.c)/p.m)?`Check the sign. ${p.c>0?'Subtract':'Add'} ${Math.abs(p.c)}.`:near(v[0],mid)&&p.m!==1?`Now divide by ${p.m}.`:`${p.E} = ${p.n} → ${L(p.m,'x')} = ${N(mid)} → x = ?`,
  ok:`x = ${N(p.s)}`}}
function checkStep(p){const e=p.m*p.s+p.c;return {text:`Check your solution. <b>Substitute</b> ${N(p.s)} for x in the original equation and simplify the left side.`, sum:'Check your solution.', show:`${p.a}(${p.V}) ${T(p.k)} = ${p.rhs}. Both sides are equal, so the solution is correct.`, small:`The exponent is ${p.m===1?(p.s<0?'('+N(p.s)+')':N(p.s)):p.m+'('+N(p.s)+')'} ${T(p.c)} = ${N(e)}. Simplify ${p.a}(${p.b})<sup>${N(e)}</sup> ${T(p.k)}.`, tpl:'left side = []', ans:[p.rhs],
  hint:()=>`${p.b}<sup>${N(e)}</sup> = ${p.V}, then ${p.a} × ${p.V} ${T(p.k)} = ?`, ok:`Both sides equal ${p.rhs}, so x = ${N(p.s)} is correct.`}}

const APP={
  title:'Exponential Equations',
  unit:STUDY.unit,
  heading:'Solve exponential equations with logarithms',
  need:'You’ll need a calculator and scratch paper.',
  parts:[
  {
    name:'Isolate the power',
    lesson:`<h2>Isolating the power</h2>
      <p>An <b>exponential equation</b> has a variable in the exponent, like ${M('3(2)<sup>x + 1</sup> − 5 = 43')}.</p>
      <p>In the <b>power</b> ${M('(2)<sup>x + 1</sup>')}, 2 is the <b>base</b> and x + 1 is the <b>exponent</b>. To <b>isolate</b> the power, get it by itself on one side. Use <b>inverse operations</b> (opposites), the same way you solve ${M('3x − 5 = 43')}.</p>
      <ol class="worked">
        <li><b>Add 5 to both sides.</b> ${M('3(2)<sup>x + 1</sup> = 48')}</li>
        <li><b>Divide both sides by 3.</b> ${M('(2)<sup>x + 1</sup> = 16')}</li>
      </ol>
            <p class="tip">Don’t divide by 2. It’s the base of the power, and dividing by the base does not remove the exponent.</p>`,
    make(r){
      return [0,1].map(()=>{const p=gen(r);return {
        label:`Isolate the power in ${M(EQ(p))}`,
        prompt:`Isolate the power: ${M(EQ(p))}`,
        final:`${POW(p.b,p.E)} = ${p.V}`,
        steps:[firstChoice(p),subStep(p),divStep(p)]}});
    }
  },
  {
    name:'Log form',
    lesson:`<h2>Using logarithms to find an exponent</h2>
      <p>A <b>logarithm</b> (log) tells you the exponent. For example, ${M('log<sub>2</sub>(16) = 4')} because ${M('2<sup>4</sup> = 16')}.</p>
      <div class="rule">base<sup>exponent</sup> = result &nbsp;means&nbsp; log<sub>base</sub>(result) = exponent</div>
      <p>Solve ${M('(2)<sup>x + 1</sup> = 16')}.</p>
      <ol class="worked">
        <li><b>Rewrite in log form.</b> The base is 2, the result is 16 and the exponent is x + 1: ${M('x + 1 = log<sub>2</sub>(16)')}</li>
        <li><b>Use a calculator.</b> ${M('log<sub>2</sub>(16) = 4')}, so ${M('x + 1 = 4')}</li>
        <li><b>Solve.</b> ${M('x = 3')}</li>
      </ol>
      <p class="tip">Two to remember: ${M('5<sup>1</sup> = 5')}, so ${M('log<sub>5</sub>(5) = 1')}. And ${M('5<sup>0</sup> = 1')}, so ${M('log<sub>5</sub>(1) = 0')}.</p>`,
    make(r){
      return [{},{},{n:0}].map(o=>{const p=gen(r,o);return {
        label:`Solve ${M(`${p.b}<sup>${p.E}</sup> = ${p.V}`)}`,
        prompt:`Solve ${M(`${POW(p.b,p.E)} = ${p.V}`)}`,
        final:`x = ${N(p.s)}`,
        steps:[logStep(p),calcStep(p),solveStep(p)]}});
    }
  },
  {
    name:'Solve the equation',
    lesson:`<h2>Solving an exponential equation</h2>
      <p>First <b>isolate</b> the power. Then use a <b>logarithm</b> to find the exponent. Solve ${M('3(2)<sup>x + 1</sup> − 5 = 43')}.</p>
      <ol class="worked">
        <li><b>Add 5 to both sides.</b> ${M('3(2)<sup>x + 1</sup> = 48')}</li>
        <li><b>Divide both sides by the coefficient, 3.</b> ${M('(2)<sup>x + 1</sup> = 16')}</li>
        <li><b>Rewrite in log form.</b> ${M('x + 1 = log<sub>2</sub>(16) = 4')}</li>
        <li><b>Solve for x.</b> ${M('x = 3')}</li>
        <li><b>Check.</b> Substitute 3 for x: ${M('3(2)<sup>4</sup> − 5 = 43')}. Both sides are equal.</li>
      </ol>`,
    make(r){
      return [0,1].map(j=>{const p=gen(r,j===0?{b:10,n:2}:{});
        const steps=[firstChoice(p),subStep(p),divStep(p),logStep(p),calcStep(p),solveStep(p),checkStep(p)];
        if(j===0) steps.push({type:'choice', text:`Why can’t you divide both sides by the base, ${p.b}, to isolate x?`, sum:'Explain why you can’t divide by the base.', correct:1, options:[
          {t:`You can. It works either way.`, why:`Dividing by the base does not remove the exponent.`},
          {t:`${p.b} is the base of a power, and dividing by the base does not remove the exponent.`, why:`Right. To find an exponent, use a logarithm.`},
          {t:`Because ${p.rhs} isn’t divisible by ${p.b}.`, why:'Even if it divides evenly, dividing by the base does not remove the exponent.'}]});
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
