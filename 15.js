(()=>{
const box=document.createElement('div');box.className='box';box.innerHTML='<h2>🪙 Coin Recharge</h2><p>ነፃ ነው፤ እያንዳንዱ በሰዓት አንዴ</p><div class="packs" id="packs"></div>';$('admin').before(box);
let skip=false;const used={};
[3e6,15e6,30e6,75e6,150e6,300e6].forEach(v=>{const b=btn($('packs'),`🪙<br>${v.toLocaleString()}<br>ነፃ`,()=>{if(Date.now()-(used[v]||0)<36e5)return;used[v]=Date.now();b.disabled=true;setTimeout(()=>b.disabled=false,36e5);skip=true;bal+=v;$('bal').textContent=bal;$('mycoin').textContent=bal})});
let old=bal,hide;
const inGame=()=>['rl','dt','tp','gr','sp','vg','play'].some(i=>{const d=$(i).style.display;return d&&d!=='none'})||[...document.querySelectorAll('.lg')].some(x=>x.style.display==='flex');
function bigWin(n){
 const o=$('big');o.style.display='grid';const title=n>=1e8?'LEGEND WIN':n>=1e7?'MEGA WIN':n>=1e6?'EPIC WIN':'BIG WIN';o.querySelector('h1').textContent=title;o.querySelector('h2').textContent='+'+n.toLocaleString();const img=o.querySelector('img');img.style.animation='none';img.offsetWidth;img.style.animation='';
 setTimeout(()=>{for(let i=0;i<90;i++){const c=document.createElement('span');c.className='fx';c.style.zIndex=31;c.style.left=c.style.top=0;c.textContent=any(['🪙','🪙','💎','✨']);document.body.append(c);
   c.animate([{transform:`translate(${innerWidth/2}px,${innerHeight/2}px)`},{transform:`translate(${R(innerWidth)}px,${R(innerHeight/2)}px) scale(1.6)`,offset:.3},{transform:`translate(${R(innerWidth)}px,${innerHeight+50}px) rotate(900deg)`}],{duration:1800+R(1500),delay:R(600),fill:'both'}).onfinish=()=>c.remove()}
  tg?.HapticFeedback?.impactOccurred?.('heavy');
  try{const u=new SpeechSynthesisUtterance(title+'!');u.lang='en-US';u.rate=.85;u.pitch=1.2;if($('snd').textContent==='🔊')speechSynthesis.speak(u)}catch(e){}},1500);
 clearTimeout(hide);hide=setTimeout(()=>o.style.display='none',5000)}
$('big').onclick=()=>$('big').style.display='none';
new MutationObserver(()=>{const n=+$('bal').textContent,d=n-old;old=n;if(skip){skip=false;return}if(d>=1e5&&inGame())bigWin(d)}).observe($('bal'),{childList:true});
})();
