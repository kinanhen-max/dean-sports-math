// Each tile has an identity, even when two tiles have the same letter.
const wordArt={
 'ים':['יָם','<circle cx="61" cy="28" r="16" fill="#ffbf2a"/><path d="M4 46Q14 34 24 46T44 46T64 46T84 46V73H4" fill="#26c2f4"/><path d="M4 59Q14 47 24 59T44 59T64 59T84 59V73H4" fill="#1474d7"/>'],
 'גל':['גַּל','<path fill="#0876d4" d="M2 65C38 60 26 7 64 12Q82 14 85 34C62 15 47 54 84 66Z"/><path fill="#2bcbed" d="M6 65Q31 61 45 28Q37 50 55 65Z"/><path fill="#fff" d="M41 24Q66 -4 83 27Q76 25 74 31Q67 23 63 32Q55 19 41 24"/>'],
 'דג':['דָּג','<path d="M25 42L4 21V64Z" fill="#ff8b26"/><ellipse cx="50" cy="42" rx="32" ry="23" fill="#ff723c"/><path d="M36 24Q26 42 36 60M52 21Q42 42 52 63" stroke="white" fill="none" stroke-width="7"/><circle cx="67" cy="37" r="5" fill="#103463"/>'],
 'סל':['סַל','<path d="M24 42C22 0 65 0 63 42" stroke="#9d5422" stroke-width="8" fill="none"/><path d="M7 32H81L71 71H17Z" fill="#e99432"/><path d="M18 46H70M22 59H66M31 36L34 68M54 36L51 68" stroke="#ffd070" stroke-width="6"/>'],
 'כדור':['כַּדּוּר','<circle cx="44" cy="42" r="36" fill="#fff" stroke="#163458" stroke-width="3"/><path d="M44 25L62 38L55 58H33L26 38Z M25 12L44 17L63 12L44 6Z M11 25L20 39L9 49Z M77 25L68 39L79 49Z M18 66L30 63L38 77Z M70 66L58 63L50 77Z" fill="#163458"/>'],
 'דין':['דִּין','<path d="M28 10L5 24L14 41L23 36V74H65V36L74 41L83 24L60 10Q44 29 28 10Z" fill="#1178c9"/><text x="44" y="58" text-anchor="middle" font-size="32" fill="white">ד</text>'],
 'שמש':['שֶׁמֶשׁ','<circle cx="44" cy="42" r="35" stroke="#ffa520" fill="none" stroke-dasharray="6 12.32" stroke-width="12"/><circle cx="44" cy="42" r="26" fill="#ffcf24"/><path d="M34 46Q44 58 54 46M35 36V38M53 36V38" stroke="#8c4a11" fill="none" stroke-linecap="round" stroke-width="4"/>'],
 'גלשן':['גַּלְשָׁן','<g transform="rotate(34 44 42)"><path d="M44 1Q16 24 31 81H57Q72 24 44 1Z" fill="#fb535a"/><path d="M28 43L60 27M28 59L60 43" stroke="#ffe169" stroke-width="9"/></g>'],
 'שער':['שַׁעַר','<path d="M5 69H83M10 24H78V69H10Z" stroke="#294a73" stroke-width="6" fill="#fff"/><path d="M23 27V66M37 27V66M51 27V66M65 27V66M13 39H75M13 54H75" stroke="#75bce8" stroke-width="3"/>'],
 'דוב':['דּוֹב','<ellipse cx="44" cy="50" rx="28" ry="24" fill="#c9843a"/><circle cx="22" cy="28" r="11" fill="#c9843a"/><circle cx="66" cy="28" r="11" fill="#c9843a"/><circle cx="22" cy="28" r="6" fill="#f0c48a"/><circle cx="66" cy="28" r="6" fill="#f0c48a"/><ellipse cx="44" cy="56" rx="14" ry="11" fill="#f0c48a"/><circle cx="34" cy="46" r="3.4" fill="#3a2412"/><circle cx="54" cy="46" r="3.4" fill="#3a2412"/><ellipse cx="44" cy="56" rx="5" ry="3.4" fill="#3a2412"/><path d="M38 62Q44 67 50 62" stroke="#3a2412" stroke-width="2.4" fill="none" stroke-linecap="round"/>']
}
function wordStage(s){
 const [label,drawing]=wordArt[s.word],pos=s.moves.length
 const picture=drawing?'<svg viewBox="0 0 88 84" aria-hidden="true">'+drawing+'</svg>':photo(3)
 const slots=s.seq.map((letter,j)=>{
 const placed=j<pos,active=j===pos
 return '<span class="letterSlot '+(placed?'placed':active?'current':'')+'">'+(placed?s.pool[s.moves[j]]:active&&s.help?letter:'')+'</span>'
 }).join('')
 const tiles=s.pool.map((letter,i)=>{
 const used=s.moves.includes(i),assist=s.help&&s.seq[pos]===letter
 return '<button class="letterTile '+(used?'used':assist?'suggested':'')+'" data-act="game" data-value="'+i+'" '+(used||s.correct?'disabled':'')+'>'+letter+'</button>'
 }).join('')
 return '<div class="buildWord" dir="rtl"><div class="wordModel">'+picture+'<b>'+label+'</b></div><div class="wordSlots" aria-live="polite">'+slots+'</div><div class="letterBank">'+tiles+'</div></div>'
}
function playLetter(i){
 const s=state
 if(s.correct||s.moves.includes(i)||!s.pool[i])return
 const n=s.moves.length,from=app.querySelector('.letterTile[data-value="'+i+'"]')?.getBoundingClientRect()
 if(s.seq[n]!==s.pool[i]){
  s.help=true;s.note='חַפֵּשׂ אֶת הָאוֹת '+s.seq[n]+'.'
  if(typeof noteMiss==='function')noteMiss(s.seq[n]+' · '+(s.word||''))
  render();if(typeof playLetterSound==='function')playLetterSound(s.seq[n]);else say(s.tip);return
 }
 s.moves.push(i);s.note=''
 if(s.moves.length===s.seq.length)finishAnswer()
 else render()
 const slot=app.querySelector('.letterSlot.current')?.previousElementSibling||app.querySelector('.letterSlot:last-child')
 if(!from||!slot)return
 const dest=slot.getBoundingClientRect()
 animate(slot,[{transform:'translate('+(from.left-dest.left)+'px,'+(from.top-dest.top)+'px) scale(.9)'},{transform:'translate(0,0) scale(1)'}],240)
}
let dragLetter=null
function endLetter(){
 dragLetter?.ghost?.remove()
 dragLetter=null
}
if(typeof document.addEventListener==='function'){
 document.addEventListener('pointerdown',e=>{
  const el=e.target.closest?.('.letterTile:enabled')
  if(!el||!e.isPrimary||e.button!==0)return
  endLetter()
  dragLetter={el,pointer:e.pointerId,x:e.clientX,y:e.clientY,round:state}
  el.setPointerCapture(e.pointerId)
 })
 document.addEventListener('pointermove',e=>{
  const d=dragLetter
  if(!d||d.pointer!==e.pointerId)return
  if(!d.ghost){
   if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)return
   d.ghost=document.createElement('span');d.ghost.className='letterGhost';d.ghost.textContent=d.el.textContent
   document.body.append(d.ghost)
  }
  d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px'
 })
 document.addEventListener('pointerup',e=>{
  const d=dragLetter
  if(!d||d.pointer!==e.pointerId)return
  endLetter()
  if(!d.ghost)return
  d.el.addEventListener('click',block,{capture:true,once:true})
  function block(ev){ev.preventDefault();ev.stopImmediatePropagation()}
  setTimeout(()=>d.el.removeEventListener('click',block,true),400)
  if(!d.el.isConnected||state!==d.round)return
  const dest=app.querySelector('.wordSlots').getBoundingClientRect()
  if(e.clientX>=dest.left-20&&e.clientX<=dest.right+20&&e.clientY>=dest.top-32&&e.clientY<=dest.bottom+32){
   prime();playLetter(Number(d.el.dataset.value))
  }else render()
 })
 document.addEventListener('pointercancel',endLetter)
 document.addEventListener('lostpointercapture',endLetter)
 document.addEventListener('keydown',e=>{
  if(page!=='play'||index!==7||state.kind!=='game'||state.correct||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
  const i=state.pool.findIndex((x,j)=>x===e.key&&!state.moves.includes(j))
  if(i>=0){e.preventDefault();prime();playLetter(i)}
 })
}
