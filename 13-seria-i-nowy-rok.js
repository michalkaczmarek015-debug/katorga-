(()=>{const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ov=html=>{document.querySelector('.ov')?.remove();const v=document.createElement('div');v.className='ov';v.innerHTML='<div>'+html+'</div>';document.body.append(v);return v};
/* ===== seria ===== */
const L=[[0,'Iskierka','#ff9d2e','#ffe08a',''],[3,'Płomyk','#ff6a1f','#ffd34d',''],[7,'Ognisko','#ff3b3b','#ffb02e',''],[14,'Różowy ogień','#ff3fa4','#ffc1e3',''],[30,'Błękitny płomień','#1fa2ff','#c4f1ff','✨'],[50,'Szmaragdowy ogień','#10c97a','#d3ffb0','🍃'],[100,'Fioletowy feniks','#9b3bff','#f3c4ff','👑'],[200,'Czarny smoczy ogień','#3a2a55','#ff4d6d','🐉'],[365,'Złoty wieczny ogień','#ffb300','#fffbe0','🏆']];
const now=()=>Number(state.streak)||0,lvl=n=>L.filter(x=>n>=x[0]).pop();
const flame=([,,a,b,e])=>`<svg class="fl" viewBox="0 0 100 120"><path d="M52 4C60 30 92 44 90 78C89 102 72 116 50 116C26 116 10 100 10 76C10 58 22 46 26 32C32 44 36 48 42 50C38 32 42 16 52 4Z" fill="${a}"/><path d="M52 50C58 68 74 74 72 92C71 106 62 112 50 112C36 112 28 102 28 90C28 78 36 74 38 66C42 72 44 74 48 74C46 66 48 58 52 50Z" fill="${b}"/></svg>`;
window.katFlame={L,flame,ov};
function streak(up){const n=now(),l=lvl(n),next=L.find(x=>x[0]>n),fresh=up&&l[0]===n&&n>0;
const v=ov(`<div style="--a:${l[2]}">${fresh?'<h2>🎉 Nowy wygląd płomienia!</h2>':''}${flame(l)}<div class="big">${n}</div><h2>dni serii · ${l[1]}</h2><p>${next?'Do „'+next[1]+'” brakuje '+(next[0]-n)+' dni':'Masz najwyższy płomień!'}</p><button class="go">DALEJ</button>${up?'':L.map(x=>`<div class="st" style="--a:${x[2]}"><span>${n>=x[0]?'🔥':'🔒'} ${x[1]}</span><span>${x[0]} dni</span></div>`).join('')}</div>`);
v.querySelector('button').onclick=()=>v.remove();try{up&&navigator.vibrate&&navigator.vibrate([50,40,90])}catch(e){}}
let seen=get('kat_streak_seen',null);
setInterval(()=>{const n=now();if(seen===null||n<seen){seen=n;set('kat_streak_seen',n)}else if(n>seen){seen=n;set('kat_streak_seen',n);streak(true)}
const t=document.getElementById('titles');if(t&&!document.getElementById('sbtn')){const b=document.createElement('button');b.id='sbtn';b.type='button';b.textContent='🔥 Moja seria i płomienie';b.onclick=()=>streak(false);t.after(b)}},1000);
/* ===== event Nowy Rok 2027 ===== */
const KEY='katorga_ny2027',from=new Date(2026,11,31),to=new Date(2027,0,8);
const M=[['Liczby i daty','年:nián:rok;月:yuè:miesiąc;日:rì:dzień;二:èr:dwa;七:qī:siedem'],['Czas','今天:jīntiān:dzisiaj;明天:míngtiān:jutro;昨天:zuótiān:wczoraj;晚上:wǎnshang:wieczór;现在:xiànzài:teraz'],['Życzenia','快乐:kuàilè:radość;健康:jiànkāng:zdrowie;幸福:xìngfú:szczęście;恭喜:gōngxǐ:gratulacje;朋友:péngyou:przyjaciel'],['Impreza','烟花:yānhuā:fajerwerki;唱歌:chànggē:śpiewać;跳舞:tiàowǔ:tańczyć;蛋糕:dàngāo:ciasto;礼物:lǐwù:prezent'],['Postanowienia','学习:xuéxí:uczyć się;工作:gōngzuò:praca;运动:yùndòng:sport;梦想:mèngxiǎng:marzenie;希望:xīwàng:nadzieja']].map(([t,w])=>[t,w.split(';').map(x=>x.split(':'))]);
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function menu(){const s=get(KEY,{done:{}}),d=Date.now(),open=d>=from&&d<to,h=Math.max(0,Math.ceil((from-d)/36e5));
const v=ov(`<div style="font-size:54px">🎆</div><h2>Nowy Rok 2027</h2><p>${d<from?'Start za '+Math.floor(h/24)+' dni i '+h%24+' godz.':open?'Event trwa do 7 stycznia':'Event się skończył'}</p><p>Każda misja: <b>100 XP + 200 monet</b></p>${M.map((m,i)=>`<button data-i="${i}" ${!open||s.done[i]?'disabled':''}>${s.done[i]?'✅':open?'▶':'🔒'} ${i+1}. ${m[0]}</button>`).join('')}<button class="x">Zamknij</button>`);
v.querySelector('.x').onclick=()=>v.remove();v.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>quiz(+b.dataset.i))}
function quiz(i){const l=mix(M[i][1]);let k=0,ok=0;const ask=()=>{const w=l[k];if(!w)return end();const o=mix([w,...mix(M[i][1].filter(x=>x!==w)).slice(0,3)]);
const v=ov(`<p>${k+1} / 5</p><div style="font-size:64px">${w[0]}</div><p>${w[1]}</p>${o.map(x=>`<button data-z="${x[0]}">${x[2]}</button>`).join('')}<button class="x">Wyjdź</button>`);v.querySelector('.x').onclick=menu;
let lock=false;v.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const good=b.dataset.z===w[0];if(good)ok++;b.style.background=good?'#1f9d55':'#c0262d';v.querySelector(`[data-z="${w[0]}"]`).style.background='#1f9d55';k++;setTimeout(()=>{if(v.isConnected)ask()},900)})};
const end=()=>{const win=ok>=4;if(win){const s=get(KEY,{done:{}});if(!s.done[i]){s.done[i]=ok;if(ok===5)s.flaw=1;set(KEY,s);addXp(100)}}
const v=ov(`<div style="font-size:70px">${win?'🎇':'🧨'}</div><h2>${win?'Misja wykonana!':'Jeszcze raz!'}</h2><p>Wynik ${ok}/5${win?' · +100 XP · +200 monet':' · potrzeba 4'}</p><button class="go">Dalej</button>`);v.querySelector('.go').onclick=menu};ask()}
const app=document.getElementById('app');if(app&&Date.now()<to){const b=document.createElement('button');b.id='nyb';b.type='button';b.textContent='🎆 Event: Nowy Rok 2027';b.onclick=menu;app.before(b)}})();