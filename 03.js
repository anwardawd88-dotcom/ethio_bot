const BOT='Anuarenabot',APP='app',ADMINS=[8701614841]; // የራስዎን ያስገቡ
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const data=load('velo',{added:[],removed:[],banners:[['🎉 እንኳን ወደ Velo Game መጡ',''],['🎁 በየቀኑ ነፃ coin','']],day:''});
const base=[...G], u=tg?.initDataUnsafe?.user;
const uid=u?.id||load('vid',null)||1e8+R(9e8); save('vid',uid);
const link=`https://t.me/${BOT}/${APP}?startapp=ref_${uid}`;
$('link').textContent=link;
$('share').onclick=()=>{const x='https://t.me/share/url?url='+encodeURIComponent(link)+'&text=Velo%20Game';u?tg.openTelegramLink(x):window.open(x)};
$('copy').onclick=()=>navigator.clipboard?.writeText(link).then(()=>$('copy').textContent='ተቀድቷል ✓');
$('uname').textContent=u?[u.first_name,u.last_name].filter(Boolean).join(' '):'Guest';
$('uid').textContent='ID: '+uid;
if(u?.photo_url){$('ava').textContent='';$('ava').style.backgroundImage=`url("${u.photo_url}")`}
$('admin').hidden=!(u&&ADMINS.includes(u.id));
const today=new Date().toDateString();
const claimed=()=>{if(data.day===today){$('claim').disabled=true;$('claim').textContent='ነገ ይመለሱ'}};claimed();
$('claim').onclick=()=>{data.day=today;bal+=200;$('bal').textContent=bal;save('velo',data);claimed()};
const row=(box,text,fn)=>{const d=document.createElement('div');d.className='item';d.textContent=text;btn(d,'✕',fn);box.append(d)};
const KEEP=['Velo Gems','Greedy','Lucky','Car Bounty','Country Bounty','Teen Patti','Dragon vs Tiger','Roulette','3 Wise Kingdom','Spin'];
function render(){
 save('velo',data);
 const all=[...base,...data.added.map(a=>{const b=base.find(g=>g[1]===a.base)||base[0];return[a.icon,a.name,b[2],b[3]]})].filter(g=>!data.removed.includes(g[1])&&(KEEP.includes(g[1])||data.added.some(a=>a.name===g[1]&&KEEP.includes(a.base))));
 $('grid').innerHTML='';$('glist').innerHTML='';
 all.forEach((g,i)=>{const b=btn($('grid'),'<span></span>',()=>openGame(g));b.firstChild.textContent=g[0];b.append(g[1]);b.style.setProperty('--h',(i*67+345)%360);if(i<6)b.className='hot';
  row($('glist'),g[0]+' '+g[1],()=>{const k=data.added.findIndex(a=>a.name===g[1]);k<0?data.removed.push(g[1]):data.added.splice(k,1);render()})});
 $('blist').innerHTML='';data.banners.forEach((b,i)=>row($('blist'),b[0]||'ምስል',()=>{data.banners.splice(i,1);render()}));slide()}
let n=0;
function slide(){const b=data.banners[n%data.banners.length];$('banner').innerHTML='';if(!b)return;const d=document.createElement('div');d.className='ban';d.textContent=b[0];if(/^(https:\/\/|data:image\/)[^"\\]+$/.test(b[1]))d.style.backgroundImage=`url("${b[1]}")`;$('banner').append(d)}
setInterval(()=>{n++;slide()},3500);
base.forEach(g=>$('gbase').add(new Option('እንደ '+g[1],g[1])));
$('gadd').onclick=()=>{const name=$('gname').value.trim();if(!name||base.some(g=>g[1]===name)||data.added.some(a=>a.name===name))return;data.added.push({name,icon:$('gicon').value.trim()||'🎮',base:$('gbase').value});$('gname').value='';render()};
$('badd').onclick=()=>{const t=$('btitle').value.trim(),url=$('burl').value.trim();if(!t&&!url)return;data.banners.push([t,url]);$('btitle').value=$('burl').value='';render()};
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const tabs=[['home',icon('M3 11l9-8 9 8M5 10v11h5v-6h4v6h5V10')+'Home'],['invite',icon('M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-7 7-7s7 3 7 7M19 8v6M16 11h6')+'Invite'],['reward',icon('M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C9 2 5 4 7 7M12 7c3-5 7-3 5 0')+'Reward'],['me',icon('M12 12a5 5 0 100-10 5 5 0 000 10zM3 22c0-5 4-8 9-8s9 3 9 8')+'Me']];
function go(id){tg?.HapticFeedback?.selectionChanged?.();scrollTo(0,0);$('play').style.display='none';const h=id==='home';$('grid').style.display=h?'grid':'none';$('banner').style.display=h?'block':'none';$('logo').style.visibility=h?'visible':'hidden';
 ['invite','reward','me'].forEach(p=>$(p).style.display=p===id?'block':'none');$('mycoin').textContent=bal;
 [...document.querySelector('nav').children].forEach((b,i)=>b.className=(b.dataset.t||tabs[i]?.[0])===id?'on':'')}
tabs.forEach(t=>btn(document.querySelector('nav'),t[1],()=>go(t[0])));
render();go('home');
