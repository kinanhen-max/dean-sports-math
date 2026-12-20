const fs=require('fs'),vm=require('vm'),path=require('path')
const html=fs.readFileSync('public/index.html','utf8')
const src=[...html.matchAll(/<script(.*?)>(.*?)<\/script>/gs)].map(m=>m[1]?fs.readFileSync('public/'+m[1].split('"')[1],'utf8'):m[2]).join('\n')

function walk(dir, prefix=''){
 const out=[]
 for(const name of fs.readdirSync(dir)){
  const full=path.join(dir,name), rel=prefix?prefix+'/'+name:name
  if(fs.statSync(full).isDirectory())out.push(...walk(full,rel))
  else out.push(rel)
 }
 return out
}

const disk=new Set(walk('public').filter(p=>p.endsWith('.mp3')))
const refs=new Set()
for(const file of ['public/index.html','public/mazal-map.js','public/mazal.js','public/voicepack.js','public/games.js','public/words.js','public/league.js']){
 const text=fs.readFileSync(file,'utf8')
 for(const m of text.matchAll(/voice\/[A-Za-z0-9_./-]+\.mp3/g))refs.add(m[0])
}
const missing=[...refs].filter(r=>!disk.has(r.replace(/^voice\//,'voice/')))
 const missingFiles=[...refs].filter(r=>!fs.existsSync('public/'+r))
if(missingFiles.length)throw Error('missing mp3 files: '+missingFiles.join(', '))
const unusedFiles=[...disk].filter(f=>!refs.has(f))
if(unusedFiles.length)throw Error('unreferenced mp3 files: '+unusedFiles.join(', '))

const silent=[]
const heard=new Set()
vm.runInNewContext(src+`
function hear(line, why){
 if(!line)return
 const file=(typeof mazalClip==='function'?mazalClip(line):clips[line])||''
 if(!file)silent.push(why+': '+line)
 else heard.add(line)
}
for(let lap=0;lap<4;lap++)for(let x=0;x<8;x++){
 profile.laps[x]=lap
 begin(x)
 for(let y=0;y<10;y++){
  if(state.kind==='game'){
   hear(state.title,'instruction '+x+'/'+lap+'/'+y)
   hear(state.tip,'tip '+x+'/'+lap+'/'+y)
   hear(command(),'command '+x+'/'+lap+'/'+y)
  }else{
   hear(command(),'prompt '+x+'/'+lap+'/'+y)
  }
  const g=guide()
  hear(g,'hint '+x+'/'+lap+'/'+y)
  if(state.kind==='game'){
   const s=state
   if(s.seq)for(const v of s.seq){const i=s.pool.findIndex((a,j)=>v===a&&(![0,7].includes(x)||!s.moves.includes(j))); if(x===7)playLetter(i); else gameTap(i)}
   if(x===2)while(s.total<s.target)gameTap(s.pool.indexOf(Math.max(...s.pool.filter(v=>v<=s.target-s.total))))
   if(x===3)while(s.total!==s.target)gameTap(Number(s.total<s.target))
   if(x===5)for(let z=0;z<s.target;z++)s.pool.forEach(i=>gameTap(i))
   if(x===6)for(const v of new Set(s.pool)){gameTap(s.pool.indexOf(v));gameTap(s.pool.lastIndexOf(v))}
  }else{
   hint()
   hear(state.note,'spoken-hint '+x+'/'+lap+'/'+y)
   if(['count','move'].includes(state.kind))for(let j=0;j<(state.target||state.total);j++){state.items.add(j)}
   state.ready=true
   if(state.kind==='fraction'){state.items=new Set(Array.from({length:state.answer},(_,j)=>j))}
   state.correct=true
  }
  if(!state.correct){
   // finish remaining mini-games if the solver missed
   state.correct=true
  }
  if(y<9){turn++;exercise()}
 }
}
if(silent.length)throw Error('silent lines:\\n'+silent.join('\\n'))
console.log('spoken lines heard', heard.size)
`,{console,window:{},location:{search:'?test'},URLSearchParams,document:{querySelector:()=>({addEventListener:(ev,c)=>global.cb=c,querySelector:()=>null})},matchMedia:()=>({matches:true}),silent,heard,get cb(){return global.cb}},{timeout:20000})

const stale=fs.readdirSync('public/voice').filter(f=>f.endsWith('.mp3'))
if(stale.length)throw Error('old hash mp3 files remain: '+stale.join(', '))
const hashRefs=[...refs].filter(r=>/^voice\/[0-9a-f]+\.mp3$/.test(r))
if(hashRefs.length)throw Error('hash voice refs remain: '+hashRefs.join(', '))
const badRefs=[...refs].filter(r=>!r.startsWith('voice/mazal/'))
if(badRefs.length)throw Error('non-mazal voice refs: '+badRefs.join(', '))
const manifest=JSON.parse(fs.readFileSync('public/voice/mazal/manifest.json','utf8'))
for(const clip of manifest.clips){
 const file='public/voice/mazal/'+path.basename(clip.file)
 if(!fs.existsSync(file))throw Error('manifest file missing '+file)
}
const v2=JSON.parse(fs.readFileSync('public/voice/mazal/v2-manifest.json','utf8'))
const htmlClips=JSON.parse(html.match(/const clips = (\{.*?\});/)[1])
const mapSrc=fs.readFileSync('public/mazal-map.js','utf8')
const mazalLines=JSON.parse(mapSrc.match(/const mazalLines=(\{.*?\});/)[1])
for(const [line,file] of Object.entries(v2.clips)){
 if(htmlClips[line]!==file)throw Error('clips missing v2 key '+line)
 if(mazalLines[line]!==file)throw Error('mazal-map missing v2 key '+line)
 if(!fs.existsSync('public/'+file))throw Error('missing '+file)
}
const guide='מַתְחִילִים מִצַּד יָמִין, וּמְחַפְּשִׂים אֶת הַקְּבוּצָה שֶׁחוֹזֶרֶת.'
if(htmlClips[guide]!=='voice/mazal/dean_i32.mp3'||mazalLines[guide]!=='voice/mazal/dean_i32.mp3')throw Error('dean_i32 not wired')
for(const [line,file] of Object.entries({...htmlClips,...mazalLines})){
 if(!String(file).startsWith('voice/mazal/')||!fs.existsSync('public/'+file))throw Error('bad clip '+line+' -> '+file)
}
const mazalCount=fs.readdirSync('public/voice/mazal').filter(f=>f.endsWith('.mp3')).length
if(mazalCount!==177)throw Error('expected 177 mazal clips, got '+mazalCount)
if(refs.has('voice/097a7b8809c0ad.mp3')||refs.has('voice/09afd97955a8e1.mp3'))throw Error('stale missing mp3 refs remain')
console.log('OK 0 silent lines, 0 missing MP3 files, refs', refs.size, 'disk', disk.size)
