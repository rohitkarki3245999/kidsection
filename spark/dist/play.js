let nick='',playing=null,talkID=0,waitGame,turn=0,points=0,kind=0
const gamesList=[['🍌','Banana count','Count the bananas'],['🃏','Memory match','Find four pairs'],['🔎','Odd one out','Spot the different one']]
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function art(i,t){
 if(i<8)return '<img src="'+i+'.webp" alt="" draggable=false>'
 const symbol=data[i][6]
 return '<div class="art tone'+t+'" style="--len:'+Array.from(symbol.replaceAll(" ","")).length+'"><span>'+symbol+'</span></div>'
}
function stopTalk(){talkID++;if(playing){playing.pause();playing=null}voice?.cancel();$('.speaking')?.classList.remove('speaking')}
function sayName(id,next){
 let local=voice?.getVoices().filter(v=>v.localService)
 if(!nick||!local?.length)return next()
 let utter=new SpeechSynthesisUtterance(nick)
 utter.voice=local.find(v=>v.lang.startsWith('en'))||local[0];utter.pitch=1.65;utter.rate=.9
 let done=false
 function finish(){if(!done&&talkID===id){done=true;next()}}
 utter.onend=utter.onerror=finish;voice.speak(utter);setTimeout(finish,2600)
}
function talk(){
 stopTalk();const id=talkID,button=$('#talk'),queue=mode===4?['hello']:nick?['nice','name','learn']:['learn']
 function next(){
 if(id!==talkID)return
 let part=queue.shift()
 if(!part){button.classList.remove('speaking');return}
 if(part==='name')return sayName(id,next)
 let audio=new Audio(part+'.mp3');playing=audio
 audio.onended=next;audio.onplaying=()=>{if(talkID===id)button.classList.add('speaking')}
 audio.play().catch(()=>{if(talkID===id)button.classList.remove('speaking')})
 }
 next()
}
voice?.getVoices()
function welcome(){
 feed.className='wide'
 feed.innerHTML=`<article class="intro card"><button id=talk onclick="talk()" aria-label="Play Milo’s greeting"><img src="milo.webp" alt="Milo the monkey waving hello"><span>${icon('sound')} Hear Milo</span></button><section><div class=tag>👋 Meet Milo</div><h1>Hi, baby! <br>What’s your name?</h1><form id=hello autocomplete=off><label for=nickname>Your nickname</label><input id=nickname placeholder="Type a nickname" maxlength=22 autocapitalize=words autocomplete=off spellcheck=false><button class=primary>Let’s go!</button></form><button class=skip onclick="enterName('')">Skip for now</button></section></article>`
 $('#nickname').value=nick
 $('#hello').onsubmit=e=>{e.preventDefault();enterName($('#nickname').value)}
 talk()
}
function enterName(v){nick=v.replace(/[^\p{L}\p{M} ’'-]/gu,'').trim().split(/\s+/)[0];go(5);talk()}
function choose(){
 feed.className='wide'
 feed.innerHTML=`<div class="helloAgain"><button id=talk onclick="talk()" aria-label="Replay greeting"><img src="milo.webp" alt="Milo"><span>${icon('sound')}</span></button><div><h3></h3><h1>What do you want to learn?</h1><button class=skip onclick="go(4)">Change nickname</button></div></div><div class=picks>${names.slice(1).map((n,i)=>'<button onclick="go(0,'+(i+1)+')"><b>'+emoji[i+1]+'</b>'+n+'</button>').join('')}</div><button class="primary playBtn" onclick="go(3)">${icon('Games')} Play a game</button>`
 $('.helloAgain h3').textContent=nick?'Nice name! Hi, '+nick+'!':'Hi, friend!'
}
function games(){
 feed.className='wide'
 feed.innerHTML='<div class=gameHead><h1>Games with Milo</h1><p>Pick a challenge and play at your own pace.</p></div><div class=games>'+gamesList.map(([art,name,info],i)=>'<button class=tile onclick="startGame('+i+')"><b>'+art+'</b><h2>'+name+'</h2><p>'+info+'</p><span class=primary>Play</span></button>').join('')+'</div><button class="playBtn" onclick="go(5)">Choose a lesson</button>'
}
function startGame(i){kind=i;turn=points=0;feed.className='';round()}
function round(){
 let max=kind===1?4:5
 feed.innerHTML='<article class="tile game"><div class=line><button onclick="go(3)">All games</button><strong id=score></strong></div><h2>'+gamesList[kind][2]+'</h2><div id=board></div><div id=feedback role=status></div></article>'
 const board=$('#board'),note=$('#feedback')
 function update(){$('#score').textContent=(kind===1?'Pairs ':'Stars ')+points+' / '+max}
 update()
 if(turn===max){board.innerHTML='<b>🏆</b><h2>Well played!</h2><p>'+points+' out of '+max+'! Time for a stretch?</p><button class=primary onclick="startGame(kind)">Play again</button>';$('.game h2').remove();return}
 if(kind===1){
 let animals=shuffle(['🐯','🐼','🦋','🐳','🐘','🐵','🐸','🐰']).slice(0,4),first=null,locked=false
 board.className='memory'
 shuffle([...animals,...animals]).forEach((animal,i)=>{
 let b=document.createElement('button');board.append(b)
 function hide(x){x.textContent='?';x.setAttribute('aria-label','Turn card '+(Array.from(board.children).indexOf(x)+1))}
 hide(b)
 b.onclick=()=>{
 if(locked||first===b)return
 b.textContent=animal;b.removeAttribute('aria-label');note.textContent=''
 if(!first){first=b;return}
 if(first.textContent===animal){first.disabled=b.disabled=true;points++;turn++;update();note.textContent='A match!';first=null;if(points===4)waitGame=setTimeout(round,850)}
 else{locked=true;note.textContent='Remember these two!';waitGame=setTimeout(()=>{hide(first);hide(b);first=null;locked=false;note.textContent=''},1050)}
 }
 })
 return
 }
 let answers,right
 if(kind===0){
 let n=1+Math.floor(Math.random()*(turn+4))
 let bunch=document.createElement('div');bunch.className='bunch';bunch.textContent='🍌'.repeat(n);board.append(bunch)
 answers=shuffle([n,...shuffle([1,2,3,4,5,6,7,8,9].filter(x=>x!==n)).slice(0,2)]);right=answers.indexOf(n)
 }else{
 let [a,b]=[['🐶','🐱'],['🍏','🍎'],['🦁','🐯'],['🌓','🌗'],['😄','😃']][turn]
 answers=Array(turn<2?6:9).fill(a);right=Math.floor(Math.random()*answers.length);answers[right]=b;board.className='odd'
 }
 answers.forEach((x,i)=>{let b=document.createElement('button');b.textContent=x;board.append(b)
 b.onclick=()=>{if(i!==right){note.textContent='Have another look!';b.disabled=true;return}
 board.querySelectorAll('button').forEach(c=>c.disabled=true);b.className='correct';points++;turn++;update();note.textContent='⭐ You got it!';waitGame=setTimeout(round,850)}
 })
}
go(4)
