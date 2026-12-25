const $=s=>document.querySelector(s),panel=$('#panel'),modal=$('dialog'),items=$('#items'),msg=$('#msg'),live=!!(supabaseURL&&publishableKey)
const stores={Amazon:['amazon.com.au','amazon.com','amazon.co.uk','amzn.to','amzn.asia','a.co','amazon.in','amazon.ca'],SHEIN:['shein.com','shein.top'],Temu:['temu.com','temu.to']}
let token='',rows=[]
function valid(shop,url){try{let u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&stores[shop].some(d=>u.hostname===d||u.hostname.endsWith('.'+d))&&(u.pathname!=='/'||u.search)}catch{return false}}
async function api(path,method='GET',body){
let headers={apikey:publishableKey,'Content-Type':'application/json'}
if(token)headers.Authorization='Bearer '+token
if(method!=='GET'&&path.startsWith('/rest'))headers.Prefer='return=representation'
let r=await fetch(supabaseURL+path,{method,headers,body:JSON.stringify(body)})
if(!r.ok)throw Error('Request failed. Check your access and try again.')
return r.json()}
const path='/rest/v1/products'
async function refresh(){
rows=live?await api(path+'?select=*&order=title'):JSON.parse(localStorage.drafts||'[]')
rows=rows.filter(p=>valid(p.shop,p.url))
items.replaceChildren()
if(!rows.length)return
items.innerHTML='<h2>'+(live?'Parent resources':'Private preview on this device')+'</h2><p>We may earn a commission from affiliate links.</p>'
if(rows.some(p=>p.shop==='Amazon'))items.innerHTML+='<p>As an Amazon Associate I earn from qualifying purchases.</p>'
for(let p of rows){let a=document.createElement('a');a.textContent=p.title+' · '+p.shop+' (affiliate link)';a.href=p.url;a.target='_blank';a.rel='sponsored nofollow noopener noreferrer';items.append(a)}}
$('#close').onclick=()=>modal.close()
modal.onclose=()=>{token='';panel.replaceChildren();msg.textContent=''}
$('#admin').onclick=()=>{
modal.showModal()
if(!live)return editor()
panel.innerHTML='<h2>Administrator sign in</h2><form><label>Email<input name=email type=email required></label><label>Password<input name=password type=password minlength=10 required></label><button class=primary>Sign in</button><button value="register">Create admin login</button></form><small>First visit? Use the authorized email and a new password of at least 10 characters. Confirm the email, then return here to sign in.</small>'
$('form').onsubmit=async e=>{e.preventDefault();try{if(e.submitter.value==="register"){await api("/auth/v1/signup","POST",Object.fromEntries(new FormData(e.target)));msg.textContent="Check your email to confirm your login, then return here to sign in.";return}let s=await api('/auth/v1/token?grant_type=password','POST',Object.fromEntries(new FormData(e.target)));if(!modal.open)return;token=s.access_token;let me=await api('/rest/v1/rpc/is_catalog_admin','POST',{});if(!me)throw Error();editor()}catch{token='';msg.textContent='Check your credentials and email verification. Only the authorized administrator can sign in.'}}}
function editor(p={}){
msg.textContent=''
panel.innerHTML='<h2>Manage links</h2>'+(live?'':'<p>Draft mode. Changes are saved only in this browser until Supabase is configured.</p>')+'<form><label>Product name<input name=title required maxlength=110 pattern=".*\\S.*"></label><label>Retailer<select name=shop><option>Amazon</option><option>SHEIN</option><option>Temu</option></select></label><label>Approved affiliate URL<input type=url required name=url placeholder="https://"></label><button class=primary>'+(live?'Publish link':'Save local draft')+'</button></form>'
let f=$('form')
if(p.id)for(let k of ['title','shop','url'])f.elements[k].value=p[k]
f.onsubmit=async e=>{e.preventDefault();let x=Object.fromEntries(new FormData(f));if(!valid(x.shop,x.url)){msg.textContent='Use an HTTPS product link for the selected retailer.';return}await save(p.id,x)}
for(let row of rows){let b=document.createElement('button');b.textContent='Edit · '+row.title;b.onclick=()=>editor(row);panel.append(b);let d=document.createElement('button');d.textContent='Remove from '+row.shop;d.onclick=()=>{if(confirm('Remove '+row.title+'?'))save(row.id)};panel.append(d)}
modal.scrollTop=0}
async function save(id,x){try{
if(live){let changed=await api(path+(id?'?id=eq.'+encodeURIComponent(id):''),!x?'DELETE':id?'PATCH':'POST',x);if(!changed.length)throw Error()}
else{let next=rows.filter(p=>p.id!==id);if(x)next.push({...x,id:id||crypto.randomUUID()});localStorage.drafts=JSON.stringify(next)}
await refresh();editor();msg.textContent=x?'Saved.':'Removed.'
}catch{msg.textContent='Could not save. Reopen the editor and try again.'}}
refresh().catch(()=>items.textContent='Resources are temporarily unavailable.')
