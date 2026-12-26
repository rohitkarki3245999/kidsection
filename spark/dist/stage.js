const exhibits={
 1:[[0,'Octopus'],[1,'Sea turtle'],[5,'Dolphin'],[7,'Clownfish']],
 2:[[0,'Saturn'],[1,'Moon'],[2,'Sun'],[4,'Mars']],
 4:[[0,'Honeybee'],[1,'Squirrel'],[2,'Seedling'],[6,'Mushrooms']],
 5:[[0,'Elephant'],[1,'Penguin'],[3,'Giraffe'],[6,'Owl']],
 6:[[0,'Counting','🍌 🍌 🍌'],[1,'Addition','2 + 1'],[4,'Triangles','△'],[6,'Fractions','½']],
 7:[[0,'Ice'],[1,'Magnets'],[4,'Bubbles'],[9,'Temperature']],
 8:[[0,'Globe'],[2,'Islands'],[5,'Rivers'],[7,'Volcanoes']],
 9:[[0,'A for apple'],[1,'B for bear'],[2,'C for cat'],[6,'One dog, two dogs']],
 10:[[0,'Heart'],[1,'Lungs'],[2,'Brain'],[8,'Eyes']]
}
const rows=[0,0,1,0,2,3,0,4,5,6,7]
function portrait(t,k){return 'tile'+(rows[t]*4+k)+'.webp'}
function habitat(t){
 return [1,2,5].includes(t)?'realm'+t:t===3?'valley':'world'+(t>3?t-2:t-1)
}
function decorate(){
 const t=mode===0?topic:mode===1&&list[pos]!=null?data[list[pos]][0]:0
 document.body.dataset.realm=t
 document.body.style.setProperty('--view','url('+habitat(t||4)+'.webp)')
 document.body.style.setProperty('--deep',['','#003951','#100e36','#102e22','#113d2d','#0a3226','#e7f6fc','#26174c','#0a3b52','#432046','#571933'][t])
}
function gallery(t){
 return '<div class=guideHead><h2>'+['','Ocean field guide','Solar system','','Forest field guide','Animal field guide','Math workshop','Experiment station','World atlas','Word pictures','Body atlas'][t]+'</h2><b>Tap to hear Punch</b></div><div class=beasts>'+exhibits[t].map(([j,name,mark],k)=>`<button onclick="go(0,topic,${j})">${mark?'<b>'+mark+'</b>':'<img src="'+portrait(t,k)+'" alt="">'}<span>${icon('sound',false,18)}</span><strong>${name}</strong></button>`).join('')+'</div>'
}
function fish(k){
 const c=['#ff8b14','#30bfee','#ffcf2c'][k]
 return `<svg viewBox="0 0 150 110" aria-hidden="true"><g stroke="#301e37" stroke-width="4" stroke-linejoin="round" fill="${c}"><path class=tail d="M99 55 Q137 20 145 25 Q139 56 145 86 Q129 85 99 55Z"/><path d="M38 33 Q58 -8 100 18 L92 42"/><path d="M7 60 Q41 -6 116 54 Q52 123 7 60"/><path fill="white" d="M44 29 Q33 58 52 86 L72 83 Q51 55 63 29Z M86 38 L93 72 L104 65 L100 45Z"/><circle fill="white" cx="30" cy="50" r="11"/><circle cx="28" cy="50" r="5" fill="#211838"/><path fill="none" d="M12 65 Q23 73 30 63"/><path class=fin d="M62 60 Q73 52 83 56 L79 74 Q66 71 62 60Z"/></g></svg>`
}
function moving(t){
 if(!exhibits[t])return ''
 let set=t===1?[3,3,3]:t===2?[0,3,1]:t===6?[1,2,3]:[0,2,3]
 return '<div class=actors>'+set.map((k,n)=>{
 let [j,name,mark]=exhibits[t][k]
 return `<button class="actor a${n}" aria-label="Hear Punch explain ${t===1?'fish '+(n+1):name}" onclick="go(0,topic,${j})">${t===1?fish(n):t===2?'<b class=planet></b>':mark||'<img src="'+portrait(t,k)+'" alt="">'}${t===1?'':'<small>'+name+'</small>'}</button>`
 }).join('')+'</div>'
}
function lessonImage(i,t){
 const index=data.filter((f,h)=>f[0]===t&&h<i).length
 const k=exhibits[t]?.findIndex(x=>x[0]===index)
 if(t===3&&[0,1,2,4,7,8,9].includes(index))return '<img src="dino'+[0,1,8,0,2,0,0,4,1,0][index]+'.webp" alt="">'
 if(t!==6&&k>=0)return '<img src="'+portrait(t,k)+'" alt="">'
 return art(i,t)
}
function trail(){
 let el=document.getElementById('trail')
 if(!el){
 el=document.createElement('div');el.id='trail';el.setAttribute('aria-hidden','true')
 $('header').after(el)
 const head=punch().split('<g class=head>')[1].split('<g class=plush>')[0]
 const defs=punch().split('<defs>')[1].split('</defs>')[0]
 el.innerHTML=`<div class=vine></div><div class=traveller><svg viewBox="0 0 560 520"><defs>${defs}</defs><g class=hang><path d="M290 331 Q430 262 498 352 T464 440 Q424 433 450 401" fill="none" stroke="#614b48" stroke-width="32" stroke-linecap="round"/><ellipse cx="270" cy="323" rx="99" ry="118" fill="url(#fur)"/><ellipse cx="270" cy="330" rx="69" ry="80" fill="url(#gold)"/>${[0,1].map(d=>`<g class="limb hand${d}"><path d="M${d?338:183} 290 Q${d?450:84} 209 ${d?391:135} 48" stroke="#614b48" stroke-width="51" fill="none"/><ellipse cx="${d?391:135}" cy="51" rx="43" ry="36" fill="url(#peach)"/></g><g class="foot foot${d}"><path d="M${d?315:209} 390 l${d?53:-53} 59" stroke="#544248" stroke-width="56" stroke-linecap="round"/><circle cx="${d?368:156}" cy="449" r="32" fill="url(#peach)"/></g>`).join('')}<g transform="translate(88 40) scale(.68)"><g class=head>${head}</g></g></svg></div>`.replace(/id="(\w+)"/g,'id="trail$1"').replace(/url\(#/g,'url(#trail')
 }
}

