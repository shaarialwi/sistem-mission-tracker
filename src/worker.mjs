import {createRemoteJWKSet,jwtVerify,importPKCS8,SignJWT} from 'jose'
import {access,HEADERS,extra} from './policy.mjs'
const keys=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))
const origin='https://shaarialwi.github.io'
const audience='1068242884929-iaf5eln4l6o8ccl8ag0bpssl20s3gnqd.apps.googleusercontent.com'
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization,content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store'}
const reply=(obj,status=200)=>Response.json(obj,{headers,status})
export default {async fetch(req,env){
 if(req.headers.get('origin')!==origin)return reply({error:'Invalid origin'},403)
 if(req.method==='OPTIONS')return new Response(null,{headers})
 if(req.method!=='POST')return reply({},405)
 let email
 try{
   const {payload:p}=await jwtVerify((req.headers.get('Authorization')||'').replace(/^Bearer /,''),keys,{audience,issuer:['accounts.google.com','https://accounts.google.com'],algorithms:['RS256'],requiredClaims:['exp','sub','iat']})
   if(p.hd!=='mranti.my'||p.email_verified!==true||!p.email.endsWith('@mranti.my'))throw Error()
   email=p.email.toLowerCase()
 }catch{return reply({error:'Sign in again with your MRANTI account.'},401)}
 const stub=env.BOOK.get(env.BOOK.idFromName('sistem'))
 return stub.fetch('https://internal/',{method:'POST',headers:{actor:email},body:await req.text()})
}}
async function authorize(env){
 const account=JSON.parse(env.SERVICE_ACCOUNT)
 const url='https://oauth2.googleapis.com/token'
 const assertion=await new SignJWT({scope:'https://www.googleapis.com/auth/spreadsheets'})
 .setProtectedHeader({alg:'RS256'}).setIssuer(account.client_email).setAudience(url).setIssuedAt().setExpirationTime('5m')
 .sign(await importPKCS8(account.private_key,'RS256'))
 const res=await fetch(url,{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion})})
 const token=(await res.json()).access_token
 if(!token)throw Error()
 return token
}
export class Workbook {
 constructor(ctx,env){this.env=env;this.queue=Promise.resolve()}
 fetch(req){
   const run=this.queue.then(()=>this.handle(req))
   this.queue=run.catch(()=>{})
   return run
 }
 async handle(req){
  try{
    const {version,next}=await req.json()
    const email=req.headers.get('actor')
    const token=await authorize(this.env)
    const base='https://sheets.googleapis.com/v4/spreadsheets/'+this.env.SHEET_ID
    const params=new URLSearchParams({fields:'sheets(properties(sheetId,title),data(rowData(values(effectiveValue,userEnteredValue))))'})
    for(const [name,cols] of Object.entries({...HEADERS,...extra}))params.append('ranges',name+'!A:'+String.fromCharCode(64+cols.length))
    async function sheets(path,requests){
      const res=await fetch(base+path,{method:requests?'POST':'GET',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:requests?JSON.stringify({requests}):undefined})
      if(!res.ok)throw Error()
      return res.json()
    }
    for(let i=0;i<2;i++){
      const grid=await sheets('?'+params)
      const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(grid)))
      const revision=btoa(String.fromCharCode(...new Uint8Array(hash)))
      let state
      try{state=access(grid,email)}catch{return reply({error:'Check your active Users entry and workbook headers with an Admin.'},403)}
      if(!next||i)return reply({...state.view,version:revision})
      if(version!==revision)return reply({error:'Sheet changed. Reload before editing.'},409)
      let requests
      try{requests=state.save(next)}catch{return reply({error:'Change refused. Check your role, mission assignment and submitted fields.'},403)}
      if(requests.length)await sheets(':batchUpdate',requests)
    }
  }catch{return reply({error:'Sheets connection failed. Reload to check the saved state.'},502)}
 }
}
