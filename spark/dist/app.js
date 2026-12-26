const $=s=>document.querySelector(s),feed=$('#feed'),modal=$('dialog'),panel=$('#panel'),topics=$('#topics')
const shapes={'Animal books':'M12 6Q7 2 2 5v15q5-3 10 1 5-4 10-1V5q-5-3-10 1v15',Games:'M7 5h10q4 0 5 12q0 5-6-1H8q-6 6-6 1Q3 5 7 5Zm-1 6h4m-2-2v4m7-1h.1m2-2h.1',
Discover:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M16 8l-2.5 5.5L8 16l2.5-5.5Z',
Saved:'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5Z',
'My badges':'M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v5m-5 1h10',
people:'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 3 0 7M18 15q4 1 4 6',
sound:'M3 9h4l5-5v16l-5-5H3ZM16 9q3 3 0 6m3-10q6 7 0 14',
heart:'M12 21C-9 8 7-2 12 7c5-9 21 1 0 14Z',bolt:'M14 2L4 14h7l-1 8 10-12h-7Z',
up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7',mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 7v3'}
function icon(k,f=false,w=22){return '<svg aria-hidden=true width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="'+(f?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[k]+'"/></svg>'}
const names=['All topics','Ocean','Space','Dinosaurs','Nature'],emoji=['🌈','🌊','🪐','🦖','🌱']
const data=[
[1,'Octopuses have three hearts!','Two hearts pump blood to the gills to pick up oxygen. The third sends that oxygen-rich blood around the rest of the body.','How many hearts pump blood to the gills?','One|Two|Three',1],
[2,'Saturn’s rings are mostly ice!','From far away, the rings look solid. Up close, you’d see countless pieces of ice, from tiny grains to chunks as big as mountains.','What makes up most of Saturn’s rings?','Ice|Clouds|Sand',0],
[3,'T. rex kept growing new teeth!','When a tooth fell out, another grew in its place. A T. rex could replace its teeth many times throughout its life.','What happened after T. rex lost a tooth?','It grew a horn|It stopped eating|A new tooth grew',2],
[4,'Honeybees dance to give directions!','A worker bee wiggles as she moves across the honeycomb. The angle tells other bees which way to fly, and a longer wiggle means a longer trip.','What does a longer wiggle mean?','More flowers|A longer trip|Time to sleep',1],
[1,'Sea turtles breathe air!','Like us, sea turtles have lungs. They swim up to take a breath, then dive back down to find food or rest.','How does a sea turtle get air?','It breathes at the surface|Through its shell|It uses gills',0],
[2,'The Moon borrows its shine!','Moonlight is sunlight bouncing off the Moon. As the Moon travels around Earth, we see different amounts of its sunny side.','Where does moonlight come from?','City lights|Moon volcanoes|The Sun',2],
[3,'Triceratops means three-horned face!','Two long horns grew above its eyes and a shorter one sat on its nose. This plant eater also had a wide bony frill behind its head.','Where was its shorter horn?','On its nose|On its tail|On its foot',0],
[4,'Squirrels help plant forests!','Squirrels bury acorns to eat later. Some stay hidden in the soil and sprout into new oak trees.','What can a buried acorn grow into?','A pine tree|An oak tree|A sunflower',1]]
let mode=0,topic=0,pos=0,list=[],state=JSON.parse(localStorage.wonder||'{"saved":[],"liked":[],"won":[]}')
function persist(){localStorage.wonder=JSON.stringify(state)}
function pop(html){stopTalk();panel.innerHTML=html;modal.showModal()}
$('#close').onclick=()=>{stopTalk();modal.close()};modal.addEventListener('cancel',()=>stopTalk());modal.addEventListener('close',()=>{let el=$('.lessonPal');if(el&&!el.children.length)el.innerHTML=punch();if(!modal.open&&mode!==6&&!$('.lessonPal'))stopTalk()})
function go(m=0,t=0,p=m===0?-1:0){window.scrollTo(0,0);mode=m;topic=m===0?t||3:t;pos=p;render()}
$('#logo').onclick=()=>go(4)
$('#parent').innerHTML=icon('people')+'For parents'
function render(quiet=false){
stopTalk();clearTimeout(waitGame);feed.className='';trail();decorate();document.body.classList.toggle('welcome',mode===4);topics.hidden=mode!==0;
$('nav').innerHTML=['Discover','Animal books','Games','Saved','My badges'].map((x,j)=>{let i=[0,6,3,1,2][j];return '<button class="'+(mode===i?'on':'')+'" onclick="go('+i+')">'+icon(x)+x+'</button>'}).join('')
document.body.classList.toggle('exploring',mode===0)
topics.hidden=true
if(mode===0&&pos<0)return atlas(topic)
topics.innerHTML=''
if(mode===6)return libraryView();if(mode===4)return welcome();if(mode===5)return choose();if(mode===3)return games();if(topic)topics.children[topic]?.scrollIntoView({inline:'nearest',block:'nearest'})
list=data.map((_,i)=>i).filter(i=>mode===1?state.saved.includes(i):!topic||data[i][0]===topic)
if(mode===0&&!topic)list=Array.from({length:100},(_,i)=>list.filter(j=>data[j][0]===1+i%10)[Math.floor(i/10)]);if(mode===2){feed.innerHTML='<h1>My badges</h1><p>'+state.won.length+' of 100 quizzes solved. Solve 10 quizzes in a topic to earn its badge.</p><div class=grid>'+names.slice(1).map((x,j)=>{let n=state.won.filter(i=>data[i][0]===j+1).length;return '<div class=tile><b class="'+(n<10?'muted':'')+'">'+emoji[j+1]+'</b><h3>'+x+' explorer</h3>'+(n===10?'Earned!':n+' / 10')+'</div>'}).join('')+'</div>';return}
if(mode===0&&pos>=list.length)return go(0,topic);if(mode===1)decorate();if(pos>=list.length){feed.innerHTML='<div class=tile><b>'+(list.length?'🎉':'🔖')+'</b><h2>'+(list.length?'You reached the end!':'No saved facts yet')+'</h2><p>'+(list.length?'Take a break. What’s one thing you could teach a friend?':'Tap the bookmark on a fact to keep it here.')+'</p><button class=primary onclick="go()">Explore all topics</button></div>';return}
let i=list[pos],[t,title,body]=data[i],s=state.saved.includes(i),l=state.liked.includes(i)
feed.innerHTML=(mode===0?`<button class=goBack onclick="go(0,topic)">← Back to ${names[topic]}</button>`:"")+`<article class=card><div class=pic>${lessonImage(i,t)}<div class=label>${emoji[t]} ${names[t]}</div><div class=tools><button aria-label="Save fact" aria-pressed="${s}" class="${s?'active':''}" onclick="toggle('saved',${i})">${icon('Saved',s)}</button></div></div><div class=copy>${guidePal(i)}<h1>${title}</h1><p>${body}</p><div class=line><button class="like ${l?'liked':''}" aria-pressed="${l}" onclick="toggle('liked',${i})">${icon('heart',l)} ${l?'Loved!':'Love it'}</button><button class=quiz onclick="quiz(${i})">${icon('bolt',true)} ${state.won.includes(i)?'Play again':'Quick quiz'}</button></div></div></article><aside><button aria-label="Previous fact" onclick="step(-1)" ${pos?'':'disabled'}>${icon('up')}</button>${pos+1} / ${list.length}<button class=primary aria-label="Next fact" onclick="step(1)">${icon('down')}</button></aside><div class=hint>${icon('mouse',false,18)} Scroll to discover more</div>`
if(!quiet&&!modal.open)sayFact(i)
}
function toggle(k,i){let a=state[k],j=a.indexOf(i);if(j<0)a.push(i);else a.splice(j,1);if(mode===1&&k==='saved')pos=Math.min(pos,Math.max(0,a.length-1));persist();render(true)}
function quiz(i){
 const key='quiz'+i
 const replay=lips[key]?`<button class=repeatQuiz onclick="narrate('quiz${i}')">${icon('sound',false,18)} Hear again</button>`:''
 $('.lessonPal')?.replaceChildren();pop('<div class=reader>'+punch()+'</div><h3>⚡ Quick quiz</h3><h2>'+data[i][3]+'</h2>'+replay+shuffle(data[i][4].split('|').map((a,j)=>({a,j}))).map(({a,j})=>'<button onclick="answer(this,'+i+','+j+')">'+a+'</button>').join('')+'<p role=status></p>');if(lips[key])narrate(key)}
function answer(b,i,j){stopTalk();if(j!==data[i][5]){b.disabled=true;$('#panel p').textContent='Try another answer!';return}if(!state.won.includes(i))state.won.push(i);persist();render();pop('<h2>🎉 You got it!</h2><p>'+data[i][2]+'</p><button class=primary onclick="modal.close();step(1)">Continue</button>')}
function step(d){if(!modal.open&&mode<=1&&pos>=0&&list.length&&pos+d>=0&&pos+d<=list.length){pos+=d;render();window.scrollTo(0,0)}}
onkeydown=e=>{if(mode<=1&&pos>=0&&['ArrowDown','ArrowUp'].includes(e.key)&&!modal.open){e.preventDefault();step(e.key==='ArrowDown'?1:-1)}}
let last=0,start
addEventListener('wheel',e=>{if(modal.open||e.ctrlKey||Math.abs(e.deltaY)<8)return;let now=Date.now(),idle=now-last>250;last=now;if(idle&&(e.deltaY>0?innerHeight+scrollY>=document.body.scrollHeight-2:scrollY<=0))step(Math.sign(e.deltaY))})
feed.ontouchstart=e=>start=[e.touches[0].clientY,scrollY]
feed.ontouchend=e=>{let d=start[0]-e.changedTouches[0].clientY;if(Math.abs(d)>55&&(d>0?start[1]+innerHeight>=document.body.scrollHeight-4:start[1]<=0))step(Math.sign(d))}
$('#parent').onclick=()=>pop('<h2>For parents</h2><p>Explore 100 lessons, six animal books and three games. The videos are silent wildlife clips. The animal calls are sound effects. The family trees show selected relatives. Punch uses an optional nickname only until this page reloads. Nicknames appear on screen only. Lessons and quizzes with a recording use Punch’s voice. Others are text-only. After each quiz, try asking your child to explain the answer in their own words.</p><h3>Progress on this device</h3><p>'+state.won.length+' quizzes solved · '+state.saved.length+' saved facts. Progress stays in this browser. No child account is needed.</p><button onclick="videoCredits()">Wildlife film credits</button><button onclick="clearPrompt()">Reset progress</button>')
function clearPrompt(){pop('<h2>Clear all badges, likes and saved facts?</h2><button onclick="localStorage.removeItem(\'wonder\');location.reload()">Clear everything</button><button onclick="modal.close()">Cancel</button>')}
