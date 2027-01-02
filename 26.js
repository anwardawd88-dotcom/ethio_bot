(()=>{
// wallet label
const fix=()=>{const b=document.querySelector('#mecard button');if(b&&!b.textContent.includes('Wallet'))b.innerHTML='👛 Wallet<small>'+b.innerHTML+'</small>'};
addEventListener('load',()=>{const c=$('mecard');if(c){new MutationObserver(fix).observe(c,{subtree:true,childList:true});fix()}});
// swipe a banner up to dismiss it
let y=0;addEventListener('touchstart',e=>y=e.touches[0].clientY,{passive:true});addEventListener('touchend',e=>{const w=e.target.closest?.('.wt');if(w&&y-e.changedTouches[0].clientY>20)w.remove()});
// card swish and win fanfare
let ac,last=0;const on=()=>$('snd').textContent==='🔊';
const swish=()=>{if(!on()||Date.now()-last<120)return;last=Date.now();try{ac=ac||new AudioContext();ac.resume();const n=ac.sampleRate*.22,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(900,ac.currentTime);f.frequency.exponentialRampToValueAtTime(5000,ac.currentTime+.2);g.gain.value=.5;s.connect(f).connect(g).connect(ac.destination);s.start()}catch(e){}};
new MutationObserver(l=>{for(const m of l){if(m.type==='attributes'){if(m.target.matches('.hand i.f,.dc.f'))return swish()}else for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches('.card')||n.querySelector?.('.card')))return swish()}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
new MutationObserver(()=>{if($('big').style.display!=='grid'||!on())return;try{ac=ac||new AudioContext();ac.resume();[523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.13;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.35)})}catch(e){}}).observe($('big').querySelector('h2'),{childList:true});
})();
