// Parent-initiated direct requests. The key never enters the save or audio cache.
const lines=new Map([
 ['גַּלְגֵּל מֵהַקָּטָן לַגָּדוֹל.','בוא נצא לדרך! תלחץ על המספרים מהקטן לגדול.'],
 ['גַּלְגֵּל מֵהַגָּדוֹל לַקָּטָן.','הפעם הפוך! תתחיל במספר הכי גדול, ותרד עד הכי קטן.'],
 ['אֵיךְ מַמְשִׁיכִים אֶת שׁוּרַת הַגַּלְשָׁנִים?','תסתכל על הגלשנים. איזה גלשן בא עכשיו?'],
 ['שַׁנֵּה אֶת הַשּׁוּרָה לְמַטָּה כְּדֵי שֶׁתִּהְיֶה כְּמוֹ זוֹ שֶׁלְּמַעְלָה.','בוא נשנה את השורה למטה, עד שיהיו בשתי השורות אותו מספר כדורים.'],
 ['עֲשֵׂה כְּמוֹ יוּבָל, מִיָּמִין לִשְׂמֹאל.','בוא נעשה כמו יובל! תתחיל בחץ שבצד ימין.'],
 ['חַלֵּק אֶת הַמָּאפִינְס שָׁוֶה בְּשָׁוֶה.','מי רוצה מאפינס? בוא נחלק לכולם, כדי שכל אחד יקבל אותו דבר.'],
 ['מְצָא זוּגוֹת שֶׁל צוּרוֹת זֵהוֹת.','בוא נהפוך שני קלפים. מצליח למצוא זוג?'],
 ['בְּנֵה אֶת הַמִּלָּה מִיָּמִין לִשְׂמֹאל.','בוא נרכיב את המילה! תתחיל באות שבצד ימין.'],
 ['תִּסְפּוֹר שׁוּב, אֶחָד אֶחָד.','בוא ננסה שוב. תספור לאט, אחד אחד.'],
 ['תִּסְפּוֹר לְאַט אֶת מָה שֶׁנִּשְׁאַר.','תספור לאט את מה שנשאר.'],
 ['תִּסְפּוֹר אֶת שְׁתֵּי הַקְּבוּצוֹת יַחַד.','תספור את שתי הקבוצות ביחד.'],
 ['תִּסְפּוֹר רַק אֶת מָה שֶׁנִּשְׁאַר.','עכשיו תספור רק את מה שנשאר.'],
 ['תִּסְפּוֹר אֶת הַחֲתִיכוֹת.','תספור את החתיכות של העוגה.'],
 ['תִּסְפּוֹר בְּקוֹל לְפִי הַסֵּדֶר.','תספור בקול, לפי הסדר.'],
 ['חַפֵּשׂ אֶת הַמִּסְפָּר הֲכִי גָּדוֹל שֶׁנִּשְׁאַר.','איזה מספר הכי גדול מבין אלה שנשארו?'],
 ['חַפֵּשׂ אֶת הַמִּסְפָּר הֲכִי קָטָן שֶׁנִּשְׁאַר.','איזה מספר הכי קטן מבין אלה שנשארו?'],
 ['חַפֵּשׂ קְבוּצָה שֶׁחוֹזֶרֶת עַל עַצְמָה.','תראה אילו צבעים חוזרים שוב ושוב.'],
 ['תִּסְפּוֹר אֶת הַמְּקוֹמוֹת הָרֵיקִים בַּשַּׁעַר.','תספור כמה מקומות ריקים נשארו בשער.'],
 ['הַשְׁוֵה כָּל כַּדּוּר לַכַּדּוּר שֶׁמּוּלוֹ.','יש כדור שאין לו בן זוג?'],
 ['הִסְתַּכֵּל עַל הַתְּנוּעָה הַמֻּדְגֶּשֶׁת.','תסתכל על החץ שמסומן בצהוב.'],
 ['תֵּן אֶחָד לְכָל חָבֵר, וְאָז הַתְחֵל סִבּוּב חָדָשׁ.','תן אחד לכל חבר, ואז תתחיל עוד סיבוב.'],
 ['זְכֹר אֵיפֹה רָאִיתָ אֶת הַצּוּרָה.','זוכר איפה ראית את הצורה הזאת?'],
 ['חַפֵּשׂ אֶת הָאוֹת הַבָּאָה בַּשּׁוּרָה.','מה האות הבאה בשורה?'],
 ['לְמִי יֵשׁ פָּחוֹת?','למי יש פחות?'],
 ['זֶה יוֹתֵר מִדַּי. נַסֵּה בְּעִיטָה קְטַנָּה יוֹתֵר.','כמעט! בוא ננסה בעיטה קטנה יותר.']
])
;['ארבעה','חמישה','שישה','שבעה','שמונה','תשעה'].forEach((n,i)=>lines.set('הַבְקַע בְּדִיּוּק '+(i+4)+' שְׁעָרִים.','בוא נבקיע בדיוק '+n+' שערים. באיזו בעיטה נתחיל?'))
const baseClips={...clips},activeURLs=[],packKey='dean.voice.choice'
function applyMazal(){
 if(typeof mazalLines!=='object')return
 for(const [line,file] of Object.entries(mazalLines)){
  if(!clips[line]||String(clips[line]).startsWith('voice/mazal/'))clips[line]=file
  baseClips[line]=file
 }
 if(typeof rememberMazal==='function'){
  rememberMazal('תֵּן לְכָל חָבֵר בְּתוֹרוֹ.', mazalLines['תֵּן אֶחָד לְכָל חָבֵר, וְאָז הַתְחֵל סִבּוּב חָדָשׁ.'])
  rememberMazal('סמן שלוש חתיכות מתוך ארבע.', 'voice/mazal/dean_h08.mp3')
 }
}
applyMazal()
let database,activeVoice=null,activation=0
async function db(){
 if(database)return database
 return database=await new Promise((resolve,reject)=>{
 const r=indexedDB.open('dean-narration-v1',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('mp3')
 r.onsuccess=()=>resolve(r.result)
 r.onerror=()=>reject(Error('disk'))
 })
}
async function cache(id,blob){
 const d=await db()
 return new Promise((resolve,reject)=>{
 const tx=d.transaction('mp3',blob?'readwrite':'readonly'),store=tx.objectStore('mp3')
 const req=blob?store.put(blob,id):store.get(id)
 tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(Error('disk'))
 })
}
const clipID=(voice,text)=>'he-v3|'+voice+'|'+text
async function activate(voice){
 const job=++activation,fresh={}
 if(voice)for(const [label,text] of lines){
 const file=await cache(clipID(voice,text))
 if(!file)throw Error('disk')
 fresh[label]=file
 }
 if(job!==activation)return
 activeVoice=voice
 for(const url of activeURLs)URL.revokeObjectURL(url)
 activeURLs.length=0
 for(const label of lines.keys()){
 if(fresh[label]){clips[label]=URL.createObjectURL(fresh[label]);activeURLs.push(clips[label])}
 else if(baseClips[label])clips[label]=baseClips[label]
 else if(mazalLines[label])clips[label]=mazalLines[label]
 else delete clips[label]
 applyMazal()
 }
}
async function localVoices(){
 const d=await db()
 const keys=await new Promise((resolve,reject)=>{
  const r=d.transaction('mp3','readonly').objectStore('mp3').getAllKeys()
  r.onsuccess=()=>resolve(new Set(r.result));r.onerror=()=>reject(Error('disk'))
 })
 const ids=new Set([...keys].filter(k=>typeof k==='string'&&k.startsWith('he-v3|')).map(k=>k.split('|')[1]))
 const saved=localStorage.getItem(packKey)
 if(saved)ids.add(saved)
 return [...ids].map(id=>{
  const ready=[...lines.values()].filter(t=>keys.has(clipID(id,t)))
  return {id,ready,name:localStorage.getItem('dean.voice.name.'+id)||'קול שמור · '+id.slice(-5)}
 }).sort((a,b)=>Number(b.id===activeVoice)-Number(a.id===activeVoice)||b.ready.length-a.ready.length)
}
let syncStatus='הקול של סבתא מזל מוכן בכל המכשירים, בלי התחברות.',syncJob
function showSync(msg){
 syncStatus=msg
 const el=document.getElementById('syncInfo')
 if(el)el.textContent=msg
}
async function synchronize(){
 applyMazal()
 showSync(syncStatus)
 return [Object.keys(mazalLines||{}).length,syncStatus]
}
let startup=Promise.resolve()
async function voicePanel(){
 if(test)return
 const box=document.createElement('dialog')
 box.id='narration'
 box.innerHTML=`<h2>קריינות בעברית · ElevenLabs</h2>
 <p id="syncInfo" aria-live="polite">${syncStatus}</p>
 <p>המשחק משמיע את 31 ההוראות, 10 הרמזים וצלילי האותיות מהקבצים השמורים. אין צורך בחשבון ChatGPT.</p>
 <div id="savedVoices" aria-live="polite">בודק הקלטות בדפדפן הזה…</div>
 <details id="connect"><summary>קול מקומי נוסף, לא חובה</summary>
 <p>ההקלטות של מזל נשארות ברירת המחדל. קול נוסף נשמר רק בדפדפן הזה.</p>
 <p><a href="https://elevenlabs.io/app/developers/api-keys" target="_blank" rel="noopener noreferrer">יצירת מפתח מוגבל</a> עם הרשאות Voices Read ו־Text to Speech בלבד. המפתח נשלח ישירות ל־ElevenLabs ואינו נשמר במשחק.</p>
 <label>מפתח זמני <input dir="ltr" type="password" autocomplete="off" spellcheck="false"></label>
 <button id="voices">הצגת הקולות שלי</button>
 <section hidden><label>קול <select dir="ltr"></select></label>
 <button id="sample">הכנת דוגמה בתשלום לפי התוכנית</button>
 <audio controls hidden></audio>
 <button id="prepare" class="gold" hidden>הכנת יתר ההקלטות והפעלה</button></section>
 </details><p role="status"></p>
 <button id="original">שימוש בהקלטות המקוריות בלבד</button>
 <button id="dismiss">סגירה</button>`
 document.body.append(box);box.showModal()
 const get=x=>box.querySelector(x),key=get('input'),select=get('select'),out=get('[role=status]'),audio=get('audio')
 const controller=new AbortController()
 let previewURL,working=false,prefer=null,localURL,refreshID=0
 const library=get('#savedVoices'),connect=get('#connect')
 function stopLocal(){
  library.querySelector('audio')?.pause()
  if(localURL){URL.revokeObjectURL(localURL);localURL=null}
 }
 async function refresh(){
  const run=++refreshID
  await startup
  const entries=await localVoices()
  if(run!==refreshID||controller.signal.aborted)return
  stopLocal();library.replaceChildren()
  if(!entries.length){
   library.textContent='אין הקלטות של ElevenLabs בדפדפן הזה. אם כבר הכנתם אותן, פתחו את המשחק באותו דפדפן ובאותו מכשיר.'
   return
  }
  for(const {id,ready,name} of entries){
   const total=lines.size,complete=ready.length===total,on=activeVoice===id&&complete
   const card=document.createElement('div')
   card.className='voiceCard'+(on?' activeVoice':'')
   const heading=document.createElement('b'),count=document.createElement('p')
   heading.textContent=(on?'✓ הקול פעיל · ':complete?'מוכן להפעלה · ':'הפקה חלקית · ')+name
   count.textContent=ready.length+' מתוך '+total+' הקלטות שמורות בדפדפן הזה'
   card.append(heading,count)
   if(ready.length){
    const listen=document.createElement('button')
    listen.textContent='שמיעת דוגמה שמורה · ללא עלות'
    listen.onclick=async()=>{
     if(working)return
     try{
      stopLocal();audio.pause()
      const blob=await cache(clipID(id,ready[0]))
      if(!blob)throw Error()
      const player=card.querySelector('audio')||document.createElement('audio')
      player.controls=true;player.src=localURL=URL.createObjectURL(blob);card.append(player)
      player.play().catch(()=>{})
     }catch{out.textContent='לא ניתן לנגן את הקובץ. לא נשלחה בקשת הפקה.'}
    }
    card.append(listen)
   }
   if(!on){
    const btn=document.createElement('button')
    btn.textContent=complete?'הפעלה במכשיר הזה':'השלמת '+(total-ready.length)+' הקלטות חסרות'
    btn.onclick=async()=>{
     if(working)return
     if(complete){
      try{await enable(id)}catch{out.textContent='ההפעלה לא הושלמה. בדקו את האחסון בדפדפן.'}
     }else{
      prefer=id;reset();connect.open=true
      out.textContent='הכניסו מפתח ובחרו בהצגת הקולות. הקול השמור ייבחר אם הוא זמין. רק קבצים חסרים יופקו בתשלום.'
      key.focus()
     }
    }
    card.append(btn)
   }
   library.append(card)
  }
  get('#original').hidden=!activeVoice
 }
 async function enable(id){
  await startup;await activate(id);localStorage.removeItem('dean.original')
  localStorage.setItem(packKey,id)
  key.value='';clear();connect.open=false;prefer=null
  await refresh()
  out.textContent='הקול פעיל במכשיר הזה. אפשר לחזור למשחק. המפתח הזמני נמחק.'
  box.scrollTop=0
 }
 refresh().catch(()=>{library.textContent='לא ניתן לקרוא את האחסון בדפדפן. נסו חלון רגיל באותו מכשיר לפני הפקה נוספת.'})
 function clear(){get('#prepare').hidden=audio.hidden=true;audio.pause();if(previewURL)URL.revokeObjectURL(previewURL)}
 function reset(){clear();get('section').hidden=true;select.replaceChildren()}
 key.oninput=reset;select.onchange=()=>{clear();out.textContent=''}
 box.onclose=()=>{stopLocal();key.value='';controller.abort();clear();box.remove()}
 get('#dismiss').onclick=()=>box.close()
 async function api(path,body){
  if(!key.value.trim())throw Error('key')
  const opts={method:body?'POST':'GET',headers:{'xi-api-key':key.value.trim()},cache:'no-store',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal}
  if(body){opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(body)}
  const r=await fetch('https://api.elevenlabs.io/'+path,opts)
  if(!r.ok)throw Error(String(r.status))
  return r
 }
 function bind(id,fn){
 get('#'+id).onclick=async()=>{
 if(working)return
 working=true
 const controls=box.querySelectorAll('input,select,button:not(#dismiss)')
 controls.forEach(el=>el.disabled=true)
 try{await fn()}catch(e){
 out.textContent=({key:'הכניסו מפתח זמני.',disk:'אין גישה לאחסון במכשיר.',401:'בדקו את המפתח, ההרשאות ויתרת הקרדיטים.',403:'אין הרשאה לפעולה הזאת.',429:'המתינו מעט ונסו שוב.',422:'לא ניתן להפיק דיבור בקול הזה. נסו קול אחר.'})[e.message]||'החיבור לא הצליח. בדקו את הרשת וההרשאות. ההקלטות שהוכנו נשמרו.'
 if(!controller.signal.aborted)await refresh().catch(()=>{})
 }finally{controls.forEach(el=>el.disabled=false);working=false}
 }
 }
 bind('original',async()=>{await startup;localStorage.setItem('dean.original','1');localStorage.removeItem(packKey);await activate(null);applyMazal();box.close()})
 bind('voices',async()=>{
 reset();out.textContent='טוען קולות…'
 const voices=[]
 let next=''
 do{
 const res=await api('v2/voices?page_size=50'+(next?'&next_page_token='+encodeURIComponent(next):''))
 const data=await res.json();voices.push(...data.voices);next=data.has_more?data.next_page_token:''
 }while(next&&voices.length<500)
 const score=v=>(/hebrew|^he$/i.test(v.labels?.language)?2:0)+(v.labels?.gender==='female'?1:0)
 for(const v of voices.sort((a,b)=>score(b)-score(a)))select.add(new Option([v.name,v.labels?.language,v.labels?.gender].filter(Boolean).join(' · '),v.voice_id))
 if(!voices.length){out.textContent='לא נמצאו קולות בחשבון.';return}
 get('section').hidden=false
 if(prefer){
  select.value=prefer
  if(!select.value){out.textContent='הקול השמור לא נמצא בחשבון. בדקו את החשבון לפני הפקה חדשה.';get('section').hidden=true;return}
  if(await cache(clipID(prefer,texts[0])))await preview()
  else out.textContent='הדוגמה חסרה. הפקתה צורכת קרדיטים.'
  return
 }
 out.textContent='בחרו קול. הדוגמה והפקת ההקלטות משתמשות בקרדיטים. השמעה חוזרת בחינם.'
 })
 const texts=[...lines.values()]
 async function produce(text){
 const id=clipID(select.value,text),saved=await cache(id)
 if(saved)return saved
 const res=await api('v1/text-to-speech/'+encodeURIComponent(select.value)+'?output_format=mp3_44100_128',{text,model_id:'eleven_v3',language_code:'he'})
 const blob=await res.blob()
 if(!blob.size||!blob.type.startsWith('audio/'))throw Error('audio')
 await cache(id,blob);return blob
 }
 bind('sample',preview)
 async function preview(){
 if(!select.value)return
 stopLocal()
 localStorage.setItem('dean.voice.name.'+select.value,select.selectedOptions[0].textContent)
 clear();out.textContent='מכין דוגמה…'
 const sample=await produce(texts[0])
 previewURL=URL.createObjectURL(sample);audio.src=previewURL;audio.hidden=false
 let chars=0,n=0
 for(const t of texts)if(!await cache(clipID(select.value,t))){chars+=t.length;n++}
 out.textContent=n?'נותרו '+n+' הקלטות, '+chars+' תווים. ההפקה צורכת קרדיטים לפי התוכנית.':'כל ההקלטות מוכנות במכשיר.'
 get('#prepare').textContent=n?'הפקת '+n+' הקלטות חסרות והפעלה':'הפעלה במכשיר הזה'
 get('#prepare').hidden=false
 audio.play().catch(()=>{})
 }
 bind('prepare',async()=>{
 audio.pause()
 for(const [i,t] of texts.entries()){
 if(controller.signal.aborted)return
 out.textContent='מכין הקלטה '+(i+1)+' מתוך '+texts.length
 await produce(t)
 }
 if(!controller.signal.aborted)await enable(select.value)
 })
}
applyMazal()
if(!test){
 try{const selected=localStorage.getItem(packKey);if(selected&&!localStorage.getItem('dean.original'))startup=activate(selected).catch(()=>{})}catch{}
 if(new URLSearchParams(location.search).get('parents')==='voice')voicePanel()
}
