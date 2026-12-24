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
const photo=document.getElementById('photo')
const preview=document.getElementById('photoPreview')
const clearPhoto=document.getElementById('clearPhoto')
const photoStatus=document.getElementById('photoStatus')
const submitProfile=document.getElementById('sendProfile')
const attachHelp=document.getElementById('attachHelp')
const savePortrait=document.getElementById('savePortrait')
let photoAction='keep', png=null, revision=0
function portrait(parent,name,src){
 const holder=add(parent,'div','')
 holder.className='avatar'
 const fallback=()=>{
  holder.textContent=name.split(',')[0].trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase()
 }
 if(!src){fallback();return}
 const img=add(holder,'img','')
 img.alt=name
 img.onerror=fallback
 img.src=src
}
function resetPhoto(member){
 revision++
 photo.value=''
 photo.setCustomValidity('')
 photoAction='keep'
 resetPreview()
 submitProfile.disabled=false
 preview.replaceChildren()
 photoStatus.textContent=''
 clearPhoto.hidden=!member?.photo
 if(member?.photo)portrait(preview,member.name,member.photo)
}
clearPhoto.onclick=()=>{
 resetPhoto()
 photoAction='remove'
 photoStatus.textContent='No photo will appear on your profile.'
}
function resetPreview(){
 png=null
 attachHelp.hidden=true
 savePortrait.removeAttribute('href')
 submitProfile.textContent='Continue to GitHub ↗'
}
photo.onchange=async()=>{
 const file=photo.files[0]
 if(!file)return
 resetPreview()
 const current=++revision
 submitProfile.disabled=true
 clearPhoto.hidden=false
 preview.replaceChildren()
 photo.setCustomValidity('')
 photoStatus.textContent='Preparing preview…'
 try{
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>5*1024*1024)
   throw Error('Choose a JPG, PNG or WebP file up to 5 MB.')
  const image=await createImageBitmap(file).catch(()=>null)
  if(!image)throw Error('Cannot read this photo. Choose another file.')
  const canvas=document.createElement('canvas')
  const size=Math.min(image.width,image.height,512)
  canvas.width=canvas.height=size
  const side=Math.min(image.width,image.height)
  canvas.getContext('2d').drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,size,size)
  image.close()
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  if(!blob)throw Error('Cannot prepare this photo.')
  if(current!==revision)return
  png=blob
  photoAction='replace'
  savePortrait.href=canvas.toDataURL()
  portrait(preview,'Preview',savePortrait.href)
  photoStatus.textContent='Preview only. Attach the photo on GitHub to submit it.'
  submitProfile.textContent='Copy photo & open GitHub to attach it ↗'
  attachHelp.hidden=false
 }catch(error){
  if(current!==revision)return
  photo.setCustomValidity(error.message)
  photoStatus.textContent=error.message
 }finally{
  if(current===revision)submitProfile.disabled=false
 }
}
function start(members){
 const tabs=document.querySelector('#tabs')
 function show(group){
  for(const tab of tabs.children)tab.setAttribute('aria-pressed',tab.textContent===group)
  profiles.classList.toggle('leaders',group==='Lab Leaders')
  profiles.replaceChildren()
  for(const m of members.filter(person=>person.group===group)){
   const card=add(profiles,'article','')
   portrait(card,m.name,m.photo)
   const item=add(card,'div','')
   add(item,'h3',m.name)
   add(item,'strong',m.role)
   add(item,'p',m.bio)
   const links=add(item,'div','')
   links.className='profile-links'
   for(const key of ['website','scholar']){
    if(!m[key]?.startsWith('https://'))continue
    let label=key==='scholar'?'Google Scholar':'Website'
    if(m[key].startsWith('https://www.researchgate.net/profile/'))label='ResearchGate'
    if(m[key].startsWith('https://liu.se/en/employee/'))label='University profile'
    add(links,'a',label+' ↗').href=m[key]
   }
   add(links,'a','Update profile').href='#update/'+m.id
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
  resetPhoto(member)
  choose.value=member?.id||''
  for(const key of fields)form.elements[key].value=member?.[key]||(key==='group'?groups[2]:'')
  if(!dialog.open)dialog.showModal()
 }
 choose.onchange=()=>{location.hash=choose.value?'update/'+choose.value:'update'}
 window.addEventListener('hashchange',route)
 document.querySelector('#close').onclick=()=>dialog.close()
 dialog.onclose=()=>{if(location.hash.startsWith('#update'))location.hash='people'}
 form.onsubmit=async e=>{
  e.preventDefault()
  if(submitProfile.disabled)return
  const data={id:choose.value,photoAction}
  for(const key of fields){
   const field=form.elements[key]
   data[key]=field.value.trim()
   if(field.required&&!data[key]){field.value='';field.reportValidity();return}
  }
  const url=new URL('https://github.com/FPTU-PAI-LAB/fptu-pai-lab.github.io/issues/new')
  url.searchParams.set('title','Profile request · '+data.name)
  url.searchParams.set('body','Public profile for review\n\n```json\n'+JSON.stringify(data)+'\n```')
  if(photoAction==='replace'){
   const current=revision
   let hint='Photo missing: drag your photo here, wait for the upload and check Preview. Replace this instruction with the photo.'
   try{
    await navigator.clipboard.write([new ClipboardItem({'image/png':png})])
    hint='Photo missing: replace this instruction with your photo (Ctrl+V or Cmd+V, or drag in a file). Check Preview before submitting.'
   }catch{/* The GitHub file picker works without clipboard permission. */}
   if(current!==revision||!dialog.open)return
   url.searchParams.set('body',url.searchParams.get('body')+'\n\n'+hint+'\n')
  }
  location.assign(url)
 }
 route()
}
fetch('members.json',{cache:'no-cache'}).then(r=>r.json()).then(start).catch(()=>{
 profiles.textContent='Profiles unavailable. Please open the site via HTTP and refresh.'
})
