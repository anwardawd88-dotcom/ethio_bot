(()=>{
const me=$('me'),prof=$('ava').closest('.box'),bbox=$('bdg').parentElement,frm=$('frs').parentElement,rc=$('packs').parentElement,vipbox=$('vips').parentElement;
$('mycoin').parentElement.style.display='none';
const mini=document.createElement('div');mini.id='mini2';prof.append(mini);
const card=document.createElement('div');card.id='mecard';prof.after(card);
const pages=[rc,vipbox,bbox,frm];
const dia=document.createElement('div');dia.className='box';dia.innerHTML='<h2>💎 Diamonds</h2><p>Diamond በgift የሚሰበሰብ ነጥብ ነው፤ ወደ ብር አይቀየርም።</p>';pages.push(dia);
let ref=card;for(const p of pages){p.classList.add('pg');ref.after(p);ref=p}
const show=p=>pages.forEach(x=>x.classList.toggle('on',x===p&&!x.classList.contains('on')));
const cb=btn(card,'',()=>show(rc)),db=btn(card,'',()=>show(dia));btn(card,'👑 SVIP',()=>show(vipbox));btn(card,'🏅 Badge',()=>show(bbox));const md=btn(card,'🎖️ Medal (Frame)',()=>show(frm));md.style.gridColumn='1/3';
frm.querySelector('h2').textContent='🎖️ Medal / Frame';
function top(){cb.innerHTML=`🪙 ${$('balS').textContent}<small>Coins · Recharge</small>`;const g=load('velo_db',{}).rooms?.[String(uid)]?.info?.gifted||0;db.innerHTML=`💎 ${Math.floor(g/1000)}<small>Diamonds</small>`;
 let worn=load('velo_worn','');mini.innerHTML='';const lv=$('mylv').firstElementChild;if(lv)mini.append(lv.cloneNode(true));const v=load('velo_p',{}).vip;if(v){const t=document.createElement('span');t.className='vt';t.textContent='SVIP '+v;mini.append(t)}
 const list=[...$('bdg').children];list.forEach((d,i)=>{d.classList.toggle('eq',String(i)===String(worn));d.onclick=()=>{if(d.classList.contains('off'))return;save('velo_worn',String(i)===String(worn)?'':i);top()}});
 const w=list[worn];if(worn!==''&&w&&!w.classList.contains('off'))mini.append(w.firstElementChild.cloneNode(true))}
new MutationObserver(top).observe($('balS'),{childList:true});
document.querySelector('nav').addEventListener('click',()=>{pages.forEach(x=>x.classList.remove('on'));top()});top();
})();
