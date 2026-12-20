// Cross-device progress sync for Dean. Family key lives only in the URL hash.
// Cloud fields use a dean_ prefix so Zoe's ride_ saves cannot collide.
(function(){
 if(typeof test!=='undefined'&&test)return
 if(typeof localStorage==='undefined'||typeof crypto==='undefined'||!crypto.subtle)return
 const root='dean-animal-league-v2', family=root+'.family'
 const endpoint='https://firestore.googleapis.com/v1/projects/zoe-math/databases/(default)/documents/saves/zoe'
 const bytes=new TextEncoder()
 const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('')
 const random=()=>hex(crypto.getRandomValues(new Uint8Array(16)))
 const keyOK=k=>/^[0-9a-f]{32}$/.test(k)
 const read=k=>{try{return localStorage.getItem(k)}catch{return null}}
 function archive(raw){
  if(raw)try{localStorage.setItem(root+'.history.'+Date.now(),raw)}catch{}
 }
 function validSave(raw){
  if(!raw)return false
  try{
   const s=JSON.parse(raw)
   return s&&typeof s==='object'&&Array.isArray(s.medals||[])
  }catch{return false}
 }
 async function cloud(secret){
  const field='dean_'+hex(await crypto.subtle.digest('SHA-256',bytes.encode(secret))).slice(0,32)
  const key=await crypto.subtle.importKey('raw',Uint8Array.from(secret.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['encrypt','decrypt'])
  async function request(url,init={}){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8500)
   try{
    const res=await fetch(url,{cache:'no-store',referrerPolicy:'no-referrer',...init,signal:controller.signal})
    if(!res.ok)throw Error('cloud '+res.status)
    return await res.json()
   }finally{clearTimeout(timer)}
  }
  async function get(){
   const doc=await request(endpoint+'?mask.fieldPaths='+field)
   if(!doc.updateTime)throw Error('missing version')
   const f=doc.fields?.[field]
   if(!f)return {version:doc.updateTime}
   const data=Uint8Array.from(atob(f.stringValue),x=>x.charCodeAt(0))
   const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.slice(12))
   const save=JSON.parse(new TextDecoder().decode(clear))
   if(!keyOK(save.id)||!validSave(save.raw))throw Error('invalid save')
   return {...save,version:doc.updateTime}
  }
  async function put(version,raw,id){
   const iv=crypto.getRandomValues(new Uint8Array(12))
   const enc=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes.encode(JSON.stringify({raw,id})))
   const value=btoa(String.fromCharCode(...iv,...new Uint8Array(enc)))
   const url=new URL(endpoint)
   url.searchParams.set('currentDocument.updateTime',version)
   url.searchParams.set('updateMask.fieldPaths',field)
   url.searchParams.set('mask.fieldPaths',field)
   const doc=await request(url,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{[field]:{stringValue:value}}}),keepalive:true})
   if(!doc.updateTime)throw Error('missing version')
   return doc.updateTime
  }
  async function snapshot(data){
   if(!data){
    const raw=read(root)
    if(!validSave(raw))throw Error('no data')
    const iv=crypto.getRandomValues(new Uint8Array(12))
    const box=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes.encode(raw))
    return btoa(String.fromCharCode(...iv,...new Uint8Array(box))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
   }
   const buf=Uint8Array.from(atob(data.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
   const raw=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},key,buf.slice(12)))
   if(!validSave(raw))throw Error('invalid')
   return raw
  }
  return {get,put,snapshot,field}
 }
 function promptBox(title,desc,options){
  return new Promise(resolve=>{
   const box=document.createElement('dialog')
   box.className='family'
   const h=document.createElement('h2'),p=document.createElement('p')
   h.textContent=title;p.textContent=desc
   box.append(h,p)
   for(const [txt,val] of options){
    const b=document.createElement('button')
    if(!box.querySelector('button'))b.className='gold'
    b.textContent=txt;b.onclick=()=>{box.close();box.remove();resolve(val)}
    box.append(b)
   }
   box.oncancel=e=>e.preventDefault()
   document.body.append(box);box.showModal()
  })
 }
 function summary(raw){
  if(!raw)return ''
  try{
   const s=JSON.parse(raw)
   return (s.medals?.length||0)+' מדליות · '+(s.alone||0)+' הצלחות לבד'
  }catch{return ''}
 }
 const session={status:'נשמר במכשיר',secret:null}
 window.deanFamily=session
 function setStatus(text){
  session.status=text
  const el=document.getElementById('familyStatus')
  if(el)el.textContent=text
 }
 async function boot(){
  const incoming=location.hash.match(/^#family=([0-9a-f]{32})(?:\.[A-Za-z0-9_-]+)?$/)?.[1]
  const portable=incoming&&location.hash.split('.')[1]
  const original=read(root), oldKey=read(family)
  let raw=validSave(original)?original:read(root+'.backup')
  if(!validSave(raw))raw=validSave(original)?original:null
  let secret=incoming||oldKey
  if(!secret){
   session.link=null
   setStatus('ההתקדמות נשמרת במכשיר הזה')
   return
  }
  if(!keyOK(secret))return
  session.secret=secret
  let api,metaKey,meta,remote,version,uploading=false,blocked=false
  try{api=await cloud(secret)}catch{setStatus('נשמר רק כאן');return}
  metaKey=family+'.'+secret
  meta=JSON.parse(read(metaKey)||'{}')
  const validTab=()=>read(family)===secret&&read(metaKey)===JSON.stringify(meta)
  function storeMeta(){try{localStorage.setItem(metaKey,JSON.stringify(meta))}catch{}}
  function conflict(){blocked=true;setStatus('יש שתי שמירות')}
  async function push(){
   if(uploading||blocked||!meta.dirty||!validTab())return
   uploading=true
   try{
    while(meta.dirty&&validTab()){
     setStatus('שומר…')
     const snapshot=read(root)
     if(!validSave(snapshot))throw Error('invalid')
     if(!version){
      const latest=await api.get()
      if(!validTab())return
      if(latest.id&&latest.id!==meta.base&&latest.raw!==snapshot){conflict();return}
      version=latest.version
     }
     const id=random()
     version=await api.put(version,snapshot,id)
     if(!validTab())return
     meta={base:id,dirty:read(root)!==snapshot};storeMeta()
     setStatus('נשמר בענן')
    }
   }catch{version=null;setStatus('נשמר רק כאן')}
   finally{uploading=false}
  }
  session.changed=()=>{
   if(!session.secret)return
   if(!validTab()){conflict();return}
   meta.dirty=true;storeMeta();push()
  }
  session.snapshot=api.snapshot
  session.link=()=>location.origin+location.pathname.replace(/index\.html$/,'')+'#family='+secret
  try{remote=await api.get()}catch{
   if(!portable&&(incoming&&incoming!==oldKey||!raw)){
    setStatus('נשמר רק כאן')
   }
  }
  if(portable&&!remote?.raw){
   try{
    const restored=await api.snapshot(portable)
    remote={raw:restored,offline:true}
   }catch{}
  }
  if(remote){
   version=remote.version
   let useCloud=!!remote.raw
   if(remote.raw&&raw&&remote.raw!==raw){
    if(!remote.offline&&meta.base===remote.id&&oldKey===secret)useCloud=false
    else if(remote.offline||!meta.base||meta.dirty||oldKey!==secret){
     const choice=await promptBox('איזו שמירה לפתוח?','השמירה שתיבחר תעבור לכל המכשירים. כדאי לבקש עזרה ממבוגר.',[['בענן · '+summary(remote.raw),'cloud'],['כאן · '+summary(raw),'local'],['ביטול','cancel']])
     if(choice==='cancel'){location.reload();return}
     useCloud=choice==='cloud'
     archive(useCloud?raw:remote.raw)
    }
   }
   if(useCloud&&remote.raw&&remote.raw!==raw){
    if(raw&&oldKey===secret&&meta.base&&!meta.dirty)archive(raw)
    raw=remote.raw
    try{localStorage.setItem(root,raw)}catch{}
    try{profile={...profile,...JSON.parse(raw)};render()}catch{}
   }
   meta={base:remote.id,dirty:remote.offline||!!raw&&raw!==remote.raw}
  }else if(raw&&!meta.base)meta.dirty=true
  try{localStorage.setItem(family,secret);storeMeta()}catch{}
  if(incoming)history.replaceState(null,'',location.pathname+location.search)
  setStatus(remote?.raw&&!remote.offline?'נשמר בענן':'נשמר רק כאן')
  if(meta.dirty)push()
  window.addEventListener('online',push)
  setInterval(()=>{if(!document.hidden)push()},30000)
 }
 session.start=async()=>{
  let secret=read(family)
  if(!secret){
   secret=random()
   try{localStorage.setItem(family,secret)}catch{}
  }
  session.secret=secret
  location.hash='family='+secret
  await boot()
  return session.link?session.link():location.origin+location.pathname+'#family='+secret
 }
 session.copy=async()=>{
  const url=session.link?session.link():await session.start()
  try{await navigator.clipboard.writeText(url);return url}catch{window.prompt('העתיקו את הקישור',url);return url}
 }
 session.backup=async()=>{
  if(!session.secret)await session.start()
  if(!session.snapshot)return session.copy()
  const url=session.link()+'.'+await session.snapshot()
  try{await navigator.clipboard.writeText(url)}catch{window.prompt('העתיקו את קישור הגיבוי',url)}
  return url
 }
 boot().catch(()=>setStatus('נשמר רק כאן'))
})()
