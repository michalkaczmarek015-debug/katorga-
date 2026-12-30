(()=>{const F=window.katFlame;if(!F)return;const ov=F.ov,x=t=>String(t).replace(/[&<>"]/g,q=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[q]));
const words=()=>{const s=new Set();return CHUNKS.flat().filter(w=>!s.has(w[0])&&s.add(w[0]))},close=v=>{v.querySelector('.x').onclick=()=>v.remove()};
const nick=()=>((state.me&&state.me.name)||(state.fid&&state.fid.n)||'Smok').slice(0,16);
/* ===== pojedynek ===== */
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647,mix=(a,r)=>a.map(v=>[r(),v]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const banner=(n,ok,t,c)=>`<div style="margin:8px 0;padding:14px;border-radius:20px;border:3px solid #fff;background:linear-gradient(120deg,${c},#12071f)"><b style="font-size:20px">${x(n)}</b><div style="font-size:30px;font-weight:900">${ok}/10</div>${t} s</div>`;
function menu(){const v=ov(`<h2>Pojedynek</h2><p>Zagraj 10 słówek i wyślij kod bratu. Dostanie ten sam quiz.</p><button class="go n">Nowy pojedynek</button><p>Masz kod od brata?</p><input id="pk" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px" placeholder="Wklej kod"><button class="j">Przyjmij wyzwanie</button><button class="x">Zamknij</button>`);close(v);
v.querySelector('.n').onclick=()=>play(1+Math.floor(Math.random()*1e9),null);
v.querySelector('.j').onclick=()=>{try{const p=v.querySelector('#pk').value.trim().split('~');if(p[0]!=='POJ'||p.length!==5)throw 0;const o={ok:Math.min(10,+p[2]||0),t:+p[3]||0,n:decodeURIComponent(p[4])};if(!(+p[1]))throw 0;play(+p[1],o)}catch(e){toast('To nie jest kod pojedynku')}}}
function play(seed,foe){const r=rnd(seed%2147483646+1),all=words(),l=mix(all,r).slice(0,10),opts=l.map(w=>mix([w,...mix(all.filter(y=>y[2]!==w[2]),r).slice(0,3)],r));let k=0,ok=0;const t0=Date.now();
const ask=()=>{const w=l[k];if(!w)return end();const v=ov(`<p>${k+1} / 10</p><div style="font-size:60px">${w[0]}</div><p>${w[1]}</p>${opts[k].map((o,i)=>`<button data-i="${i}">${x(o[2])}</button>`).join('')}<button class="x">Poddaję się</button>`);close(v);let lock=false;
v.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const good=opts[k][+b.dataset.i]===w;if(good)ok++;b.style.background=good?'#1f9d55':'#c0262d';k++;setTimeout(()=>{if(v.isConnected)ask()},600)})};
const end=()=>{const t=Math.round((Date.now()-t0)/1000),code=['POJ',seed,ok,t,encodeURIComponent(nick())].join('~');let res='';
if(foe){const d=ok-foe.ok||foe.t-t;res=`<h2>${d>0?'Wygrywasz!':d<0?'Tym razem wygrywa '+x(foe.n):'Remis!'}</h2>`}
const v=ov(`${res}${banner(nick(),ok,t,'#7b2ff7')}${foe?banner(foe.n,foe.ok,foe.t,'#c31432'):''}<p>Twój kod:</p><input readonly value="${x(code)}" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px"><button class="go c">Kopiuj kod</button><button class="x">Zamknij</button>`);close(v);
v.querySelector('.c').onclick=()=>{v.querySelector('input').select();(navigator.clipboard?navigator.clipboard.writeText(code):Promise.reject()).then(()=>toast('Skopiowano'),()=>toast('Zaznacz i skopiuj ręcznie'))}};ask()}
/* ===== słówka z piosenki ===== */
function song(){const t=(document.querySelector('#lf .t')||{}).textContent||'',found=words().filter(w=>t.includes(w[0])).sort((a,b)=>b[0].length-a[0].length).slice(0,12);
const v=ov(`<h2>Słówka z piosenki</h2><p>${x(t)}</p>${found.length?found.map((w,i)=>`<button data-i="${i}"><span style="font-size:28px">${w[0]}</span> ${w[1]}<br>${x(w[2])}<br><small>Dotknij, żeby dodać do powtórek</small></button>`).join(''):'<p>W tym tytule nie ma słówek z Katorgi. Znaki tradycyjne mogą nie pasować.</p>'}<button class="x">Zamknij</button>`);close(v);
v.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{setM(found[+b.dataset.i][0],false);b.disabled=true;toast('Dodane do „Moich błędów”')})}
/* ===== skrzynka dnia z animacją ===== */
if(typeof chest==='function'){const o=chest;chest=function(){const v=ov(`<div class="bx" style="font-size:120px;margin-top:20vh">🎁</div><h2>Otwieram...</h2>`);v.querySelector('.bx').animate([{rotate:'-14deg'},{rotate:'14deg'},{rotate:'0deg',scale:1.4}],{duration:450,iterations:3});setTimeout(()=>{v.remove();o()},1400)}}
new MutationObserver(()=>{const b=document.querySelector('[onclick="startBad()"]');if(b&&!document.getElementById('duel')){const d=document.createElement('button');d.id='duel';d.type='button';d.className=b.className;d.textContent='⚔️ Pojedynek z bratem';d.onclick=menu;b.after(d)}
const t=document.querySelector('#lf .t');if(t&&/[\u4e00-\u9fff]/.test(t.textContent)&&!document.getElementById('zi')){const d=document.createElement('button');d.id='zi';d.type='button';d.textContent='字 Słówka';d.onclick=song;t.after(d)}}).observe(document.body,{childList:true,subtree:true});})();
