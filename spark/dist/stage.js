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
 return '<div class=guideHead><h2>'+['','Ocean field guide','Solar system','','Forest field guide','Animal field guide','Math workshop','Experiment station','World atlas','Word pictures','Body atlas'][t]+'</h2><b>'+(lips['lesson'+t+'_0']?'Tap to hear Punch':'Tap to explore')+'</b></div><div class=beasts>'+exhibits[t].map(([j,name,mark],k)=>`<button onclick="go(0,topic,${j})">${mark?'<b>'+mark+'</b>':'<img src="'+portrait(t,k)+'" alt="">'}<span>${icon(lips['lesson'+t+'_'+j]?'sound':'Discover',false,18)}</span><strong>${name}</strong></button>`).join('')+'</div>'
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
 return `<button class="actor a${n}" aria-label="${lips['lesson'+t+'_'+j]?'Hear Punch explain':'Explore'} ${t===1?'fish '+(n+1):name}" onclick="go(0,topic,${j})">${t===1?fish(n):t===2?'<b class=planet></b>':mark||'<img src="'+portrait(t,k)+'" alt="">'}${t===1?'':'<small>'+name+'</small>'}</button>`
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
 canopy(el)
 }
}

function canopy(el){
 const tree=`<svg class=tree viewBox="0 0 190 140" preserveAspectRatio="none"><path fill="#593423" d="M-8 145Q35 94 17 54L-5 22V0H36L47 50Q72 36 113 40L158 13L161 23L121 51Q89 50 56 74Q45 110 76 144Z"/><path fill="#955325" d="M1 143Q40 104 24 51L32 50Q43 82 38 99L43 130L30 112L16 143M46 68Q89 37 117 45L153 20L122 48Q84 48 46 76"/><path fill="#f5a456" d="M49 85L53 77Q44 104 70 140H56Q41 110 49 85"/><g fill="#10583e"><ellipse cx="16" cy="23" rx="80" ry="33"/><ellipse cx="99" cy="10" rx="62" ry="26"/><ellipse cx="158" cy="5" rx="38" ry="16"/></g>${Array.from({length:16},(_,i)=>`<path transform="translate(${i*11} ${i%3*7}) rotate(${i%2?24:-33})" fill="${['#20884b','#4aab49','#84c943','#297d40'][i%4]}" d="M0 0Q29 6 19 39Q-2 28 0 0"/>`).join('')}<path fill="#359849" d="M0 126Q14 89 21 129Q33 101 46 131Q70 108 89 141H0Z"/></svg>`
 el.insertAdjacentHTML('afterbegin',tree+tree.replace('class=tree','class="tree east"')+'<svg class=ropes width="100%" height="100%"><g class=twigs></g><path class=rope stroke="#53371f" stroke-width="5" stroke-linecap="round" fill="none"/><path class=fiber stroke="#9aca55" stroke-width="2" fill="none"/></svg>')
 const monkey=el.querySelector('.traveller'),stem=el.querySelector('.rope'),fiber=el.querySelector('.fiber')
 let span,width,height,anchors,count,started=performance.now(),active=false,raf
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function measure(){
  width=el.clientWidth;height=el.clientHeight
  count=width>820?6:4
  span=monkey.offsetWidth
  anchors=Array.from({length:count+1},(_,i)=>[width*(.09+.82*i/count),i%2?5:height*.19])
  el.querySelector('.twigs').innerHTML=anchors.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M-32 -34Q-26 6 9 0L26 -9" stroke="#674226" stroke-width="8" fill="none" stroke-linecap="round"/><path fill="#5dac36" d="M0 0Q16 -4 28 13Q7 15 0 0M-9 0Q-13 17 -28 17Q-24 3 -9 0"/></g>`).join('')
  draw(performance.now())
 }
 function draw(now){
  const time=reduced.matches?0:(now-started)/1620%(count*2)
  const phase=time>count?2*count-time:time,step=Math.min(count-1,Math.floor(phase)),p=phase-step
  const [x1,y1]=anchors[step],[x2,y2]=anchors[step+1]
  const ease=(1-Math.cos(Math.PI*p))/2,arc=Math.sin(Math.PI*p)
  const x=x1+(x2-x1)*ease,y=y1+(y2-y1)*ease+10+arc*(height-span-24)
  const tilt=Math.cos(p*Math.PI)*arc*44+(step%2?-6:6)*Math.cos(p*Math.PI)
  monkey.style.transform='translate('+(x-span/2)+'px,'+(y-5)+'px) rotate('+tilt+'deg)'
  const [ax,ay]=anchors[step+(p>.5?1:0)]
  const path='M'+ax+' '+ay+' Q'+(ax+x)/2+' '+(y+6)+' '+x+' '+y
  stem.setAttribute('d',path);fiber.setAttribute('d',path)
 }
 function update(now){draw(now);raf=requestAnimationFrame(update)}
 function motion(){
  cancelAnimationFrame(raf)
  if(active&&!reduced.matches&&!document.hidden)raf=requestAnimationFrame(update)
  else draw(performance.now())
 }
 measure()
 new ResizeObserver(measure).observe(el)
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;motion()}).observe(el)
 reduced.addEventListener('change',motion);document.addEventListener('visibilitychange',motion)
}

