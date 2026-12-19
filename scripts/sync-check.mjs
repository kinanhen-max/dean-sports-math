import fs from 'node:fs'
import assert from 'node:assert/strict'
import worker from '../dist/server/index.js'
const objects=new Map()
const env={BUCKET:{
 get:async k=>objects.has(k)?{httpEtag:'"aa"',body:new Blob([objects.get(k)]).stream()}:null,
 put:async(k,v,opt)=>{if(opt.onlyIf&&objects.has(k))return null;objects.set(k,v);return {httpEtag:'"aa"'}}
}}
const call=(path,opts={},id='family')=>worker.fetch(new Request('https://game.local'+path,{...opts,headers:{...opts.headers,...id?{'oai-authenticated-user-id':id}:{}}}),env)
const paths=fs.readdirSync('public/voice')
for(const p of paths){
 const res=await call('/voice/'+p,{headers:{range:'bytes=0-1'}})
 assert.equal(res.status,206);assert.equal((await res.arrayBuffer()).byteLength,2)
}
const sample=new Blob([fs.readFileSync('public/voice/'+paths[0])],{type:'audio/mpeg'})
const src=fs.readFileSync('public/voicepack.js','utf8')
const make=new Function('fetch','localStorage','document','test','clips',src+`
 const data=new Map()
 cache=async(k,v)=>v?data.set(k,v):data.get(k)
 return {async run(first){
 if(first){for(const t of lines.values())await cache(clipID('sample',t),first);await activate('sample')}
 await synchronize()
 return [activeURLs.length,syncStatus]
 }}`)
function device(){
 const store=new Map()
 return make(call,{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},{getElementById:()=>null},true,{})
}
globalThis.page='map'
const phone=device(),mac=device()
for(const result of [await mac.run(sample),await phone.run(),await phone.run(),await mac.run()]){
 console.log(result);assert.equal(result[0],31);assert.ok(result[1].includes('✓'))
}
assert.equal((await call('/api/voice',{},'other')).status,204)
assert.equal((await call('/api/voice',{},'')).status,401)
assert.equal((await call('/api/voice',{method:'PUT',headers:{'X-Dean-Pack':'3'},body:'bad'})).status,400)
assert.equal(objects.size,1)
assert.equal((await call('/api/voice',{method:'PUT',headers:{'X-Dean-Pack':'3','If-None-Match':'*'},body:[...objects.values()][0]})).status,412)
console.log(paths.length,'audio ranges and sync OK')
