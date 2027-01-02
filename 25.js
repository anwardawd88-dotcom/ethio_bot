(()=>{
const box=document.getElementById('intro'),v=document.getElementById('iv'),end=()=>{v.pause();box.remove()};
v.onended=v.onerror=end;box.querySelector('button').onclick=end;setTimeout(()=>box.isConnected&&end(),9000);
v.play().catch(()=>{v.muted=true;v.play().catch(()=>{});box.onclick=()=>{v.muted=false;v.play()}});
let ac,timer;
const music=()=>{if($('snd').textContent!=='🔊')return;try{ac=ac||new AudioContext();ac.resume();[523,659,784,1047,988,784,880,1047,1319].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.18;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.3)})}catch(e){}};
$('grid').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const l=$('load'),bar=l.querySelector('b');l.querySelector('i').style.backgroundImage=b.querySelector('.art')?.style.backgroundImage||'';l.querySelector('h2').textContent=b.lastChild.textContent;bar.style.animation='none';bar.offsetWidth;bar.style.animation='';l.style.display='flex';music();clearTimeout(timer);timer=setTimeout(()=>l.style.display='none',1800)},true);
})();
