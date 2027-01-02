const $=id=>document.getElementById(id), R=n=>Math.floor(Math.random()*n), any=a=>a[R(a.length)];
const tg=window.Telegram&&Telegram.WebApp; if(tg){tg.ready();tg.expand()}
const card=v=>['A',2,3,4,5,6,7,8,9,10,'J','Q','K'][v]+any(['♠','♥','♦','♣']);
const die=()=>1+R(6), D='⚀⚁⚂⚃⚄⚅';
// Each game: [icon, name, choices, play(choiceIndex) => [screen, multiplier]]
const pick=(list,odds)=>i=>{const w=R(list.length);return[list[w],w===i?odds:0]};
function duel(a,b){return i=>{const x=R(13),y=R(13),w=x>y?0:y>x?1:2;return[`${card(x)}  |  ${card(y)}`,i===w?(w===2?9:2):0]}}
function hand(){const deck=new Set();while(deck.size<3)deck.add(R(52));const c=[...deck],v=c.map(n=>n%13||13).sort((a,b)=>a-b);
 const trail=v[0]===v[2],flush=c.every(n=>(n/13|0)===(c[0]/13|0)),seq=v[2]-v[0]===2&&v[1]-v[0]===1,pair=v[0]===v[1]||v[1]===v[2];
 const rank=trail?5:seq&&flush?4:seq?3:flush?2:pair?1:0;
 return{score:rank*1e6+v[2]*1e4+v[1]*100+v[0],text:c.map(n=>['K','A',2,3,4,5,6,7,8,9,10,'J','Q'][n%13]+'♠♥♦♣'[n/13|0]).join(' ')}}
