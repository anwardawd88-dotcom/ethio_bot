(()=>{
const S=['💎','🔴','🟢','A','J'],W=[1,2,3,4,5],P=[50,20,10,5,3],BETS=[1e4,1e5,1e6,5e6],MU=[[1,70],[2,15],[3,8],[5,5],[10,1.5],[15,.5]],WH=[2,3,5,8,10,20,50,2];
let k=0,busyV=false,turn=0;const f=v=>v>=1e6?v/1e6+'M':v/1e3+'K';
for(let i=0;i<12;i++){const d=document.createElement('div');if(i%4===3)d.className='m';$('vgg').append(d)}
const cells=[...$('vgg').children],sym=()=>{let x=Math.random()*15,i=0;while((x-=W[i])>0)i++;return i};
const paint=()=>{$('vgb').textContent=$('bal').textContent=bal;$('vgbet').textContent=f(BETS[k])};
const fill=()=>cells.forEach((c,i)=>c.textContent=i%4===3?any(['1x','2x','3x','5x','10x','15x']):any(S));fill();
$('vgm').onclick=()=>{if(!busyV&&k)k--;paint()};$('vgp').onclick=()=>{if(!busyV&&k<3)k++;paint()};
$('vgs').onclick=()=>{const bet=BETS[k];if(busyV||bal<bet)return;busyV=true;bal-=bet;paint();$('vgwin').textContent=0;cells.forEach(c=>c.classList.remove('hit'));
 const grid=[...Array(9)].map(sym);let x=Math.random()*100,m=1;for(const[v,w]of MU){if((x-=w)<=0){m=v;break}}const wheel=Math.random()<.02,w=Math.floor(Math.random()*8);
 const roll=setInterval(fill,80);setTimeout(()=>{clearInterval(roll);let line=0;
  for(let r=0;r<3;r++){const row=grid.slice(r*3,r*3+3);row.forEach((v,c)=>cells[r*4+c].textContent=S[v]);cells[r*4+3].textContent=r===1?(wheel?'WHEEL':m+'x'):any(['2x','3x','5x']);
   if(row[0]===row[1]&&row[1]===row[2]){line+=P[row[0]]*.4;[0,1,2].forEach(c=>cells[r*4+c].classList.add('hit'))}}
  const done=extra=>{const win=Math.round(bet*(line*(wheel?1:m)+extra));bal+=win;busyV=false;paint();$('vgwin').textContent=win};
  if(!wheel)return done(0);turn++;$('vgw').style.transform=`rotate(${turn*1800-w*45-22}deg)`;$('vgw').textContent='?';setTimeout(()=>{$('vgw').textContent=WH[w]+'x';done(WH[w])},3100)},1200)};
$('vgx').onclick=()=>{$('vg').style.display='none';show(false)};
const entry=['💎','Velo Gems',['Spin'],()=>['',0]];G.push(entry);base.push(entry);render();
new MutationObserver(()=>{const on=$('name').textContent==='Velo Gems';$('vg').style.display=on?'flex':'none';if(on)paint()}).observe($('name'),{childList:true});
})();
setTimeout(()=>{const t=document.querySelector('nav button');t.lastChild.textContent='Home';const h=$('packs').parentElement.querySelector('h2');h.textContent='👛 Wallet · Coin Recharge'},50);
