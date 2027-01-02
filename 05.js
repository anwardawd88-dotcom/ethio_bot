const later=(f,t)=>new Promise(r=>setTimeout(()=>{f&&f();r()},t));
function wheelAnim(labels,colors,target){
 const n=labels.length,a=360/n;
 $('stage').innerHTML=`<div class="rw"><div class="disc" style="background:conic-gradient(from ${-a/2}deg,${colors.map((c,i)=>`${c} ${i*a}deg ${(i+1)*a}deg`)})">${labels.map((l,i)=>`<span style="transform:rotate(${i*a}deg)">${l}</span>`).join('')}</div></div>`;
 const d=$('stage').querySelector('.disc');d.offsetWidth;d.style.transform=`rotate(${1800-target*a}deg)`;return later(null,3200)}
function animate(name,screen,m){
 const st=$('stage');
 if(name==='Roulette'){const o=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],red=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
  return wheelAnim(o,o.map(v=>!v?'#0a7a3d':red.includes(v)?'#b3122f':'#111'),o.indexOf(+screen.split(' ')[1]))}
 if(name==='Lucky Wheel'){const v=[0,2,.5,0,3,1,0,1.5];return wheelAnim(v.map(x=>'x'+x),v.map((x,i)=>i%2?'#8a6510':'#241a04'),v.indexOf(m))}
 if(name==='Color Game'){const c=['🔴','🟢','🟣'];return wheelAnim(Array(9).fill(''),['#c81e3c','#16803a','#7b2ff7','#c81e3c','#16803a','#7b2ff7','#c81e3c','#16803a','#7b2ff7'],c.indexOf(screen))}
 if(name==='Slots'){const f=['🍒','🍋','🔔','💎','7️⃣'];st.innerHTML='<div class="strip">'+screen.split(' ').map((v,k)=>`<div class="col"><div style="animation-duration:${1.4+k*.6}s;animation-timing-function:cubic-bezier(.2,.7,.2,1)">${Array.from({length:18+k*6},()=>`<b>${any(f)}</b>`).join('')}<b>${v}</b></div></div>`).join('')+'</div>';return later(null,3000)}
 if(/Race/.test(name)){const car=name[0]==='C',r=car?['🚗','🚙','🏎️']:['🐎','🐎','🐎','🐎'],w=car?r.indexOf(screen.split(' ')[1]):+screen.split(' ')[2]-1;
  st.innerHTML=r.map((x,i)=>`<div class="lane">${car?'':i+1} <i>${x}</i> </div>`).join('');st.offsetWidth;
  st.querySelectorAll('i').forEach((e,i)=>e.style.marginLeft=(i===w?78:35+R(30))+'%');return later(null,2900)}
 if(name==='Crash'){const end=+screen.split('x')[1];st.innerHTML='<div style="font-size:60px">🚀</div><div class="big">x1.00</div>';
  return new Promise(res=>{let k=0;const t=setInterval(()=>{k++;const b=st.querySelector('.big');if(b)b.textContent='x'+(1+(end-1)*(k/30)**2).toFixed(2);if(k>=30){clearInterval(t);res()}},80)})}
 st.innerHTML=`<div class="shake">${game[0]}</div>`;
 return later(null,1100).then(()=>{if(game[1]!==name)return;st.innerHTML=`<div class="dl">${cards(screen)}</div>`;
  const c=st.querySelectorAll('.card');c.forEach((e,i)=>e.style.animationDelay=i*.3+'s');if(!c.length)st.firstChild.className='big';return later(null,600+c.length*300)})}
function play(i){
 if(busy)return;
 if(bal<stake){$('stage').innerHTML='<p id="msg">coin አልቋል።</p>';return}
 busy=true;const g=game,s=stake;bal-=s;$('bal').textContent=bal;
 [...$('picks').children].forEach((b,k)=>b.classList.toggle('sel',k===i));
 const [screen,m]=g[3](i),win=Math.round(s*m); // TODO: ከ server ያምጡ
 animate(g[1],screen,m).then(()=>{
  bal+=win;$('bal').textContent=bal;busy=false;
  history[g[1]]=[win>s,...(history[g[1]]||[])].slice(0,8);
  if(game!==g||$('play').style.display==='none')return;
  hist();$('pt').textContent=win>s?'🎉 አሸነፉ!':win===s?'እኩል':'ተሸነፉ';
  $('pd').textContent=`ያስያዙት ${s} · ያገኙት ${win}`;later(()=>{if(game===g&&$('play').style.display!=='none')$('pop').style.display='grid'},700)})}
(()=>{const box=$('admin');
 const panel=(label,ids)=>{const t=btn(box,label,()=>p.hidden=!p.hidden),p=document.createElement('div');p.hidden=true;ids.forEach(id=>p.append($(id)));box.append(p)};
 panel('🎮 ጨዋታ ጨምር / ቀንስ',['gname','gicon','gbase','gadd','glist']);
 panel('🖼️ Banner ጨምር / ቀንስ',['btitle','burl','badd','blist'])})();
