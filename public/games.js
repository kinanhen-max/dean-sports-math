// Five hands-on rounds interleaved with five exercises, rotating on each visit.
profile.laps??={}
function mix(list){
 const a=list.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const colors=['#1474d7','#e84962','#079a78','#833ab8','#d98305']
const forms=['▲','●','■','⬡','⬠']
function mini(){
 const lap=profile.laps[index]||0,k=Math.floor(turn/2),m=k+lap,n=3+Math.min(3,k)+lap%2
 let s={choices:[],kind:'game',items:new Set(),help:false,correct:false,note:'',moves:[],k,n,lap}
 switch(index){
 case 0:{
 let start=1+(m%4)
 s.seq=Array.from({length:n},(_,i)=>start+i)
 if(k===3)s.seq.reverse()
 s.pool=mix(s.seq)
 s.title=k===3?'גַּלְגֵּל מֵהַגָּדוֹל לַקָּטָן.':'גַּלְגֵּל מֵהַקָּטָן לַגָּדוֹל.'
 s.tip=k===3?'חַפֵּשׂ אֶת הַמִּסְפָּר הֲכִי גָּדוֹל שֶׁנִּשְׁאַר.':'חַפֵּשׂ אֶת הַמִּסְפָּר הֲכִי קָטָן שֶׁנִּשְׁאַר.'
 break}
 case 1:{
 const unit=[[0,1],[0,0,1],[0,1,2],[0,1,1],[0,1,2,1]][m%5].map(x=>(x+lap)%5)
 const offset=0
 s.unitLen=unit.length
 s.prefix=unit.concat(unit).slice(offset)
 s.seq=unit.slice()
 s.pool=[...new Set(unit)].sort((a,b)=>a-b)
 s.title='מַתְחִילִים מִצַּד יָמִין, וּמְחַפְּשִׂים אֶת הַקְּבוּצָה שֶׁחוֹזֶרֶת.'
 s.tip='חַפֵּשׂ קְבוּצָה שֶׁחוֹזֶרֶת עַל עַצְמָה.'
 break}
 case 2:{
 s.target=4+(m%6);s.pool=mix([1,2,3]);s.total=0
 s.title='הַבְקַע בְּדִיּוּק '+s.target+' שְׁעָרִים.'
 s.tip='תִּסְפּוֹר אֶת הַמְּקוֹמוֹת הָרֵיקִים בַּשַּׁעַר.'
 break}
 case 3:{
 s.target=3+m%4;s.total=1+(m+1)%(s.target-1)
 if(k%2)s.total=s.target+1+lap%2
 s.title='שַׁנֵּה אֶת הַשּׁוּרָה לְמַטָּה כְּדֵי שֶׁתִּהְיֶה כְּמוֹ זוֹ שֶׁלְּמַעְלָה.'
 s.tip='הַשְׁוֵה כָּל כַּדּוּר לַכַּדּוּר שֶׁמּוּלוֹ.'
 break}
 case 4:{
 s.pool=[0,1,2];s.seq=Array.from({length:2+Math.min(3,k)},(_,i)=>(i+m+Math.floor(i/2)+lap)%3)
 s.title='עֲשֵׂה כְּמוֹ יוּבָל, מִיָּמִין לִשְׂמֹאל.'
 s.tip='הִסְתַּכֵּל עַל הַתְּנוּעָה הַמֻּדְגֶּשֶׁת.'
 break}
 case 5:{
 s.pool=Array.from({length:k>=3?3:2},(_,i)=>i);s.target=2+m%3;s.bowls=s.pool.map(()=>0)
 s.title='חַלֵּק אֶת הַמָּאפִינְס שָׁוֶה בְּשָׁוֶה.'
 s.tip='תֵּן אֶחָד לְכָל חָבֵר, וְאָז הַתְחֵל סִבּוּב חָדָשׁ.'
 break}
 case 6:{
 let a=Array.from({length:2+Math.min(2,k)},(_,i)=>(i+m)%5)
 s.pool=mix(a.concat(a));s.open=null;s.matched=new Set()
 s.title='מְצָא זוּגוֹת שֶׁל צוּרוֹת זֵהוֹת.'
 s.tip='זְכֹר אֵיפֹה רָאִיתָ אֶת הַצּוּרָה.'
 break}
 case 7:{
 let words=['ים','גל','דג','סל','כדור','דין','שמש','גלשן','שער','דוב']
 let word=words[(2*k+lap*3)%words.length]
 s.seq=[...word];s.pool=mix(s.seq)
 if(s.pool.join('')===word)s.pool.push(s.pool.shift())
 s.word=word;s.title='בְּנֵה אֶת הַמִּלָּה מִיָּמִין לִשְׂמֹאל.'
 s.tip='חַפֵּשׂ אֶת הָאוֹת הַבָּאָה בַּשּׁוּרָה.'
 break}
 }
 if(lap)advance(s)
 return s
}
function gameStage(){
 const s=state,done=s.moves.length
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const btn=(i,t,off=false,cls='')=>'<button class="gameBtn '+cls+'" data-act="game" data-value="'+i+'" '+(off||s.correct?'disabled':'')+'>'+t+'</button>'
 const row=(t,c='')=>'<div class="row '+c+'">'+t+'</div>'
 const spot=(t,c='')=>'<span class="spot '+c+'">'+t+'</span>'
 const stack=(x,n)=>row(repeat(n,i=>spot(i<x?token():'',(i<x?'lit':'')+(s.help&&i>=Math.min(s.target,s.total)?' cue':''))),'pairs')
 const moves=['↑','↶','↓']
 const art=x=>index===1?'<span class="board" style="background:'+colors[x]+'">'+shape(forms[x])+'</span>':index===4?moves[x]:x
 switch(index){
 case 0:return lesson(s,done)+'<div class="track"><div style="left:'+done/s.seq.length*90+'%">'+token()+'</div></div>'+row(s.pool.map((v,i)=>btn(i,v,s.moves.includes(i))).join(''))
 case 1:return surfPatternStage(s,done,art)
 case 2:return lesson(s,done)+'<div class="net">'+stack(s.total,s.target)+'</div>'+row(s.pool.map((v,i)=>btn(i,'+'+v)).join(''),'kick')
 case 3:{let n=Math.max(s.total,s.target);return lesson(s,done)+stack(s.target,n)+stack(s.total,n)+row(btn(0,'−1',s.total<=0)+btn(1,'+1',s.total>=Math.max(9,s.target+4)),'kick')}
 case 7:return wordStage(s)
 case 4:return row(s.seq.map((x,i)=>spot(s.level&&i>=done&&done>0&&!s.help&&s.level>=2?'·':art(x),i<done?'lit':i===done?'now':'')).join(''))+row(s.pool.map((x,i)=>btn(i,art(x),index===7&&s.moves.includes(i))).join(''))
 case 5:return row('🧁'.repeat(s.target*s.pool.length-done)||'✓','muffins')+row(s.bowls.map((x,i)=>btn(i,photo([0,1,3,4][i])+'<small>'+('🧁'.repeat(x)||'＋')+'</small>',false,'bowl'+(s.help&&x===Math.min(...s.bowls)?' cue':''))).join(''))
 case 6:return row(s.pool.map((x,i)=>{let found=s.matched.has(i),show=found||s.open===i||s.miss===i||s.peek;return btn(i,show?shape(forms[x]):'?',found||s.open===i,found?'found':show?'turned':'back')}).join(''),'memory')
 }
}
function gameTap(i){
 const s=state
 if(s.correct||s.busy)return
 if(index===7)return playLetter(i)
 s.note='';s.peek=false
 function retry(msg){s.help=true;s.note=msg||s.tip;if(typeof noteMiss==='function')noteMiss(s.tip||'משחק');render();say(s.note);return}
 let win=false
 if(index===6){
 if(s.matched.has(i)||s.open===i)return
 if(s.open==null){s.open=i;render();return}
 if(s.pool[i]!==s.pool[s.open]){
 s.busy=true;s.miss=i;s.help=true;s.note=s.tip;if(typeof noteMiss==='function')noteMiss(s.tip);render();say(s.tip)
 setTimeout(()=>{s.busy=false;s.open=null;s.miss=null;if(state===s&&page==='play')render()},900);return
 }
 s.matched.add(i);s.matched.add(s.open);s.open=null;win=s.matched.size===s.pool.length
 }else if(index===2||index===3){
 const next=s.total+(index===2?s.pool[i]:i?1:-1)
 if(index===2&&next>s.target)return retry('זֶה יוֹתֵר מִדַּי. נַסֵּה בְּעִיטָה קְטַנָּה יוֹתֵר.')
 if(index===3&&Math.abs(next-s.target)>Math.abs(s.total-s.target))return retry()
 s.total=next;win=next===s.target
 }else if(index===5){
 if(s.bowls[i]>Math.min(...s.bowls))return retry('לְמִי יֵשׁ פָּחוֹת?')
 s.bowls[i]++;s.moves.push(i);win=s.bowls.every(x=>x===s.target)
 }else{
 if(s.seq[s.moves.length]!==s.pool[i]){
  if(index===1){
   const unitLen=s.unitLen||s.seq.length
   s.teach=s.moves.length%unitLen
   s.busy=true
   retry()
   setTimeout(()=>{s.busy=false;s.teach=null;if(state===s&&page==='play')render()},1100)
   return
  }
  return retry()
 }
 s.moves.push(i);s.teach=null;win=s.moves.length===s.seq.length
 }
 if(win){finishAnswer();return}
 render()
 if(index===0){const cart=app.querySelector('.track div');if(cart)animate(cart,[{transform:'translateX(-85px) rotate(-9deg)'},{transform:'translateX(0) rotate(0)'}],285)}
 if(index===4){const a=app.querySelector('.avatar');animate(a,[{},[{transform:'translateY(-36px)'},{transform:'rotate(-180deg)'},{transform:'translateY(20px) scale(.86)'}][i],{}],420);return}
 const el=app.querySelector(index===4?'.avatar':'.row .lit:last-child')
 if(el)animate(el,[{transform:'scale(.85)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],300)
}
function gameHint(){
 const s=state;s.help=true;if(typeof noteHint==='function')noteHint();else{profile.hints++;save()}s.note=s.tip
 if(s.busy)return
 if(index===6){
 s.peek=true;s.busy=true
 setTimeout(()=>{s.peek=false;s.busy=false;if(state===s&&page==='play')render()},1700)
 }
 render();if(index===7&&typeof playLetterSound==='function')playLetterSound(s.seq[s.moves.length]);else say(s.tip)
}
let audioCtx,lastFx=-1
function prime(){
 if(muted)return
 try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})}catch{}
}
function cheer(){
 if(muted||!audioCtx)return
 const c=audioCtx
 lastFx=(lastFx+1+Math.floor(Math.random()*3))%4
 function noise(t,len,cut,vol){
 const src=c.createBufferSource(),b=c.createBuffer(1,Math.ceil(c.sampleRate*len),c.sampleRate),a=b.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 src.buffer=b
 const f=c.createBiquadFilter(),g=c.createGain(),start=c.currentTime+t
 f.type='bandpass';f.frequency.value=cut;f.Q.value=.65
 g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(vol,start+len*.13);g.gain.exponentialRampToValueAtTime(.0001,start+len)
 src.connect(f).connect(g).connect(c.destination);src.start(start)
 }
 if(lastFx===0||lastFx===3){
 for(let i=0;i<26;i++)noise(Math.random()*.45,.08+Math.random()*.09,950+Math.random()*2300,.09)
 if(lastFx===3)noise(0,.92,810,.27)
 }else if(lastFx===1){
 const o=c.createOscillator(),g=c.createGain(),t=c.currentTime
 o.frequency.setValueAtTime(340,t);o.frequency.exponentialRampToValueAtTime(1100,t+.085)
 g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+.115)
 o.connect(g).connect(c.destination);o.start();o.stop(t+.12)
 }else{noise(0,.4,3300,.16);noise(.08,.4,1100,.18);noise(.21,.18,5050,.13)}
}
function hush(){
 if(player){player.onended=null;player.pause()}
}
// Only play the original recorded Hebrew clips. Never synthesize on device.
function say(line,fallback){
 if(muted)return
 hush()
 const has=typeof hasClip==='function'?hasClip:t=>!!clips[t]
 if(has(line))return recorded(line)
 if(fallback&&has(fallback)&&!fallback.includes('סְפֹר')&&!fallback.startsWith('ספור'))recorded(fallback)
}
function speak(text,explicit=false){
 if(state?.correct||muted)return
 hush()
 recorded(text,explicit)
}
function exercise(){
 const lap=profile.laps[index]||0
 if(lap&&turn%2&&index>=5){
 const list=[[2,5,6,8,7],[3,4,5,6,7,8,9],[4,5,6,7,8,9]][index-5]
 const source=list[(lap-1+Math.floor(turn/2))%list.length]
 const task=current().steps[source].slice()
 if(task[0]==='recognize'){
 const options=index===6?['▲','⬠','⬡','●']:[...'דהחכנמגשרק']
 task[2]=[...task[2],mix(options.filter(x=>!task[2].includes(x)))[0]]
 }
 return legacyRound(task,source)
 }
 if(turn%2===0||lap>0){state=mini();render();return}
 const base=[[0,3,5,7,9],[1,2,5,6,8],[0,3,5,7,9],[0,2,6,7,8],[1,3,5,6,8],[0,1,3,6,7],[0,3,4,6,8],[0,2,4,6,8]][index][(turn-1)/2]
 const sourceTurn=(base+lap)%10
 const task=current().steps[sourceTurn].slice()
 if(['count','quiz','move'].includes(task[0]))task[1]=Math.min(9,Math.max(task[2]||1,2)+1+Math.floor(Math.random()*3)+Math.floor(turn/4))
 legacyRound(task,sourceTurn)
}
// Same spoken prompts as the saved pack, with a different model at each tier.
function advance(s){
 const level=Math.min(4,s.lap),k=turn,seed=k+7*s.lap
 s.level=level
 if(index===0){
  const jump=k%3===0?1:level>=3&&k%3===2?5:2
  const start=1+seed%(5*level+1)
  s.seq=Array.from({length:4+Math.min(2,level-1)},(_,i)=>start+i*jump)
  if(k%2){s.seq.reverse();s.title='גַּלְגֵּל מֵהַגָּדוֹל לַקָּטָן.';s.tip='חַפֵּשׂ אֶת הַמִּסְפָּר הֲכִי גָּדוֹל שֶׁנִּשְׁאַר.'}
  else{s.title='גַּלְגֵּל מֵהַקָּטָן לַגָּדוֹל.';s.tip='חַפֵּשׂ אֶת הַמִּסְפָּר הֲכִי קָטָן שֶׁנִּשְׁאַר.'}
  s.pool=mix(s.seq);s.jump=jump
 }else if(index===1){
  const unit=[[0,1,0],[0,1,2],[0,1,1,2],[0,0,1,2],[0,1,2,1]][seed%5].map(x=>(x+seed)%5)
  const offset=0
  s.unitLen=unit.length
  s.prefix=unit.concat(unit).slice(offset)
  s.seq=unit.slice()
  const pool=[...new Set(unit)]
  if(s.lap>=2){
   const decoy=(seed+3)%5
   if(!pool.includes(decoy))pool.push(decoy)
  }
  s.pool=pool.sort((a,b)=>a-b)
  s.title='מַתְחִילִים מִצַּד יָמִין, וּמְחַפְּשִׂים אֶת הַקְּבוּצָה שֶׁחוֹזֶרֶת.'
 }else if(index===2){
  s.target=6+seed%4;s.total=seed%3
  s.pool=mix([1,2+(seed%2),Math.min(6,4+level-1)])
  s.title='הַבְקַע בְּדִיּוּק '+s.target+' שְׁעָרִים.'
 }else if(index===3){
  s.target=5+seed%4+level
  s.total=s.target+(k%2?1:-1)*(2+seed%4)
 }else if(index===4){
  const unit=[[0,2,1],[2,1,0],[1,0,1,2],[0,0,2],[2,0,1,1]][seed%5]
  s.seq=Array.from({length:5+Math.min(2,level-1)},(_,i)=>unit[i%unit.length])
 }else if(index===5){
  s.pool=Array.from({length:2+((seed+k/2)%2)+(level>=2?1:0)},(_,i)=>i)
  s.target=2+(seed%3);s.bowls=s.pool.map(()=>0)
 }else if(index===6){
  const a=Array.from({length:level===1&&k<5?3:level<3?4:5},(_,i)=>(i+seed)%5)
  s.pool=mix(a.concat(a))
 }else{
  const word=['דין','שמש','כדור','שער','גלשן','דוב','גל','דג','ים','סל'][(k/2+3*s.lap)%10]
  s.word=word;s.seq=[...word]
  s.pool=mix([...s.seq,...[...'גשרמדלב'].filter(x=>!word.includes(x)).slice(0,Math.min(level,5-word.length))])
 }
}
function lesson(s,done){
 if(!s.level)return ''
 if(index===0)return '<div class="stride" dir="ltr">'+s.seq.map((v,i)=>'<b class="'+(i<done?'lit':'')+'">'+(i<done||s.help&&i===done?v:'?')+'</b>').join('<small>'+(turn%2?'−':'+')+s.jump+'</small>')+'</div>'
 if(index===2)return '<div class="stride" dir="ltr">'+s.total+' + '+(s.correct?'0':'?')+' = '+s.target+'</div>'
 if(index===3)return '<div class="stride" dir="ltr">'+s.total+(s.correct?' = ':s.total<s.target?' + ? = ':' − ? = ')+s.target+'</div>'
 return ''
}
