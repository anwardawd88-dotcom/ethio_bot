(()=>{
const tag=(t,c)=>`<span style="color:${c}">${t}</span>`;
const Y=[tag('77','#9333ea'),tag('7','#d01030'),'7🔥',tag('BAR','#d01030'),tag('BAR','#15803d'),tag('BAR','#1d4ed8'),'🍒'],W=[1,2,3,4,5,6,4],P=[50,25,15,8,6,4];
$('spay').innerHTML=P.map((p,i)=>`<div>${(Y[i]+' ').repeat(3)}<b>x${p}</b></div>`).join('')+'<div>ማንኛውም 7 <b>x5</b></div><div>ማንኛውም BAR <b>x1</b></div><div>🍒🍒 <b>x2</b></div>';
const BETS=[10000,100000,1000000,5000000],reel=[...$('sreels').children];let k=0,busyS=false,fast=false,auto=false,hold;
const sym=()=>{let x=Math.random()*25,i=0;while((x-=W[i])>0)i++;return i};
const paint=()=>{$('sbal').textContent=$('bal').textContent=bal;$('sbet').textContent=fmt(BETS[k])};
function spin(free){
 const bet=BETS[k];if(busyS)return;if(!free&&bal<bet){auto=false;$('smsg').textContent='coin አልቋል';return}
 busyS=true;if(!free)bal-=bet;paint();$('swin').textContent=0;$('smsg').textContent=free?'RESPIN!':'እየዞረ ነው…';
 const r=[sym(),sym(),sym()];let m=r[0]===r[1]&&r[1]===r[2]&&r[0]<6?P[r[0]]:r.every(v=>v<3)?5:r.every(v=>v>2&&v<6)?1:r.filter(v=>v===6).length>1?2:0;
 const x=Math.random(),bonus=x<.01?10:x<.04?5:x<.1?3:x<.2?2:1,re=!free&&!m&&Math.random()<.05,out=[...r.map(v=>Y[v]),bonus+'x'],d=fast?150:500;
 reel.forEach(e=>e.classList.add('r'));const roll=setInterval(()=>reel.forEach((e,i)=>{if(e.classList.contains('r'))e.innerHTML=i<3?any(Y):any(['1x','2x','3x','5x','10x'])}),80);
 reel.forEach((e,i)=>setTimeout(()=>{e.classList.remove('r');e.innerHTML=out[i];if(i<3)return;clearInterval(roll);
  const win=bet*m*bonus;bal+=win;busyS=false;paint();$('swin').textContent=win;$('smsg').textContent=re?'RESPIN!':win?'🎉 አሸነፉ':'እንደገና ይሞክሩ';
  if($('sp').style.display!=='none'){if(re)setTimeout(()=>spin(true),600);else if(auto)setTimeout(()=>auto&&spin(),900)}},d*(i+1)))}
$('sm').onclick=()=>{if(!busyS&&k)k--;paint()};$('sq').onclick=()=>{if(!busyS&&k<3)k++;paint()};
$('sf').onclick=()=>{fast=!fast;$('sf').textContent=fast?'⚡ Fast ✓':'⚡ Fast'};
let held=false;const g=$('sgo');
g.onpointerdown=()=>{held=false;hold=setTimeout(()=>{held=true;auto=true;g.textContent='STOP';spin()},600)};
g.onpointerup=()=>{clearTimeout(hold);if(held)return;if(auto){auto=false;g.textContent='SPIN'}else spin()};
g.onpointercancel=g.onpointerleave=()=>clearTimeout(hold);g.oncontextmenu=e=>e.preventDefault();
$('sx').onclick=()=>{auto=false;g.textContent='SPIN';$('sp').style.display='none';show(false)};
const entry=['🎰','Spin',['Spin'],()=>['',0]];G.push(entry);base.push(entry);render();
new MutationObserver(()=>{const on=$('name').textContent==='Spin';$('sp').style.display=on?'flex':'none';if(on)paint()}).observe($('name'),{childList:true});
})();
