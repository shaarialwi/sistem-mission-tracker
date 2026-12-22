export const HEADERS = {
  Missions: [
    'id', 'code', 'name', 'track', 'missionOwner', 'missionDriver', 'orchestrator',
    'headlineMetric', 'baselineValue', 'targetValue', 'currentMetricProgress',
    'description', 'ownerId', 'stage', 'gateStatus', 'budget', 'startDate', 'endDate'
  ],
  Pods: [
    'id', 'missionId', 'code', 'name', 'hypothesis', 'status', 'progress',
    'estimatedCost', 'actualCost', 'targetRevenue', 'actualRevenue', 'evidenceVerified'
  ],
  Costs: [
    'id', 'missionId', 'podId', 'title', 'source', 'amount', 'date'
  ],
  Revenues: [
    'id', 'missionId', 'podId', 'title', 'stream', 'amount', 'date'
  ],
  GateLog: [
    'id', 'missionId', 'gate', 'decision', 'date', 'by', 'note'
  ],
};
const LINKS={Pods:'pods',Costs:'costs',Revenues:'revenues',GateLog:'gateLog'};
function cell_(v){
  if(v===''||v==null) return {};
  const type={boolean:'boolValue',number:'numberValue',string:'stringValue'}[typeof v];
  if(!type) throw Error('Invalid cell');
  return {userEnteredValue:{[type]:v}};
}
function changes_(snapshot,missions){
  const {meta,tables}=snapshot;
  if(!Array.isArray(missions)||(!missions.length&&tables.Missions.length)) throw Error('Cannot clear all missions.');
  const next={Missions:missions,Pods:[],Costs:[],Revenues:[],GateLog:[]};
  for(const m of missions){
    for(const [tab,key] of Object.entries(LINKS)){
      if(!Array.isArray(m[key])) throw Error('Missing '+key);
      for(const entry of m[key]){
        const row={...entry,missionId:m.id};
        if(tab==='GateLog'&&!row.id){row.id=crypto.randomUUID();row.by=snapshot.email;}
        next[tab].push(row);
      }
    }
  }
  const requests=[];
  for(const [tab,keys] of Object.entries(HEADERS)){
    const {sheetId,indexes,formulas}=meta[tab];
    const pending=new Map();
    for(const r of next[tab]){
      const id=String(r.id??'');
      if(!id.trim()||pending.has(id)) throw Error('Invalid ID in '+tab);
      pending.set(id,r);
    }
    for(const old of tables[tab]){
      if(tab!=='Missions'&&!meta.Missions.indexes.has(String(old.missionId))) throw Error('Orphan record in '+tab);
      const id=String(old.id), updated=pending.get(id), index=indexes.get(id);
      pending.delete(id);
      keys.forEach((k,j)=>{
        if(updated&&(!(k in updated)||updated[k]===old[k])) return;
        if(formulas[index][j]) throw Error('Cannot overwrite formula in '+tab);
        requests.push({updateCells:{start:{sheetId,rowIndex:index,columnIndex:j},rows:[{values:[cell_(updated?updated[k]:'')]}],fields:'userEnteredValue'}});
      });
    }
    if(pending.size) requests.push({appendCells:{sheetId,fields:'userEnteredValue',rows:Array.from(pending.values(),r=>({values:keys.map(k=>cell_(r[k]))}))}});
  }
  return requests;
}

