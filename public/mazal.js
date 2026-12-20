// Built-in Mazal clips. Works offline, with no login and no ChatGPT sync.
const mazalByNorm=new Map()
function mazalNorm(text){
 return String(text||'').normalize('NFD')
}
function rememberMazal(line,file){
 if(!line||!file)return
 mazalByNorm.set(mazalNorm(line),file)
 if(typeof clips==='object'&&clips&&!clips[line])clips[line]=file
}
if(typeof mazalLines==='object'){
 for(const [line,file] of Object.entries(mazalLines))rememberMazal(line,file)
}
rememberMazal('תֵּן לְכָל חָבֵר בְּתוֹרוֹ.', mazalLines['תֵּן אֶחָד לְכָל חָבֵר, וְאָז הַתְחֵל סִבּוּב חָדָשׁ.'])
rememberMazal('סמן שלוש חתיכות מתוך ארבע.', mazalLines['כָּל חֲתִיכָה הִיא רֶבַע.']||'voice/mazal/dean_h08.mp3')
function mazalClip(text){
 if(!text)return ''
 if(typeof clips==='object'&&clips&&clips[text])return clips[text]
 return mazalByNorm.get(mazalNorm(text))||''
}
function hasClip(text){
 return !!mazalClip(text)
}
function letterBase(letter){
 const raw=String(letter||'').normalize('NFD').replace(/[\u0591-\u05C7]/g,'')
 return (typeof mazalFinals==='object'&&mazalFinals[raw])||raw
}
function letterClip(letter){
 const base=letterBase(letter)
 return (typeof mazalLetters==='object'&&(mazalLetters[letter]||mazalLetters[base]))||''
}
function playLetterSound(letter){
 const file=letterClip(letter)
 if(!file||muted||typeof Audio==='undefined')return false
 player??=new Audio()
 player.onended=null;player.pause()
 player.src=file
 player.playbackRate=1
 player.play().catch(()=>{})
 return true
}
if(typeof clips==='object'&&clips){
 for(const [line,file] of mazalByNorm){
  if(!clips[line])clips[line]=file
 }
}
