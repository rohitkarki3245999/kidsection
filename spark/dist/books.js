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
function libraryView(){
 feed.className='wide library'
 feed.innerHTML=`<div class=helloAgain><div class=tinyPal>${punch()}</div><div><h1>Animal books</h1><p>Which family shall we meet?</p></div></div><div class=shelf>${volumes.map((v,i)=>`<button onclick="readPage(${3*i})"><img alt="" src="animal${3*i}.webp"><strong>${v}</strong><span>${creatures.slice(3*i,3*i+3).map(x=>x[0]).join(' · ')}</span></button>`).join('')}</div><p class=note>Listen to the calls, meet the relatives and answer Punch’s questions.</p>`
 narrate('books')
}
function readPage(i){
 stopTalk();window.scrollTo(0,0)
 let [name,sound,fact,q,a,b,c,family,...kin]=creatures[i],v=Math.floor(i/3),spoken=v!==1
 feed.className='wide library'
 feed.innerHTML=`<div class=bookBar><button onclick="go(6)">All books</button><strong>${volumes[v]}</strong><span>${i%3+1} / 3</span></div><article class="card spread">
 <div class=leftPage><img src="animal${i}.webp" alt="${name}"><button class=call onclick="narrate('call${i}')">${icon('sound')} Hear the ${sound.toLowerCase()}</button><div class=tree aria-label="Family tree"><h3>Family tree</h3><strong>${family}</strong><div>${kin.map((x,j)=>'<span class="'+(j?'':'focusKin')+'">'+x+'</span>').join('')}</div></div></div>
 <div class=rightPage><div class=pageHead><div class=tinyPal>${punch()}</div><h1>${name}</h1></div><p>${fact}</p><h3>${q}</h3><div class=choices></div><div class=result role=status></div><div class=line>${spoken?`<button onclick="narrate('story${i}')">Read again</button>`:''}<button class=primary onclick="${i%3===2?'go(6)':'readPage('+(i+1)+')'}">${i%3===2?'Finish book':'Next animal'}</button></div></div></article>
 <div class=pages>${[0,1,2].map(j=>`<button aria-current="${i%3===j}" onclick="readPage(${3*v+j})">${creatures[3*v+j][0]}</button>`).join('')}</div>`
 for(let x of shuffle([a,b,c])){
 let btn=document.createElement('button');btn.textContent=x;$('.choices').append(btn)
 btn.onclick=()=>{stopTalk();let win=x===a;btn.disabled=true;btn.classList.add(win?'yes':'no');$('.result').textContent=win?'⭐ You got it!':'Try another answer.';if(win){$('.choices').querySelectorAll('button').forEach(el=>el.disabled=true);narrate('call'+i)}}
 }
 if(spoken)narrate('call'+i,'story'+i);else narrate('call'+i)
}
