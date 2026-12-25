const volumes=['Birds','Cat family','Dog family']
const creatures=[
 ['Duck','Quack','Webbed feet push water back like little paddles. Ducks share a family with geese and swans.','What helps a duck swim?','Webbed feet','Long ears','Sharp claws','Duck family','Ducks','Geese','Swans'],
 ['Tawny owl','Hoot','A tawny owl has soft feathers that help it fly quietly. Barn owls are its cousins.','What helps an owl fly quietly?','Soft feathers','Big eyes','A curved beak','Owls','Tawny owl','Barn owl','Snowy owl'],
 ['Rooster','Crow','A rooster is a male chicken. He crows to let others know he’s nearby. Peacocks and pheasants are his relatives.','Which bird crows?','Rooster','Owl','Duck','Pheasant family','Chickens','Peafowl','Pheasants'],
 ['Lion','Roar','Lions often live together in groups called prides. A lion and a tiger are both big cats.','What do we call a group of lions?','A pride','A pack','A flock','Big cats','Lion','Tiger','Leopard'],
 ['House cat','Meow','Whiskers sense tiny changes in the air. They help a cat feel its way around nearby objects.','What helps a cat feel its way in the dark?','Whiskers','Stripes','A mane','Small cats','House cat','Wildcat','Sand cat'],
 ['Tiger','Growl','No two tigers have exactly the same stripe pattern. Scientists can use pictures of stripes to tell tigers apart.','What makes each tiger’s coat special?','Its stripes','Its paws','Its eyes','Big cats','Tiger','Lion','Jaguar'],
 ['Gray wolf','Howl','A gray wolf howls to keep in touch with its pack. Wolves and dogs are close relatives.','What do we call a group of wolves?','A pack','A pride','A flock','Wolf relatives','Gray wolf','Dog','Coyote'],
 ['Dog','Bark','A dog can follow a trail with its amazing nose. It belongs to the dog family, just like wolves and foxes.','What helps a dog follow a smell?','Its nose','Its tail','Its paws','Wolf relatives','Dog','Gray wolf','Coyote'],
 ['Red fox','Yip','A red fox curls up and wraps its bushy tail around itself to stay warm. Arctic foxes are its cousins.','What can a fox use like a blanket?','Its tail','Its nose','Its paws','True foxes','Red fox','Arctic fox','Fennec fox']
]
volumes.push('Ocean friends','On the farm','Safari animals')
creatures.push(
 ['Sea turtle','Underwater bubbles','Sea turtles use their big front flippers like wings to fly through water. Their back flippers help them steer.','Which flippers push a turtle forward?','Front flippers','Back flippers','Neither','Sea turtles','Green turtle','Hawksbill','Leatherback'],
 ['Dolphin','Whistle','Dolphins send out clicks. When the sound bounces back from a fish, they can tell where it is.','What sound comes back?','An echo','A roar','Thunder','Oceanic dolphins','Bottlenose','Spinner','Orca'],
 ['Seal','Grunt','A swimming fish leaves little swirls behind. A seal can feel them with its whiskers, even in murky water.','What helps a seal find a fish?','Whiskers','Claws','Fur','True seals','Harbor seal','Gray seal','Harp seal'],
 ['Cow','Moo','A cow curls its long tongue around a bunch of grass and pulls it into its mouth. Watch its head move as it grazes.','What helps a cow grab grass?','Its tongue','Its tail','Its ears','Cattle and relatives','Cattle','Yak','Bison'],
 ['Sheep','Baa','A sheep has a woolly coat called a fleece. Little pockets of air between the fibers help keep it warm.','What do we call its coat?','A fleece','A shell','A mane','Sheep and relatives','Sheep','Goat','Ibex'],
 ['Pig','Oink','A pig can sniff out a tasty root underground. Then it pushes the soil aside with its strong snout.','Which part works like a shovel?','Snout','Tail','Ear','Pig family','Pig','Warthog','Bushpig'],
 ['Elephant','Trumpet','An elephant can smell a snack and pick it up with the very same body part. Its long nose is a trunk!','What is the elephant’s long nose called?','A trunk','A tusk','A hoof','Elephants','Savanna','Forest','Asian'],
 ['Zebra','','Every zebra has a different pattern of dark and light stripes. Look closely at the stripes on its face.','How can you tell two zebras apart?','Stripe patterns','Number of legs','Number of ears','Horse family','Zebra','Horse','Donkey'],
 ['Giraffe','Crunch','A giraffe reaches high branches with its long neck. Its tongue can curl around a twig to pull leaves into its mouth.','What does it eat from the tree?','Leaves','Stones','Clouds','Giraffe family','Giraffe','Okapi'])
