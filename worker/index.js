const mime={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',woff2:'font/woff2',webp:'image/webp',mp3:'audio/mpeg',json:'application/json; charset=utf-8',md:'text/markdown; charset=utf-8',svg:'image/svg+xml'}
async function voice(req,env,url){
 const headers={'Cache-Control':'private, no-store','Content-Type':'application/octet-stream','X-Content-Type-Options':'nosniff'}
 const reply=(status,body=null)=>new Response(body,{status,headers})
 const id=req.headers.get('oai-authenticated-user-id')
 if(!id)return reply(401)
 const key='narration/v3/'+Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id))),x=>x.toString(16).padStart(2,'0')).join('')
 if(req.method==='GET'){
  const f=await env.BUCKET.get(key)
  if(!f)return reply(204)
  headers.ETag=f.httpEtag
  if(req.headers.get('If-None-Match')===f.httpEtag){await f.body.cancel();return reply(304)}
  return reply(200,f.body)
 }
 if(req.method!=='PUT')return reply(405)
 if(req.headers.get('X-Dean-Pack')!=='3'||(req.headers.has('Origin')&&req.headers.get('Origin')!==url.origin))return reply(403)
 if(!(Number(req.headers.get('Content-Length'))<=8388608))return reply(413)
 const data=new Uint8Array(await req.arrayBuffer())
 if(data.length<124||data.length>8388608)return reply(400)
 const view=new DataView(data.buffer)
 let pos=124
 for(let i=0;i<31;i++){
  const n=view.getUint32(i*4)
  if(n<100||pos+n>data.length||!(data[pos]===73&&data[pos+1]===68&&data[pos+2]===51||data[pos]===255&&data[pos+1]>=224))return reply(400)
  pos+=n
 }
 if(pos!==data.length)return reply(400)
 const saved=await env.BUCKET.put(key,data,req.headers.get('If-None-Match')==='*'?{onlyIf:{etagDoesNotMatch:'*'}}:{})
 if(!saved)return reply(412)
 headers.ETag=saved.httpEtag
 return reply(201)
}
export default {async fetch(req,env){
 const url=new URL(req.url),path=url.pathname==='/'?'/index.html':url.pathname
 if(path==='/api/voice')return voice(req,env,url)
 if(!files[path])return new Response(null,{status:404})
 const ext=path.split('.').pop()
 const headers={'Content-Type':mime[ext],'Cache-Control':['html','js','css'].includes(ext)?'no-cache':'private,max-age=86400','Accept-Ranges':'bytes'}
 let bytes=Uint8Array.from(atob(files[path]),c=>c.charCodeAt(0)),status=200
 const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('Range'))
 if(range){
 const start=+range[1],end=Math.min(bytes.length-1,Number(range[2]||Infinity))
 if(start>end)return new Response(null,{status:416})
 headers['Content-Range']='bytes '+start+'-'+end+'/'+bytes.length
 status=206;bytes=bytes.subarray(start,end+1)
 }
 headers['Content-Length']=String(bytes.length)
 return new Response(req.method==='HEAD'?null:bytes,{headers,status})
}}
