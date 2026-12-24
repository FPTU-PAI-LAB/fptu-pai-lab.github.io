const fs=require('node:fs')
const {randomUUID}=require('node:crypto')
const members=JSON.parse(fs.readFileSync('members.json','utf8'))
const data=JSON.parse(process.env.PROFILE)
const person={}
for(const [key,max] of Object.entries({name:70,role:100,bio:350,website:180,scholar:180})){
 if(typeof data[key]!=='string'||data[key].length>max)throw Error(key)
 const value=data[key].trim()
 if(['website','scholar'].includes(key)){
  if(value && (!value.startsWith('https://')||new URL(value).protocol!=='https:'))throw Error(key)
 }else if(!value)throw Error(key)
 person[key]=value
}
if(!['Lab Leaders','Researchers','Current Students','Alumni'].includes(data.group))throw Error('Invalid group')
person.group=data.group
if(data.id===''){
 if(members.some(m=>m.name.toLowerCase()===person.name.toLowerCase()))throw Error('Name already exists. Check for duplicates.')
 members.push({id:randomUUID(),...person})
}else{
 const i=members.findIndex(m=>m.id===data.id)
 if(i<0)throw Error('Unknown profile')
 members[i]={id:data.id,...person}
}
fs.writeFileSync('members.json',JSON.stringify(members,null,2)+'\n')
