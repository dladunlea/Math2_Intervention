/* A test's section list, code box and practice test link. */
const $=id=>document.getElementById(id);
function draw(){
  const set=loadSet();
  document.title=STUDY.title; $('title').textContent=STUDY.title; $('unit').textContent=STUDY.unit; $('code').textContent=codeOf(set);
  $('secs').style.setProperty('--rows',Math.ceil(STUDY.sections.length/2));
  $('secs').innerHTML=STUDY.sections.map((s,i)=>{
    const st=readStore(stateKey(i+1,set[i])), parts=(st&&st.start&&st.parts)||[], done=parts.filter(([d,t])=>d===t).length, all=parts.length>0&&done===parts.length;
    const status=all?'✓ Done':parts.length?`${done} of ${parts.length} questions done`:'Not started';
    return `<li><a class="${all?'done':''}" href="${s.file}.html"><span class="n">${i+1}</span><span><b>${s.title}</b><small>${s.about}</small></span><span class="v">${status}<br>Version ${set[i]}</span></a></li>`}).join('');
}
$('form').addEventListener('submit',e=>{e.preventDefault();
  const p=parseCode($('enter').value), m=$('msg');
  if(p.error){m.className='msg bad';m.textContent=p.error;return}
  saveSet(p.set); if(location.search) history.replaceState(null,'',location.pathname);
  $('enter').value=''; m.className='msg good'; m.textContent='Your problems now match that code.'; draw();
});
draw();
addEventListener('pageshow',draw);
