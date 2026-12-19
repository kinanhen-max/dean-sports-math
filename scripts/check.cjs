const fs=require('fs'),vm=require('vm')
const html=fs.readFileSync('public/index.html','utf8')
const src=[...html.matchAll(/<script(.*?)>(.*?)<\/script>/gs)].map(m=>m[1]?fs.readFileSync('public/'+m[1].split('"')[1],'utf8'):m[2]).join('\n')
vm.runInNewContext(src+`
const act=(act,value)=>cb({target:{closest:()=>({dataset:{act,value},getBoundingClientRect(){}})}})
for(let r=0;r<10;r++)for(let x=0;x<8;x++){
 begin(x)
 for(let y=0;y<10;y++){
 if(app.innerHTML.includes('undefined'))throw Error('undefined '+x+' '+y)
 if(state.kind==='game'){
 const s=state
 if(s.seq)for(const v of s.seq){const i=s.pool.findIndex((a,j)=>v===a&&(![0,7].includes(x)||!s.moves.includes(j)));act('game',i)}
 if(x===2)while(s.total<s.target)act('game',s.pool.indexOf(Math.max(...s.pool.filter(v=>v<=s.target-s.total))))
 if(x===3)while(s.total!==s.target)act('game',Number(s.total<s.target))
 if(x===5)for(let z=0;z<s.target;z++)s.pool.forEach(i=>act('game',i))
 if(x===6)for(const v of new Set(s.pool)){act('game',s.pool.indexOf(v));act('game',s.pool.lastIndexOf(v))}
 }else{
 act('hint')
 if(['count','move'].includes(state.kind))for(let j=0;j<(state.target||state.total);j++)act('touch',j)
 if(x===5&&state.sourceTurn===9)for(let i=0;i<6;i++)act('share')
 if(state.kind==='fraction'){for(let j=0;j<state.target;j++)act('slice',j);act('check-fraction')}
 else{if(!app.innerHTML.includes('data-value="'+state.answer+'"'))throw Error('choice '+x+y);act('answer',state.answer)}
 }
 if(!state.correct)throw Error('fail '+x+y)
 act('continue')
 }
}

index=7;page='play'
for(let j=0;j<10;j++){
 turn=1;legacyRound(worlds[7].steps[j],j)
 const txt=app.innerHTML.split('<h1>')[1].split('</h1>')[0].replace(/[֑-ׇ]/g,'')
 const word=txt.split(' ').pop().replace('?','')
 const answer=txt.includes('מתחילה')?word[0]:txt.includes('נגמרת')?word.at(-1):['א','ב','ד','מ',,,,,,'ר'][j]
 if(answer!==state.answer||!state.choices.includes(answer)||!clips[command()])throw Error(txt)
 console.log(txt,answer)
}
for(let j=0;j<10;j++){
 profile.laps[7]=j;turn=0;exercise()
 const seq=wordArt[state.word][0].replace(/[֑-ׇ]/g,'')
 if(seq!==state.word)throw Error(seq)
 for(const l of seq)playLetter(state.pool.findIndex((x,k)=>x===l&&!state.moves.includes(k)))
 if(!state.correct)throw Error(seq)
}
console.log('OK 800 + 20')

`,{console,window:{},location:{search:'?test'},URLSearchParams,document:{querySelector:()=>({addEventListener:(ev,c)=>global.cb=c,querySelector:()=>null})},matchMedia:()=>({matches:true}),get cb(){return global.cb}},{timeout:16000})
