function punch(){
const oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`
const duo=fn=>[-1,1].map(fn).join('')
const eye=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class=blink>${oval(0,0,32,40,'#592d28')}${oval(0,2,31,37,'white')}${oval(1,1,26,34,'url(#iris)')}${oval(1,-2,21,26,'#201528')}${oval(-7,-14,9,10,'white')}${oval(11,8,4,4,'white')}</g></g>`
return `<svg class="punch" role="img" aria-label="Punch waving and cuddling Pip, his orange plush friend" viewBox="0 0 560 535">
<defs>${[['fur','#968178','#544248','#342a39'],['peach','#ffe2bc','#ffbb94','#dd7d72'],['orange','#ffbe56','#eb7026','#b54419'],['iris','#f0a14a','#663323','#281625'],['cream','#fff2cc','#ffdfaf','#f9aa74'],['gold','#fff379','#ffba1e','#ec740d']].map(([n,a,b,c])=>`<radialGradient id="${n}" cx="40%" cy="${n==='iris'?'94%':'19%'}" r="85%"><stop stop-color="${a}"/><stop offset=".73" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('')}
</defs>
${oval(285,495,213,23,'#19482935')}
<g class=breathe>
${oval(250,385,116,115,'url(#fur)')}
${oval(251,376,101,98,'url(#gold)')}
<path d="M168 355 Q129 374 94 314" fill="none" stroke="#594549" stroke-width="49" stroke-linecap="round"/>
<g class=wave>
<path d="M103 330Q82 304 79 262" fill="none" stroke="#665057" stroke-width="46" stroke-linecap="round"/>
<g transform="translate(74 253) rotate(-12)">
<path fill="url(#peach)" stroke="#c77765" stroke-width="2" d="M-31 3Q-36-15-46-32C-53-46-39-54-30-40L-20-24L-27-58C-30-73-12-76-9-62L-3-33L0-71C1-87 19-84 18-69L14-32L23-57C28-72 44-64 39-51L28-9Q48-30 54-17Q58-10 45 2C32 18 27 34 8 35Q-22 39-31 3"/>
<path d="M25-5Q12-4 6 8" fill="none" stroke="#ce7860" stroke-width="4" stroke-linecap="round"/></g></g>
${duo(d=>`<g transform="translate(${252+d*83} 464) rotate(${d*24})">${oval(0,0,51,52,'url(#fur)')}${oval(0,1,39,39,'url(#peach)')}${oval(0,10,23,18,'#e78476')}${[-18,0,18].map(x=>oval(x,x?-12:-18,7,9,'#e78476')).join('')}</g>`)}
<g class=head>
${duo(d=>oval(260+d*146,188,58,66,'url(#fur)')+oval(260+d*150,188,43,49,'url(#peach)')+oval(260+d*146,191,31,34,'#cc7169'))}
<path fill="url(#fur)" d="M108 202Q92 90 215 58Q191 33 185 42Q210 21 244 44Q226 17 240 8Q248 28 274 36Q308 54 329 25Q335 47 319 59Q414 85 413 192L423 186L417 216L427 213Q393 339 260 341Q127 341 95 216L106 218L94 192Z"/>
<path fill="url(#peach)" d="M260 133 C181 54 110 151 151 221 C94 290 201 324 260 323 C326 328 427 281 369 221 C409 142 334 62 260 133Z"/>
${duo(d=>oval(260+d*91,252,22,11,'#f78d80'))}
${eye(201,199)}${eye(319,199)}
<g fill="none" stroke="#593333" stroke-width="8" stroke-linecap="round"><path d="M178 148q14-16 34-11"/><path d="M309 137q21-5 34 11"/></g>
${oval(260,267,68,53,'url(#cream)')}
${duo(d=>oval(260+d*8,237,4,5,'#653331'))}
<path class=jaw d="M220 257Q260 277 300 257Q295 306 260 306Q225 306 220 257" fill="#5c2130"/>
<path class=tongue d="M235 293Q260 274 285 293Q262 315 235 293" fill="#ff7382"/>
<path d="M219 257Q260 279 301 257" fill="none" stroke="#642b28" stroke-width="5" stroke-linecap="round"/>
</g>
<g class=plush>
<g transform="translate(405 363) rotate(10)">
${oval(0,51,64,79,'url(#orange)')}
${duo(d=>oval(d*40,116,29,29,'url(#orange)')+oval(d*41,118,21,21,'url(#cream)')+oval(d*60,-31,25,28,'url(#orange)')+oval(d*62,-32,17,18,'url(#cream)'))}
${oval(0,-37,77,76,'url(#orange)')}
<path d="M-38-92 Q-29-118-10-104 Q1-126 13-104 Q38-115 42-86" fill="#ff9e3f"/>
${eye(-27,-54,.57)}${eye(27,-54,.57)}
${oval(0,-14,51,36,'url(#cream)')}${oval(0,-32,11,6,'#4d2a29')}
<path d="M0-25v16m-22-3q23 19 44 0" stroke="#753c2c" stroke-width="3" stroke-linecap="round" fill="none"/>
<path d="M0 0V19M0 45v66" stroke="#973415" stroke-dasharray="4 5" opacity=".6" fill="none" stroke-width="2"/>
${duo(d=>`<g transform="translate(${d*61} 58) rotate(${-d*24})">${oval(0,0,21,48,'url(#orange)')}${oval(0,39,19,18,'url(#cream)')}</g>`)}
</g></g>
<path d="M307 371Q316 418 375 420" fill="none" stroke="#614b48" stroke-linecap="round" stroke-width="42"/>
${oval(380,416,30,23,'url(#peach)')}
<path d="M381 405l19 1M382 415l22 1M382 425l18 1" stroke="#ce7963" stroke-linecap="round" stroke-width="3"/>
</g></svg>`
}
let retry=null,animFrame=0
const speaker=new Audio()
speaker.preload='auto'
function stopTalk(){
 document.querySelectorAll('.speaking').forEach(p=>p.classList.remove('speaking'));talkID++;retry=null;cancelAnimationFrame(animFrame);speaker.ontimeupdate=speaker.onloadedmetadata=speaker.onended=speaker.onplaying=speaker.onerror=null;speaker.pause();voice?.cancel()
 document.querySelectorAll('.punch').forEach(p=>p.style.setProperty('--open',0))
}
function animateJaw(id,clip){
 let face=$(modal.open?'dialog .punch':'.punch')
 if(!face)return;face.classList.add('speaking')
 function jaw(now){
 if(id!==talkID)return
 let n=clip?(Number(lips[clip]?.[Math.floor(speaker.currentTime*20)])||0)/9:Math.abs(Math.sin(now*.019))*.9
 face.style.setProperty('--open',n)
 animFrame=requestAnimationFrame(jaw)
 }
 animFrame=requestAnimationFrame(jaw)
}
function ask(sentence,isName=false,next=()=>{}){
 if(!voice)return next()
 let local=voice.getVoices().filter(v=>v.localService)
 if(isName&&!local.length)return next()
 let id=talkID,u=new SpeechSynthesisUtterance(sentence),done=false
 let best=local.find(v=>v.lang.startsWith('en'))||(isName?local[0]:null)
 if(best)u.voice=best
 u.lang=best?.lang||'en-US';u.rate=.96;u.pitch=1.36
 u.onstart=()=>{if(id===talkID)animateJaw(id)}
 u.onerror=u.onend=()=>{if(id!==talkID||done)return;done=true;document.querySelectorAll('.speaking').forEach(p=>p.classList.remove('speaking'));cancelAnimationFrame(animFrame);$('dialog .punch,main .punch')?.style.setProperty('--open',0);next()}
 voice.speak(u)
 if(isName)setTimeout(()=>{if(!done&&id===talkID){voice.cancel();u.onend()}},4800)
}
function narrate(...clips){
 stopTalk();const id=talkID
 function next(){
 if(id!==talkID)return
 cancelAnimationFrame(animFrame);$('.punch')?.style.setProperty('--open',0)
 const clip=clips.shift()
 if(!clip){$('.speaking')?.classList.remove('speaking');return}
 if(clip==='name')return ask(nick,true,next)
 speaker.volume=clip.startsWith('call')?.68:1; speaker.src=clip+'.mp3'
 speaker.onended=()=>{if(id===talkID)setTimeout(next,160)}
 speaker.onplaying=()=>{if(id===talkID&&lips[clip])animateJaw(id,clip)}
 function begin(){retry=null;speaker.play().catch(e=>{if(id===talkID&&e.name==='NotAllowedError')retry=begin})}
 begin()
 }
 next()
}
for(let event of ['click','keydown','touchend'])document.addEventListener(event,()=>{if(retry)retry()},true)
voice?.getVoices()
function talk(){if(mode===4)narrate('hello');else if(nick)narrate('nice','name','learn');else narrate('learn')}
function welcome(){
 feed.className='wide'
 feed.innerHTML=`<div class=scene><div class=duo>${punch()}</div>
 <section class=cloud><div class=welcomeTag>👋 I’m Punch!</div>
 <h1>Hi, baby!<br>What’s your name?</h1><p>My little buddy Pip and I can’t wait to meet you.</p>
 <form id=hello autocomplete=off><input aria-label="Your nickname" id=nickname placeholder="Type your nickname" maxlength=22 autocapitalize=words autocomplete=off spellcheck=false><button class=primary>Let’s go!</button></form>
 <button class=skip onclick="enterName('')">Skip for now</button></section></div>
 <button class=openBooks onclick="go(6)">${icon('Animal books')} Explore animal books</button>`
 $('#nickname').value=nick
 $('#hello').onsubmit=e=>{e.preventDefault();enterName($('#nickname').value)}
 talk()
}
