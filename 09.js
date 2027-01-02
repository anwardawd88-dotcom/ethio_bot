(()=>{
const MUL=[2,2,8],NM=['🐅 Tiger','🐉 Dragon','Tie'];
let chip=10000,bets={},last={},open=false,rolling=false,shown=false,t,timer,round=1;
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const paint=()=>{$('dbal').textContent=$('bal').textContent=bal;[0,1,2].forEach(i=>$('z'+i).querySelector('small').textContent='እኔ: '+(bets[i]||0))};
const put=(i,v)=>{if(!open||bal<v)return;bal-=v;bets[i]=(bets[i]||0)+v;paint()};
[0,1,2].forEach(i=>$('z'+i).onclick=()=>put(i,chip));
[[10000,'#1f8a42'],[100000,'#7b2ff7'],[1000000,'#c98a0c'],[5000000,'#c3142f']].forEach(([v,c],k)=>{const b=btn($('dchips'),fmt(v),()=>{chip=v;document.querySelectorAll('#dchips .chip').forEach(x=>x.classList.toggle('on',x===b))});b.className='chip'+(k?'':' on');b.style.background=c});
btn($('dchips'),'Repeat',()=>{for(const i in last)put(+i,last[i])});
const face=(id,v,x,back,cls)=>{const e=$(id);e.className='dc '+(v?'f '+('♥♦'.includes(x)?'red':''):cls);e.textContent=v?v+x:back};
function start(){
 if(!shown)return;open=true;bets={};t=15;$('dmsg').textContent='ውርርድዎን ያስቀምጡ';face('ct','','','🐅','');face('cd','','','🐉','b');[0,1,2].forEach(i=>$('z'+i).classList.remove('hit'));paint();
 $('dround').textContent='Round '+round;$('dclock').textContent=t+'s';clearInterval(timer);
 timer=setInterval(()=>{$('dclock').textContent=--t+'s';if(t<=0)deal()},1000)}
function deal(){
 clearInterval(timer);open=false;rolling=true;$('dmsg').textContent='ካርድ እየታየ ነው…';
 const x=R(13),y=R(13),w=x>y?0:y>x?1:2,mine={...bets},V=['A',2,3,4,5,6,7,8,9,10,'J','Q','K'];
 setTimeout(()=>face('ct',V[x],any(['♠','♥','♦','♣'])),600);
 setTimeout(()=>face('cd',V[y],any(['♠','♥','♦','♣'])),1500);
 setTimeout(()=>{rolling=false;const staked=sum(mine),win=(mine[w]||0)*MUL[w];bal+=win;if(staked)last=mine;bets={};paint();round++;
  const h=document.createElement('span');h.textContent=['🐅','🐉','🟢'][w];$('dh').prepend(h);if($('dh').children.length>10)$('dh').lastChild.remove();
  if(!shown)return;$('z'+w).classList.add('hit');$('dmsg').textContent=NM[w]+' አሸነፈ';
  timer=setTimeout(()=>{if(!shown)return;showWinners([],staked,win,NM[w]);$('win').style.display='grid';
   timer=setTimeout(()=>{$('win').style.display='none';start()},4000)},1500)},2500)}
$('dx').onclick=()=>{shown=false;clearInterval(timer);clearTimeout(timer);if(open){bal+=sum(bets);bets={};open=false}paint();$('dt').style.display=$('win').style.display='none';show(false)};
$('dpl').onclick=()=>$('dmsg').textContent='ተጫዋቾች: '+$('uname').textContent;
new MutationObserver(()=>{const on=$('name').textContent==='Dragon vs Tiger';$('dt').style.display=on?'flex':'none';if(on){shown=true;paint();if(!rolling)start()}}).observe($('name'),{childList:true});
})();
