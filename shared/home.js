/* A test's section list, code box and practice test link. */
const $=id=>document.getElementById(id);
function draw(){
  const set=loadSet();
  document.title=STUDY.title; $('title').textContent=STUDY.title; $('unit').textContent=STUDY.unit; $('code').textContent=codeOf(set);
  $('secs').classList.toggle('many',STUDY.sections.length>6);
  $('secs').innerHTML=STUDY.sections.map((s,i)=>{
    const st=readStore(stateKey(i+1,set[i])), parts=(st&&st.start&&st.parts)||[], all=parts.length>0&&parts.every(([d,t])=>d===t);
    return `<li><a class="${all?'done':''}" href="${s.file}.html"><span class="n">${all?'✓':i+1}</span><b>${s.title}</b></a></li>`}).join('');
}
function useCode(){
  if(!$('enter').value.trim()) return;
  const p=parseCode($('enter').value), m=$('msg');
  if(p.error){m.className='msg bad';m.textContent=p.error;return}
  saveSet(p.set); if(location.search) history.replaceState(null,'',location.pathname);
  $('enter').value=''; $('enter').blur(); m.className='msg'; m.textContent=''; draw();
  const c=$('code').parentElement; c.classList.remove('new'); void c.offsetWidth; c.classList.add('new');
}
/* the code is used as soon as every letter is typed. Enter works too */
$('enter').addEventListener('input',e=>{$('msg').textContent=''; if(e.target.value.replace(/[^a-z]/gi,'').length===STUDY.sections.length) useCode()});
$('form').addEventListener('submit',e=>{e.preventDefault(); useCode()});
draw();
addEventListener('pageshow',draw);
