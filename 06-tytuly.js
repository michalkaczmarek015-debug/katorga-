(()=>{const tab=v=>document.querySelector('.tabs button[data-v="'+v+'"]');
function put(){const cur=document.querySelector('.tabs button.on')?.dataset.v,view=document.querySelector('#app')?.children[2];
if(cur==='panel')tab('me')?.classList.add('on');
if(!view||document.getElementById('seg')||(cur!=='me'&&cur!=='panel'))return;
const d=document.createElement('div');d.id='seg';
for(const [v,t] of [['me','🏆 Profil'],['panel','⚙️ Ustawienia']]){const b=document.createElement('button');b.type='button';b.textContent=t;if(v===cur)b.className='on';b.onclick=()=>tab(v).click();d.append(b)}
view.prepend(d)}
let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(put,30)}).observe(document.getElementById('app'),{childList:true,subtree:true})})();