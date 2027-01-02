(()=>{
const F=[['🐔',45],['🍅',5],['🐐',15],['🫑',5],['🐟',25],['🥕',5],['🦐',10],['🌽',5]],VEG=[1,3,5,7],MEAT=[0,2,4,6];
const entry=['🎡','Greedy',F.map(f=>f[0]),()=>['',0]];G.push(entry);base.push(entry);render();$('gbase').add(new Option('እንደ Greedy','Greedy'));
let chip=10000,bets={},last={},open=false,rolling=false,shown=false,t,timer,round=1,today=0,pos=0;
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
F.forEach(([e,m],i)=>{const b=btn($('gwheel'),'',()=>put(i,chip)),a=i*Math.PI/4;b.style.left=(37.5+37.5*Math.sin(a))+'%';b.style.top=(37.5-37.5*Math.cos(a))+'%'});
const S=i=>$('gwheel').querySelectorAll('button')[i];
const paint=()=>{$('gbal').textContent=$('bal').textContent=bal;F.forEach(([e,m],i)=>S(i).innerHTML=`${e}<small>x${m} · ${bets[i]||0}</small>`)};
const put=(i,v)=>{if(!open||bal<v)return;bal-=v;bets[i]=(bets[i]||0)+v;paint()};
const light=list=>F.forEach((f,i)=>S(i).classList.toggle('lit',list.includes(i)));
[[10000,'#1f8a42'],[100000,'#7b2ff7'],[1000000,'#c98a0c'],[5000000,'#c3142f']].forEach(([v,c],k)=>{const b=btn($('gchips'),fmt(v),()=>{chip=v;document.querySelectorAll('#gchips .chip').forEach(x=>x.classList.toggle('on',x===b))});b.className='chip'+(k?'':' on');b.style.background=c});
btn($('gchips'),'Repeat',()=>{for(const i in last)put(+i,last[i])});
function start(){
 if(!shown)return;open=true;bets={};t=15;light([]);paint();$('gmsg').textContent='ምግብ ይምረጡ';$('ground').textContent='Round '+round;$('gmid').textContent=t;
 clearInterval(timer);timer=setInterval(()=>{$('gmid').textContent=--t;if(t<=0)spin()},1000)}
function spin(){
 clearInterval(timer);open=false;rolling=true;$('gmsg').textContent='እየዞረ ነው…';
 const x=Math.random();let target=0,special=x<.005?'🥗':x<.006?'🍕':'';
 let w=Math.random()*F.reduce((a,f)=>a+1/f[1],0);while(target<7&&(w-=1/F[target][1])>0)target++;
 const winners=special==='🥗'?VEG:special?MEAT:[target],mine={...bets};
 let steps=32+(target-pos+8)%8,delay=50;
 const step=()=>{if(steps--){pos=(pos+1)%8;light([pos]);$('gmid').textContent=F[pos][0];if(steps<10)delay+=35;return setTimeout(step,delay)}
  rolling=false;light(winners);const name=special||F[target][0];$('gmid').textContent=name;
  const staked=sum(mine),win=winners.reduce((a,i)=>a+(mine[i]||0)*F[i][1],0);bal+=win;today+=win;if(staked)last=mine;bets={};paint();light(winners);round++;$('gtoday').textContent=today;
  const h=document.createElement('span');h.textContent=name;$('gh').prepend(h);if($('gh').children.length>9)$('gh').lastChild.remove();
  if(!shown)return;$('gmsg').textContent=name+' አሸነፈ';
  timer=setTimeout(()=>{if(!shown)return;showWinners([],staked,win,name+' አሸነፈ');$('win').style.display='grid';timer=setTimeout(()=>{$('win').style.display='none';start()},4000)},1800)};
 step()}
$('gx').onclick=()=>{shown=false;clearInterval(timer);clearTimeout(timer);if(open){bal+=sum(bets);bets={};open=false}paint();$('gr').style.display=$('win').style.display='none';show(false)};
$('gpl').onclick=()=>$('gmsg').textContent='ተጫዋቾች: '+$('uname').textContent;
new MutationObserver(()=>{const on=$('name').textContent==='Greedy';$('gr').style.display=on?'flex':'none';if(on){shown=true;paint();if(!rolling)start()}}).observe($('name'),{childList:true});
})();
