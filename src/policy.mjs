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
  if(!Array.isArray(missions)) throw Error('Cannot clear all missions.');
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

export const extra={Users:['name','email','role','status'],MissionOwners:['missionId','ownerEmail'],AuditLog:['timestamp','actorEmail','action','entityType','entityId','missionId','details']}
function check(ok,msg='Access denied'){if(!ok)throw Error(msg)}
const norm=v=>String(v||'').trim().toLowerCase()
const valid=v=>/^[a-z0-9._+-]+@mranti\.my$/.test(v)
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
export function access(grid,email){
 const s=parseGrid(grid,email), ids={}, rows={}
 for(const [tab,keys] of Object.entries(extra)){
   const sheet=grid.sheets.find(x=>x.properties.title===tab)
   const data=sheet?.data?.[0]?.rowData||[]
   ids[tab]=sheet?.properties.sheetId??0
   rows[tab]=data.map(({values=[]},i)=>{
     check(!values.some(c=>c.userEnteredValue?.formulaValue||c.effectiveValue?.errorValue),'Check '+tab)
     return keys.map((_,j)=>String(values[j]?.effectiveValue?.stringValue??values[j]?.effectiveValue?.numberValue??''))
   })
   check(same(rows[tab][0],keys),'Check headers in '+tab)
   rows[tab]=rows[tab].map((r,i)=>[...r,i]).filter((r,i)=>i&&r.slice(0,-1).some(Boolean))
 }
 const users=rows.Users.map(([name,e,role,status,index])=>({name,email:norm(e),role,status,index}))
 check(new Set(users.map(u=>u.email)).size===users.length,'Duplicate Users email')
 const actor=users.find(u=>u.email===email)
 check(valid(email)&&actor?.status==='Active'&&['Admin','Owner','Management'].includes(actor.role),'Ask a SISTEM Admin to activate your account.')
 const admin=actor.role==='Admin'
 const links=rows.MissionOwners.map(([id,e,index])=>({id,email:norm(e),index}))
 const mine=links.filter(l=>l.email===email).map(l=>l.id)
 const view={email,role:actor.role,mine,missions:s.missions}
 if(admin)Object.assign(view,{users,links,logs:rows.AuditLog.slice(-50).reverse()})
 function save(next){
  check(admin||actor.role==='Owner')
  const req=[]
  function put(tab,values,index){
   const body={fields:'userEnteredValue',rows:[{values:values.map(cell_)}]}
   const sheetId=ids[tab]
   req.push(index?{updateCells:{...body,start:{sheetId,rowIndex:index,columnIndex:0}}}:{appendCells:{...body,sheetId}})
  }
  function log(action,type,id,mission='',details=''){
   put('AuditLog',[new Date().toISOString(),email,action,type,id,mission,details])
  }
  if(next.kind==='user'){
    check(admin)
    const {name,role,status}=next,e=norm(next.email)
    check(valid(e)&&e!==email&&typeof name==='string'&&name.trim()&&['Admin','Management','Owner'].includes(role)&&['Active','Inactive'].includes(status),'Check account details. You cannot edit your own account.')
    const old=users.find(u=>u.email===e)
    put('Users',[name.trim(),e,role,status],old?.index)
    log(old?'Update':'Add','User',e,'',role+' / '+status)
    return req
  }
  if(next.kind==='owners'){
    check(admin)
    const id=next.id
    check(s.missions.some(m=>String(m.id)===id)&&Array.isArray(next.emails))
    const chosen=new Set(next.emails)
    for(const e of chosen)check(users.some(u=>u.email===e&&u.role==='Owner'&&u.status==='Active'))
    for(const l of links.filter(l=>l.id===id)){
      if(!chosen.delete(l.email)){put('MissionOwners',['',''],l.index);log('Remove','Owner',l.email,id)}
    }
    for(const e of chosen){put('MissionOwners',[id,e]);log('Assign','Owner',e,id)}
    return req
  }
  check(Array.isArray(next))
  const before=new Map(s.missions.map(m=>[String(m.id),m]))
  const after=new Map(next.map(m=>[String(m.id),m]))
  check(after.size===next.length)
  for(const id of new Set([...before.keys(),...after.keys()])){
    const old=before.get(id),m=after.get(id)
    if(same(old,m))continue
    check(admin||!old||mine.includes(id))
    if(!old){
      check(typeof m.id==='string'&&/^m-\d+$/.test(id)&&!links.some(l=>l.id===id)&&m.ownerId===email&&m.stage==='S1'&&m.gateStatus==='Drafting SG1 Submission'&&same(m.gateLog,[]))
      if(!admin){put('MissionOwners',[id,email]);log('Assign','Owner',email,id)}
    }else if(!m){
      for(const l of links.filter(l=>l.id===id))put('MissionOwners',['',''],l.index)
    }else{
      check(m.id===old.id&&m.ownerId===old.ownerId&&m.code===old.code)
      check(admin||(old.stage===m.stage&&old.gateStatus===m.gateStatus&&same(old.gateLog,m.gateLog)))
      check(same(m.gateLog.slice(0,old.gateLog.length),old.gateLog))
      for(const g of m.gateLog.slice(old.gateLog.length)){check(!g.id);g.by=email}
    }
    if(m)for(const [tab,key] of Object.entries(LINKS)){
      for(const row of m[key]){
        const existing=s.tables[tab].find(r=>String(r.id)===String(row.id))
        check(!existing||String(existing.missionId)===id)
      }
    }
    const fields=HEADERS.Missions.filter(k=>old?.[k]!==m?.[k])
    if(fields.length)log(!old?'Create':!m?'Delete':'Update','Mission',id,id,fields.join(', '))
    for(const [tab,key] of Object.entries(LINKS)){
      const prev=old?.[key]||[], now=m?.[key]||[]
      for(const r of now){
        const prior=prev.find(x=>x.id===r.id)
        if(!same(r,prior))log(prior?'Update':'Add',tab,r.id||r.gate,id,HEADERS[tab].filter(k=>prior?.[k]!==r[k]).join(', '))
      }
      for(const r of prev)if(!now.some(x=>x.id===r.id))log('Delete',tab,r.id,id)
    }
  }
  return [...changes_(s,next),...req]
 }
 return {view,save}
}
