const species=[
 ['Tyrannosaurus rex',12,1,'68–66','A heavy tail helped balance that huge head. Look at the teeth. Some were as big as bananas!',0],
 ['Triceratops',9,0,'68–66','Count the horns. Two above the eyes and one on the nose! Its beak snipped off plants.',1],
 ['Brachiosaurus',22,0,'152–145','Its front legs were longer than its back legs. That gave it high shoulders and helped it reach the treetops.',4],
 ['Stegosaurus',9,0,'152–145','Two rows of plates stood along its back. The spikes at the end of its tail helped it fight off attackers.',5],
 ['Velociraptor',1.8,1,'74–70','This feathered hunter had a curved claw on each back foot. Much of its length was tail!',7],
 ['Ankylosaurus',8,0,'68–66','Bony armour covered its back. A heavy club at the tip of its tail could swing from side to side.',6],
 ['Parasaurolophus',9,0,'77–73','Air could travel through long tubes inside its crest. It may have made a deep call like a horn.',3],
 ['Spinosaurus',14,1,'99–94','Long bones on its back held up a giant sail. Its narrow jaws and pointed teeth were great for catching fish.',9]
]
const worlds=['','Ocean depths','Outer space','Dinosaur Valley','Into the wild','Jungle safari','Math whiteboard','Science lab','Planet Earth','Word forest','Inside your body']
const teasers=['','Tap a swimming fish to learn how it breathes.','Tap a planet or the Moon to hear Punch.','Meet the giants that once ruled our planet.','Follow the tiny clues hidden in the forest.','Meet wild neighbours from around the world.','Spot patterns and play with numbers.','Find out how everyday things work.','Travel across oceans, mountains and continents.','Play with sounds, stories and letters.','Take a tour from your head to your toes.']
function atlas(t){
 const d=t===3,order=[3,1,2,4,5,6,7,8,9,10],world=habitat(t)
 list=data.map((_,i)=>i).filter(i=>data[i][0]===t)
 topics.hidden=false
 topics.innerHTML=order.map(i=>`<button aria-pressed="${t===i}" class="${t===i?'on':''}" onclick="go(0,${i})"><span>${emoji[i]}</span>${names[i]}</button>`).join('')
 const selected=$('#topics .on')
 topics.scrollLeft=selected.offsetLeft-topics.offsetLeft-(topics.clientWidth-selected.offsetWidth)/2
 feed.className='atlas'
 feed.innerHTML=`<section class="land ${d?'valley':''}" style="--art:url(${world}.webp)">
 ${d?`<svg class=flight viewBox="0 0 120 48" aria-hidden=true>${['0 0','49 18','80 1'].map((xy,i)=>`<g transform="translate(${xy}) scale(${1-i*.22})"><path d="M0 0L17 7L23 14L28 9L49 3L30 14L25 18L14 20L20 16L14 12Z"/></g>`).join('')}</svg>
 <button class="pin tooth" aria-label="Inspect T. rex" onclick="specimen(0)">+</button><button class="pin fossil" aria-label="Discover fossil clues" onclick="go(0,3,5)">+</button>`:moving(t)}
 ${Array.from({length:14},(_,i)=>`<i style="left:${i*7}%;animation-delay:-${i*1.3}s"></i>`).join('')}
 <div class=legend><strong>${icon('Discover')} WONDERPOP ENCYCLOPEDIA</strong><h1>${worlds[t].replace(/ (\S+)$/,' <em>$1</em>')}</h1><p>${teasers[t]}</p><button onclick="${d?'specimen(0)':'go(0,topic,0)'}">${icon('Animal books')} Start exploring <span>→</span></button></div></section>
 ${d?`<div class=guideHead><h2>Dinosaur field guide</h2><div class=diets>${['All dinos','🌿 Plant eaters','🍖 Meat eaters'].map((v,i)=>`<button aria-pressed="${!i}" onclick="filterDinos(${i})">${v}</button>`).join('')}</div></div><div class=beasts></div>`:gallery(t)}
 <div class=guideHead><h2>${names[t]} · Lessons & quizzes</h2><b>${list.filter(i=>state.won.includes(i)).length} / 10 solved</b></div>
 <div class=chapters>${list.map((i,j)=>`<button onclick="go(0,topic,${j})"><b>${data[i][6]||['🐙','🪐','🦖','🐝','🐢','🌙','🦕','🐿️'][i]}</b>${data[i][1]}<span>${state.won.includes(i)?'✓':'›'}</span></button>`).join('')}</div>
 ${d?'<small>Illustrations are artist impressions. Sizes and dates are estimates. Reference · Natural History Museum, Dino Directory.</small>':''}`
 if(d)filterDinos(0)
}
function filterDinos(k){
 document.querySelectorAll('.diets button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 $('.beasts').innerHTML=species.map(([name,size,meat],i)=>k&&meat!==k-1?'':`<button onclick="specimen(${i})"><img alt="" src="dino${i}.webp"><span>${meat?'🍖 Meat eater':'🌿 Plant eater'}</span><strong>${name}</strong></button>`).join('')
}
function specimen(i){
 let [name,size,meat,time,fact,j]=species[i],era=i===2||i===3?'Late Jurassic':'Late Cretaceous'
 pop(`<div class=specimen><img src="dino${i}.webp" alt=""><button class=lessonPal onclick="speakPage(11,${i})" aria-label="Hear Punch again">${punch()}</button><h2>${name}</h2><b>${era} · ${time} million years ago</b><p>${fact}</p><strong>${meat?'🍖 Meat eater':'🌿 Plant eater'} · About ${size} m long</strong><div class=ruler><div style="width:${100*size/22}%"></div></div><small>Length compared with a 22 m Brachiosaurus</small><button class=primary onclick="modal.close();go(0,3,${j})">Try a dinosaur lesson →</button><button onclick="specimen(${(i+1)%8})">Next · ${species[(i+1)%8][0]}</button></div>`)
 modal.scrollTop=0
 speakPage(11,i)
}
