(()=>{
const SE=[['A','🦁','#8d1028'],['B','👑','#123a86'],['C','🦅','#0e6b47']],CAT=['High Card','Pair','Color','Sequence','Pure Sequence','Trail'];
const V=v=>({11:'J',12:'Q',13:'K',14:'A'})[v]||v;
const rank=h=>{const v=h.map(c=>c%13+2).sort((a,b)=>b-a),fl=h.every(c=>(c/13|0)===(h[0]/13|0)),low=v.join()==='14,3,2',sq=low||(v[0]-v[1]===1&&v[1]-v[2]===1),tr=v[0]===v[2],pr=v[0]===v[1]?v[0]:v[1]===v[2]?v[1]:0;
 const cat=tr?5:sq&&fl?4:sq?3:fl?2:pr?1:0,key=sq?(low?13.5:v[0]===14?15:v[0]):pr&&!tr?pr*100+(v[0]===pr?v[2]:v[0]):v[0]*225+v[1]*15+v[2];
 return{cat,score:cat*10000+key}};
SE.forEach(([n,a,c],i)=>{const d=document.createElement('div');d.innerHTML=`<div class="av">${a}</div><div class="hand">${'<i>♛</i>'.repeat(3)}</div><div class="tname"></div><button class="seat" style="background:${c}">${n}<br>x2.9<small></small></button>`;$('tseats').append(d);d.querySelector('.seat').onclick=()=>put(i,chip)});
const S=i=>$('tseats').children[i];
let chip=10000,bets={},last={},open=false,rolling=false,shown=false,t,timer,round=1;
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const paint=()=>{$('tbal').textContent=$('bal').textContent=bal;[0,1,2].forEach(i=>S(i).querySelector('small').textContent='እኔ: '+(bets[i]||0))};
const put=(i,v)=>{if(!open||bal<v)return;bal-=v;bets[i]=(bets[i]||0)+v;paint()};
[[10000,'#1f8a42'],[100000,'#7b2ff7'],[1000000,'#c98a0c'],[5000000,'#c3142f']].forEach(([v,c],k)=>{const b=btn($('tchips'),fmt(v),()=>{chip=v;document.querySelectorAll('#tchips .chip').forEach(x=>x.classList.toggle('on',x===b))});b.className='chip'+(k?'':' on');b.style.background=c});
btn($('tchips'),'Repeat',()=>{for(const i in last)put(+i,last[i])});
function start(){
 if(!shown)return;open=true;bets={};t=15;$('tmsg').textContent='ውርርድዎን ያስቀምጡ';
 [0,1,2].forEach(i=>{S(i).querySelector('.seat').classList.remove('hit');S(i).querySelector('.tname').textContent='';S(i).querySelectorAll('i').forEach(e=>{e.className='';e.textContent='♛'})});paint();
 $('tround').textContent='Round '+round;$('tclock').textContent=t;clearInterval(timer);timer=setInterval(()=>{$('tclock').textContent=--t;if(t<=0)deal()},1000)}
function deal(){
 clearInterval(timer);open=false;rolling=true;$('tmsg').textContent='ካርድ እየታደለ ነው…';
 const d=[...Array(52).keys()],hands=[0,1,2].map(()=>[0,1,2].map(()=>d.splice(R(d.length),1)[0])),res=hands.map(rank),top=Math.max(...res.map(r=>r.score)),wins=[0,1,2].filter(i=>res[i].score===top),mine={...bets};
 hands.forEach((h,i)=>h.forEach((c,j)=>setTimeout(()=>{const e=S(i).querySelectorAll('i')[j],x='♠♥♦♣'[c/13|0];e.className='f '+('♥♦'.includes(x)?'red':'');e.textContent=V(c%13+2)+x},i*900+j*200)));
 setTimeout(()=>{rolling=false;const staked=sum(mine),win=Math.round(wins.reduce((a,i)=>a+(mine[i]||0)*(wins.length>1?1:2.9),0));bal+=win;if(staked)last=mine;bets={};paint();round++;
  const nm=wins.map(i=>SE[i][0]).join(' = ');const h=document.createElement('span');h.textContent=nm;$('th').prepend(h);if($('th').children.length>10)$('th').lastChild.remove();
  res.forEach((r,i)=>S(i).querySelector('.tname').textContent=CAT[r.cat]);if(!shown)return;
  wins.forEach(i=>S(i).querySelector('.seat').classList.add('hit'));$('tmsg').textContent=nm+' አሸነፈ';
  timer=setTimeout(()=>{if(!shown)return;showWinners([],staked,win,'🏆 '+nm+' · '+CAT[res[wins[0]].cat]);$('win').style.display='grid';
   timer=setTimeout(()=>{$('win').style.display='none';start()},4000)},2000)},3400)}
$('tx').onclick=()=>{shown=false;clearInterval(timer);clearTimeout(timer);if(open){bal+=sum(bets);bets={};open=false}paint();$('tp').style.display=$('win').style.display='none';show(false)};
$('thelp').onclick=()=>$('trules').style.display=$('trules').style.display==='block'?'none':'block';
new MutationObserver(()=>{const on=$('name').textContent==='Teen Patti';$('tp').style.display=on?'flex':'none';if(on){shown=true;paint();if(!rolling)start()}}).observe($('name'),{childList:true});
})();
