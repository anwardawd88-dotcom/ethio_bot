(()=>{
const short=n=>n>=1e9?+(n/1e9).toFixed(1)+'B':n>=1e6?+(n/1e6).toFixed(1)+'M':n>=1e3?+(n/1e3).toFixed(1)+'K':''+n;
const st=load('velo_p',{bal:null,xp:0,vip:0,day:''}),keep=()=>save('velo_p',st);
if(st.bal!=null){bal=st.bal;$('bal').textContent=bal}else st.bal=bal;
const me=document.createElement('div');me.className='box';me.innerHTML='<h2 id="lv"></h2><div id="lbar"><i></i></div><h2>👑 VIP</h2><div class="vips" id="vips"></div><button id="vday"></button>';$('admin').before(me);
const V=[[1e6,5e4],[5e6,3e5],[2e7,15e5],[5e7,4e6],[1e8,1e7],[3e8,35e6]],today=()=>new Date().toDateString();
let spending=false;
function draw(){
 const lv=Math.min(500,1+Math.floor(st.xp/1e5));$('lv').textContent='⭐ Level '+lv+' / 500';$('lbar').firstChild.style.width=(lv>=500?100:st.xp%1e5/1e3)+'%';
 [...$('vips').children].forEach((b,i)=>{b.className=i<st.vip?'own':'';b.textContent=`VIP ${i+1} · ${i<st.vip?'✓':'ዋጋ '+short(V[i][0])} · በቀን +${short(V[i][1])}`});
 const d=$('vday');d.disabled=!st.vip||st.day===today();d.textContent=!st.vip?'VIP ገዝተው የዕለት ተመላሽ ያግኙ':st.day===today()?'ነገ ይመለሱ':'የዕለት ተመላሽ ተቀበል +'+short(V[st.vip-1][1]);
 $('splash').querySelector('p').textContent=st.vip?'VIP '+st.vip:''}
V.forEach(([price],i)=>btn($('vips'),'',()=>{if(i<st.vip||bal<price)return;spending=true;bal-=price;st.vip=i+1;$('bal').textContent=bal;draw()}));
$('vday').onclick=()=>{st.day=today();bal+=V[st.vip-1][1];$('bal').textContent=bal;draw()};
const wallet=()=>['rbal','dbal','tbal','gbal','sbal'].map($).concat([...document.querySelectorAll('.cp span'),$('balS'),$('mycoin')]).find(e=>e.getClientRects().length&&e.getBoundingClientRect().width);
let old=bal;
new MutationObserver(()=>{const n=+$('bal').textContent,d=n-old;old=n;$('balS').textContent=short(n);$('mycoin').textContent=n;st.bal=n;
 if(d<0){if(spending)spending=false;else st.xp-=d}
 if(d>0){const w=wallet();if(w){const r=w.getBoundingClientRect();for(let i=0;i<14;i++){const c=document.createElement('span');c.className='fx';c.style.zIndex=32;c.style.left=c.style.top=0;c.textContent='🪙';document.body.append(c);
   c.animate([{transform:`translate(${innerWidth/2+R(100)-50}px,${innerHeight/2+R(100)-50}px) scale(1.6)`},{transform:`translate(${r.left}px,${r.top}px) scale(.7)`}],{duration:800,delay:i*60,easing:'ease-in',fill:'both'}).onfinish=()=>c.remove()}}}
 keep();draw()}).observe($('bal'),{childList:true});
const RX=/(?<![\d.,x_=])\d{1,3}(?:,\d{3})+|(?<![\d.,x_=])\d{4,}/g;
const tidy=()=>{const w=document.createTreeWalker(document.body,4);let t;while(t=w.nextNode()){const p=t.parentElement;if(p.closest('#bal,#uid,#link,.wt,#gban,#rows,#msgp,#bdg,#msgs,#rlist,#rname,script,style'))continue;const v=t.data.replace(RX,m=>short(+m.replace(/,/g,'')));if(v!==t.data)t.data=v}};
new MutationObserver(tidy).observe(document.body,{childList:true,subtree:true,characterData:true});
[...$('gbase').options].forEach(o=>{if(!KEEP.includes(o.value))o.remove()});
$('balS').textContent=short(bal);draw();render();tidy();
})();
