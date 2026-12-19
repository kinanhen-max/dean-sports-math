import fs from 'node:fs'
import assert from 'node:assert/strict'
import path from 'node:path'
import worker from '../dist/server/index.js'

const env={BUCKET:{get:async()=>null,put:async()=>null}}
const call=(p,opts={})=>worker.fetch(new Request('https://game.local'+p,opts),env)

function walk(dir, prefix=''){
 const out=[]
 for(const name of fs.readdirSync(dir)){
  const full=path.join(dir,name), rel=prefix+name
  if(fs.statSync(full).isDirectory())out.push(...walk(full, rel+'/'))
  else out.push(rel)
 }
 return out
}

const files=walk('public/voice').filter(p=>p.endsWith('.mp3'))
for(const p of files){
 const res=await call('/voice/'+p,{headers:{range:'bytes=0-1'}})
 assert.equal(res.status,206,p)
 assert.equal((await res.arrayBuffer()).byteLength,2)
}

const html=fs.readFileSync('public/index.html','utf8')
assert.equal(html.includes('/api/voice'),false)
assert.equal(fs.readFileSync('public/voicepack.js','utf8').includes('/api/voice'),false)
assert.equal(fs.readFileSync('public/family.js','utf8').includes('dean_'),true)
assert.equal((await call('/api/voice')).status,401)

const pages=fs.readdirSync('dist/pages')
assert.ok(pages.includes('index.html'))
assert.ok(fs.existsSync('dist/pages/voice/mazal/dean_i01.mp3'))
assert.ok(fs.existsSync('dist/pages/.nojekyll'))

console.log(files.length,'audio ranges and static Pages output OK')
