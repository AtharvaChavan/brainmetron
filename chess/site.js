{
const $=i=>document.getElementById(i), views=['home','method','about'];
document.documentElement.classList.add('js');

// Pages: #home, #method and #about each show one view; #enquire scrolls to the form.
let first=true;
const route=()=>{
  const h=location.hash.slice(1);
  if(views.includes(h)||first){
    const v=views.includes(h)?h:'home';
    views.forEach(x=>$('v-'+x).classList.toggle('show',x===v));
    document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    if(!first||h!=='enquire')scrollTo({top:0,behavior:'instant'});
  }
  if(h==='enquire')$('enquire').scrollIntoView();
  first=false;
};
addEventListener('hashchange',route);route();
// A second click on the current page link leaves the hash unchanged, so go to the target here.
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  if(a.hash===location.hash){e.preventDefault();a.hash==='#enquire'?$('enquire').scrollIntoView():scrollTo({top:0});}
});

// Réti study: white king, white pawn, black king, black pawn after each step.
const steps=[
 ['h8','c6','a6','h5','','Black’s pawn is about to run, and Black’s king stands beside White’s pawn. Where would you move?'],
 ['g7','c6','a6','h5','g7','1. Kg7. The king steps diagonally. It comes nearer to both pawns at once.'],
 ['g7','c6','a6','h4','h4','1... h4. The pawn runs. White still cannot catch it by chasing alone.'],
 ['f6','c6','a6','h4','f6','2. Kf6. The same idea again: one move, two purposes.'],
 ['f6','c6','b6','h4','b6','2... Kb6. Black spends a move to go after White’s pawn.'],
 ['e5','c6','b6','h4','e5','3. Ke5. If Black now takes the pawn, Kf4 catches the runner. If Black runs, White’s king reaches its own pawn.'],
 ['e5','c6','b6','h3','h3','3... h3. Black chooses to run.'],
 ['d6','c6','b6','h3','d6','4. Kd6. The king arrives in time to protect its own pawn.'],
 ['d6','c6','b6','h2','h2','4... h2. One step from a queen.'],
 ['d6','c7','b6','h2','c7','5. c7. Both pawns now become queens and the game is a draw. The lesson: find the move that does two jobs.']];
let n=0;
const draw=()=>{
  const [K,P,k,p,on,text]=steps[n],at={[K]:['wk','w'],[P]:['wp','w'],[k]:['wk','b'],[p]:['wp','b']};let s='';
  for(let r=8;r>0;r--)for(let f=0;f<8;f++){const q='abcdefgh'[f]+r,x=at[q];
    s+=`<i class="${(r+f)%2?'':'l'}${q===on?' on':''}">${x?`<svg class="${x[1]}"><use href="#${x[0]}"/></svg>`:''}</i>`;}
  $('board').innerHTML=s;$('board').setAttribute('aria-label',`White king ${K}, white pawn ${P}, black king ${k}, black pawn ${p}`);
  $('cap').textContent=text;$('prev').disabled=!n;$('next').textContent=n===steps.length-1?'Start again':'Next move';
};
$('next').onclick=()=>{n=(n+1)%steps.length;draw()};$('prev').onclick=()=>{n=Math.max(0,n-1);draw()};draw();

// Local time in each city, kept current while the page is open.
const clock=()=>document.querySelectorAll('time[data-tz]').forEach(t=>t.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:t.dataset.tz,hour:'2-digit',minute:'2-digit'}).format(new Date()));
clock();setInterval(clock,15000);

// The request is only composed here. The visitor sends it from their own WhatsApp or email.
const ids=['f-name','f-city','f-who','f-level','f-goal'];
try{const d=JSON.parse(sessionStorage.getItem('bm-draft')||'{}');ids.forEach(i=>{if(d[i])$(i).value=d[i]})}catch{}
$('form').addEventListener('input',()=>{$('ready').hidden=true;try{sessionStorage.setItem('bm-draft',JSON.stringify(Object.fromEntries(ids.map(i=>[i,$(i).value]))))}catch{}});
$('form').addEventListener('submit',e=>{
  e.preventDefault();const v=i=>$(i).value.trim();
  const t=`Hello BrainMetron, I would like to request a chess consultation.\n\nName: ${v('f-name')}\nLocation: ${v('f-city')}\nFor: ${v('f-who')}\nCurrent level: ${v('f-level')}`+(v('f-goal')?`\nGoal: ${v('f-goal')}`:'');
  $('wa').href='https://wa.me/917276651590?text='+encodeURIComponent(t);
  $('ml').href='mailto:brainmetron@gmail.com?subject='+encodeURIComponent('Consultation request')+'&body='+encodeURIComponent(t);
  $('ready').hidden=false;$('wa').focus();
});
}
