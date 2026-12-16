const drawer=document.getElementById('drawer'),overlay=document.getElementById('overlay'),menuBtn=document.getElementById('menuBtn');
function setMenu(open){drawer.classList.toggle('open',open);overlay.classList.toggle('open',open);drawer.setAttribute('aria-hidden',String(!open));menuBtn.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':''}
menuBtn.addEventListener('click',()=>setMenu(true));
document.getElementById('closeBtn').addEventListener('click',()=>setMenu(false));
overlay.addEventListener('click',()=>setMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
document.getElementById('year').textContent=new Date().getFullYear();
// Entry animation, then reveal page
requestAnimationFrame(()=>setTimeout(()=>{document.body.classList.remove('is-loading');document.body.classList.add('loaded')},950));
// Smooth internal page transition
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{const href=a.getAttribute('href');if(!href||href===location.pathname.split('/').pop())return;e.preventDefault();setMenu(false);document.body.classList.add('leaving');setTimeout(()=>location.href=href,620)}));
