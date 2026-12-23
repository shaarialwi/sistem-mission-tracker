import {test} from 'node:test'
import assert from 'node:assert/strict'
import {access,HEADERS,extra} from './policy.mjs'
const admin='admin@mranti.my',a='one@mranti.my',b='two@mranti.my',viewer='read@mranti.my',disabled='disabled@mranti.my'
const data={
 Users:[[admin,'Admin'],[a,'Owner'],[b,'Owner'],[viewer,'Management'],[disabled,'Admin']].map(([e,r])=>['Example',e,r,e===disabled?'Inactive':'Active']),
 Missions:[['m-1','M1','One'],['m-2','M2','Two']],
 MissionOwners:[['m-1',a],['m-1',b],['m-2',b]],
 Pods:[['p1','m-1'],['p2','m-2']]
}
const grid={sheets:Object.entries({...HEADERS,...extra}).map(([title,keys],sheetId)=>({
 properties:{title,sheetId},data:[{rowData:[keys,...(data[title]||[])].map(row=>({values:row.map(stringValue=>({effectiveValue:{stringValue}}))}))}]
}))}
function session(email){return access(grid,email)}
function edit(email,change){
 const {view,save}=session(email)
 const next=structuredClone(view.missions)
 change(next)
 return save(next)
}
test('deny unknown and inactive accounts',()=>{for(const e of [disabled,'unknown@mranti.my'])assert.throws(()=>session(e))})
test('Management receives no admin tables and cannot save',()=>{
 assert.equal(session(viewer).view.users,undefined)
 assert.throws(()=>edit(viewer,m=>m.pop()))
})
test('co-owners update same pod with audit',()=>{
 for(const e of [a,b]){
 const req=edit(e,m=>m[0].pods[0].name='Updated')
 assert.ok(req.some(r=>r.updateCells))
 assert.ok(req.some(r=>r.appendCells?.sheetId===7&&r.appendCells.rows[0].values[1].userEnteredValue.stringValue===e))
 }
})
test('deny unassigned change, deletion, stage and gate forgery',()=>{
 for(const change of [m=>m[1].name='No',m=>m.pop(),m=>m[0].stage='S6',m=>m[0].gateLog.push({gate:'SG1'}),m=>m[0].pods.push({id:'p2'})])assert.throws(()=>edit(a,change))
})
test('only admin assigns and manages accounts',()=>{
 const change={kind:'owners',id:'m-2',emails:[a,b]}
 assert.throws(()=>session(a).save(change))
 assert.equal(session(admin).save(change).length,2)
 const user={kind:'user',email:a,role:'Management',status:'Active',name:'A'}
 assert.throws(()=>session(a).save(user))
 assert.equal(session(admin).save(user).length,2)
 assert.throws(()=>session(admin).save({...user,email:admin}))
})
test('admin stages, owner creates with assignment and can delete own',()=>{
 assert.ok(edit(admin,m=>m[0].stage='S2').length)
 assert.ok(edit(a,m=>m.push({...m[0],id:'m-3',pods:[],ownerId:a,stage:'S1',gateStatus:'Drafting SG1 Submission'})).some(r=>r.appendCells?.sheetId===6))
 assert.ok(edit(a,m=>m.shift()).some(r=>r.updateCells?.start.sheetId===6))
})