const G=[
['🃏','Teen Patti',['Player A','Player B'],i=>{const a=hand(),b=hand();return[`A: ${a.text}<br>B: ${b.text}`,a.score===b.score?1:(a.score>b.score?0:1)===i?1.95:0]}],
['🎡','Roulette',['ቀይ','ጥቁር','አረንጓዴ 0'],i=>{const n=R(37),c=n===0?2:[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(n)?0:1;return[['🔴','⚫','🟢'][c]+' '+n,c===i?(c===2?36:2):0]}],
['🐉','Dragon vs Tiger',['🐉 Dragon','🐅 Tiger','Tie'],duel()],
['🎴','Andar Bahar',['Andar','Bahar'],pick(['Andar','Bahar'],1.95)],
['👑','Baccarat',['Player','Banker','Tie'],i=>{const a=R(10),b=R(10),w=a>b?0:b>a?1:2;return[`${a} — ${b}`,w===i?(w===2?9:2):w===2?1:0]}],
['🎲','Sic Bo',['Small 4-10','Big 11-17'],i=>{const d=[die(),die(),die()],s=d[0]+d[1]+d[2],triple=d[0]===d[1]&&d[1]===d[2];return[d.map(x=>D[x-1]).join(' ')+' = '+s,!triple&&(s>10?1:0)===i?2:0]}],
['🎯','7 Up Down',['2-6','7','8-12'],i=>{const a=die(),b=die(),s=a+b,w=s<7?0:s===7?1:2;return[D[a-1]+D[b-1]+' = '+s,w===i?(w===1?5:2.3):0]}],
['♠️','Blackjack Lite',['Stand 17','Stand 19'],i=>{const t=i?19:17,draw=m=>{let s=0;while(s<m)s+=Math.min(10,1+R(13));return s};const p=draw(t),d=draw(17);return[`እርስዎ ${p} — Dealer ${d}`,p>21?0:d>21||p>d?2:p===d?1:0]}],
['⬆️','Hi-Lo',['ከ7 በታች','ከ7 በላይ'],i=>{const v=R(13);return[card(v),v!==6&&(v>6?1:0)===i?2:0]}],
['🪙','Coin Flip',['ዘውድ','ጎፈር'],pick(['👑 ዘውድ','🦁 ጎፈር'],1.95)],
['🍀','Lucky Wheel',['አሽከርክር'],()=>{const m=any([0,0,0,.5,1,1.5,2,3]);return['🎡 x'+m,m]}],
['🎰','Slots',['Spin'],()=>{const s=[0,1,2].map(()=>any(['🍒','🍋','🔔','💎','7️⃣'])),u=new Set(s).size;return[s.join(' '),u===1?10:u===2?1.2:0]}],
['🌈','Color Game',['🔴','🟢','🟣'],pick(['🔴','🟢','🟣'],2.8)],
['🚀','Crash',['x1.5','x2','x5'],i=>{const c=Math.max(1,.96/(1-Math.random())),t=[1.5,2,5][i];return['🚀 x'+c.toFixed(2),c>=t?t:0]}],
['💣','Mines',['1','2','3','4'],i=>{const m=R(4);return[[0,1,2,3].map(k=>k===m?'💣':'💎').join(' '),i===m?0:1.3]}],
['⚪','Plinko',['ጣል'],()=>{const k=[0,0,0,0,0,0].reduce(s=>s+R(2),0),m=[8,2,1,.4,1,2,8][k];return['⚪ x'+m,m]}],
['🔢','Keno',['1','2','3','4','5','6','7','8'],i=>{const s=new Set();while(s.size<2)s.add(R(8)+1);return[[...s].join(' · '),s.has(i+1)?3.8:0]}],
['🎲','Lucky Dice',['1','2','3','4','5','6'],i=>{const d=R(6);return[D[d],d===i?5.7:0]}],
['🐎','Horse Race',['🐎 1','🐎 2','🐎 3','🐎 4'],pick(['🏆 🐎 1','🏆 🐎 2','🏆 🐎 3','🏆 🐎 4'],3.8)],
['🏎️','Car Race',['🚗','🚙','🏎️'],pick(['🏆 🚗','🏆 🚙','🏆 🏎️'],2.85)],
['⚽','Penalty',['ግራ','መሃል','ቀኝ'],i=>{const k=R(3);return[k===i?'🧤 ተያዘ':'⚽ ጎል!',k===i?0:1.4]}],
['✊','Rock Paper',['✊','✋','✌️'],i=>{const c=R(3);return[['✊','✋','✌️'][c],c===i?1:(i-c+3)%3===1?2:0]}]
];
const fmt=v=>v>=1e6?v/1e6+'M':v/1e3+'K';
let bal=1000000,stake=10000,game,busy=false;
const btn=(box,label,fn)=>{const b=document.createElement('button');b.innerHTML=label;b.onclick=fn;box.append(b);return b};
function show(on){$('banner').style.display=on?'none':'block';$('logo').style.visibility=on?'hidden':'visible';$('grid').style.display=on?'none':'grid';$('play').style.display=on?'block':'none'}
const openGame=g=>{
 game=g;show(true);$('name').textContent=g[1];$('stage').innerHTML=g[0];
 $('picks').innerHTML='';g[2].forEach((c,i)=>btn($('picks'),c,()=>play(i)));hist()};
G.forEach(g=>btn($('grid'),`<span>${g[0]}</span>${g[1]}`,()=>openGame(g)));
[10000,100000,1000000,5000000].forEach(v=>{const b=btn($('stakes'),fmt(v),()=>{stake=v;[...$('stakes').children].forEach(x=>x.classList.toggle('on',x===b))});if(v===10000)b.className='on'});
$('back').onclick=()=>show(false);
const HS=[350,215,135,275],history={};
[...$('grid').children].forEach((b,i)=>{b.style.setProperty('--h',(i*67+345)%360);if(i<6)b.className='hot'});
[...$('stakes').children].forEach((b,i)=>b.style.setProperty('--h',HS[(i+2)%4]));
new MutationObserver(()=>[...$('picks').children].forEach((b,i)=>b.style.setProperty('--h',HS[i%4]))).observe($('picks'),{childList:true});
const hist=()=>$('hist').innerHTML=(history[game[1]]||[]).map(w=>`<b class="${w?'w':''}">${w?'W':'L'}</b>`).join('');

$('ok').onclick=()=>$('pop').style.display='none';
const cards=t=>t.replace(/(10|[AKQJ2-9])([♠♥♦♣])/g,(m,v,x)=>`<span class="card ${'♥♦'.includes(x)?'red':''}">${v}<br>${x}</span>`);
function loading(n){
 if(/Roulette|Wheel|Color|Plinko/.test(n))return '<div class="wheel"></div>';
 if(n==='Slots')return '<div class="reels"><i>7️⃣</i><i>🍒</i><i>💎</i></div>';
 return `<div class="shake">${game[0]}</div>`}
function play(i){
 if(busy)return;
 if(bal<stake){$('stage').innerHTML='<p id="msg">coin አልቋል።</p>';return}
 busy=true;const g=game,s=stake;bal-=s;$('bal').textContent=bal;$('stage').innerHTML=loading(g[1]);
 setTimeout(()=>{ // TODO: ውጤቱንና coin ከ server ያምጡ
  const [screen,m]=g[3](i),win=Math.round(s*m);bal+=win;$('bal').textContent=bal;busy=false;
  (history[g[1]]=[win>s,...(history[g[1]]||[])].slice(0,8));
  if(game!==g||$('play').style.display==='none')return;
  $('stage').innerHTML=`<div>${cards(screen)}</div>`;hist();
  setTimeout(()=>{if(game!==g||$('play').style.display==='none')return;
   $('pt').textContent=win>s?'🎉 አሸነፉ!':win===s?'እኩል':'ተሸነፉ';
   $('pd').textContent=`ያስያዙት ${s} · ያገኙት ${win}`;$('pop').style.display='grid'},900);
 },1600);
}
