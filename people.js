const groups=['Lab Leaders','Researchers','Current Students','Alumni']
const form=document.querySelector('form'), dialog=document.querySelector('#member')
const choose=document.querySelector('#choose'), profiles=document.querySelector('#profiles')
const fields=['group','name','role','bio','website','scholar']
function add(parent,tag,value){
 const element=document.createElement(tag)
 element.textContent=value
 parent.append(element)
 return element
}
function start(members){
 const tabs=document.querySelector('#tabs')
 function show(group){
  for(const tab of tabs.children)tab.setAttribute('aria-pressed',tab.textContent===group)
  profiles.replaceChildren()
  for(const m of members.filter(person=>person.group===group)){
   const item=add(profiles,'article','')
   add(item,'h3',m.name)
   add(item,'strong',m.role)
   add(item,'p',m.bio)
   for(const key of ['website','scholar']){
    if(m[key]?.startsWith('https://'))add(item,'a',key==='website'?'Website ↗':'Google Scholar ↗').href=m[key]
   }
   add(item,'a','Update profile').href='#update/'+m.id
  }
  if(!profiles.children.length)add(profiles,'p','No profiles published yet.')
 }
 for(const group of groups){
  add(tabs,'button',group).onclick=()=>show(group)
  form.elements.group.add(new Option(group,group))
 }
 show(groups[0])
 for(const m of members)choose.add(new Option(m.name,m.id))
 function route(){
  const [,id]=location.hash.split('/')
  if(location.hash.split('/')[0]!=='#update'){dialog.close();return}
  const member=members.find(m=>m.id===id)
  choose.value=member?.id||''
  for(const key of fields)form.elements[key].value=member?.[key]||(key==='group'?groups[2]:'')
  if(!dialog.open)dialog.showModal()
 }
 choose.onchange=()=>{location.hash=choose.value?'update/'+choose.value:'update'}
 window.addEventListener('hashchange',route)
 document.querySelector('#close').onclick=()=>dialog.close()
 dialog.onclose=()=>{if(location.hash.startsWith('#update'))location.hash='people'}
 form.onsubmit=e=>{
  e.preventDefault()
  const data={id:choose.value}
  for(const key of fields){
   const field=form.elements[key]
   data[key]=field.value.trim()
   if(field.required&&!data[key]){field.value='';field.reportValidity();return}
  }
  const url=new URL('https://github.com/FPTU-PAI-LAB/fptu-pai-lab.github.io/issues/new')
  url.searchParams.set('title','Profile request · '+data.name)
  url.searchParams.set('body','Public profile for review\n\n```json\n'+JSON.stringify(data)+'\n```')
  location.assign(url)
 }
 route()
}
fetch('members.json').then(r=>r.json()).then(start).catch(()=>{
 profiles.textContent='Profiles unavailable. Please open the site via HTTP and refresh.'
})
