(()=>{const app=document.getElementById('app');if(!app)return;const box=document.createElement('div');box.id='lf';app.before(box);
const sw=document.createElement('button');sw.id='lfs';sw.type='button';box.before(sw);
let hid=false;try{hid=localStorage.getItem('kat_lf_hide')==='1'}catch(_){}
const paint=()=>{box.classList.toggle('h',hid);sw.textContent=hid?'🎧 Pokaż muzykę':'🎧 Ukryj muzykę';sw.setAttribute('aria-pressed',String(!hid))};
sw.onclick=()=>{hid=!hid;try{localStorage.setItem('kat_lf_hide',hid?'1':'0')}catch(_){}paint()};paint();
const K='kat_listenbrainz',get=()=>{try{return localStorage.getItem(K)||''}catch(_){return ''}};
const h=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let form=false,busy=false;
const off=m=>{box.innerHTML=`<div class="t">🎧 ${m}</div><button type="button">⚙️ Ustaw</button>`;box.querySelector('button').onclick=setup;};
function setup(){form=true;box.innerHTML='<div style="flex:1"><input placeholder="Nazwa użytkownika ListenBrainz"><button type="button">💾 Zapisz</button> <button type="button">Anuluj</button></div>';
const u=box.querySelector('input'),[ok,no]=box.querySelectorAll('button');u.value=get();
ok.onclick=()=>{try{localStorage.setItem(K,u.value.trim())}catch(_){}form=false;box.textContent='🎧 Sprawdzam…';load();};
no.onclick=()=>{form=false;load();};}
const covers={};
async function cover(m,n,a,id){const t=box.querySelector('.t');if(!t||box.querySelector('img'))return;
const yt=String((m.additional_info&&m.additional_info.origin_url)||'').match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([\w-]{11})/);
let src=yt?'https://i.ytimg.com/vi/'+yt[1]+'/mqdefault.jpg':covers[a+'|'+n];
if(src===undefined){try{const j=await (await fetch('https://itunes.apple.com/search?media=music&entity=song&limit=1&term='+encodeURIComponent(a+' '+n))).json();src=covers[a+'|'+n]=(j.results[0]&&j.results[0].artworkUrl100)||''}catch(_){src=''}}
if(!t.isConnected||box.querySelector('img'))return;
const i=document.createElement('img');i.alt='';i.style.objectFit='cover';i.onerror=()=>i.remove();if(src&&src.startsWith('https://')){i.src=src;box.prepend(i)}}
async function load(){if(form||busy||document.hidden)return;const u=get();if(!u)return off('Czego słuchasz? Połącz ListenBrainz');busy=true;
try{const base='https://api.listenbrainz.org/1/user/'+encodeURIComponent(u),ask=async x=>{const r=await fetch(base+x,{cache:'no-store'});if(!r.ok)throw r.status;return (await r.json()).payload.listens[0]};
let t=await ask('/playing-now');const now=!!t;if(!t)t=await ask('/listens?count=1');
if(form)return;if(!t)return off('Jeszcze nic nie słuchane');
const m=t.track_metadata,n=m.track_name,a=m.artist_name,id=(m.mbid_mapping&&m.mbid_mapping.caa_release_mbid)||(m.additional_info&&m.additional_info.release_mbid)||'';
box.innerHTML=(/^[0-9a-f-]{36}$/.test(id)?`<img alt="" src="https://coverartarchive.org/release/${id}/front-250" onerror="this.remove()">`:'')+`<div class="t"><small>${now?'▶ Teraz słuchasz':'Ostatnio słuchane'}</small><br>${h(n)}<br><small>${h(a)}</small></div>`+(/[\u4e00-\u9fff]/.test(n+a)?`<a target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent(a+' '+n+' 歌词 pinyin')}">📖 Tekst</a>`:'')+'<button type="button">⚙️</button>';
box.querySelector('button').onclick=setup;cover(m,n,a,id);}catch(e){if(!form)off(e===404?'ListenBrainz: sprawdź nazwę':'Brak połączenia z ListenBrainz')}finally{busy=false}}
load();setInterval(load,20000);document.addEventListener('visibilitychange',load);})();