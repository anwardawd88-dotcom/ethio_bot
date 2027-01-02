(()=>{
function make(name,items,opt){
 const r=document.createElement('section');r.className='lg';
 r.innerHTML=`<div class="lb"><button class="x">✕ ውጣ</button><b class="rn"></b><button class="pl">👥</button></div><div class="lc"></div><div class="st"></div><p class="mt" style="text-align:center"></p><div>ውጤት፦<div class="lh"></div></div><div class="bets" style="grid-template-columns:repeat(${opt.cols},1fr)"></div><div class="lb cp"><b>🪙<span></span></b></div>`;
 document.body.append(r);const q=c=>r.querySelector(c);
 const N=items.length,total=items.reduce((a,x)=>a+x[3],0);
 let chip=10000,bets={},last={},open=false,rolling=false,shown=false,t,timer,round=1,pos=0,turns=0,ring=[];
 if(opt.wheel){const seg=opt.wheel,A=360/seg.length,p=d=>`${100+92*Math.sin(d*Math.PI/180)},${100-92*Math.cos(d*Math.PI/180)}`;
  q('.st').className='lw';q('.lw').innerHTML=`<svg viewBox="0 0 200 200"><g>${seg.map((k,i)=>`<path d="M100 100L${p((i-.5)*A)}A92 92 0 0 1 ${p((i+.5)*A)}Z" fill="${['#1f8a42','#c3142f','#6b21a8'][k]}" stroke="#ffd25a" stroke-width="2"/><text x="100" y="42" font-size="26" text-anchor="middle" transform="rotate(${i*A} 100 100)">${items[k][0]}</text>`).join('')}</g><circle cx="100" cy="100" r="95" fill="none" stroke="#ffd25a" stroke-width="7"/><circle cx="100" cy="100" r="18" fill="#ffd25a"/></svg>`}
 else{q('.st').className='lr';items.forEach((x,i)=>{for(let k=0;k<1;k++){const e=document.createElement('span'),a=i*2*Math.PI/N;e.textContent=x[0];e.style.left=(39+39*Math.sin(a))+'%';e.style.top=(39-39*Math.cos(a))+'%';e.onclick=()=>put(i,chip);q('.lr').append(e);ring.push(e)}});
  q('.lr').append(q('.lc'))}
 const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
 const cells=items.map((x,i)=>btn(q('.bets'),'',()=>put(i,chip)));
 const paint=()=>{ring.forEach((e,i)=>e.innerHTML=`<em>${items[i][0]}</em><b>x${items[i][2]}</b><small>${bets[i]?'🪙'+(bets[i]>=1e6?bets[i]/1e6+'M':bets[i]/1e3+'K'):''}</small>`);if(ring.length){r.classList.add('ringg',name.split(' ')[0]);q('.bets').style.display='none'}q('.cp span').textContent=$('bal').textContent=bal;cells.forEach((b,i)=>b.innerHTML=`${items[i][0]}<small>x${items[i][2]} · ${bets[i]||0}</small>`)};
 const put=(i,v)=>{if(!open||bal<v)return;bal-=v;bets[i]=(bets[i]||0)+v;paint()};
 const light=w=>{cells.forEach((b,i)=>b.classList.toggle('lit',i===w));ring.forEach((e,i)=>e.classList.toggle('lit',i===w))};
 [[10000,'#1f8a42'],[100000,'#1d5fc4'],[1000000,'#7b2ff7'],[5000000,'#c3142f']].forEach(([v,c],k)=>{const b=btn(q('.cp'),fmt(v),()=>{chip=v;r.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b))});b.className='chip'+(k?'':' on');b.style.background=c});
 btn(q('.cp'),'Repeat',()=>{for(const i in last)put(+i,last[i])});
 function start(){if(!shown)return;open=true;bets={};t=15;light(-1);paint();q('.mt').textContent='ውርርድዎን ያስቀምጡ';q('.rn').textContent=name+' · Round '+round;q('.lc').textContent=t;
  clearInterval(timer);timer=setInterval(()=>{q('.lc').textContent=--t;if(t<=0)spin()},1000)}
 function spin(){clearInterval(timer);open=false;rolling=true;q('.mt').textContent='እየዞረ ነው…';
  let x=Math.random()*total,w=0;while(w<N-1&&(x-=items[w][3])>0)w++;const mine={...bets};
  const done=()=>{rolling=false;const staked=sum(mine),win=(mine[w]||0)*items[w][2];bal+=win;if(staked)last=mine;bets={};paint();light(w);round++;
   const h=document.createElement('span');h.textContent=items[w][0];q('.lh').prepend(h);if(q('.lh').children.length>9)q('.lh').lastChild.remove();
   if(!shown)return;const title=items[w][0]+' '+items[w][1]+' x'+items[w][2];q('.mt').textContent=title;
   timer=setTimeout(()=>{if(!shown)return;showWinners([],staked,win,title);$('win').style.display='grid';timer=setTimeout(()=>{$('win').style.display='none';start()},4000)},1800)};
  if(opt.wheel){const at=any(opt.wheel.map((k,i)=>k===w?i:-1).filter(i=>i>=0));turns++;q('g').style.transform=`rotate(${turns*1800-at*360/opt.wheel.length}deg)`;setTimeout(done,4200)}
  else{let steps=N*3+(w-pos+N)%N,delay=50;const step=()=>{if(steps--){pos=(pos+1)%N;ring.forEach((e,i)=>e.classList.toggle('lit',i===pos));if(steps<10)delay+=35;return setTimeout(step,delay)}done()};step()}}
 q('.x').onclick=()=>{shown=false;clearInterval(timer);clearTimeout(timer);if(open){bal+=sum(bets);bets={};open=false}paint();r.style.display=$('win').style.display='none';show(false)};
 q('.pl').onclick=()=>q('.mt').textContent='ተጫዋቾች: '+$('uname').textContent;
 new MutationObserver(()=>{const on=$('name').textContent===name;r.style.display=on?'flex':'none';if(on){shown=true;paint();if(!rolling)start()}}).observe($('name'),{childList:true});
 const entry=['🎮',name,items.map(x=>x[0]),()=>['',0]];G.push(entry);base.push(entry);$('gbase').add(new Option('እንደ '+name,name));render();
}
make('3 Wise Kingdom',[['🏰','A',2.9,1],['🏯','B',2.9,1],['🕌','C',2.9,1]],{cols:3});
make('Country Bounty',[['🇪🇹',100],['🇸🇦',88],['🇵🇰',66],['🇮🇳',50],['🇧🇷',30],['🇿🇦',20],['🇩🇿',18],['🇧🇩',8],['🇦🇫',5],['🇳🇪',2]].map(([e,m])=>[e,'',m,1/m]),{cols:5});
make('Lucky',[['🍉','ሀብሀብ',2,4],['7️⃣','77',8,1],['🍇','ወይን',2,4]],{cols:3,wheel:[0,2,0,1,0,2,0,2,2]});
make('Car Bounty',[['🚗',2],['🚕',5],['🚙',8],['🚓',18],['🚒',66],['🚑',50],['🏎️',100],['🚌',88],['🚚',30],['🛻',20]].map(([e,m])=>[e,'',m,1/m]),{cols:5});
})();
