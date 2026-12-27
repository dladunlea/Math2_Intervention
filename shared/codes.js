/* Student codes and saved work. Used by every page. */
const SECTIONS={}, LETTERS='abcdefgh';
function readStore(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function writeStore(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
const stateKey=(n,v)=>`${STUDY.key}:${n}${v}`;
const nextLetter=v=>LETTERS[(LETTERS.indexOf(v)+1)%LETTERS.length];
/* A set is one letter per section, in order. Code cdebafhg = section 1 version c, section 2 version d, … */
const codeOf=set=>set.join('');
function parseCode(text){
  const t=String(text).toLowerCase().replace(/[^a-z]/g,''), n=STUDY.sections.length;
  if(!t) return {error:`Type the ${n} letters from your paper.`};
  if(t.length!==n) return {error:`This app’s code has ${n} letters, and you typed ${t.length}. Check your paper, and check that this is the right study app.`};
  const bad=[...t].find(v=>!LETTERS.includes(v));
  return bad?{error:`Codes only use the letters a to h, so “${bad}” can’t be right.`}:{set:[...t]};
}
function saveSet(set){writeStore(STUDY.key+':set',codeOf(set))}
function loadSet(){
  const link=new URLSearchParams(location.search).get('set');
  if(link){const p=parseCode(link); if(p.set){saveSet(p.set); return p.set}}
  const p=parseCode(readStore(STUDY.key+':set')||''); if(p.set) return p.set;
  const set=STUDY.sections.map(()=>LETTERS[Math.floor(Math.random()*LETTERS.length)]); saveSet(set); return set;
}
/* how many sections of a test are done on this device (used by the tests page) */
function sectionsDone(key,n){
  const code=String(readStore(key+':set')||''); if(code.length!==n) return {done:0,started:false};
  let done=0,started=false;
  [...code].forEach((v,i)=>{const st=readStore(`${key}:${i+1}${v}`); if(!st||!st.start||!st.parts) return; started=true; if(st.parts.every(([d,t])=>d===t)) done++});
  return {done,started};
}
