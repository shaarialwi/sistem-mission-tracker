const endpoint=import.meta.env.VITE_SISTEM_API
let credential=''
export function disconnect(){credential='';window.google?.accounts?.id?.disableAutoSelect();postPlaybook('logout')}
export function mount(client,element,callback){
 let active=true
 function render(){
   if(!active)return
   google.accounts.id.initialize({client_id:client,hd:'mranti.my',callback:r=>{if(active){credential=r.credential;callback()}}})
   google.accounts.id.renderButton(element,{theme:'outline',size:'large',width:265})
 }
 let script=document.getElementById('gis')
 if(window.google?.accounts?.id)render()
 else{
   if(!script){
     script=document.createElement('script');script.id='gis';script.src='https://accounts.google.com/gsi/client'
     document.head.appendChild(script)
   }
   script.addEventListener('load',render,{once:true})
   script.onerror=()=>{if(active)element.textContent='Google sign-in unavailable. Refresh to retry.'}
 }
 return ()=>{active=false}
}
export async function sync(version,next){
 if(!endpoint?.startsWith('https://'))throw Error('The SISTEM access service is not configured.')
 const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+credential},body:JSON.stringify({version,next}),cache:'no-store'})
 const data=await res.json()
 if(!res.ok)throw Error(data.error)
 return data
}

function postPlaybook(action){
 const form=document.createElement('form')
 form.method='POST'
 form.action='https://mranti-sistem.shaarialwi.workers.dev/'+action
 if(action==='open'){
   form.target='_blank'
   form.rel='noopener'
   const field=document.createElement('input')
   field.type='hidden'
   field.name='credential'
   field.value=credential
   form.append(field)
 }
 document.body.append(form)
 form.submit()
 form.remove()
}
export function openPlaybook(){if(credential)postPlaybook('open')}
