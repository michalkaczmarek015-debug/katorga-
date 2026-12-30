(()=>{
const DAYS=['2026-12-25','2026-12-26','2026-12-27','2026-12-28','2026-12-29','2026-12-30','2026-12-31'];
const NAMES=['Start i diagnostyka','Ludzie i rodzina','Jedzenie i zakupy','Czas i liczby','Miejsca i podróże','Szkoła i codzienność','Wielki finał'];
const GR=[
['是 = być: 我是学生 (jestem uczniem).',[['Jestem uczniem.','我是学生','我很学生','我学生是'],['On nie jest nauczycielem.','他不是老师','他是不老师','不他是老师'],['Czy jesteś uczniem?','你是学生吗','你吗是学生','吗你是学生']]],
['的 = czyj, 吗 = pytanie: 我的妈妈.',[['To moja mama.','这是我的妈妈','这是妈妈我的','我的这妈妈是'],['Czy on jest twoim przyjacielem?','他是你的朋友吗','他吗是你朋友的','你的他是吗朋友'],['Mam starszą siostrę.','我有姐姐','我是姐姐','我姐姐有']]],
['想 / 要 + czasownik; 多少钱 = ile kosztuje.',[['Chcę pić herbatę.','我想喝茶','我喝想茶','我茶想喝'],['Ile to kosztuje?','这个多少钱','多少这个钱','钱这个多少'],['Nie jem jabłek.','我不吃苹果','我吃不苹果','不我苹果吃']]],
['Czas stoi przed czasownikiem: 我明天去.',[['Jutro idę.','我明天去','我去明天','去我明天'],['Dzisiaj jest niedziela.','今天是星期天','星期天是今天的吗','今天星期是天'],['Teraz jest trzecia.','现在三点','三现在点','点现在三']]],
['在 + miejsce + czasownik; 怎么 = jak.',[['Jestem w domu.','我在家','我家在','在我家'],['Gdzie on jest?','他在哪儿','哪儿他在','他哪儿在的'],['Jadę samochodem do sklepu.','我开车去商店','我去商店开车了吗','商店我开车去']]],
['正在 = właśnie; 会 = umiem.',[['Właśnie czytam.','我正在读书','我读书正在','正在我书读'],['Umiem mówić po chińsku.','我会说汉语','我说会汉语','汉语我说会'],['On umie pisać znaki.','他会写汉字','他写会汉字','汉字会他写']]],
['了 = stało się; 很 przed przymiotnikiem.',[['Zjadłem.','我吃了','我了吃','了我吃'],['Pogoda jest bardzo dobra.','天气很好','天气是很好的吗','很天气好'],['Pada deszcz.','下雨了','雨下了吗','了下雨']]]];
const P=[[3,26,32,48,59,68,86,87,92,107,114,123,124,130,142,143,146,147,148,150,152,153,154,155,156,170,200,201,202,203,204,205,221,222,231,235,248,28,238,1,91,171,14,45,120,121,218,241,272,165],
[8,9,16,17,19,21,34,47,50,51,61,65,71,72,77,84,90,105,116,117,125,126,127,151,157,159,164,174,192,193,216,224,268,274,300,23,255,89,158,15,252,239,261,73,82,40,278,25,88,46],
[2,5,6,7,49,55,56,76,85,93,94,95,111,112,113,128,129,149,160,162,168,172,173,178,184,185,186,198,199,207,215,217,230,236,243,244,245,254,258,269,273,275,291,297,232,31,33,80,163,270],
[11,20,22,29,39,52,54,66,83,97,98,104,110,132,133,134,136,137,139,140,167,175,208,212,213,226,227,251,267,279,280,281,282,283,289,81,106,257,294,62,271,135,138,141,131,284,161,41,100,256],
[10,18,24,27,35,36,37,38,42,43,58,63,69,70,99,103,176,177,179,188,189,190,195,196,197,209,210,214,219,220,225,228,229,247,249,250,253,290,292,293,296,299,240,233,288,237,58,57,295,298]];
const used=new Set();
const piles=P.map(a=>a.filter(n=>!used.has(n)&&used.add(n)));
let rest=[];for(let n=1;n<=300;n++)if(!used.has(n))rest.push(n);
piles.forEach(p=>{while(p.length<50)p.push(rest.shift())});piles.push(rest);
const W=n=>({n,h:VOCAB[n-1][0],p:VOCAB[n-1][1].normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC'),m:VOCAB[n-1][2]});
const KEY='katorga_speedrun_2026';
let S={xp:0,done:{}};try{S=JSON.parse(localStorage.getItem(KEY))||S}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Warsaw'}).format(new Date());
const open=i=>{const t=today();if(t>(S.seen||'')){S.seen=t;save()}return t===DAYS[i]&&t===S.seen};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const css=document.createElement('style');css.textContent=`#sr{position:fixed;inset:0;z-index:99999;overflow:auto;background:radial-gradient(circle at 50% 0,#6d0f1c,#14060a 65%);color:#fff;padding:calc(16px + env(safe-area-inset-top)) 16px 60px;font:17px/1.5 system-ui}#sr>div{max-width:520px;margin:auto}#sr .c{background:rgba(255,255,255,.09);border:1px solid #e8b84a88;border-radius:22px;padding:16px;margin:10px 0;backdrop-filter:blur(18px)}#sr button{width:100%;padding:13px;margin:5px 0;border-radius:15px;border:1px solid #e8b84a;background:linear-gradient(90deg,#b3121f,#7a0b16);color:#ffe7ae;font-size:17px}#sr button:disabled{opacity:.4}#sr h2{color:#ffd978;text-align:center}#sr .big{font-size:56px;text-align:center}#sr .dr{display:block;font-size:64px;text-align:center;animation:fly 3s ease-in-out infinite}@keyframes fly{50%{transform:translateY(-12px) rotate(6deg)}}#srb{position:fixed;right:12px;bottom:92px;z-index:9999;padding:12px 16px;border-radius:99px;border:2px solid #ffd978;background:#b3121f;color:#fff;font-weight:800}
#sr h2{font-family:'Noto Serif SC',Georgia,serif}#sr h2::before,#sr h2::after{content:' ❖ ';font-size:.7em}
#sr .c{box-shadow:inset 0 1px 0 #fff5,0 10px 30px #0008;background:linear-gradient(135deg,#ffffff24,#ffffff08);-webkit-backdrop-filter:blur(18px)}
#sr .dr{width:100%;height:90px;animation:none}@keyframes wave{50%{transform:translateY(13px)}}
#sr .cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;margin-top:8px}#sr .cal span{padding:4px;border-radius:9px}#sr .cal .ev{border:1px solid #e8b84a66}#sr .cal .now{background:#d3202f;animation:glow 1.5s infinite}#sr .cal .ok{background:#e8b84a;color:#300}
@keyframes glow{50%{box-shadow:0 0 14px #ffd978}}#sr .m small{display:block;font-size:13px;opacity:.75}
#sr .bar{height:10px;border-radius:9px;background:#0006;margin-top:8px}#sr .bar u{display:block;height:100%;border-radius:9px;background:#e8b84a}
#sr .ach{opacity:.3}#sr .ach.on{opacity:1;color:#ffd978;animation:pop .7s}@keyframes pop{0%{transform:scale(.6)}70%{transform:scale(1.08)}}
#sr .tiles{display:flex;flex-wrap:wrap;gap:6px}#sr .tiles button{width:auto;font-size:28px;flex:1}
#sr input,#sr textarea{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid #e8b84a;background:#0008;color:#fff;font:16px system-ui}
#sr .seal{text-align:center;border:3px double #e8b84a}
#sr em{position:fixed;bottom:-30px;color:#ffd978;font-weight:800;animation:up 2.5s ease-out forwards;pointer-events:none}@keyframes up{to{transform:translateY(-90vh);opacity:0}}`;document.head.append(css);
let box;
const view=h=>{box.innerHTML='<div>'+h+'<button id="x">Zamknij</button></div>';box.querySelector('#x').onclick=()=>{box.remove();box=null};box.scrollTop=0};
const btns=(list,fn)=>box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>fn(list[+b.dataset.a],b));
function menu(){
 view(dragon+'<h2>Imperialny Speedrun HSK 1</h2><div class="c">XP: <b>'+S.xp+'</b> · ukończone: '+Object.keys(S.done).length+'/7'+(S.done[6]?'<br>👑 Ranga: Cesarski Smok':'')+'<div class="bar"><u style="width:'+Object.keys(S.done).length/7*100+'%"></u></div></div>'+calendar()+DAYS.map((d,i)=>'<button class="m" data-a="'+i+'" '+(open(i)&&!S.done[i]?'':'disabled')+'>'+(S.done[i]?'✅':open(i)?'⚔️':'🔒')+' '+d.slice(8)+'.12 · '+NAMES[i]+'<small>'+(S.done[i]?'Wynik '+S.done[i].ok+'/'+S.done[i].n:'słówka · gramatyka · test · XP')+'</small></button>').join('')+'<div class="c"><b>🏛️ Gablota artefaktów</b>'+ART.map((a,i)=>'<div class="ach '+(S.done[i]?'on':'')+'">'+a+'</div>').join('')+'</div>'+(S.done[6]?'<div class="c seal"><h2>Certyfikat</h2>Chińska Katorga · HSK 1<br>25–31.12.2026<br>'+S.xp+' XP · '+Object.keys(S.done).length+'/7 dni<br><b>Cesarski Smok</b></div>':'')+'<div class="c"><b>Osiągnięcia</b>'+ACH.map((a,i)=>'<div class="ach r'+i+' '+(a[2]()?'on':'')+'">'+a[0]+' '+a[1]+'</div>').join('')+'</div>');
 btns([0,1,2,3,4,5,6],start);
}
// pytania: każda błędna wraca na koniec kolejki (chyba że to egzamin)
function quiz(title,qs,exam,end){
 const day=cur;
 let i=0,ok=0;const total=qs.length;
 const next=()=>{if(!open(day))return menu();if(i>=qs.length)return end(ok,total);const q=qs[i],o=mix(q.o);
  view('<h2>'+title+'</h2><div class="c">'+(i+1)+'/'+qs.length+'<div class="big" style="font-size:'+(q.q.length>6?24:52)+'px">'+q.q+'</div></div>'+o.map((t,k)=>'<button data-a="'+k+'">'+t+'</button>').join(''));
  btns(o,(t,b)=>{const good=t===q.a;if(good)ok++;else if(!exam)qs.push(q);box.querySelectorAll('[data-a]').forEach(x=>{x.disabled=true});b.disabled=false;b.textContent=(good?'✅ ':'❌ ')+t+(good?'':' → '+q.a);i++;setTimeout(()=>box&&next(),good?500:2200)})};
 next();
}
const vq=(ids,all)=>mix(ids).map(n=>{const w=W(n),o=new Set([w.m]);while(o.size<4)o.add(W(all[Math.random()*all.length|0]).m);return{q:w.h+'<br><small>'+w.p+'</small>',a:w.m,o:[...o]}});
let cur=0;
const ALL=Array.from({length:300},(_,i)=>i+1);
function cards(ids,end){let i=0;const next=()=>{if(i>=ids.length)return end();const w=W(ids[i]);view('<h2>Nowe słówka</h2><div class="c" style="text-align:center">nr '+w.n+' · '+(i+1)+'/'+ids.length+'<div class="big">'+w.h+'</div>'+w.p+'<br><b>'+w.m+'</b></div><button id="say">🔊 Wymowa</button><button data-a="0">Dalej ➜</button>');box.querySelector('#say').onclick=()=>{try{const u=new SpeechSynthesisUtterance(w.h);u.lang='zh-CN';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};btns([0],()=>{i++;next()})};next()}
function build(list,end){let i=0;const next=()=>{if(!open(cur))return menu();if(i>=list.length)return end();const[pl,zh]=list[i],t=mix([...zh].map((c,k)=>({c,k})));let got=[];
 const draw=msg=>{view('<h2>Ułóż po chińsku</h2><div class="c" style="text-align:center">'+pl+'<div class="big">'+(got.map(k=>zh[k]).join('')||'…')+'</div>'+(msg||'')+'</div><div class="tiles">'+t.map((x,k)=>'<button data-a="'+k+'" '+(got.includes(x.k)?'disabled':'')+'>'+x.c+'</button>').join('')+'</div><button id="cl">↺ Od nowa</button>');
  box.querySelector('#cl').onclick=()=>{got=[];draw()};
  btns(t,x=>{got.push(x.k);if(got.length<t.length)return draw();if(got.map(k=>zh[k]).join('')===zh){i++;next()}else{got=[];draw('❌ Spróbuj jeszcze raz')}})};
 draw()};next()}
const ACH=[['🏮','Pierwszy krok',()=>S.done[0]],['📜','Trzy misje',()=>Object.keys(S.done).length>=3],['💯','Bezbłędny test',()=>Object.values(S.done).some(x=>x.ok===x.n)],['⚔️','1000 XP',()=>S.xp>=1000],['👑','Cesarski Smok',()=>S.done[6]]];
const dragon='<svg class="dr" viewBox="0 0 320 90">'+Array.from({length:14},(_,i)=>'<circle cx="'+(30+i*19)+'" cy="45" r="'+(17-i)+'" fill="'+(i%2?'#e8b84a':'#d3202f')+'" style="animation:wave 1.6s '+(-i*.12)+'s ease-in-out infinite"/>').join('')+'<g style="animation:wave 1.6s ease-in-out infinite"><path d="M24 30L10 8L34 28M38 30L44 6L44 34" stroke="#ffd978" stroke-width="4" fill="none"/><circle cx="24" cy="40" r="4" fill="#fff"/><path d="M14 52Q-2 58 6 72" stroke="#ffd978" stroke-width="3" fill="none"/></g></svg>';
const calendar=()=>'<div class="c"><b>📅 Grudzień 2026</b><div class="cal">'+['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(x=>'<i>'+x+'</i>').join('')+'<span></span>'+Array.from({length:31},(_,k)=>{const d=k-24;return'<span class="'+(d>=0?(S.done[d]?'ok':open(d)?'now':'ev'):'')+'">'+(S.done[d]?'✓':k+1)+'</span>'}).join('')+'</div></div>';
const ART=['🔥 Iskra Początku','📜 Zwój Rodu','🍚 Misa Jadeitu','⏳ Klepsydra Nefrytu','🧭 Kompas Smoka','⚔️ Ostrze Mowy','👑 Korona Cesarza'];
// wpisywanie pinyin z pamięci, błędne wracają
function type(ids,end){const l=[...ids];let i=0;const clean=x=>x.toLowerCase().replace(/ü/g,'v').replace(/[^a-z]/g,'');
 const next=msg=>{if(!open(cur))return menu();if(i>=l.length)return end();const w=W(l[i]);view('<h2>Wpisz pinyin</h2><div class="c" style="text-align:center"><div class="big">'+w.h+'</div>'+w.m+'<br><small>bez tonów, ü = v</small><br>'+(msg||'')+'</div><input id="in" autocomplete="off" autocapitalize="off"><button id="go">Sprawdź</button>');
  box.querySelector('#go').onclick=()=>{const good=w.p.split('/').some(p=>clean(p)===clean(box.querySelector('#in').value||''));if(!good)l.push(l[i]);i++;next(good?'✅ Dobrze':'❌ '+w.h+' = '+w.p)}};next()}
function start(d){
 if(!open(d)||S.done[d])return menu();cur=d;
 const mine=d?piles[d-1===5?5:d-1]:[],prev=piles.slice(0,Math.max(0,d-1)).flat();
 const gr=GR[d],gq=gr[1].map(x=>({q:x[0],a:x[1],o:x.slice(1)}));
 const finish=(ok,n)=>{if(!open(d))return menu();if(d&&ok/n<.8){view('<h2>Jeszcze nie!</h2><div class="c">Wynik '+ok+'/'+n+'. Potrzeba 80%.</div><button data-a="0">Powtórz test</button>');return btns([0],test)}
  const xp=100+ok*5,mon=S.done[d]?0:xp+200;S.xp+=xp;S.done[d]={ok,n};save();view('<span class="dr">'+(d===6?'🎆👑🐉':'🏮')+'</span><h2>'+(d===6?'Cesarski Smok! Speedrun ukończony':'Misja wykonana')+'</h2><div class="c">Wynik '+ok+'/'+n+' · +'+xp+' XP · +'+mon+' monet · razem '+S.xp+' XP</div><button data-a="0">Kalendarz</button>');btns([0],menu);for(let k=0;k<24;k++){const p=document.createElement('em');p.textContent=k%3?'✨':'+XP';p.style.cssText='left:'+Math.random()*95+'%;animation-delay:'+Math.random()+'s';box.append(p)}};
 const test=()=>{view('<div class="c seal"><div class="big">考</div><h2>'+(d===6?'Egzamin cesarski':d?'Próba dnia':'Diagnostyka')+'</h2>'+(d?'Zdajesz od 80%. Bez podpowiedzi.':'Sprawdź, co już umiesz.')+'</div><button data-a="0">Rozpocznij</button>');btns([0],exam)};
 const exam=()=>quiz(d===6?'Egzamin końcowy':d?'Test':'Diagnostyka',d===6?[...vq(mix(ALL).slice(0,40),ALL),...mix(GR.flatMap(g=>g[1])).slice(0,8).map(x=>({q:x[0],a:x[1],o:x.slice(1)}))]:[...vq(mix(d?mine:ALL).slice(0,20),ALL),...(d?gq.map(q=>({...q})):[])],true,finish);
 const grammar=()=>{view('<h2>Gramatyka</h2><div class="c">'+gr[0]+'</div><button data-a="0">Ćwiczenia tłumaczeniowe</button>');btns([0],()=>quiz('Przetłumacz',[...gq],false,()=>build(gr[1].slice(0,2),()=>type(mix(d?mine:ALL).slice(0,5),test))))};
 const learn=()=>d?cards(mine,()=>quiz('Utrwal słówka',vq(mine,ALL),false,grammar)):grammar();
 prev.length?quiz('Powtórka',vq(mix(prev).slice(0,10),ALL),false,learn):learn();
}
const b=document.createElement('button');b.id='srb';b.textContent='🐉 Speedrun';b.onclick=()=>{if(box)return;box=document.createElement('div');box.id='sr';document.body.append(box);menu()};
if(today()>=DAYS[0])document.body.append(b);
})();
