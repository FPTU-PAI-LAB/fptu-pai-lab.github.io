const papers=[
 {year:2024,topic:'Grasp detection',title:'Collision-Free Grasp Detection From Color and Depth Images',authors:'Dinh-Cuong Hoang, Anh-Nhat Nguyen, Chi-Minh Nguyen, An-Binh Phi, Quang-Tri Duong, Khanh-Duong Tran, Viet-Anh Trinh, Van-Duc Tran, Hai-Nam Pham, Phuc-Quan Ngo, Duy-Quang Vu, Thu-Uyen Nguyen, Van-Duc Vu, Duc-Thanh Tran, Van-Thiep Nguyen',venue:'IEEE Transactions on Artificial Intelligence',doi:'10.1109/TAI.2024.3420848'},
 {year:2024,topic:'Pose estimation',title:'Graspability-Aware Object Pose Estimation in Cluttered Scenes',authors:'Dinh-Cuong Hoang, Anh-Nhat Nguyen, Van-Duc Vu, Thu-Uyen Nguyen, Duy-Quang Vu, Phuc-Quan Ngo, Ngoc-Anh Hoang, Khanh-Toan Phan, Duc-Thanh Tran, Van-Thiep Nguyen, Quang-Tri Duong, Ngoc-Trung Ho, Cong-Trinh Tran, Van-Hiep Duong, Anh-Truong Mai',venue:'IEEE Robotics and Automation Letters',doi:'10.1109/LRA.2024.3364451'},
 {year:2021,topic:'Robotic perception',title:'Vision-based Perception for Autonomous Robotic Manipulation',authors:'Dinh-Cuong Hoang',venue:'Örebro University',pdf:'https://oru.diva-portal.org/smash/get/diva2%3A1605796/FULLTEXT01.pdf'}
]
const byId=id=>document.getElementById(id)
const filters=['year','author','topic']
function values(p,k){return k==='author'?p.authors.split(', '):[String(p[k])]}
function render(){
 const list=byId('papers')
 list.replaceChildren()
 for(const p of papers.filter(p=>filters.every(k=>!byId(k).value||values(p,k).includes(byId(k).value)))){
  const row=document.createElement('article')
  row.className='paper'
  const key='Hoang'+p.year+p.topic.split(' ')[0]
  const bib='@'+(p.doi?'article':'phdthesis')+'{'+key+',\n  title = {{'+p.title+'}},\n  author = {'+p.authors.replaceAll(', ',' and ')+'},\n  year = {'+p.year+'},\n  '+(p.doi?'journal':'school')+' = {'+p.venue+'},\n  '+(p.doi?'doi':'url')+' = {'+(p.doi||p.pdf)+'}\n}'
  row.innerHTML='<b>'+p.year+'</b><div>'+p.title+'<p>'+p.venue+'</p><details><summary>Authors ('+values(p,'author').length+')</summary><p>'+p.authors+'</p></details> '+(p.doi?'<a href="https://doi.org/'+p.doi+'">DOI ↗</a> ':'')+(p.pdf?'<a href="'+p.pdf+'">PDF ↗</a> ':'')+'<a download="'+key+'.bib" href="data:text/plain;charset=utf-8,'+encodeURIComponent(bib)+'">BibTeX ↓</a></div>'
  list.append(row)
 }
 if(!list.children.length)list.textContent='No matches. Try another year, author or topic.'
}
for(const k of filters){
 const select=byId(k)
 select.add(new Option('All '+k+'s',''))
 const options=[...new Set(papers.flatMap(p=>values(p,k)))].sort()
 if(k==='year')options.reverse()
 options.forEach(v=>select.add(new Option(v,v)))
 select.onchange=render
}
render()
const menu=byId('menu'),nav=byId('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
const crop=document.querySelector('.crop')
const captions=['Learning to handle trays','Mapping hand movements','Recording a demonstration']
let slide=0
function move(step){
 slide=(slide+step+3)%3
 crop.style.setProperty('--slide',slide)
 document.querySelector('figcaption a').textContent=captions[slide]+' ↗'
 crop.firstChild.alt=captions[slide]
}
byId('prev').onclick=()=>move(-1)
byId('next').onclick=()=>move(1)
const viewer=byId('viewer')
for(const link of document.querySelectorAll('.figures a'))link.onclick=e=>{
 e.preventDefault()
 viewer.querySelector('img').src=link.firstChild.src
 viewer.querySelector('img').alt=link.firstChild.alt
 viewer.showModal()
}
viewer.onclick=e=>{if(e.target.tagName!=='IMG')viewer.close()}
