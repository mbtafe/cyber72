import test from 'node:test'
import assert from 'node:assert/strict'
import {deadline,remaining} from './clock.mjs'
process.env.TZ = 'Europe/Vilnius'
test('elapsed hours across spring and autumn transitions',()=>{
  for (const [start,end] of [
    ['2027-03-27T12:00','2027-03-30T13:00'],
    ['2027-10-30T12:00','2027-11-02T11:00']
  ]) assert.equal(deadline(start,{hours:72}), Date.parse(end))
})
test('month ends and local time',()=>{
  for (const [start,end] of [
    ['2027-01-31','2027-02-28'],['2028-01-31','2028-02-29'],
    ['2027-03-01','2027-04-01'],['2027-12-31','2028-01-31']
  ]) assert.equal(deadline(start+'T12:30',{months:1}),Date.parse(end+'T12:30'))
})
test('expiry',()=>{
  assert.equal(remaining(1,0),'00:00:01')
  assert.equal(remaining(1,1),null)
  assert.equal(remaining(1,2),null)
})
import {applicable,due} from './clock.mjs'
import tree from './content/legal/decision-tree.json' with {type:'json'}
test('decision and chained calendar deadline',()=>{
  assert.equal(applicable(tree,{log:'no'}).length,0)
  assert.equal(applicable(tree,{log:'yes'}).length,2)
  assert.equal(due(tree,'follow',Date.parse('2027-01-30T12:00')),Date.parse('2027-02-28T12:00'))
  assert.throws(()=>due({clocks:[{id:'a',anchor:'a'}]},'a',0))
})
