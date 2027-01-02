import test from 'node:test'
import assert from 'node:assert/strict'
import {deadline,remaining,elapsed} from './clock.mjs'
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
  ]) assert.equal(deadline(start+'T12:30',{months:1}),Date.parse(end+'T23:59:59.999'))
})
test('expiry',()=>{
  assert.equal(remaining(1,0),'00:00:01')
  assert.equal(remaining(1,1),null)
  assert.equal(remaining(1,2),null)
})
test('time elapsed since the timer started',()=>{
  assert.equal(elapsed(0,999),'00:00:00')
  assert.equal(elapsed(0,90061000),'25:01:01')
  assert.equal(elapsed(1000,0),'00:00:00')
})
import {applicable,due} from './clock.mjs'
import tree from './content/legal/decision-tree.json' with {type:'json'}
test('decision and chained calendar deadline',()=>{
  const answers={entity:'yes',significant:'yes',financial:'no'}
  assert.deepEqual(applicable(tree,answers).map(c=>c.id),['nis2-early-warning','nis2-notification','nis2-final'])
  const follow=tree.clocks.find(c=>c.id==='nis2-final')
  assert.deepEqual(due(follow,{awareness:0}),{state:'waiting'})
  assert.equal(due(follow,{'nis2-early-warning':Date.parse('2027-01-31T12:00')}).end,Date.parse('2027-02-28T23:59:59.999'))
})
test('unfixed and classification deadlines',()=>{
  assert.equal(due({offset:null,no_fixed_term:true},{}).state,'now')
  const c={id:'dora-initial',anchor:'awareness',offset:{hours:24},earlier_of:{offset:{hours:4}}}
  const h=3600000
  for(const [classification,end] of [[undefined,24],[3,7],[23,24],[24,24],[25,29]])
    assert.equal(due(c,{awareness:0,classification:classification*h}).end,end*h)
})
