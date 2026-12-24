const papers=[
 {"year":2026,"title":"UniGraspNet: Robust 6-DoF Grasp Detection via Maximal Coding Rate Reduction and Differentiable QP Optimization","venue":"IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)","doi":"10.1109/IROS61738.2026.11776972"},
 {"year":2026,"title":"Multi-scale token fusion with Mamba adapters for efficient 3D industrial defect detection","venue":"Array","doi":"10.1016/j.array.2026.100976"},
 {"year":2025,"title":"Self-Supervised Object Pose Estimation With Multi-Task Learning","venue":"IEEE Transactions on Cognitive and Developmental Systems","doi":"10.1109/TCDS.2025.3571813"},
 {"year":2025,"title":"Attention-based hand pose estimation with voting and dual modalities","venue":"Engineering Applications of Artificial Intelligence","doi":"10.1016/j.engappai.2024.109526"},
 {"year":2025,"title":"Image-based anomaly detection in low-light industrial environments with feature enhancement","venue":"Results in Engineering","doi":"10.1016/j.rineng.2025.104309"},
 {"year":2025,"title":"Unsupervised industrial anomaly detection using paired well-lit and low-light images","venue":"Journal of Computational Design and Engineering","doi":"10.1093/jcde/qwaf043"},
 {"year":2025,"title":"Vote-based multimodal fusion for hand-held object pose estimation","venue":"Alexandria Engineering Journal","doi":"10.1016/j.aej.2025.02.017"},
 {"year":2024,"title":"Collision-Free Grasp Detection From Color and Depth Images","venue":"IEEE Transactions on Artificial Intelligence","doi":"10.1109/TAI.2024.3420848"},
 {"year":2024,"title":"Graspability-Aware Object Pose Estimation in Cluttered Scenes","venue":"IEEE Robotics and Automation Letters","doi":"10.1109/LRA.2024.3364451"},
 {"year":2023,"title":"Grasp Configuration Synthesis from 3D Point Clouds with Attention Mechanism","venue":"Journal of Intelligent & Robotic Systems","doi":"10.1007/s10846-023-02007-w"},
 {"year":2022,"title":"Voting and Attention-Based Pose Relation Learning for Object Pose Estimation From 3D Point Clouds","venue":"IEEE Robotics and Automation Letters · IROS 2022","doi":"10.1109/LRA.2022.3189158"},
 {"year":2022,"title":"Context-Aware Grasp Generation in Cluttered Scenes","venue":"IEEE International Conference on Robotics and Automation (ICRA)","doi":"10.1109/ICRA46639.2022.9811371"},
 {"year":2020,"title":"Object-RPE: Dense 3D reconstruction and pose estimation with convolutional neural networks","venue":"Robotics and Autonomous Systems","doi":"10.1016/j.robot.2020.103632"},
 {"year":2020,"title":"Panoptic 3D Mapping and Object Pose Estimation Using Adaptively Weighted Semantic Information","venue":"IEEE Robotics and Automation Letters · ICRA 2020","doi":"10.1109/LRA.2020.2970682"}
]
const byId=id=>document.getElementById(id)
for(const {year,title,venue,doi} of papers){
 const row=document.createElement('article')
 row.className='paper'
 const date=document.createElement('b')
 date.textContent=year
 const info=document.createElement('div')
 const link=document.createElement('a')
 link.textContent=title
 link.href='https://doi.org/'+doi
 link.target='_blank'
 link.rel='noopener'
 const journal=document.createElement('p')
 journal.textContent=venue
 info.append(link,journal)
 row.append(date,info)
 byId('papers').append(row)
}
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
