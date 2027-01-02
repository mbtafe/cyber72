import {readFileSync,readdirSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
const read=file=>readFileSync(file,'utf8')
test('all pages, stable checklists and plain text exports',()=>{
  const files=readdirSync('dist')
  assert.equal(files.filter(f=>f.endsWith('.html')).length,70)
  assert.equal(files.filter(f=>f.endsWith('.txt')).length,26)
  for(const lang of ['lt','en']){
    const ids=[]
    for(const dir of ['legal','templates','runbooks']){
      for(const file of readdirSync('content/'+dir).filter(f=>f.endsWith('.'+lang+'.md'))){
        const md=read('content/'+dir+'/'+file)
        ids.push(...Array.from(md.matchAll(/\{#([\w-]+)\}/g),m=>m[1]))
        if(dir==='templates'){
          const body=md.match(/^## (?:Log|Text|Žurnalas|Tekstas)\n([\s\S]*?)^## /m)[1].trim()
          assert(body.length>0)
          const output=read('dist/'+file.replace(/md$/,'txt'))
          if(/^\|/m.test(body)){
            assert.doesNotMatch(output,/^\|/m)
            assert.deepEqual(output.match(/{{.*?}}/g),body.match(/{{.*?}}/g))
            assert(output.includes(' — {{'))
          } else assert.equal(output,body)
        }
      }
    }
    assert.equal(new Set(ids).size,ids.length)
    const actual=files.filter(f=>f.endsWith('.html')&&f.endsWith('.en.html')===(lang==='en'))
      .flatMap(f=>Array.from(read('dist/'+f).matchAll(/type="checkbox" id="([^"]+)"/g),m=>m[1]))
    assert.deepEqual(actual.sort(),ids.sort())
  }
})
test('published warnings and incident log fields survive generation',()=>{
  const aliases={playbook:'index','legal-overview':'legal','incident-log':'templates',responders:'runbooks'}
  for(const dir of ['legal','templates','runbooks']){
    for(const file of readdirSync('content/'+dir).filter(f=>f.endsWith('.md'))){
      const [id,lang]=file.split('.')
      const html=read('dist/'+(aliases[id]||id)+(lang==='en'?'.en':'')+'.html')
      const warnings=read('content/'+dir+'/'+file).match(/^> (?:UNVERIFIED|NEPATIKRINTA):/gm)||[]
      assert.equal((html.match(/<p>(?:UNVERIFIED|NEPATIKRINTA):/g)||[]).length,warnings.length,file)
    }
  }
  for(const lang of ['lt','en']){
    const log=read('dist/incident-log.'+lang+'.txt')
    for(const field of ['root_cause_detail','data_categories','data_subject_count']) assert(log.includes('{{'+field+'}}'))
  }
})
test('the guide keeps every playbook check, anchor and template',()=>{
  const templates=readdirSync('content/templates').filter(f=>f.endsWith('.lt.md')).map(f=>f.split('.')[0])
  assert.equal(templates.length,13)
  for(const [suffix,lang] of [['','lt'],['.en','en']]){
    const html=read('dist/index'+suffix+'.html')
    const steps=html.split('<section class="step').slice(1)
    assert.equal(steps.length,9)
    for(const n of [1,2,3,4,5]) assert(html.includes('id="phase-'+n+'"'))
    const expected=Array.from(read('content/runbooks/playbook.'+lang+'.md').matchAll(/\{#([\w-]+)\}/g),m=>m[1])
    assert.deepEqual(Array.from(html.matchAll(/type="checkbox" id="([^"]+)"/g),m=>m[1]),expected)
    for(const id of templates){
      const page=id==='incident-log'?'templates':id
      assert(steps.some(step=>step.includes('href="'+page+suffix+'.html"')),id)
    }
    // Reporting templates must not first appear after their time limit (MBT-453).
    const offered=(id,step)=>steps[step].includes('href="'+id+suffix+'.html"')
    assert(offered('nksc-early-warning',2) && offered('nksc-early-warning',3))
    for(const id of ['nksc-notification','vdai-breach','customer-partner-notice','data-subject-notice']) assert(offered(id,3),id)
  }
})
