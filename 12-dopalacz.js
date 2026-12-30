(()=>{const end=()=>{try{return Number(localStorage.getItem('kat_boost'))||0}catch(e){return 0}};
let seen=end();
function show(){const v=document.createElement('div');v.id='bfx';v.innerHTML='<div class="ray"></div><div class="z">⚡</div><div class="t">XP ×2</div><div class="s">Dopalacz działa przez 15 minut!</div><button type="button">LECIMY!</button>';
for(let i=0;i<50;i++){const c=document.createElement('i'),a=Math.random()*6.28,d=120+Math.random()*320;c.style.cssText='background:hsl('+(i*47)+',95%,60%);--x:'+Math.cos(a)*d+'px;--y:'+Math.sin(a)*d+'px;animation-delay:'+Math.random()*.25+'s';v.append(c)}
v.querySelector('button').onclick=()=>v.remove();document.body.append(v);try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}}
function tick(){const e=end(),left=Math.ceil((e-Date.now())/1000);let t=document.getElementById('bt');
if(e>seen){seen=e;if(left>0)show()}
if(left<=0){t&&t.remove();return}if(!t){t=document.createElement('div');t.id='bt';document.body.append(t)}t.textContent='⚡ ×2  '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
setInterval(tick,500);tick();
if(typeof addXp==='function'){const o=addXp;addXp=function(n){const r=o(n);if(end()>Date.now()&&n>0){const p=document.createElement('div');p.className='bplus';p.textContent='+'+n*2+' XP ⚡';document.body.append(p);setTimeout(()=>p.remove(),1100)}return r}}})();