/* Section 3: lessons and problems */
SECTIONS[3]=(()=>{
const an=(s,m)=>'∠'+[...s].map(x=>m[x]).join(''), eq=(a,b)=>`${a} ≅ ${b}`, tell=k=>k==='trans'?DEF.trans:DEF[k];
const mapOf=(base,s)=>Object.fromEntries([...base].map((x,i)=>[x,s[i]]));

/* ---------- Proof 1: alternate angles. x and y = the pair, z = the angle that connects them, how = reason for x ≅ z and z ≅ y,
   hide = what is missing in each line (0 = the statement, 1 = the reason) ---------- */
const BASE1='ABCDEFGH';   /* line AB, line CD, transversal E G H F */
const P1=[
  {x:'AGH',z:'EGB',y:'GHD',how:['vert','corr'],L:'JKLMNPQR',hide:[1,1,0,0]},{x:'EGB',z:'GHD',y:'CHF',how:['corr','vert'],L:'PQRSTUVW',hide:[0,0,1,1]},{x:'HGB',z:'AGE',y:'CHG',how:['vert','corr'],L:'KLMNRSTU',hide:[0,1,0,1]},{x:'AGE',z:'HGB',y:'FHD',how:['vert','corr'],L:'WXYZJKLM',hide:[1,0,1,0]},
  {x:'AGH',z:'CHF',y:'GHD',how:['corr','vert'],L:'RSTUABCD',hide:[0,0,1,1]},{x:'EGB',z:'AGH',y:'CHF',how:['vert','corr'],L:'CDEFPQRS',hide:[1,1,0,0]},{x:'HGB',z:'FHD',y:'CHG',how:['corr','vert'],L:'MNPQWXYZ',hide:[1,0,0,1]},{x:'AGE',z:'CHG',y:'FHD',how:['corr','vert'],L:'TUVWKLMN',hide:[0,1,1,0]}];
const P1X=[{x:'AGH',z:'EGB',y:'GHD',how:['vert','corr'],L:'ABCDXYPQ',hide:[1,0,1,0]},{x:'EGB',z:'GHD',y:'CHF',how:['corr','vert'],L:'FGHJABCD',hide:[0,1,0,1]}];   /* used only in Show me how */
function fig1(m,hi=[]){
  const G=[235,72],H=[165,156],pt={A:[95,72],B:[318,72],C:[60,156],D:[285,156],E:[275,24],F:[119,211],G,H}; let g=hi.map((s,k)=>wedge(pt[s[1]],pt[s[0]],pt[s[2]],k?'w2':'w1')).join('');
  g+=lineSVG([30,72],[355,72])+lineSVG([30,156],[355,156])+lineSVG([100,234],[290,6]); for(const k in pt) g+=dot(pt[k])+tx(pt[k],m[k],k==='G'?-13:k==='H'?-13:k==='E'||k==='F'?17:0,k==='E'||k==='F'?4:-15);
  return DG(385,240,g,`Parallel lines ${m.A}${m.B} and ${m.C}${m.D}. A transversal crosses them at ${m.G} and ${m.H}.`);
}
const same=(a,b)=>a===b, WHY1=(k,right)=>k===right?`Right. ${tell(k)}`:k==='given'?'The problem does not tell you this. It comes from the diagram or the lines above.':k==='trans'?'The Transitive Property connects two lines that are already in the proof. This line needs a fact about the diagram.':tell(k)+' Look at where these two angles are.';
function reasonStep(i,rows,kind,keys,extra={}){
  const why=k=>k==='bad'?'':kind[i]==='given'&&k!=='given'?'This is information the problem tells you.':kind[i]==='trans'&&k!=='trans'?'Look at the lines above. Two angles are congruent to the same angle.':(extra[k]||WHY1(k,kind[i]));
  const ks=[kind[i],...keys.filter(k=>k!==kind[i])];
  return mc(`Line ${i+1}: ${M(rows[i][0])}. What is the <b>reason</b>?`,`Line ${i+1}: give the reason.`,ks.map(k=>[REASON[k],k===kind[i]?`Right. ${tell(k)}`:why(k)]),{how:tell(kind[i])});
}
function first(r){
  const c=fromList(P1,P1X,r), m=mapOf(BASE1,c.L), X=an(c.x,m), Y=an(c.y,m), Z=an(c.z,m), par=`${m.A}${m.B} ∥ ${m.C}${m.D}`, kind=['given',...c.how,'trans'], st=[par,eq(X,Z),eq(Z,Y),eq(X,Y)], rows=st.map((s,i)=>[s,REASON[kind[i]]]);
  const inside=/^(AGH|HGB)$/.test(c.x), ban=inside?'ai':'ae', gate=REASON[ban], other=c.how;
  const steps=c.hide.map((h,i)=>h?reasonStep(i,rows,kind,i===1||i===2?['vert','corr',ban,'lin']:i===3?['given','vert','trans']:['given','corr','trans'],{[ban]:'This is the theorem you are proving. You cannot use it as a reason.'})
    :mc(`Line ${i+1}: the reason is <b>${REASON[kind[i]]}</b>. ${tell(kind[i])} What is the <b>statement</b>?`,`Line ${i+1}: write the statement.`,[[M(st[i]),`Right. ${i===3?'The last line is what you are proving.':'This statement matches the reason.'}`],
      ...(i===0?[[M(st[3]),'This is what you are proving. It goes on the last line.'],[M(st[1]),'The problem does not tell you this. It comes from the diagram.']]:i===3?[[M(st[0]),'This is given. It is already on line 1.'],[M(st[1]),'Line 2 already says this. The last line is what you are proving.']]:[[M(st[3]),'This is what you are proving. It goes on the last line.'],[M(st[i===1?2:1]),`This matches a different reason: ${REASON[other[i===1?1:0]]}.`]])]));
  const show=q=>(i,k)=>c.hide[i]!==k?'text':q.done||q.step>i?'new':q.step===i?'now':'blank', gp=`<b>Given:</b> ${M(par)}<br><b>Prove:</b> ${M(st[3])}`;
  return {label:`Prove ${st[3]}`,prompt:`Complete the proof. You cannot use the ${gate} in this proof.<br>${gp}`,paper:`You cannot use the ${gate} in this proof.<br>${gp}`,rows,hide:c.hide,ban,
    figure:q=>`<div class="figrow">${fig1(m,[c.x,c.y])}${proofTable(rows,show(q))}</div>`,paperHTML:`<div class="pf">${fig1(m)}<div class="pfside"><p>What are the missing statements and reasons?</p>${proofTable(rows,(i,k)=>c.hide[i]!==k?'text':'blank')}</div></div>`,final:`You proved that ${st[3]} without the ${gate}.`,steps};
}

/* ---------- Proof 2: two transversals through one point. g = the given pair, p = the angle on the second line, k = why p matches one of the given angles,
   w = an angle on the second line that is NOT congruent ---------- */
const BASE2='ABDEFGHIJKL';   /* line D B G, line I E F J, transversals A B E L and H B F K */
const P2=[
  {g:['ABG','HBD'],p:'BFE',k:'corr',w:'BFJ',L:'PQRSTUVWXYZ'},{g:['DBE','GBF'],p:'JFK',k:'corr',w:'BFJ',L:'MNACDBKEFLJ'},{g:['HBD','ABG'],p:'BEF',k:'corr',w:'BEI',L:'CRGMNHSJKTP'},{g:['GBF','DBE'],p:'BEF',k:'ai',w:'BEI',L:'WXPRSQVTUYZ'},
  {g:['DBE','HBD'],p:'JFK',k:'ae',w:'EFK',L:'KLMPQNJRSTU'},{g:['GBF','ABG'],p:'IEL',k:'ae',w:'BEI',L:'TVWXYZUABCD'},{g:['DBE','HBD'],p:'BFE',k:'corr',w:'BFJ',L:'EHKNPMFRSTU'},{g:['ABG','GBF'],p:'JFK',k:'corr',w:'EFK',L:'RSTVWUQXYZP'}];
const P2X=[{g:['DBE','GBF'],p:'BFE',k:'ai',w:'BFJ',L:'ABCDEFGHJKL'},{g:['HBD','DBE'],p:'BEF',k:'ai',w:'BEI',L:'NPQRSTMUVWX'}];
function fig2(m,hi=[]){
  const B=[190,66],E=[126,150],F=[254,150],pt={A:[219,28],B,D:[70,66],E,F,G:[310,66],H:[161,28],I:[45,150],J:[335,150],K:[293,201],L:[87,201]}; let g=hi.map((s,k)=>wedge(pt[s[1]],pt[s[0]],pt[s[2]],k?'w2':'w1',28)).join('');
  g+=lineSVG([25,66],[355,66])+lineSVG([15,150],[368,150])+lineSVG([231,12],[70,223])+lineSVG([149,12],[310,223]); const o={A:[14,6],B:[0,19],D:[0,-14],E:[-14,-13],F:[15,-13],G:[0,-14],H:[-14,6],I:[0,-14],J:[0,-14],K:[15,-3],L:[-15,-3]};
  for(const k in pt) g+=dot(pt[k])+tx(pt[k],m[k],...o[k]); return DG(385,232,g,`Parallel lines ${m.D}${m.G} and ${m.I}${m.J}. Two transversals cross at ${m.B} on the first line.`);
}
function second(r){
  const c=fromList(P2,P2X,r), m=mapOf(BASE2,c.L), X=an(c.g[0],m), Y=an(c.g[1],m), Z=an(c.p,m), W=an(c.w,m), par=`${m.D}${m.G} ∥ ${m.I}${m.J}`, st=[par,eq(X,Y),eq(Y,Z),eq(X,Z)], kind=['given','given',c.k,'trans'], rows=st.map((s,i)=>[s,REASON[kind[i]]]);
  const steps=[
    mc('A proof starts with what you are <b>given</b>. Which statements go on lines 1 and 2?','Lines 1 and 2: write what is given.',[[`${M(st[0])} and ${M(st[1])}`,'Right. The reason for both lines is Given.'],[`${M(st[0])} and ${M(st[3])}`,`${st[3]} is what you are proving. It goes on the last line.`],[`${M(st[2])} and ${M(st[3])}`,'The problem does not tell you these. Read what is given.']]),
    mc(`You need to connect ${M(Y)} to ${M(Z)}. They use the same transversal and the two parallel lines. Which statement goes on <b>line 3</b>?`,'Line 3: write the statement.',[[M(st[2]),`Right. ${tell(c.k)}`],[M(eq(Y,W)),`These angles are not congruent. ${W} is the larger angle. They add to 180°.`],[M(st[3]),'This is what you are proving. It goes on the last line.']]),
    mc(`Line 3: ${M(st[2])}. What is the <b>reason</b>?`,'Line 3: give the reason.',[c.k,...['corr','ai','ae','vert'].filter(k=>k!==c.k)].map(k=>[REASON[k],WHY1(k,c.k)])),
    mc(`Look at lines 2 and 3. ${M(X)} and ${M(Z)} are both congruent to ${M(Y)}. Which statement goes on <b>line 4</b>?`,'Line 4: write the statement.',[[M(st[3]),'Right. The last line is what you are proving.'],[M(st[0]),'This is given. It is already on line 1.'],[M(eq(Z,W)),'These angles are not congruent. They add to 180°.']]),
    mc(`Line 4: ${M(st[3])}. What is the <b>reason</b>?`,'Line 4: give the reason.',[[REASON.trans,`Right. ${DEF.trans}`],[REASON.given,'This is what you are proving. The problem does not tell you it is true.'],[REASON.vert,`${DEF.vert} ${X} and ${Z} are at two different points.`],[REASON.lin,`${DEF.lin} These angles are congruent.`]])];
  const at=[[1,1],[1,1],[2,3],[4,5]], show=q=>(i,k)=>q.done||q.step>=at[i][k]?'new':q.step===at[i][k]-1?'now':'blank', gp=`<b>Given:</b> ${M(par)} and ${M(st[1])}<br><b>Prove:</b> ${M(st[3])}`;
  return {label:`Prove ${st[3]}`,prompt:`Write a two-column proof.<br>${gp}`,paper:gp,rows,figure:q=>`<div class="figrow">${fig2(m,[c.g[0],c.p])}${proofTable(rows,show(q))}</div>`,
    paperHTML:`<div class="pf">${fig2(m)}<div class="pfside"><p>What are the statements and reasons in the proof?</p>${proofTable([0,1,2,3,4].map(()=>['','']),()=>'blank')}</div></div>`,final:`You proved that ${st[3]}.`,steps};
}
const L1=mapOf(BASE1,BASE1), LR=[['AB ∥ CD','Given'],['∠AGE ≅ ∠HGB',REASON.vert],['∠HGB ≅ ∠FHD',REASON.corr],['∠AGE ≅ ∠FHD',REASON.trans]], L2=mapOf(BASE2,'ABDEFGHIJKL'), LR2=[['DG ∥ IJ','Given'],['∠ABG ≅ ∠GBF','Given'],['∠ABG ≅ ∠BEF',REASON.corr],['∠GBF ≅ ∠BEF',REASON.trans]];
const APP={title:'Two-Column Proofs',unit:STUDY.unit,heading:'Prove that angles are congruent, and give a reason for every statement',need:'You can use your proofs notecard.',
  parts:[
  {name:'Complete a proof',
    lesson:`<h2>Two-column proofs</h2><p>A <b>proof</b> shows that something is true, one step at a time. Each line has a <b>statement</b> and a <b>reason</b>. The first line is what you are <b>given</b>. The last line is what you <b>prove</b>.</p>
      <p><b>Given:</b> ${M('AB ∥ CD')} <b>Prove:</b> ${M('∠AGE ≅ ∠FHD')}. You cannot use the Alternate Exterior Angles Theorem.</p>${fig1(L1,['AGE','FHD'])}${proofTable(LR,()=>'text')}
      <ol class="worked"><li><b>Find an angle that connects them.</b> ∠HGB is vertical to ∠AGE, and it corresponds to ∠FHD.</li><li><b>Write both facts with their reasons.</b></li><li><b>Use the Transitive Property.</b> Both angles are congruent to ∠HGB, so they are congruent to each other.</li></ol>
      <p class="tip">${REASON.vert}: vertical angles are congruent. ${REASON.corr}: if the lines are parallel, corresponding angles are congruent.</p>`,make:r=>[first(r)]},
  {name:'Write a proof',
    lesson:`<h2>Writing a whole proof</h2><p>Sometimes you are given <b>parallel lines</b> and a pair of <b>congruent angles</b>.</p><p><b>Given:</b> ${M('DG ∥ IJ')} and ${M('∠ABG ≅ ∠GBF')} <b>Prove:</b> ${M('∠GBF ≅ ∠BEF')}</p>${fig2(L2,['GBF','BEF'])}${proofTable(LR2,()=>'text')}
      <ol class="worked"><li><b>Write what is given.</b> This is lines 1 and 2.</li><li><b>Use the parallel lines.</b> ∠ABG and ∠BEF are corresponding angles.</li><li><b>Use the Transitive Property.</b> ∠GBF and ∠BEF are both congruent to ∠ABG, so they are congruent to each other.</li></ol>
      <p class="tip">There can be more than one correct proof. On paper, any order is correct if every statement has a reason and uses only the lines above it.</p>`,make:r=>[second(r)]}]
};
return APP;
})();
