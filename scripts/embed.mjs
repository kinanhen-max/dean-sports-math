import fs from 'node:fs'
const files={}
for(const name of fs.readdirSync('public',{recursive:true})){
 const path='public/'+name
 if(fs.statSync(path).isFile())files['/'+name]=fs.readFileSync(path).toString('base64')
}
fs.appendFileSync('dist/server/index.js','\nconst files='+JSON.stringify(files)+';\n')
