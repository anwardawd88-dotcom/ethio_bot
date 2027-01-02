(()=>{
let ac,mute=false;
const tone=(f,d=.08,at=0)=>{if(mute)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}};
const fly=(txt,from,to,d,delay=0)=>{const e=document.createElement('span');e.className='fx';e.textContent=txt;e.style.left=0;e.style.top=0;document.body.append(e);
 e.animate([{transform:`translate(${from[0]}px,${from[1]}px)`,opacity:1},{transform:`translate(${to[0]}px,${to[1]}px) rotate(720deg)`,opacity:.8}],{duration:d,delay,fill:'both',easing:'ease-in'}).onfinish=()=>e.remove()};
let old=bal;
new MutationObserver(()=>{const n=+$('bal').textContent;if(n>old){for(let i=0;i<28;i++)fly(any(['🪙','🪙','✨']),[R(innerWidth),-40],[R(innerWidth),innerHeight],1100+R(900),R(500));[523,659,784,1047].forEach((f,i)=>tone(f,.2,i*.1));tg?.HapticFeedback?.notificationOccurred?.('success')}old=n}).observe($('bal'),{childList:true});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tone(420,.05);
 if(b.matches('#rb button,.z,.seat,.bets button,#gwheel button,#picks button'))fly('🪙',[innerWidth/2,innerHeight-40],[e.clientX-13,e.clientY-13],350)},true);
setInterval(()=>{const c=[...document.querySelectorAll('#dclock,#tclock,.lc,#gmid,#timer')].find(x=>x.offsetParent!==null||x.getClientRects().length);if(c&&/^[1-5]s?$/.test(c.textContent))tone(880,.1)},1000);
const RULES={'Roulette':'ቁጥር 0–36። ምርጫዎ ካሸነፈ በሳጥኑ ላይ ባለው x ይከፈላል።','Teen Patti':'ትልቁ ባለ 3 ካርድ ያሸንፋል። A/B/C x2.9','Dragon vs Tiger':'ትልቁ ካርድ ያሸንፋል። Tie x8','Greedy':'መብራቱ የቆመበት ምግብ ያሸንፋል። Salad እና Pizza አራት ምርጫ ያሸንፋሉ።','Lucky':'wheel የቆመበት ፍሬ ያሸንፋል።','Car Bounty':'መብራቱ የቆመበት መኪና ያሸንፋል።','Spin':'ተመሳሳይ 3 ምልክት ይከፈላል፤ bonus reel ያባዛዋል።','3 Wise Kingdom':'ከሶስቱ ግዛቶች አንዱ ያሸንፋል። x2.9','Mines':'ቦምብ ሳይነኩ 💎 ይክፈቱ፤ በፈለጉ ጊዜ ካሽ ያውጡ።','Crash':'ከመፈንዳቱ በፊት ካሽ ያውጡ።','Blackjack Lite':'ከ21 ሳይበልጡ dealerን ይብለጡ።'};
new MutationObserver(()=>{$('tools').style.display='flex';$('help').style.display='none'}).observe($('name'),{childList:true});
setInterval(()=>{const open=['rl','dt','tp','gr','sp','vg','play'].some(i=>$(i).style.display&&$(i).style.display!=='none')||[...document.querySelectorAll('.lg')].some(x=>x.style.display==='flex');if(!open)$('tools').style.display=$('help').style.display='none'},400);
$('snd').onclick=()=>{mute=!mute;$('snd').textContent=mute?'🔇':'🔊'};
$('rul').onclick=()=>{$('help').textContent=RULES[$('name').textContent]||'ምርጫ ያድርጉ፤ ውጤቱ ከገጠመ coin ያሸንፋሉ።';$('help').style.display='block'};
$('help').onclick=()=>$('help').style.display='none';
const prev=animate;
animate=(name,screen,m)=>{const st=$('stage'),die='⚀⚁⚂⚃⚄⚅',wait=t=>new Promise(r=>setTimeout(r,t));
 const end=()=>{st.innerHTML=`<div class="big">${screen}</div>`};
 if(name==='Coin Flip'){st.innerHTML='<div class="coin3">👑</div>';return wait(1800).then(end)}
 if(/Dice|Sic Bo|7 Up/.test(name)){const n=name==='Lucky Dice'?1:name==='Sic Bo'?3:2;st.innerHTML='<div>'+'<span class="dice3">⚄</span>'.repeat(n)+'</div>';return wait(1700).then(end)}
 if(name==='Penalty'){const k=R(3),saved=screen.includes('🧤');st.innerHTML='<div class="goal"><span class="k">🧤</span><span>⚽</span></div>';const[a,b]=st.querySelectorAll('span');st.offsetWidth;
  const x=[20,100,180][k];b.style.left=x+'px';b.style.top='50px';a.style.left=(saved?x:[180,20,100][k])+'px';return wait(1000).then(end)}
 if(name==='Plinko'){st.innerHTML='<div class="pk"></div>';const box=st.firstChild;for(let r=0;r<6;r++)for(let c=0;c<=r+1;c++){const p=document.createElement('i');p.style.left=(117-(r+1)*16+c*32)+'px';p.style.top=(30+r*30)+'px';box.append(p)}
  const slot=[8,2,1,.4,1,2,8].indexOf(m),right=m===1||m===2||m===8?(Math.random()<.5?slot:6-slot):slot,moves=[...Array(6)].map((_,i)=>i<right?1:0).sort(()=>Math.random()-.5);let x=0;
  const path=[{transform:'translate(0,0)'}];moves.forEach((d,i)=>{x+=d?16:-16;path.push({transform:`translate(${x}px,${(i+1)*30}px)`})});
  const ball=document.createElement('span');ball.textContent='🟡';ball.style.cssText='position:absolute;left:108px;top:0';box.append(ball);ball.animate(path,{duration:2000,fill:'forwards'});return wait(2300).then(end)}
 return prev(name,screen,m)};
})();
