(()=>{const bar=document.querySelector('.tabs>div');if(!bar)return;
const DEF=[{ikona:'🐉',tytul:'Event: Imperial Speedrun HSK 1',tekst:'Przejdź misje w zakładce Eventy i zdobądź 5 eventowych tytułów, w tym 👑 Pieczęć Cesarza.'}];
const h=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const b=document.createElement('button');b.type='button';b.innerHTML='<span>📰</span>Info';bar.append(b);
const close=()=>{document.getElementById('inf')?.remove();b.classList.remove('on')};
bar.addEventListener('click',e=>{if(e.target.closest('button')!==b)close()},true);
b.onclick=async()=>{close();const was=bar.querySelector('button.on');if(was){was.classList.remove('on');bar.addEventListener('click',e=>{const t=e.target.closest('button');if(t!==b&&!bar.querySelector('button.on'))was.classList.add('on')},{once:true})}b.classList.add('on');const el=document.createElement('div');el.id='inf';document.body.append(el);
const draw=l=>el.innerHTML='<div><h2>📰 Info</h2>'+l.map(n=>`<article><h3>${h(n.ikona)} ${h(n.tytul)}</h3>${n.data?`<small>${h(n.data)}</small><br>`:''}${h(n.tekst)}</article>`).join('')+'</div>';
draw(DEF);try{const l=await (await fetch('info.json?t='+Date.now(),{cache:'no-store'})).json();if(Array.isArray(l)&&l.length&&el.isConnected)draw(l)}catch(_){}};})();