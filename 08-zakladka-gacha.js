(()=>{const bar=document.querySelector('.tabs>div')||document.querySelector('.tabs');if(!bar)return;
const t=document.createElement('button');t.type='button';t.dataset.v='gacha';t.innerHTML='<span>🎴</span>Gacha';
t.onclick=()=>{const p=document.getElementById('evp');if(p)p.style.display='none';
const prev=bar.querySelector('button.on');if(p&&prev?.dataset.v==='ev'){prev.classList.remove('on');bar.querySelector('[data-v="map"]')?.click()}
document.getElementById('kb')?.click()};bar.append(t)})();