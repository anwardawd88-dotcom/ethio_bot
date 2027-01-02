// Firebase Realtime Database config ያስገቡ፤ ባዶ ከሆነ chat የሚሠራው በዚህ ስልክ/browser ውስጥ ብቻ ነው
const FIREBASE={apiKey:'',databaseURL:'https://cloud-76d8d-default-rtdb.firebaseio.com',projectId:'cloud-76d8d'};
(async()=>{
let DB;
if(FIREBASE.databaseURL&&window.firebase?.database){
 firebase.initializeApp(FIREBASE);const r=p=>firebase.database().ref(p);
 DB={on:(p,f)=>{const h=s=>f(s.val()||{});r(p).on('value',h);return()=>r(p).off('value',h)},set:(p,v)=>r(p).set(v),push:(p,v)=>r(p).push(v),del:p=>r(p).remove(),bye:p=>r(p).onDisconnect().remove(),tx:(p,f)=>r(p).transaction(f)};
}else{
 const subs=new Set();const emit=()=>subs.forEach(f=>f());let mem=load('velo_db',{});addEventListener('storage',()=>{mem=load('velo_db',mem);emit()});
 const edit=(p,v)=>{const t=mem,k=p.split('/'),last=k.pop();let o=t;for(const x of k)o=o[x]=o[x]||{};v===null?delete o[last]:o[last]=v;save('velo_db',t);emit()};
 DB={on:(p,f)=>{const h=()=>f(p.split('/').reduce((o,k)=>o?.[k],mem)||{});subs.add(h);h();return()=>subs.delete(h)},set:edit,push:(p,v)=>edit(p+'/'+Date.now()+R(999),v),del:p=>edit(p,null),bye:p=>addEventListener('pagehide',()=>edit(p,null)),tx:async(p,f)=>{const v=f(p.split('/').reduce((o,k)=>o?.[k],mem)??null);if(v!==undefined)edit(p,v);return{committed:v!==undefined}}};
}
const me={id:String(uid),user:tg?.initDataUnsafe?.user?.username||'',name:$('uname').textContent,photo:tg?.initDataUnsafe?.user?.photo_url||''};
const face=(e,p)=>{const ok=/^https:\/\/[^"\\]+$/.test(p.photo||'');e.style.backgroundImage=ok?`url("${p.photo}")`:'';e.textContent=ok?'':[...String(p.name||'?')][0]};
const G1=[['🌹',1e3],['🍫',1e4],['💐',5e4],['🧸',1e5],['🎂',5e5],['💍',1e6],['👑',1e7],['🏎️',5e7],['🛥️',1e8],['🏰',3e8],['🚀',5e8],['🐉',1e9],['🌹',2e5,6],['🦋',8e5,1],['☕',2e6,2],['🏖️',8e6,3],['🚗',2e7,0],['🎡',6e7,4],['🎁',1.5e8,7],['✨',4e8,5],['🏰',8e8,8]];
const VG=[0,1,2,3,4,5,6,7,8];
const k=v=>v>=1e9?v/1e9+'B':v>=1e6?v/1e6+'M':v/1e3+'K';
const sofa='<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet"><path d="M20 66V30Q50-6 80 30V66Z" fill="#7a0b3a" stroke="#f5c451" stroke-width="4"/><rect x="6" y="56" width="18" height="30" rx="9" fill="#a3134f" stroke="#f5c451" stroke-width="3"/><rect x="76" y="56" width="18" height="30" rx="9" fill="#a3134f" stroke="#f5c451" stroke-width="3"/><rect x="18" y="66" width="64" height="20" rx="8" fill="#c31d63" stroke="#f5c451" stroke-width="3"/><path d="M22 86L16 98M78 86L84 98" stroke="#f5c451" stroke-width="6"/></svg>';
let rooms={},id=null,seats={},target=null,offs=[],since=0,seen=new Set();
for(let i=0;i<6;i++){const b=btn($('seats'),`<div class="sofa">${sofa}<span class="ph">+</span><i></i></div><span></span>`,()=>sit(i))}
function sit(i){const p=seats[i];if(p&&p.id!==me.id){target=p;draw();return}
 if(p)return;for(const n in seats)if(seats[n].id===me.id)DB.del(`rooms/${id}/seats/${n}`);DB.set(`rooms/${id}/seats/${i}`,{...me,frame:curFrame()});DB.bye(`rooms/${id}/seats/${i}`)}
function draw(){[...$('seats').children].forEach((b,i)=>{const p=seats[i],e=b.querySelector('.ph');p?face(e,p):(e.style.backgroundImage='',e.textContent='+');wear(b.querySelector('.sofa'),p?.frame);b.lastChild.textContent=p?String(p.name).slice(0,12):i+1;b.classList.toggle('to',!!p&&target?.id===p.id);const m=b.querySelector('i'),on=p?.emo&&Date.now()-p.emo.t<4000;m.textContent=on?String(p.emo.e).slice(0,4):'';if(on)setTimeout(draw,4100)})}
function fx(m){const g=G1[m.gift];if(!g)return;if(g[2]!==undefined){$('vbox').style.display='grid';const v=$('vid');v.src=A[`g${[0,1,2,3,4,5,6,7,8][g[2]]}.mp4`];$('vcap').textContent=`${m.name} → ${m.to} · ${k(g[1])}`;v.onended=v.onerror=$('vbox').onclick=()=>{v.pause();$('vbox').style.display='none'};try{tg?.expand();tg?.isVersionAtLeast?.('8.0')&&tg.requestFullscreen()}catch(e){}
v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});return}const e=document.createElement('div');e.id='gfx';e.innerHTML=`<div>${g[0]}</div><p></p>`;e.querySelector('p').textContent=`${m.name} → ${m.to} · ${k(g[1])}`;document.body.append(e);setTimeout(()=>e.remove(),2700);
 for(let i=0;i<Math.min(60,(+m.gift+1)*6);i++){const c=document.createElement('span');c.className='fx';c.style.zIndex=34;c.style.left=c.style.top=0;c.textContent=any(['✨','💖',g[0]]);document.body.append(c);c.animate([{transform:`translate(${innerWidth/2}px,${innerHeight/2}px)`},{transform:`translate(${R(innerWidth)}px,${R(innerHeight)}px) rotate(540deg)`,opacity:0}],{duration:1200+R(1200),fill:'both'}).onfinish=()=>c.remove()}}
function leave(){offs.forEach(f=>f());offs=[];const old=id,was=seats;id=null;seats={};if(old){if(old===me.id)DB.del('rooms/'+old);else for(const n in was)if(was[n].id===me.id)DB.del(`rooms/${old}/seats/${n}`)}$('room').style.display=$('mini').style.display='none'}
function enter(rid,info){
 if(id===rid){$('room').style.display='flex';$('mini').style.display='none';return}
 leave();id=rid;since=Date.now();seen=new Set();target={id:rid,name:info.name};$('rname').textContent=(info.user?'@'+info.user:info.name)+' · ID '+rid;face($('rph'),info);face($('mini'),info);const ok=/^https:\/\/[^"\\]+$/.test(info.photo||'');$('room').style.backgroundImage=ok?`linear-gradient(#1a0730cc,#0c0418f5),url("${info.photo}")`:'';$('msgs').textContent='';$('room').style.display='flex';
 offs=[DB.on(`rooms/${rid}/seats`,v=>{seats=v;draw()}),DB.on(`rooms/${rid}/msgs`,v=>{Object.entries(v).sort((a,b)=>a[1].t-b[1].t).forEach(([key,m])=>{if(seen.has(key))return;seen.add(key);const p=document.createElement('p'),n=document.createElement('b');n.textContent=m.name+': ';p.append(n,G1[m.gift]?`${G1[m.gift][0]} ${k(G1[m.gift][1])} → ${m.to}`:String(m.text).slice(0,200));$('msgs').append(p);if(m.gift!=null&&m.t>since)fx(m)});$('msgs').scrollTop=1e9})]}
const seated=()=>Object.keys(seats).find(n=>seats[n].id===me.id);
['😀','😂','😍','😎','😭','👏','🔥','❤️'].forEach(e=>btn($('emos'),e,()=>{const n=seated();if(n!==undefined)DB.set(`rooms/${id}/seats/${n}/emo`,{e,t:Date.now()});else $('say').placeholder='መጀመሪያ ወንበር ላይ ይቀመጡ';$('emos').style.display='none'}));
$('ebtn').onclick=()=>$('emos').style.display=$('emos').style.display==='flex'?'none':'flex';
const post=o=>DB.push(`rooms/${id}/msgs`,{name:me.name,t:Date.now(),...o});
$('send').onclick=()=>{const v=$('say').value.trim();if(v){post({text:v});$('say').value=''}};$('say').onkeydown=e=>{if(e.key==='Enter')$('send').click()};
G1.forEach(([e,v],i)=>btn($('gifts'),`${e}<small>${k(v)}</small>`,()=>{if(!seated()){$('say').placeholder='gift ለመላክ መጀመሪያ ወንበር ላይ ይቀመጡ';$('gifts').style.display='none';return}if(!Object.values(seats).some(p=>p.id===target.id)){$('say').placeholder='ወንበር ላይ ያለ ሰው ይምረጡ';$('gifts').style.display='none';return}if(bal<v){$('say').placeholder='coin አይበቃም';return}bal-=v;$('bal').textContent=bal;post({gift:i,to:target.name});DB.tx(`rooms/${id}/info/gifted`,n=>(n||0)+v);$('gifts').style.display='none'}));
$('gbtn').onclick=()=>$('gifts').style.display=$('gifts').style.display==='grid'?'none':'grid';
$('rmin').onclick=()=>{$('room').style.display='none';$('mini').style.display='block'};$('mini').onclick=()=>{$('room').style.display='flex';$('mini').style.display='none'};$('rclose').onclick=leave;
const sec=document.createElement('section');sec.id='rooms';sec.innerHTML='<div id="htabs"><button class="on">🎮 Games</button><button>🎉 Party Room</button></div><div id="rpane"><button id="mk">➕ ሩም ክፈት</button><div id="rlist"></div></div>';$('banner').after(sec);
let tab=0;const apply=()=>{const home=$('banner').style.display!=='none';if(sec.style.display!==(home?'block':'none'))sec.style.display=home?'block':'none';if(home){const g=tab?'none':'grid';if($('grid').style.display!==g)$('grid').style.display=g}};
const mo=new MutationObserver(apply);mo.observe($('banner'),{attributes:true,attributeFilter:['style']});mo.observe($('grid'),{attributes:true,attributeFilter:['style']});
[...sec.querySelectorAll('#htabs button')].forEach((b,i,all)=>b.onclick=()=>{tab=i;all.forEach((x,j)=>x.className=i===j?'on':'');sec.querySelector('#rpane').style.display=i?'block':'none';apply()});
$('mk').onclick=()=>{DB.set(`rooms/${me.id}/info`,me);DB.bye('rooms/'+me.id);enter(me.id,me);setTimeout(()=>sit(0),300)};
DB.on('rooms',v=>{$('rlist').textContent='';Object.entries(v).filter(([,r])=>r.info).sort((a,b)=>(b[1].info.gifted||0)-(a[1].info.gifted||0)).slice(0,20).forEach(([rid,r],rank)=>{const b=btn($('rlist'),'<span class="ph"></span><span></span>',()=>enter(rid,r.info));b.className='rm';face(b.firstChild,r.info);if(/^https:\/\/[^"\\]+$/.test(r.info.photo||''))b.style.backgroundImage=`linear-gradient(90deg,#000c,#0006),url("${r.info.photo}")`;b.lastChild.textContent=`${rank<3?'#'+(rank+1)+' ':''}🎁${k(r.info.gifted||0)} · ${r.info.name} · 🪑 ${Object.keys(r.seats||{}).length}/6`});if(id&&!v[id]?.info)leave();[...$('rlist').children].slice(0,2).forEach((b,i)=>{b.classList.add('top');b.style.backgroundImage=`url(${A[`f${i+1}.webp`]})`});rooms=v});
const born=load('velo_born',0)||Date.now();save('velo_born',born);
const vipOf=()=>load('velo_p',{}).vip||0,isNew=()=>Date.now()-born<7*864e5;
const curFrame=()=>{const c=load('velo_frame',null);if(c==='none')return '';if(c&&(c==='new'?isNew():+c.slice(3)<=vipOf()))return c;return vipOf()?'vip'+Math.min(8,vipOf()):isNew()?'new':''};
function wear(el,f){let im=el.querySelector('img.fr');if(!/^(new|vip[1-8])$/.test(f||'')){im?.remove();return}if(!im){im=document.createElement('img');im.className='fr';el.append(im)}const src=A[`${f}.webp`];if(im.getAttribute('src')!==src)im.src=src}
// frame chooser in Me
const fb=document.createElement('div');fb.className='box';fb.innerHTML='<h2>🖼️ Avatar Frame</h2><div id="frs"></div>';$('ava').closest('.box').after(fb);
const ava=document.createElement('div');ava.id='avw';$('ava').before(ava);ava.append($('ava'));
function frames(){$('frs').textContent='';const list=[['none','✕']];if(isNew())list.push(['new']);for(let i=1;i<=Math.min(8,vipOf());i++)list.push(['vip'+i]);
 list.forEach(([f,t])=>{const b=btn($('frs'),t||`<img src="${A[f+'.webp']}" alt="${f}">`,()=>{save('velo_frame',f);frames();const n=seated();if(n!==undefined)DB.set(`rooms/${id}/seats/${n}/frame`,curFrame())});if((curFrame()||'none')===f)b.className='on'});wear(ava,curFrame())}
frames();document.querySelector('nav').addEventListener('click',frames);
// global ticker: lucky bags and coin wins
function announce(text,room){const t=$('ticker');t.querySelector('span').textContent=text;t.querySelector('button').onclick=()=>{const r=rooms[room]?.info;if(r){document.querySelectorAll('#rl,#dt,#tp,#gr,.lg,#sp,#vg,#play').forEach(x=>x.style.display='none');enter(room,r)}t.style.display='none'};t.querySelector('button').hidden=!rooms[room];t.style.display='flex';t.style.animation='none';t.offsetWidth;t.style.animation='';clearTimeout(t.h);t.h=setTimeout(()=>t.style.display='none',8000)}
const boot=Date.now(),heard=new Set();
function flash(e){const w=document.createElement('div');w.className='wt';w.innerHTML='<span class="ph"></span><p><b></b><span><i></i><em></em></span></p>';face(w.firstChild,e);w.querySelector('b').textContent=`${e.name} · ID ${e.uid}`;
 const tile=[...$('grid').children].find(x=>x.lastChild.textContent===e.game);w.querySelector('i').style.backgroundImage=tile?.querySelector('.art')?.style.backgroundImage||'';w.querySelector('em').textContent=`${e.game} · 🪙 ${k(+e.amount)}`;
 if($('gban'))w.style.backgroundImage=getComputedStyle($('gban')).backgroundImage;document.body.append(w);w.onanimationend=()=>w.remove()}
DB.on('events',v=>Object.entries(v).forEach(([key,e])=>{if(heard.has(key)||e.t<boot||!e.game||!e.amount)return;heard.add(key);flash(e)}));
let prevBal=bal,lastWin=0;
new MutationObserver(()=>{const n=+$('bal').textContent,d=n-prevBal;prevBal=n;const playing=['rl','dt','tp','gr','sp','vg','play'].some(i=>!['','none'].includes($(i).style.display))||[...document.querySelectorAll('.lg')].some(x=>x.style.display==='flex');
 if(playing&&d>=1e5&&Date.now()-lastWin>8000){lastWin=Date.now();DB.push('events',{name:me.name,uid:me.id,photo:me.photo,game:$('name').textContent,amount:d,t:Date.now()})}}).observe($('bal'),{childList:true});
// lucky bag
let total=1e5,people=10;
const choose=(box,list,set,fmtv)=>list.forEach((v,i)=>{const b=btn(box,fmtv(v),()=>{set(v);[...box.children].forEach(x=>x.classList.toggle('on',x===b))});if(!i)b.className='on'});
choose($('bt'),[1e5,3e5,9e5,15e5],v=>total=v,k);choose($('bn'),[10,20,30,50],v=>people=v,String);
$('bagbtn').onclick=()=>$('bagbox').style.display=$('bagbox').style.display==='block'?'none':'block';
$('bsend').onclick=()=>{if(!id||bal<total){$('bsend').textContent='coin አይበቃም';return}bal-=total;$('bal').textContent=bal;DB.push(`rooms/${id}/bags`,{total,people,by:me.name,t:Date.now()});DB.push('events',{bag:1,name:me.name,amount:total,room:id,t:Date.now()});$('bagbox').style.display='none';$('bsend').textContent='Send'};
let offBag,bagRoom;
function watchBags(){if(bagRoom===id)return;offBag?.();bagRoom=id;$('chest').style.display='none';if(!id)return;const rid=id;
 offBag=DB.on(`rooms/${rid}/bags`,v=>{const open=Object.entries(v).find(([,b])=>!b.claims?.[me.id]&&Object.keys(b.claims||{}).length<b.people&&Date.now()-b.t<6e5);const c=$('chest');c.style.display=open?'block':'none';if(!open)return;
  c.onclick=async()=>{c.style.display='none';let got=0;const res=await DB.tx(`rooms/${rid}/bags/${open[0]}`,b=>{if(!b)return b;const cl=b.claims||{},n=Object.keys(cl).length;if(cl[me.id]!==undefined||n>=b.people)return;const rem=b.total-Object.values(cl).reduce((a,x)=>a+x,0),left=b.people-n;got=left===1?rem:Math.max(1,Math.floor(Math.random()*2*rem/left));return{...b,claims:{...cl,[me.id]:got}}});
   if(res?.committed&&got){bal+=got;$('bal').textContent=bal;announce(`🎉 ${k(got)} coin ደረሰዎት`,'')}}})}
new MutationObserver(watchBags).observe($('rname'),{childList:true});new MutationObserver(watchBags).observe($('room'),{attributes:true});
// 7 day reward
const D=load('velo_7',{day:0,date:''}),today=new Date().toDateString();
function daily(){const m=$('daily');const done=D.date===today,mult=vipOf()?2:1;m.style.display='grid';$('days').textContent='';
 for(let i=0;i<7;i++){const d=document.createElement('div');d.className=i<D.day?'got':i===D.day&&!done?'now':'';d.textContent=`Day ${i+1} 🪙 ${k(3e6*mult)}${i<D.day?' ✓':''}`;$('days').append(d)}
 $('dvip').textContent=mult===2?'👑 VIP፦ እጥፍ!':'VIP ከገዙ እጥፍ ያገኛሉ';$('dget').disabled=done;$('dget').textContent=done?'ነገ ይመለሱ':'ተቀበል';
 $('dget').onclick=()=>{if(D.date===today)return;bal+=3e6*mult;$('bal').textContent=bal;D.day=D.day%7+1;D.date=today;save('velo_7',D);daily()}}
$('dx').id;$('dclose').onclick=()=>$('daily').style.display='none';
$('claim').textContent='🎁 የ7 ቀን ሽልማት';$('claim').disabled=false;$('claim').onclick=daily;$('claim').previousElementSibling.textContent='በየቀኑ 3M coin (VIP እጥፍ)';
if(D.date!==today)setTimeout(daily,2800);if(D.day===7&&D.date!==today)D.day=0;
const B={"first": "assets/img26.webp", "day": "assets/img27.webp", "top": "assets/img28.webp", "cp": "assets/img29.webp", "sq": "assets/img30.webp"};
const P=()=>load('velo_p',{}),myName=me.name;me.name=myName;$('uname').textContent=myName;
const S=load('velo_s',{bet:0,rech:0,first:false,day:''}),lvl=()=>Math.min(1e6,1+Math.floor((P().xp||0)/1e5));
const lvBadge=n=>`<span class="lv" style="--h:${(Math.min(9,Math.floor(n/10))*47+25)%360}">💎 Lv.${n}</span>`;
const sync=()=>DB.set('users/'+me.id,{name:me.name,photo:me.photo,lv:lvl(),vip:P().vip||0,bet:S.bet,coin:bal});
let last=bal,users={};
new MutationObserver(()=>{const n=+$('bal').textContent,d=n-last;last=n;if(d<0){S.bet-=d;save('velo_s',S);sync();badges()}}).observe($('bal'),{childList:true});
$('packs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.got)return;const v=[3e6,15e6,30e6,75e6,150e6,300e6][[...$('packs').children].indexOf(b)];S.rech+=v;S.first=true;S.day=today;save('velo_s',S);badges()},true);
// badges
const bx=document.createElement('div');bx.className='box';bx.innerHTML='<div id="mylv"></div><h2>🏅 Badges</h2><div id="bdg"></div>';fb.before(bx);
const MS=[1e5,5e5,1e6,1e7,3e7,75e6,12e7,5e8,5e9];
function badges(){$('mylv').innerHTML=lvBadge(lvl());$('bdg').textContent='';const add=(html,on)=>{const d=document.createElement('div');d.className=on?'':'off';d.innerHTML=html;$('bdg').append(d)};
 add(`<img src="${B.first}" alt="">`,S.first);add(`<img src="${B.day}" alt="">`,S.day===today);
 MS.forEach(m=>add(m===5e9?`<img src="${B.top}" alt="">`:`<i style="--h:${m>=1e7?350:m>=1e6?270:40}">${k(m)}</i>`,S.bet>=m||S.rech>=m))}
// VIP 1-12
const TIER=['Knight','Count','Duke','Prince','King','Emperor','Legend','Immortal'],PR=[99e3,499e3,119e4,499e4,1199e4,3e7,8e7,2e8],DAY=[3600,17e3,38e3,125e3,25e4,7e5,2e6,5e6];
if(P().until&&Date.now()>P().until){const p=P();p.vip=0;p.until=0;save('velo_p',p)}
const PERK=['ዕለታዊ coin','የማስታወቂያ broadcast','ልዩ logo','Kings badge','የሚንቀሳቀስ avatar frame','የመግቢያ effect','Barrage','🐎 ልዩ vehicle','Business card','Speech bubble'];
const perk=n=>PERK.slice(0,Math.min(10,n+4)).join(' · ')+' · በቀን +'+k(DAY[n-1]);
$('vips').previousElementSibling.textContent='👑 SVIP 1–8 (30 ቀን)';['vips','vday'].forEach(i=>$(i).style.display='none');
const vl=document.createElement('div');$('vips').before(vl);
function vips(){const st=P();vl.textContent='';PR.forEach((price,i)=>{const n=i+1,own=n<=(st.vip||0);const b=btn(vl,`<span class="vt" style="--h:${i*44}">SVIP ${n}</span><span>${TIER[i]}<small>${perk(n)}</small></span><b>${own?'✓':k(price)}</b>`,()=>{if(own||bal<price)return;const p=P();p.vip=n;p.until=Date.now()+30*864e5;save('velo_p',p);bal-=price;$('bal').textContent=bal;setTimeout(()=>location.reload(),600)});b.className='vr'+(own?' own':'')});const st2=P();if(st2.vip){const done=st2.got===today,c=btn(vl,done?'ነገ ይመለሱ':'የዕለት ተመላሽ ተቀበል +'+k(DAY[Math.min(8,st2.vip)-1]),()=>{const p=P();if(p.got===today)return;p.got=today;save('velo_p',p);bal+=DAY[Math.min(8,p.vip)-1];$('bal').textContent=bal;vips()});c.disabled=done}}
// entry effect
new MutationObserver(()=>{const v=P().vip||0;if(!v||!id||$('room').style.display==='none')return;const e=document.createElement('div');e.className='entry';e.textContent=`${v>=11?'🐉':v>=9?'🦅':v>=7?'🏎️':v>=5?'🐎':'✨'} VIP ${v} ${me.name} ገባ`;document.body.append(e);setTimeout(()=>e.remove(),3000)}).observe($('rname'),{childList:true});
// CP and ranking
$('gifts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=[...$('gifts').children].indexOf(b),g=G1[i],t=target;
 if(!g||bal<g[1]||seated()===undefined||!t||t.id===me.id||!Object.values(seats).some(p=>p.id===t.id))return;const pair=[me.id,t.id].sort().join('_');
 DB.tx('cp/'+pair,c=>({a:{name:me.name,photo:me.photo},b:{name:t.name,photo:t.photo||''},v:(c?.v||0)+g[1]}));DB.push('events',{cp:pair,t:Date.now()})},true);
let cps={};const got=new Set(),boot2=Date.now();
DB.on('cp',v=>cps=v);
DB.on('events',v=>Object.entries(v).forEach(([key,e])=>{if(!e.cp||got.has(key)||e.t<boot2)return;got.add(key);setTimeout(()=>{const c=cps[e.cp];if(!c)return;const d=$('cpban');face(d.children[0],c.a);face(d.children[1],c.b);d.lastElementChild.textContent=`${c.a.name} 💞 ${c.b.name} · ${k(c.v)}`;d.style.display='block';setTimeout(()=>d.style.display='none',5000)},300)}));
DB.on('users',v=>users=v);
function rank(kind){const box=$('rk');box.textContent='';const list=kind==='cp'?Object.values(cps).sort((a,b)=>b.v-a.v):Object.values(users).sort((a,b)=>(b.coin||0)-(a.coin||0));
 list.slice(0,50).forEach((u,i)=>{const d=document.createElement('div');d.className='rr r'+i;d.innerHTML=`<b>${i+1}</b><span class="ph"></span>${kind==='cp'?'<span class="ph"></span>':''}<span class="nm"></span><em>${'🪙 '+k(kind==='cp'?u.v:+u.coin||0)}</em>`;const ph=d.querySelectorAll('.ph');face(ph[0],kind==='cp'?u.a:u);if(ph[1])face(ph[1],u.b);d.querySelector('.nm').textContent=kind==='cp'?`${u.a.name} & ${u.b.name}`:`${u.name} · Lv.${+u.lv||1}`;box.append(d)});
 if(!list.length)box.textContent='ገና ምንም የለም'}
const rm=document.createElement('div');rm.id='rankp';rm.innerHTML='<div class="rh"><button id="rkx">✕</button><button id="rku">🏆 Wealth</button><button id="rkc">💞 CP</button></div><div id="rk"></div>';document.body.append(rm);
$('rkx').onclick=()=>rm.style.display='none';$('rku').onclick=()=>rank('u');$('rkc').onclick=()=>rank('cp');
const rb=document.createElement('button');rb.id='rankbtn';rb.textContent='🏆 ደረጃ (Rank)';rb.onclick=()=>{rm.style.display='block';rank('u')};sec.prepend(rb);
// name change
const nm=document.createElement('div');nm.className='box';nm.innerHTML='<input id="nn" maxlength="24" placeholder="አዲስ ስም"><button id="ns">ስም ቀይር</button><p>✅ በTelegram የገባ</p>';bx.after(nm);
$('ns').onclick=()=>{const v=$('nn').value.trim();if(!v)return;save('velo_name',v);me.name=v;$('uname').textContent=v;sync()};
// Party / Message / Me
const msg=document.createElement('section');msg.id='msgp';msg.className='page';msg.innerHTML='<div class="box"><h2>📢 Velo Official</h2><div id="sys"></div><div id="sysadm"><input id="sm2" placeholder="ለሁሉም ተጠቃሚ መልእክት"><button id="sms">ላክ</button></div></div><div class="box"><h2>💬 Chat</h2><input id="to" inputmode="numeric" placeholder="የጓደኛ ID"><div id="dm"></div><input id="dmt" maxlength="200" placeholder="መልእክት"><button id="dms">ላክ</button></div>';$('me').before(msg);
$('sysadm').hidden=$('admin').hidden;
const lines=(el,v)=>{el.textContent='';Object.values(v).sort((a,b)=>a.t-b.t).slice(-30).forEach(m=>{const p=document.createElement('p');p.textContent=(m.name?m.name+': ':'')+String(m.text).slice(0,200);el.append(p)})};
DB.on('system',v=>lines($('sys'),v));$('sms').onclick=()=>{const t=$('sm2').value.trim();if(t){DB.push('system',{text:t,t:Date.now()});$('sm2').value=''}};
let offDm;const room2=()=>[me.id,$('to').value.trim()].sort().join('_');
$('to').onchange=()=>{offDm?.();if(/^\d+$/.test($('to').value.trim()))offDm=DB.on('dm/'+room2(),v=>lines($('dm'),v))};
$('dms').onclick=()=>{const t=$('dmt').value.trim();if(t&&/^\d+$/.test($('to').value.trim())){DB.push('dm/'+room2(),{name:me.name,text:t,t:Date.now()});$('dmt').value=''}};
$('me').append($('invite').firstElementChild,$('reward').firstElementChild);
const nav=document.querySelector('nav'),old=[...nav.children];old[1].style.display=old[2].style.display='none';old[0].lastChild.textContent='Party';old.forEach((b,i)=>b.dataset.t=['home','invite','reward','me'][i]);
const mb=btn(nav,icon('M4 4h16v12H9l-5 4z')+'Message',()=>{go('none');msg.style.display='block';[...nav.children].forEach(x=>x.className=x===mb?'on':'')});old[3].before(mb);mb.dataset.t='msg';
old.forEach(b=>b.addEventListener('click',()=>msg.style.display='none'));old[3].addEventListener('click',()=>{badges();vips()});
badges();vips();sync();
// bans, shared banners and admin panel
const isAdm=!$('admin').hidden;
const bd=document.createElement('div');bd.id='banned';bd.innerHTML='<p>🚫 አካውንትዎ ታግዷል</p>';document.body.append(bd);
DB.on('bans/'+me.id,v=>{bd.style.display=v===true?'grid':'none'});
DB.set('seen/'+me.id,Date.now());
let shared={};DB.on('banners',v=>{shared=v;const l=Object.values(v).map(b=>[b.text||'',b.pic||'']);if(l.length){data.banners=l;slide()}if(isAdm)listB()});
const ad=document.createElement('div');ad.innerHTML='<h3>🖼️ Banner</h3><input id="bt2" placeholder="ጽሁፍ"><input id="bf2" type="file" accept="image/*"><img id="bp2" alt="" style="max-width:100%"><button id="ba2">Banner ጨምር</button><div id="bl2"></div><h3>🚫 Ban / Unban</h3><input id="uidb" inputmode="numeric" placeholder="User ID"><button id="ban1">Ban</button><button id="ban0">Unban</button><p id="bmsg"></p><h3>👥 ተጠቃሚዎች</h3><div id="ul2"></div><h3>🏆 ድሎች</h3><div id="wl2"></div>';$('admin').append(ad);
let pic2='';
$('bf2').onchange=e=>{const f=e.target.files[0];if(!f)return;const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),q=Math.min(1,700/im.width);c.width=im.width*q;c.height=im.height*q;c.getContext('2d').drawImage(im,0,0,c.width,c.height);pic2=c.toDataURL('image/jpeg',.75);$('bp2').src=pic2};im.onerror=()=>$('bmsg').textContent='ይህ ፎቶ አይከፈትም';im.src=fr.result};fr.readAsDataURL(f)};
$('ba2').onclick=()=>{const t=$('bt2').value.trim();if(!t&&!pic2)return;DB.push('banners',{text:t,pic:pic2});$('bt2').value=$('bf2').value=pic2='';$('bp2').removeAttribute('src')};
const item=(box,text,fn)=>{const d=document.createElement('div');d.className='item';d.textContent=text;if(fn)btn(d,'✕',fn);box.append(d)};
function listB(){if(!$('bl2'))return;$('bl2').textContent='';Object.entries(shared).forEach(([key,b])=>item($('bl2'),b.text||'ፎቶ',()=>DB.del('banners/'+key)))}
const setBan=v=>{const t=$('uidb').value.trim();if(!/^\d+$/.test(t)||t===me.id)return;v?DB.set('bans/'+t,true):DB.del('bans/'+t);$('bmsg').textContent=t+(v?' ታግዷል':' ተፈቅዷል')};
listB();
$('ban1').onclick=()=>setBan(true);$('ban0').onclick=()=>setBan(false);
if(isAdm){DB.on('users',v=>{$('ul2').textContent='';const l=Object.entries(v);item($('ul2'),'ጠቅላላ: '+l.length);l.slice(0,100).forEach(([i,x])=>item($('ul2'),`${x.name} · ${i} · 🪙${k(+x.coin||0)}`))});
 DB.on('events',v=>{$('wl2').textContent='';Object.values(v).filter(e=>e.game).sort((a,b)=>b.t-a.t).slice(0,30).forEach(e=>item($('wl2'),`${e.name} · ${e.game} · ${k(+e.amount)}`))})}
let syncT;new MutationObserver(()=>{clearTimeout(syncT);syncT=setTimeout(sync,1500)}).observe($('bal'),{childList:true});

// gift banner for every room
const GN=['ጽጌረዳ','ቸኮሌት','እቅፍ አበባ','ቴዲ','ኬክ','ቀለበት','ዘውድ','መኪና','ጀልባ','ቤተ መንግስት','ሮኬት','ድራጎን','Rose','Butterfly','Coffee','Beach','Love Car','Ferris Wheel','Gift Box','Golden Light','Castle'];
$('gifts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=[...$('gifts').children].indexOf(b),g=G1[i],t=target;
 if(!g||bal<g[1]||seated()===undefined||!t||!Object.values(seats).some(p=>p.id===t.id))return;DB.push('events',{gf:1,i,name:me.name,uid:me.id,photo:me.photo,to:t.name,room:id,t:Date.now()})},true);
const gb=document.createElement('div');gb.id='gban';gb.innerHTML='<span class="ph"></span><p><b></b><small></small></p><button>GO</button>';document.body.append(gb);
const seenG=new Set(),boot3=Date.now();
DB.on('events',v=>Object.entries(v).forEach(([key,e])=>{if(!e.gf||seenG.has(key)||e.t<boot3)return;seenG.add(key);face(gb.firstChild,e);gb.querySelector('b').textContent=`${e.name} · ID ${e.uid}`;gb.querySelector('small').textContent=`${G1[e.i]?.[0]} ${GN[e.i]} → ${e.to}`;
 gb.querySelector('button').onclick=()=>{gb.style.display='none';const r=rooms[e.room]?.info;if(r){document.querySelectorAll('#rl,#dt,#tp,#gr,.lg,#sp,#vg,#play').forEach(x=>x.style.display='none');enter(e.room,r)}};gb.style.display='flex';clearTimeout(gb.h);gb.h=setTimeout(()=>gb.style.display='none',3000)}));
// Message page
const tile=(box,ic,label,c,fn)=>{const b=btn(box,`<i style="background:${c}">${ic}</i><span></span>`,fn);b.className='tl';b.lastChild.textContent=label;return b};
const boxes=[...msg.children],sysBox=boxes[0],chatBox=boxes[1];sysBox.hidden=chatBox.hidden=true;
const head=document.createElement('div');head.innerHTML='<h2 class="mh">Message</h2><input id="find" placeholder="የተጠቃሚ ስም ይፈልጉ"><div class="quad"></div><div id="rows"></div>';msg.prepend(head);
const q=head.querySelector('.quad'),openChat=(pid)=>{chatBox.hidden=false;sysBox.hidden=true;if(pid){$('to').value=pid;$('to').onchange()}chatBox.scrollIntoView()},openSys=()=>{sysBox.hidden=false;chatBox.hidden=true;sysBox.scrollIntoView()};
tile(q,'🦄','Velo Team','#a855f7',openSys);tile(q,'💛','አዲስ Chat','#f5a300',()=>openChat());tile(q,'👍','ደረጃ','#14b8c8',()=>rb.onclick());tile(q,'🚩','Events','#ec4899',()=>daily());
let dms={},sys={};
function rows(){const box=$('rows'),f=$('find').value.toLowerCase();box.textContent='';
 const row=(ic,title,sub,fn)=>{if(f&&!title.toLowerCase().includes(f))return;const b=btn(box,'<span class="ph"></span><span><b></b><small></small></span>',fn);b.className='cr';b.firstChild.textContent=ic;b.querySelector('b').textContent=title;b.querySelector('small').textContent=String(sub).slice(0,40)};
 const last=v=>Object.values(v).sort((a,b)=>b.t-a.t)[0];row('🔔','System message',last(sys)?.text||'እንኳን ደህና መጡ',openSys);
 Object.entries(dms).forEach(([key,v])=>{const ids=key.split('_');if(!ids.includes(me.id))return;const o=ids.find(x=>x!==me.id)||me.id,m=last(v);if(m)row('💬',users[o]?.name||o,m.text,()=>openChat(o))})}
$('find').oninput=rows;DB.on('dm',v=>{dms=v;rows()});DB.on('system',v=>{sys=v;rows()});
// Me page
const buildMe=()=>{
const meP=$('me'),prof=$('ava').closest('.box'),go2=i=>{const c=$('mecard').children[i];c.click();setTimeout(()=>(document.querySelector('.pg.on')||c).scrollIntoView({behavior:'smooth'}),50)};
prof.id='prof';const kk=document.createElement('button');kk.id='kk';kk.innerHTML='<span>💎</span><span><b>King of Kings</b><small>SVIP ይሁኑ፤ ልዩ ጥቅሞች ያግኙ</small></span><em>Activate</em>';kk.onclick=()=>go2(2);prof.after(kk);
const grid=document.createElement('div');grid.id='mgrid';$('mecard').after(grid);
[['📅','Task',()=>daily()],['💗','Level',()=>go2(3)],['🏆','Fans Club',()=>rb.onclick()],['🎒','Backpack',()=>go2(4)],['🏪','Dress Store',()=>go2(4)],['📨','Invite',()=>$('share').click()],['🚩','Event Center',()=>daily()],['⚙️','Setting',()=>$('nn').focus()]].forEach(([i,l,f])=>tile(grid,i,l,'none',f));
tile(grid,'👛','Wallet','none',()=>go2(0));
};
document.readyState==='complete'?buildMe():addEventListener('load',buildMe);

})();
