(()=>{const bar=document.querySelector('.tabs>div')||document.querySelector('.tabs');if(!bar)return;
const t=document.createElement('button');t.type='button';t.dataset.v='ev';
const p=document.createElement('div');p.id='evp';document.body.append(p);
const en=()=>/Map\b/.test(bar.textContent)&&!/Mapa/.test(bar.textContent);
const label=()=>{const h='<span>🎉</span>'+(en()?'Events':'Eventy');if(t.innerHTML!==h)t.innerHTML=h};
function open(){const e=en();p.innerHTML='<div><h2>'+(e?'Events':'Eventy')+'</h2><button class="ev" type="button">🐉 '+(e?'Imperial Speedrun HSK 1':'Imperialny Speedrun HSK 1')+'<small>25–31.12. '+(e?'Tap to play':'Kliknij, aby zagrać')+'</small></button></div>';
p.querySelector('.ev').onclick=()=>document.getElementById('srb')?.click();p.style.display='block';
bar.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t))}
t.onclick=open;label();bar.append(t);
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b!==t){p.style.display='none';t.classList.remove('on');b.classList.add('on')}},true);
new MutationObserver(label).observe(bar,{childList:true,subtree:true,characterData:true})})();