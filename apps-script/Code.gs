const TABS = {
  MISSIONS: 'Missions',
  PODS: 'Pods',
  COSTS: 'Costs',
  REVENUES: 'Revenues',
  GATELOG: 'GateLog',
};

const HEADERS = {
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

function doGet(){
  return HtmlService.createHtmlOutputFromFile('Dashboard').setTitle('MRANTI SISTEM')
    .addMetaTag('viewport','width=device-width, initial-scale=1');
}
function checkUser_(){
  const email=Session.getActiveUser().getEmail().toLowerCase();
  if(email!==Session.getEffectiveUser().getEmail().toLowerCase()) throw Error('Deploy as the user accessing the web app.');
  if(!email.endsWith('@mranti.my')) throw Error('Sign in with an MRANTI account.');
}
function snapshot_(){
  checkUser_();
  const id=PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if(!id) throw Error('Set SHEET_ID in Script properties.');
  const db=SpreadsheetApp.openById(id), tables={}, meta={};
  for(const [name,keys] of Object.entries(HEADERS)){
    const sheet=db.getSheetByName(name);
    if(!sheet) throw Error('Missing tab '+name);
    const range=sheet.getDataRange();
    const [header,...rows]=range.getValues();
    if(JSON.stringify(header)!==JSON.stringify(keys)) throw Error('Unexpected columns in '+name);
    const indexes=new Map();
    tables[name]=[];
    rows.forEach((row,i)=>{
      if(row.every(x=>x==='')) return;
      const key=String(row[0]);
      if(!key.trim()||indexes.has(key)) throw Error('Missing or duplicate ID in '+name);
      indexes.set(key,i+1);
      tables[name].push(Object.fromEntries(keys.map((k,j)=>[k,row[j] instanceof Date?Utilities.formatDate(row[j],db.getSpreadsheetTimeZone(),'yyyy-MM-dd'):row[j]])));
    });
    meta[name]={indexes,formulas:range.getFormulas(),sheetId:sheet.getSheetId()};
  }
  const version=Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,JSON.stringify(tables),Utilities.Charset.UTF_8));
  return {id,version,tables,meta};
}
const LINKS={Pods:'pods',Costs:'costs',Revenues:'revenues',GateLog:'gateLog'};
function loadPortfolio(){
  const {version,tables}=snapshot_();
  const missions=tables.Missions.map(m=>{
    const result={...m};
    for(const [tab,key] of Object.entries(LINKS)){
      result[key]=tables[tab].filter(row=>String(row.missionId)===String(m.id));
    }
    return result;
  });
  return {version,missions};
}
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
        if(tab==='GateLog'&&!row.id){row.id=Utilities.getUuid();row.by=Session.getActiveUser().getEmail();}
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
function savePortfolio(version,raw){
  checkUser_();
  const lock=LockService.getScriptLock();
  lock.waitLock(15000);
  try{
    const current=snapshot_();
    if(current.version!==version) throw Error('Another update was detected. Reload and repeat your edit.');
    const requests=changes_(current,JSON.parse(raw));
    if(requests.length) Sheets.Spreadsheets.batchUpdate({requests},current.id);
    return loadPortfolio();
  }finally{lock.releaseLock()}
}
