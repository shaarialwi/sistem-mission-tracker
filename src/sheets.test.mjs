import {parseGrid,plan,HEADERS} from './sheets.mjs'
import assert from 'node:assert/strict'
const row=values=>({values:values.map(v=>({effectiveValue:typeof v==='number'?{numberValue:v}:{stringValue:v}}))})
const grid={sheets:Object.entries(HEADERS).map(([title,keys],i)=>({properties:{title,sheetId:i},data:[{rowData:[row(keys)]}]}))}
grid.sheets[0].data[0].rowData.push(row(['m1','code','Test','NMI','','','','',0,100,42]))
grid.sheets[1].data[0].rowData.push(row(['p1','m1']))
const x=parseGrid(grid,'tester@example.org')
const m=structuredClone(x.missions)
assert.equal(m[0].pods.length,1)
assert.equal(plan(x,x.version,m).length,0)
m[0].currentMetricProgress=55
const changes=plan(x,x.version,m)
assert.equal(changes.length,1)
assert.equal(changes[0].updateCells.start.columnIndex,10)
assert.throws(()=>plan(x,'stale',m))
assert.throws(()=>plan(x,x.version,[]))
m[0].gateLog.push({decision:'Approved'})
assert.equal(plan(x,x.version,m)[1].appendCells.sheetId,4)
x.meta.Missions.formulas[1][10]='=42'
assert.throws(()=>plan(x,x.version,m))
console.log('Sheet tests passed')

