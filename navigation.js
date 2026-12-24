const menu=document.getElementById('menu'),nav=document.getElementById('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}

// Preserve links shared before the archive pages were split out.
if(document.querySelector('.latest')){
 const redirect=()=>{
  const id=location.hash.slice(1)
  if(id==='videos')location.replace('videos.html')
  if(['news','handpose-denso-2026','unigraspnet-iros-2026','duflow-resfes-2026'].includes(id))
   location.replace('news.html'+location.hash)
 }
 window.addEventListener('hashchange',redirect)
 redirect()
}
