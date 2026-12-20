const titles=['סְקֵייטְפַּארְק','חוֹף הַגְּלִישָׁה','כַּדּוּרֶגֶל','כַּדּוּרְסַל','קָפּוֹאֵירָה','הַמַּאֲפִיָּה','צוּרוֹת','אִי הָאוֹתִיּוֹת']
const prompts=[
['אֵיזֶה מִסְפָּר בָּא אַחֲרֵי חָמֵשׁ?','אֵיזֶה מִסְפָּר חָסֵר?','מָה הַמִּסְפָּר הֲכִי גָּדוֹל?','מָה הַמִּסְפָּר הֲכִי קָטָן?','אֵיזֶה מִסְפָּר בָּא לִפְנֵי שְׁמוֹנֶה?'],
['כַּמָּה גַּלְשָׁנִים יֵשׁ בְּיַחַד?','כַּמָּה נִשְׁאֲרוּ בַּמַּיִם?','אֵיזֶה מִסְפָּר חָסֵר?','כַּמָּה גַּלְשָׁנִים יֵשׁ בְּיַחַד?','אֵיזֶה מִסְפָּר בָּא אַחֲרֵי תֵּשַׁע?'],
['כַּמָּה כַּדּוּרִים יֵשׁ בְּיַחַד?','כַּמָּה נִשְׁאֲרוּ מִחוּץ לַשַּׁעַר?','כַּמָּה כַּדּוּרִים צָרִיךְ לְהוֹסִיף?','כַּמָּה שַׂחְקָנִים יֵשׁ בִּשְׁתֵּי הַקְּבוּצוֹת?','כַּמָּה כַּדּוּרִים הָיוּ בַּהַתְחָלָה?'],
['כַּמָּה כַּדּוּרִים יֵשׁ בְּיַחַד?','כַּמָּה נִשְׁאֲרוּ מִחוּץ לַסַּל?','כַּמָּה סַלִּים חֲסֵרִים עַד 8?','כַּמָּה כַּדּוּרִים יֵשׁ בְּיַחַד?','עִם כַּמָּה כַּדּוּרִים הִתְחַלְתָּ?'],
['אֵיזֶה מִסְפָּר חָסֵר?','כַּמָּה יְלָדִים יֵשׁ בִּשְׁתֵּי הַשּׁוּרוֹת?','כַּמָּה רַקְדָנִים נִשְׁאֲרוּ?','כַּמָּה רַקְדָנִים חֲסֵרִים עַד 10?','כַּמָּה רַקְדָנִים הָיוּ בַּהַתְחָלָה?'],
['בְּחַר חֲצִי מֵהָעוּגָה.','בְּחַר רֶבַע מֵהָעוּגָה.','בְּחַר שְׁנֵי רְבָעִים מֵהָעוּגָה.',...Array(2).fill('כַּמָּה מָאפִינְס הָיוּ לְתוֹם בַּהַתְחָלָה?'),'בְּחַר חֲצִי מֵהָעוּגָה.','בְּחַר שְׁלוֹשָׁה רְבָעִים מֵהָעוּגָה.','כַּמָּה רְבָעִים יֵשׁ בְּעוּגָה שְׁלֵמָה?','כַּמָּה מָאפִינְס הָיוּ לְתוֹם בַּהַתְחָלָה?','חַלֵּק שָׁוֶה בְּשָׁוֶה. כַּמָּה לְכָל חָבֵר?'],
['אֵיפֹה הַמְּשֻׁלָּשׁ?','אֵיפֹה הָרִבּוּעַ?','אֵיפֹה הָעִגּוּל?','אֵיזוֹ צוּרָה הִיא מַלְבֵּן?','לְאֵיזוֹ צוּרָה יֵשׁ שֵׁשׁ צְלָעוֹת?','לְאֵיזוֹ צוּרָה יֵשׁ שָׁלוֹשׁ פִּנּוֹת?','לְאֵיזוֹ צוּרָה יֵשׁ חָמֵשׁ צְלָעוֹת?','לְאֵיזוֹ צוּרָה יֵשׁ אַרְבַּע צְלָעוֹת שָׁווֹת?','אֵיפֹה הָרִבּוּעַ הַמְּסוֹבָב?','לְאֵיזוֹ צוּרָה אֵין פִּנּוֹת?'],
worlds[7].steps.map(([,letter,,question])=>{
 const word={ג:'גַּלְשָׁן',כ:'כַּדּוּר',ש:'שֶׁמֶשׁ',ן:'גַּלְשָׁן',ם:'יָם'}[letter]
 if(!word)return question
 const action='ןם'.includes(letter)?'נִגְמֶרֶת':'מַתְחִילָה'
 return 'בְּאֵיזוֹ אוֹת '+action+' הַמִּלָּה '+word+'?'
})
]
worlds.forEach((w,i)=>{w.name=titles[i];w.goal=['עַל הָרַמְפָּה','בַּמַּיִם','בַּשַּׁעַר','בַּסַּל','בַּמַּעְגָּל'][i]})
const star='<svg viewBox="0 0 50 50" aria-hidden="true"><path d="M25 4L32 17 47 19 36 30 39 45 25 38 11 45 14 30 3 19 18 17Z" stroke="#eb8308" stroke-width="4" stroke-linejoin="round" fill="#ffda35"/></svg>'
function token(){
const paths=[
'<g transform="rotate(-28 50 50)"><path fill="#256396" d="M20 49h60v12H20z"/><path fill="#22c38b" stroke="#096286" stroke-width="4" d="M6 33Q15 41 26 41H74Q85 41 94 33Q94 53 74 53H26Q6 53 6 33Z"/><circle cx="26" cy="64" r="10" fill="#ffc739" stroke="#372e63" stroke-width="6"/><circle cx="74" cy="64" r="10" fill="#ffc739" stroke="#372e63" stroke-width="6"/></g>',
'<g transform="rotate(35 50 50)"><path fill="#ff575c" stroke="#a63550" stroke-width="4" d="M50 3Q17 30 34 93H66Q83 30 50 3Z"/><path stroke="white" stroke-width="8" d="M29 53L71 32M29 71L71 50"/></g>',
'<circle cx="50" cy="50" r="43" fill="white" stroke="#182e50" stroke-width="5"/><path fill="#182e50" d="M50 29L70 44 62 65H38L30 44ZM32 11L50 22 68 11ZM10 30L20 46 7 58ZM90 30L80 46 93 58ZM17 78L36 74 43 92ZM83 78L64 74 57 92Z"/><path stroke="#182e50" stroke-width="3" d="M50 16V35M15 44H81M42 58L31 81M58 58L69 81"/>',
'<circle cx="50" cy="50" r="43" fill="#ff8822" stroke="#662f29" stroke-width="5"/><path fill="none" stroke="#662f29" stroke-width="4" d="M7 50H93M50 7V93M20 19Q55 50 20 81M80 19Q45 50 80 81"/>',
'<circle cx="49" cy="16" r="12" fill="#ff9423"/><path stroke="#2361ad" stroke-width="13" stroke-linecap="round" fill="none" d="M14 18L44 39 85 26M44 39L54 60 34 89M54 60L89 74"/>'
]
return '<svg aria-hidden="true" viewBox="0 0 100 100">'+paths[index]+'</svg>'
}
const photo=i=>'<img alt="" src="team'+i+'.webp">'
function avatar(w){return '<div class="avatar">'+photo(index)+'<small>'+w.boy+'</small></div>'}
profile.progress??={}
profile.laps??={}
for(const i of profile.challengeMedals)profile.laps[i]||=1
function rank(i){return 1+(profile.laps[i]||0)}
const available=i=>!!worlds[i]
function checkpoint(i){return profile.progress[i]??(profile.medals.includes(i)&&!profile.challengeMedals.includes(i)?10-challenges[i].length:0)}
function upcoming(){
 if(profile.progress[profile.last]!=null)return profile.last
 const lowest=Math.min(...worlds.map((_,i)=>rank(i)))
 return worlds.findIndex((_,i)=>rank(i)===lowest)
}
function map(){
const next=upcoming()
return '<section class="lead"><h1>לִיגַת הַחַיּוֹת</h1></section><div class="route">'+worlds.map((w,i)=>{
let n=checkpoint(i),won=profile.challengeMedals.includes(i)
return '<button data-act="start" data-value="'+i+'" class="'+(next===i?'next':'')+'">'+photo(i)+'<span class="rank">רָמָה '+rank(i)+'</span><b>'+w.name+'</b>'+(won?'<span class="medal">'+star+'</span>':'')+'<span class="meter"><i style="width:'+10*n+'%"></i></span></button>'
}).join('')+'</div><button class="gold go" data-act="start" data-value="'+next+'">'+(checkpoint(next)?'נַמְשִׁיךְ':'בּוֹא נְשַׂחֵק')+' · '+titles[next]+'</button>'
}
function visual(){
const t=state.illustration
if(index===5&&state.sourceTurn===7)return '<div class="cake sample">'+('<span></span>'.repeat(4))+'</div>'
if(index===5&&state.sourceTurn===9)return '<div class="groups">'+[0,1].map(i=>'<div><b>חָבֵר '+(i+1)+'</b><span>'+('🧁'.repeat(Math.floor((state.items.size+1-i)/2)))+'</span></div>').join('')+'</div><button class="share" data-act="share" '+(state.items.size===6||state.correct?'disabled':'')+'>'+('🧁'.repeat(6-state.items.size)||'✓')+'</button>'
let [a,b]=t.match(/\d+/g)?.map(Number)||[3,3], plus=t.includes('+'), minus=t.includes('−'), missing=t.includes('?'), groups=t.includes('⚪')
let math=groups?'3 + 3 + 3':t
let line='<div class="number-clue" dir="ltr">'+math+'</div>'
if(!plus&&!minus&&!groups)return line
const n=groups?9:plus&&missing?b:minus&&!missing?a:a+b
return line+'<div class="model" dir="ltr">'+Array.from({length:n},(_,i)=>{
let type=groups?'team'+Math.floor(i/3):plus&&missing?(i<a?'base':'hole'):minus&&!missing?(i>=a-b?'gone':''):(i>=a?'other':'')
return '<button data-act="mark" data-value="'+i+'" class="'+type+(state.items.has(i)?' marked':'')+'" aria-label="פְּרִיט '+(i+1)+'" '+(state.correct||['gone','base'].includes(type)?'disabled':'')+'>'+token()+'</button>'
}).join('')+'</div>'
}
function guide(){
if(state.kind==='recognize')return index===6?'עֲקֹב עִם הָאֶצְבַּע אַחֲרֵי הַקַּו.':'הַקְשֵׁב שׁוּב וְאֱמֹר בְּקוֹל.'
if(state.kind==='story')return 'תִּסְפּוֹר אֶת שְׁתֵּי הַקְּבוּצוֹת יַחַד.'
if(state.kind==='fraction')return state.target===state.total/2?'חַלֵּק לִשְׁתֵּי קְבוּצוֹת שָׁווֹת.':'כָּל חֲתִיכָה הִיא רֶבַע.'
if(state.kind!=='number')return state.ready&&state.kind!=='move'?'תִּסְפּוֹר שׁוּב, אֶחָד אֶחָד.':state.ready?'תִּסְפּוֹר לְאַט אֶת מָה שֶׁנִּשְׁאַר.':'לְחַץ עַל פְּרִיט אֶחָד בְּכָל פַּעַם.'
const t=state.illustration||''
if(index===5)return state.sourceTurn===9?'תֵּן לְכָל חָבֵר בְּתוֹרוֹ.':'תִּסְפּוֹר אֶת הַחֲתִיכוֹת.'
if(!t)return 'הַשְׁוֵה אֶת גֹּבַהּ הַמִּגְדָּלִים.'
if(t.includes('+ ?'))return 'מַלֵּא רַק אֶת הַמְּקוֹמוֹת הָרֵיקִים.'
if(t.startsWith('? −'))return 'חַבֵּר אֶת מָה שֶׁיָּצָא לְמָה שֶׁנִּשְׁאַר.'
if(t.includes('−'))return 'תִּסְפּוֹר רַק אֶת מָה שֶׁנִּשְׁאַר.'
if(t.includes('+')||t.includes('⚪'))return 'הַמְשֵׁךְ לִסְפֹּר מֵהַקְּבוּצָה הָרִאשׁוֹנָה.'
return index===4?'קְפֹץ בִּשְׁתַּיִם.':'תִּסְפּוֹר בְּקוֹל לְפִי הַסֵּדֶר.'
}
function surfPatternStage(s,done,art){
const unitLen=s.unitLen||s.seq.length
const teach=s.teach
const groups=[0,1].map(g=>{
 const cells=s.prefix.slice(g*unitLen,(g+1)*unitLen).map((x,j)=>{
  const idx=g*unitLen+j
  const pulse=teach!=null&&(idx===teach||idx===teach+unitLen)
  return '<span class="surfCell'+(pulse?' teach':'')+(s.help&&idx===unitLen+done?' cue':'')+'">'+(idx===0?'<em class="startBadge">1</em>':'')+art(x)+'</span>'
 }).join('')
 return '<div class="surfGroup" aria-label="קבוצה '+(g+1)+'"><small>קְבוּצָה '+(g+1)+'</small>'+cells+'</div>'
}).join('')
return '<div class="surfBoard"><div class="surfExample" dir="rtl"><span class="surfArrow" aria-hidden="true">←</span>'+groups+'</div><div class="surfDivider" dir="rtl"><span>עַכְשָׁיו אַתָּה מַמְשִׁיךְ</span></div><div class="row surfAnswer" dir="rtl">'+s.seq.map((v,i)=>'<span class="spot '+(i===done?'now':'')+'">'+(i<done?art(v):'?')+'</span>').join('')+'</div><div class="row surfPicks" dir="rtl">'+s.pool.map((v,i)=>'<button class="gameBtn" data-act="game" data-value="'+i+'" '+(s.correct?'disabled':'')+'>'+art(v)+'</button>').join('')+'</div></div>'
}
function shape(v){
const forms={'▲':'50,8 94,88 6,88','▰':'5,24 95,24 95,76 5,76','◆':'50,6 78,50 50,94 22,50','⬠':'50,5 95,39 77,92 23,92 5,39','⬡':'27,10 73,10 96,50 73,90 27,90 4,50','tilted-square':'50,4 96,50 50,96 4,50'}
return '<svg viewBox="0 0 100 100" fill="currentColor">'+(v==='●'?'<circle cx="50" cy="50" r="42"/>':forms[v]?'<polygon points="'+forms[v]+'"/>':'<rect x="12" y="12" width="76" height="76"/>')+'</svg>'
}
function reward(){
if(!reduced.matches)for(let i=0;i<25;i++){
let bit=document.createElement('i')
bit.className='confetti'
bit.style.cssText='left:'+Math.random()*100+'%;background:'+['#ffbe00','#08cfac','#fb5277','#5facff'][i%4]
document.body.append(bit)
bit.animate([{transform:'translateY(0)'},{transform:'translateY(110vh) rotate(630deg)'}],{duration:1050+Math.random()*600}).finished.then(()=>bit.remove())
}
}
const speaker='<svg viewBox="0 0 32 32" width="28" aria-hidden="true"><path fill="currentColor" d="M2 11H8L16 4V28L8 21H2Z"/><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M20 10Q26 16 20 22M25 5Q35 16 25 27"/></svg>'
