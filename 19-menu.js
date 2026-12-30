(()=>{const app=document.getElementById('app');if(!app)return;
const st=document.createElement('style');st.textContent='#mnb{display:block;margin:6px 10px 6px auto;padding:9px 16px;border-radius:99px;border:1px solid #fff5;background:#14102acc;color:#fff;font:800 14px system-ui;cursor:pointer}#mn{display:none;max-width:468px;margin:0 auto 8px;padding:6px 0;border-radius:20px;border:1px solid #fff3;background:#14102af2}#mn.on{display:block}#mn>#lfs{margin:8px auto}#mn>#nyb,#mn>#zd{width:calc(100% - 20px)}body.ep #mnb,body.ep #mn{display:none}';document.head.append(st);
const b=document.createElement('button');b.id='mnb';b.type='button';const m=document.createElement('div');m.id='mn';
const show=on=>{m.classList.toggle('on',on);b.textContent=on?'✕ Zamknij':'☰ Menu';b.setAttribute('aria-expanded',String(on))};show(false);
b.onclick=()=>show(!m.classList.contains('on'));app.before(b,m);
['nyb','zd','k4','lfs'].forEach(id=>{const e=document.getElementById(id);if(e)m.append(e)});
m.addEventListener('click',e=>{if(e.target.closest('button'))show(false)})})();
