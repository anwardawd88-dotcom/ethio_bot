(()=>{
const find=n=>G.find(g=>g[1]===n);
const rl=find('Roulette');
rl[2].push('1-12','13-24','25-36','ጎደሎ','ሙሉ');
rl[3]=i=>{const n=R(37),red=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(n),
 w=[n&&red,n&&!red,!n,n>=1&&n<=12,n>=13&&n<=24,n>=25,n%2===1,n&&n%2===0][i];
 return[(n?red?'🔴':'⚫':'🟢')+' '+n,w?[2,2,36,3,3,3,2,2][i]:0]};
find('Mines')[2].splice(0,9,'1 💣','3 💣','5 💣');
find('Crash')[2].splice(0,9,'ጀምር');
find('Blackjack Lite')[2].splice(0,9,'ካርድ አድል');
const simple=play;let token=0,active=false;
const abort=()=>{if(active){token++;active=false;busy=false}};
$('back').addEventListener('click',abort);document.querySelector('nav').addEventListener('click',abort);
play=i=>{
 const name=data.added.find(a=>a.name===game[1])?.base||game[1];
 if(!['Mines','Crash','Blackjack Lite'].includes(name)||busy||bal<stake)return simple(i);
 busy=active=true;const id=++token,s=stake,st=$('stage');bal-=s;$('bal').textContent=bal;st.innerHTML='';
 const end=m=>{if(id!==token)return;token++;busy=active=false;const win=Math.round(s*m);bal+=win;$('bal').textContent=bal;
  history[game[1]]=[win>s,...(history[game[1]]||[])].slice(0,8);hist();
  const p=document.createElement('p');p.id='msg';p.textContent=win>s?'🎉 አሸነፉ +'+(win-s):win===s?'እኩል':'ተሸነፉ −'+(s-win);st.append(p)};
 const act=(t,f)=>{const b=btn(st,t,f);b.className='act';return b};
 if(name==='Mines'){
  const n=[1,3,5][i],bombs=new Set();while(bombs.size<n)bombs.add(R(25));
  let k=0,m=1;const grid=document.createElement('div');grid.className='mg';st.append(grid);
  const reveal=()=>[...grid.children].forEach((b,j)=>{b.disabled=true;if(bombs.has(j))b.textContent='💣'});
  const out=act('ካሽ አውጣ x1.00',()=>{reveal();out.remove();end(m)});out.disabled=true;
  for(let j=0;j<25;j++){const b=btn(grid,'',()=>{if(id!==token)return;b.disabled=true;
   if(bombs.has(j)){reveal();out.remove();return end(0)}
   b.textContent='💎';m=(k?m:.97)*(25-k)/(25-n-k);k++;out.disabled=false;out.textContent='ካሽ አውጣ x'+m.toFixed(2);
   if(k===25-n){reveal();out.remove();end(m)}})}
 }else if(name==='Crash'){
  const c=Math.max(1,.97/(1-Math.random()));let m=1;
  st.innerHTML='<div style="font-size:60px">🚀</div><div class="big">x1.00</div>';const num=st.querySelector('.big');
  const out=act('ካሽ አውጣ',()=>{clearInterval(t);out.remove();end(m)});
  const t=setInterval(()=>{if(id!==token)return clearInterval(t);m*=1.015;
   if(m>=c){clearInterval(t);num.textContent='💥 x'+c.toFixed(2);out.remove();return end(0)}
   num.textContent='x'+m.toFixed(2)},80);
 }else{
  const deck=[...Array(52).keys()];const take=()=>deck.splice(R(deck.length),1)[0];
  const show=c=>['A',2,3,4,5,6,7,8,9,10,'J','Q','K'][c%13]+'♠♥♦♣'[c/13|0];
  const sum=h=>{let v=h.reduce((a,c)=>a+Math.min(10,c%13+1),0);return h.some(c=>c%13===0)&&v<=11?v+10:v};
  const p=[take(),take()],d=[take(),take()];
  const draw=open=>{st.innerHTML=`<div class="dl">${cards(open?d.map(show).join(' '):show(d[0]))}${open?'':'<span class="card">?</span>'}</div><p id="msg">Dealer ${open?sum(d):''}</p><div class="dl">${cards(p.map(show).join(' '))}</div><p id="msg">እርስዎ ${sum(p)}</p>`};
  const stand=()=>{const nat=h=>h.length===2&&sum(h)===21;if(sum(p)<=21&&!nat(p))while(sum(d)<17)d.push(take());draw(true);
   const a=sum(p),b=sum(d);end(a>21?0:nat(p)?(nat(d)?1:2.5):nat(d)?0:b>21||a>b?2:a===b?1:0)};
  const turn=()=>{draw(false);if(sum(p)>=21)return stand();act('Hit',()=>{p.push(take());turn()});act('Stand',stand)};
  turn();
 }
};
})();
