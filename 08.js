(()=>{
const O=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],RED=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
const col=n=>!n?'#0a8a43':RED.includes(n)?'#c3142f':'#111',A=360/37;
const pt=(r,d)=>`${200+r*Math.sin(d*Math.PI/180)},${200-r*Math.cos(d*Math.PI/180)}`;
$('rw').innerHTML=`<svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="198" fill="#6b3d17" stroke="#ffd25a" stroke-width="4"/><circle cx="200" cy="200" r="170" fill="#3d210b"/><g id="spin">${O.map((n,i)=>{const a=(i-.5)*A,b=(i+.5)*A;return`<path d="M200 200L${pt(166,a)}A166 166 0 0 1 ${pt(166,b)}Z" fill="${col(n)}" stroke="#d9b45a"/><text x="200" y="52" fill="#fff" font-size="15" font-weight="700" text-anchor="middle" transform="rotate(${i*A} 200 200)">${n}</text>`}).join('')}<circle cx="200" cy="200" r="78" fill="#a86f35" stroke="#ffd25a" stroke-width="4"/><path d="M200 140V260M140 200H260" stroke="#ffd25a" stroke-width="8" stroke-linecap="round"/><circle cx="200" cy="200" r="20" fill="#ffd25a"/></g></svg>`;
const B=[['0',36,n=>!n],['1-12',3,n=>n>=1&&n<=12],['13-24',3,n=>n>=13&&n<=24],['25-36',3,n=>n>=25],['ቀይ',2,n=>RED.includes(n)],['ጥቁር',2,n=>n&&!RED.includes(n)],['ጎደሎ',2,n=>n%2===1],['ሙሉ',2,n=>n&&n%2===0]];
// others: [{name,bet,reward}] ከ server የሚመጡ ሌሎች አሸናፊዎች
const VIP=['assets/img20.webp','assets/img21.webp','assets/img22.webp']; // 1ኛ, 2ኛ, 3ኛ
window.showWinners=(others,bet,reward,title)=>{$('wl').innerHTML='';$('win').querySelector('h2').textContent=title||'🎉 መልካም ዕድል';
 const row=(rank,name,b,r,me)=>{const d=document.createElement('div');d.className='p'+(me?' me':'');
  d.innerHTML=`<span>${rank}</span><b class="n"></b><span>ያስያዙት: ${Number(b)}<br>ሽልማት: ${Number(r)}</span>`;d.querySelector('.n').textContent=name;
  const photo=me?tg?.initDataUnsafe?.user?.photo_url:others.find(p=>p.name===name)?.photo,pos=['🥇','🥈','🥉'].indexOf(rank),top=me?(!others.length&&r>0?0:-1):pos;
  const av=document.createElement('span');av.className='av';const f=document.createElement('b');
  if(photo&&/^https:\/\/[^"\\]+$/.test(photo))f.style.backgroundImage=`url("${photo}")`;else f.textContent=[...name][0]||'👤';
  av.append(f);if(top>=0){const im=document.createElement('img');im.src=VIP[top];im.alt='top '+(top+1);av.append(im)}d.firstChild.replaceWith(av);$('wl').append(d)};
 [...others].sort((a,b)=>b.reward-a.reward).slice(0,3).forEach((p,i)=>row(['🥇','🥈','🥉'][i],p.name,p.bet,p.reward));
 row('👤',$('uname').textContent,bet,reward,true)};
let chip=10000,bets={},last={},open=false,auto=false,t=15,round=1,turn=0,best=0,timer,shown=false,rolling=false;
const total=()=>Object.values(bets).reduce((a,b)=>a+b,0);
const paint=()=>{$('rbal').textContent=$('bal').textContent=bal;$('rtot').textContent='የእኔ ውርርድ: '+total();[...$('rb').children].forEach((b,i)=>b.querySelector('small').textContent=bets[i]||0)};
const put=(i,v)=>{if(!open||bal<v)return;bal-=v;bets[i]=(bets[i]||0)+v;paint()};
B.forEach((x,i)=>btn($('rb'),`<small>0</small>${x[0]}<br>x${x[1]}`,()=>put(i,chip)));
[[10000,'#1f8a42'],[100000,'#1d5fc4'],[1000000,'#7b2ff7'],[5000000,'#c3142f']].forEach(([v,c],k)=>{const b=btn($('rc'),fmt(v),()=>{chip=v;document.querySelectorAll('#rc .chip').forEach(x=>x.classList.toggle('on',x===b))});b.className='chip'+(k?'':' on');b.style.background=c});
const ab=btn($('rc'),'☐ auto bet',()=>{auto=!auto;ab.textContent=(auto?'☑':'☐')+' auto bet'});
function start(){
 open=true;bets={};t=15;[...$('rb').children].forEach(b=>b.className='');
 if(auto)for(const i in last)put(i,last[i]);
 paint();const show=()=>$('rinfo').textContent=`Round ${round} · ⏱ ${t}`;show();
 clearInterval(timer);timer=setInterval(()=>{t--;show();if(t<=0)spin()},1000)}
function spin(){
 clearInterval(timer);open=false;rolling=true;const n=R(37),i=O.indexOf(n),mine={...bets},id=turn;$('rinfo').textContent=`Round ${round} · …`;
 turn++;const g=$('spin'),base=(turn)*1800;g.style.transform=`rotate(${base-i*A}deg)`;
 setTimeout(()=>{rolling=false;let win=0;B.forEach((x,k)=>{const hit=x[2](n);if(hit)win+=(mine[k]||0)*x[1];if(shown)$('rb').children[k].className=hit?'hit':''});
  const staked=Object.values(mine).reduce((a,b)=>a+b,0);bal+=win;best=Math.max(best,win);if(staked)last=mine;bets={};paint();
  const h=document.createElement('span');h.textContent=n;h.style.cssText=`background:${col(n)};border-radius:50%;padding:2px 7px;margin-right:4px;color:#fff`;$('rh').prepend(h);if($('rh').children.length>7)$('rh').lastChild.remove();
  $('rtot').textContent=staked?`ውጤት ${n} · ያስያዙት ${staked} · ያገኙት ${win}`:'ውጤት '+n;round++;
  if(!shown)return;
  const lit=document.createElement('div');lit.id='lit';lit.textContent=n;lit.style.background=col(n);$('rw').append(lit);
  setTimeout(()=>{lit.remove();if(!shown)return;showWinners([],staked,win);$('win').style.display='grid';
   timer=setTimeout(()=>{$('win').style.display='none';if(shown)start()},4000)},1800)},4200);
 }
$('rx').onclick=()=>{shown=false;$('win').style.display='none';clearInterval(timer);clearTimeout(timer);if(open){bal+=total();bets={};open=false}paint();show(false)};
$('rrank').onclick=()=>$('rtot').textContent='የእርስዎ ትልቁ ድል: '+best;
$('rpl').onclick=()=>$('rtot').textContent='ተጫዋቾች: '+$('uname').textContent;
new MutationObserver(()=>{const on=$('name').textContent==='Roulette';$('rl').style.display=on?'flex':'none';if(on){shown=true;paint();if(!rolling)start()}}).observe($('name'),{childList:true});
$('rx').addEventListener('click',()=>$('rl').style.display='none');
})();
