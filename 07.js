(()=>{
const TIMED=['Andar Bahar','Baccarat','Sic Bo','7 Up Down','Hi-Lo','Coin Flip','Color Game','Keno','Lucky Dice','Horse Race','Car Race'];
G.find(g=>g[1]==='Andar Bahar')[3]=i=>{const d=[...Array(52).keys()],take=()=>d.splice(R(d.length),1)[0],
 show=c=>['A',2,3,4,5,6,7,8,9,10,'J','Q','K'][c%13]+'♠♥♦♣'[c/13|0];
 const j=take();let n=0,c;do{c=take();n++}while(c%13!==j%13);const w=(n-1)%2;
 return[`Joker ${show(j)}<br>${w?'Bahar':'Andar'} ${show(c)} (${n})`,i===w?1.95:0]};
const box=document.createElement('div');box.id='timer';$('stage').before(box);
const prev=play;let bets={},tick,round=0,on=false,open=false,name;
const paint=()=>[...$('picks').children].forEach((b,i)=>{let m=b.querySelector('small');if(!m){m=document.createElement('small');b.append(m)}m.textContent=bets[i]?'🪙 '+bets[i]:''});
const refund=()=>{if(open){for(const k in bets)bal+=bets[k];$('bal').textContent=bal}bets={};open=false};
const stop=()=>{clearInterval(tick);round++;refund();if(on)busy=false;on=false;box.style.display='none'};
function next(){
 const id=++round,g=game;bets={};open=true;busy=false;paint();let t=15;
 $('stage').innerHTML=`<div style="font-size:56px">${g[0]}</div><p id="msg">ውርርድዎን ያስቀምጡ</p>`;
 box.style.display='grid';box.textContent=t;box.className='';
 clearInterval(tick);tick=setInterval(()=>{
  if(id!==round)return;box.textContent=--t;box.className=t<=5?'low':'';
  if(t>0)return;clearInterval(tick);open=false;busy=true;box.textContent='⏳';
  const seed=R(1e9),real=Math.random;let win=0,total=0,screen,m;
  const run=k=>{let x=seed;Math.random=()=>{x=(x*48271)%2147483647||1;return(x-1)/2147483646};try{return g[3](k)}finally{Math.random=real}};
  const keys=Object.keys(bets);
  (keys.length?keys:[0]).forEach(k=>{[screen,m]=run(+k);const b=bets[k]||0;total+=b;win+=Math.round(b*m)});
  animate(name,screen,m).then(()=>{
   bal+=win;$('bal').textContent=bal;
   if(id!==round)return;
   if(total){history[g[1]]=[win>total,...(history[g[1]]||[])].slice(0,8);hist()}
   const p=document.createElement('p');p.id='msg';p.textContent=!total?'ዙሩ አልቋል':`ያስያዙት ${total} · ያገኙት ${win}`;$('stage').append(p);
   setTimeout(()=>{if(id===round)next()},3500)})
 },1000)}
play=i=>{
 if(!on)return prev(i);
 if(!open||bal<stake)return;
 bal-=stake;$('bal').textContent=bal;bets[i]=(bets[i]||0)+stake;paint()};
new MutationObserver(()=>{stop();name=data.added.find(a=>a.name===game[1])?.base||game[1];if(TIMED.includes(name)){on=true;next()}}).observe($('name'),{childList:true});
$('back').addEventListener('click',stop);document.querySelector('nav').addEventListener('click',stop);
})();