const observations=['Spot the ducklings following the grown-up.','Meet a cousin of the tawny owl, a young great horned owl.','Watch the red comb wobble.','Find the cubs resting in the shade.','Watch the cat roll and stretch.','Look for the stick in the water.','Can you see the wolf turn its head?','Watch the dog paddle in a life jacket.','Which fox jumps first?','Follow the flippers as the turtle swims.','Look for a fin above the water.','Can you see the seal lift its head?','Look for the cow taking a bite.','Count the lambs as they move.','Watch the pig use its snout.','Look for the trunk swinging in the grass.','Find the stripes around the ears.','Watch the giraffe turn its long neck.']
const colors=['#7047d8','#cd5134','#147a70','#126fbb','#9a4ca2','#ab6413']
let page=-1
const seenHint=new Set()
state.stickers??=[]
function stamps(v){return state.stickers.filter(i=>Math.floor(i/3)===v).length}
function libraryView(){
 page=-1
 feed.className='wide library collection'
 feed.innerHTML=`<div class=helloAgain><div class=tinyPal>${punch()}</div><div><h1>Animal books</h1><p>Which family shall we meet?</p></div></div>
 <div class=shelf>${volumes.map((v,i)=>`<button style="--ink:${colors[i]}" onclick="readPage(${3*i})"><span class=cover><img alt="" src="animal${3*i}.webp"><em>▶ &nbsp;3 videos</em></span><span class=spine><strong>${v}</strong><small>${creatures.slice(3*i,3*i+3).map(x=>x[0]).join(' · ')}</small><span class=earned>${stamps(i)===3?'🏆 Book complete':stamps(i)+' / 3 stars'}</span></span></button>`).join('')}</div>
 <p class=note>Earn a star for each animal question you solve.</p>`
 narrate('books')
}
function videoCredits(){
 pop('<h2>Wildlife film credits</h2><p>These silent excerpts from Wikimedia Commons were trimmed, cropped and compressed for WonderPop. Each clip retains the license shown below. Animal sounds are separate sound effects.</p>'+footage.map(([author,lic,link,url],i)=>`<details><summary>${creatures[i][0]} · ${author}</summary><a href="${url}" target="_blank" rel="noopener noreferrer">${decodeURIComponent(url.split('File:')[1]).replaceAll('_',' ')}</a>${link?`<a href="${link.replace('http:','https:')}" target="_blank" rel="noopener noreferrer">${lic}</a>`:lic}</details>`).join(''))
}
function finishBook(v){
 stopTalk();page=-1;window.scrollTo(0,0)
 let count=stamps(v),missing=creatures.findIndex((x,i)=>Math.floor(i/3)===v&&!state.stickers.includes(i))
 feed.innerHTML=`<article class="tile finish"><div class=tinyPal>${punch()}</div><h1>${count===3?'You did it!':'You finished the book!'}</h1><p>${volumes[v]} · ${count} of 3 stars collected</p><div class=medals>${creatures.slice(v*3,v*3+3).map(([name],j)=>`<button onclick="readPage(${v*3+j})"><img src="animal${v*3+j}.webp" alt="">${name} ${state.stickers.includes(v*3+j)?'⭐':''}</button>`).join('')}</div>${missing!==-1?`<button onclick="readPage(${missing})">Try a question</button>`:''}<button class=primary onclick="go(6)">Choose another book</button></article>`
}
function flip(d){
 if(page<0||mode!==6||modal.open)return
 if(page%3===0&&d<0)return go(6)
 if(page%3===2&&d>0)return finishBook(Math.floor(page/3))
 readPage(page+d,d)
}
function swipe(card){
 let start=null
 function clear(){start=null;card.style.transform='';card.classList.remove('drag')}
 card.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('button,summary,a'))return
 card.classList.remove('shake','forward','back')
 start=[e.clientX,e.clientY];card.setPointerCapture(e.pointerId)
 }
 card.onpointermove=e=>{
 if(!start)return
 let x=e.clientX-start[0],y=e.clientY-start[1]
 if(Math.abs(y)>Math.abs(x)&&Math.abs(y)>10)return clear()
 if(Math.abs(x)<5)return
 card.classList.add('drag');card.style.transform='translateX('+Math.max(-65,Math.min(65,x*.5))+'px) rotate('+Math.max(-3,Math.min(3,x*.015))+'deg)'
 }
 card.onpointercancel=clear
 card.onpointerup=e=>{
 if(!start)return
 let dx=e.clientX-start[0],dy=e.clientY-start[1];clear()
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)flip(dx<0?1:-1)
 }
}
addEventListener('keydown',e=>{if(mode===6&&page>=0&&['ArrowRight','ArrowLeft'].includes(e.key)&&!e.repeat&&!e.altKey&&!modal.open){e.preventDefault();flip(e.key==='ArrowRight'?1:-1)}})
function readPage(i,d=0){
 stopTalk();window.scrollTo(0,0);page=i
 const [name,sound,fact,q,a,b,c,family,...kin]=creatures[i],v=Math.floor(i/3),spoken=v!==1
 let hint=i%3===0&&!seenHint.has(v)
 if(hint)seenHint.add(v)
 feed.className='wide library reading'
 feed.innerHTML=`<div class=bookBar><button onclick="go(6)">${icon('Animal books')} All books</button><strong>${volumes[v]}</strong><span>⭐ <b id=stars>${stamps(v)}</b> / 3</span></div>
 <div class=swipeHint>${i%3===2?'Swipe left to finish':'Swipe left for the next animal'} <span>👆</span></div>
 <article class="card spread ${hint?'shake':d===1?'forward':d===-1?'back':''}">
 <div class=leftPage><div class=movie><video muted loop autoplay playsinline preload="auto" poster="animal${i}.webp" src="clip${i}.mp4" aria-label="${observations[i]}"></video><button class=videoControl aria-label="Pause video">Ⅱ</button></div>
 <p class=watch>${observations[i]}</p>
 <div class=listens>${sound?`<button class=call onclick="narrate('call${i}')">${icon('sound')} ${sound}</button>`:''}${spoken?`<button onclick="narrate('story${i}')">Read again</button>`:''}</div>
 <details class=tree open><summary>Family tree</summary><strong>${family}</strong><div>${kin.map((x,j)=>'<span class="'+(j?'':'focusKin')+'">'+x+'</span>').join('')}</div></details></div>
 <div class=rightPage><div class=pageHead><div class=tinyPal>${punch()}</div><h1>${name}</h1></div><p>${fact}</p><h3>${q}</h3><div class=choices></div><div class=result role=status></div><div class=line><button onclick="flip(-1)">${i%3?'Previous':'Books'}</button><button class=primary onclick="flip(1)">${i%3===2?'Finish book':'Next animal'}</button></div></div></article>
 <div class=pages>${[0,1,2].map(j=>`<button aria-current="${i%3===j}" onclick="readPage(${3*v+j})"><img alt="" src="animal${3*v+j}.webp">${creatures[3*v+j][0]}</button>`).join('')}</div>`
 const video=$('video'),control=$('.videoControl')
 function status(){control.textContent=video.paused?'▶':'Ⅱ';control.setAttribute('aria-label',video.paused?'Play video':'Pause video')}
 control.onclick=()=>video.paused?video.play().catch(status):video.pause()
 video.onplay=video.onpause=status
 video.onerror=()=>{control.hidden=true;control.style.display='none';$('.watch').textContent='Video unavailable. Try another page.'}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){video.autoplay=false;video.pause()}status()
 if(matchMedia('(max-width:790px)').matches)$('.tree').open=false;swipe($('.spread'))
 for(let x of shuffle([a,b,c])){
 let btn=document.createElement('button');btn.textContent=x;$('.choices').append(btn)
 btn.onclick=()=>{stopTalk();let win=x===a;btn.disabled=true;btn.classList.add(win?'yes':'no');$('.result').textContent=win?'⭐ You got it!':'Try another answer.';if(win){$('.choices').querySelectorAll('button').forEach(el=>el.disabled=true);if(!state.stickers.includes(i)){state.stickers.push(i);persist();$('#stars').textContent=stamps(v)}if(sound)narrate('call'+i)}}
 }
 if(spoken)narrate('story'+i);else if(sound)narrate('call'+i)
}