let token='',email='',expiry=0,base=''
export function disconnect(){ token=''; email=''; expiry=0; base='' }
export function prepareGoogle(){
  if(!document.getElementById('gis')){
    const tag=document.createElement('script')
    tag.id='gis';tag.src='https://accounts.google.com/gsi/client';tag.async=true
    document.head.appendChild(tag)
  }
}
async function api(url,body){
  if(!token||Date.now()>=expiry) throw Error('Sign in again and repeat any unsaved edit.')
  const response=await fetch(url,{headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},
    cache:'no-store',method:body?'POST':'GET',body:body?JSON.stringify(body):undefined})
  const data=await response.json()
  if(!response.ok) throw Error(data.error?.message||'Google access failed. Check sharing and sign in again.')
  return data
}
export async function connect(client,spreadsheet){
  disconnect()
  const id=spreadsheet.trim().match(/^(?:https:\/\/docs\.google\.com\/spreadsheets\/d\/)?([\w-]{25,})(?:\/.*)?$/)?.[1]
  if(!id||!/^\d+-[\w-]+\.apps\.googleusercontent\.com$/.test(client.trim()))throw Error('Check the Web client ID and spreadsheet URL.')
  if(!window.google?.accounts?.oauth2) throw Error('Google sign-in is still loading. Check your connection and try again.')
  const auth=await new Promise((resolve,reject)=>{
    window.google.accounts.oauth2.initTokenClient({
      client_id:client.trim(),hd:'mranti.my',scope:'openid email https://www.googleapis.com/auth/spreadsheets',
      include_granted_scopes:false,
      callback:r=>r.access_token?resolve(r):reject(Error(r.error_description||'Google authorisation declined.')),
      error_callback:()=>reject(Error('Allow the Google sign-in popup and try again.'))
    }).requestAccessToken()
  })
  token=auth.access_token;expiry=Date.now()+Number(auth.expires_in)*1000-30000
  const user=await api('https://openidconnect.googleapis.com/v1/userinfo')
  if(user.hd!=='mranti.my'||!user.email_verified||!user.email?.endsWith('@mranti.my')){
    disconnect();throw Error('Use your MRANTI Workspace account.')
  }
  email=user.email
  base='https://sheets.googleapis.com/v4/spreadsheets/'+id
  return sync()
}
export function parseGrid(grid,actor){
  const tables={},meta={}
  for(const [name,keys] of Object.entries(HEADERS)){
    const sheet=grid.sheets.find(s=>s.properties.title===name)
    const rows=sheet?.data?.[0]?.rowData||[]
    const value=c=>c?.effectiveValue?.numberValue??c?.effectiveValue?.boolValue??c?.effectiveValue?.stringValue??''
    if(!rows.length||keys.some((k,j)=>value(rows[0].values?.[j])!==k))throw Error('Check tab and headers for '+name)
    const indexes=new Map(), formulas=[]
    tables[name]=[]
    rows.forEach(({values=[]},i)=>{
      if(!i)return
      if(values.some(c=>c.effectiveValue?.errorValue))throw Error('Check formula errors in '+name)
      if(values.every(c=>value(c)==='')) return
      const id=String(value(values[0]))
      if(!id.trim()||indexes.has(id))throw Error('Check missing or repeated IDs in '+name)
      indexes.set(id,i);formulas[i]=values.map(c=>c.userEnteredValue?.formulaValue||'')
      tables[name].push(Object.fromEntries(keys.map((k,j)=>{
        let v=value(values[j])
        if(['date','startDate','endDate'].includes(k)&&typeof v==='number')v=new Date((v-25569)*86400000).toISOString().slice(0,10)
        return [k,v]
      })))
    })
    meta[name]={sheetId:sheet.properties.sheetId??0,indexes,formulas}
  }
  const missions=tables.Missions.map(m=>{
    const result={...m}
    for(const [tab,k] of Object.entries(LINKS))result[k]=tables[tab].filter(r=>String(r.missionId)===String(m.id))
    return result
  })
  return {tables,missions,meta,email:actor,version:JSON.stringify(grid.sheets)}
}
async function read(){
  const params=new URLSearchParams({fields:'sheets(properties(sheetId,title),data(rowData(values(effectiveValue,userEnteredValue))))'})
  for(const [tab,keys] of Object.entries(HEADERS))params.append('ranges',tab+'!A:'+String.fromCharCode(64+keys.length))
  return parseGrid(await api(base+'?'+params),email)
}
export function plan(snapshot,version,next){
  if(snapshot.version!==version)throw Error('Sheet changed. Reload and repeat your edit.')
  return changes_(snapshot,next)
}
export async function sync(version,next){
  const current=await read()
  if(!next)return current
  const requests=plan(current,version,next)
  if(requests.length)await api(base+':batchUpdate',{requests})
  return read()
}

