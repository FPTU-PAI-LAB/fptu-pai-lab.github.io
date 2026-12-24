const groups=['Lab Leaders','Students']
const profiles=document.querySelector('#profiles')
function add(parent,tag,value){
 const element=document.createElement(tag)
 element.textContent=value
 parent.append(element)
 return element
}
function portrait(parent,name,src){
 const holder=add(parent,'div','')
 holder.className='avatar'
 const fallback=()=>{
  holder.textContent=name.split(',')[0].trim().split(/\s+/).slice(-2).map(word=>word[0]).join('').toUpperCase()
 }
 if(!src){fallback();return}
 const img=add(holder,'img','')
 img.alt=name
 img.onerror=()=>{
  if(parent.closest('.students'))parent.remove()
  else fallback()
 }
 img.src=src
}
function start(directory){
 const members=directory.filter(m=>m.group!=='Students'||m.photo?.trim())
 const tabs=document.querySelector('#tabs')
 function show(group){
  for(const tab of tabs.children)tab.setAttribute('aria-pressed',tab.textContent===group)
  profiles.classList.toggle('leaders',group==='Lab Leaders')
  const students=group==='Students'
  profiles.classList.toggle('students',students)
  profiles.replaceChildren()
  if(students&&members.some(m=>m.group===group)){
   add(profiles,'p','Our students study Artificial Intelligence at FPT University. At PAI Lab, they explore how robots can use vision to understand their surroundings and interact with physical objects.').className='student-intro'
  }
  for(const m of members.filter(person=>person.group===group)){
   const card=add(profiles,'article','')
   portrait(card,m.name,m.photo)
   const item=add(card,'div','')
   add(item,'h3',m.name)
   add(item,'strong',m.role)
   if(m.bio)add(item,'p',m.bio)
   if(!m.website&&!m.scholar)continue
   const links=add(item,'div','')
   links.className='profile-links'
   for(const key of ['website','scholar']){
    if(!m[key]?.startsWith('https://'))continue
    let label=key==='scholar'?'Google Scholar':'Website'
    if(m[key].startsWith('https://www.researchgate.net/profile/'))label='ResearchGate'
    if(m[key].startsWith('https://liu.se/en/employee/'))label='University profile'
    add(links,'a',label+' ↗').href=m[key]
   }
  }
  if(!profiles.children.length)add(profiles,'p','No profiles published yet.')
 }
 for(const group of groups){
  add(tabs,'button',group).onclick=()=>show(group)
 }
 show(groups[0])
}
fetch('members.json',{cache:'no-cache'}).then(r=>r.json()).then(start).catch(()=>{
 profiles.textContent='Profiles unavailable. Please open the site via HTTP and refresh.'
})
