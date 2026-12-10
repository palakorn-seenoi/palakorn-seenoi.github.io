{
const root=document.documentElement,tg=document.getElementById('tg'),tgl=document.getElementById('tgl');
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
const label=()=>{const d=isDark();tgl.textContent=d?'Light':'Dark';tg.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')};
tg.addEventListener('click',()=>{const n=isDark()?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}label()});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',label);
label();
const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
const ext=()=>document.querySelectorAll('a[href^="http"]').forEach(a=>{if(a.host!==location.host||a.pathname.split('/')[1]!==''&&!a.pathname.endsWith('.html')){a.target='_blank';a.rel='noopener'}});
document.addEventListener('DOMContentLoaded',ext);
}
