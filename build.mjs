import {readFileSync as read, writeFileSync as write, mkdirSync, rmSync, readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const load = path=>read(path,'utf8')
const emit = (name,data)=>write('dist/'+name,data)
const esc = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
for(const file of ['app.mjs','clock.mjs','cyber72.css','print.css']) emit(file,load(file))
const tree = JSON.parse(load('content/legal/decision-tree.json'))
const pages = ['runbooks/playbook','legal/legal','templates/incident-log','runbooks/responders','runbooks/prepare','legal/contacts']
const names = ['index','legal','templates','runbooks','prepare','contacts']
for(const lang of ['lt','en']){
  const t = (lt,en)=>lang==='lt'?lt:en
  const labels=t(['Pradžia','Teisė','Šablonai','IT veiksmai','Pasiruošimas','Kontaktai'],['Start','Legal','Templates','Runbooks','Prepare','Contacts'])
  const url = (i,l=lang)=>names[i]+(l==='lt'?'':'.en')+'.html'
  pages.forEach((path,i)=>{
    const [,head,body]=load('content/'+path+'.'+lang+'.md').trim().split(/^---$/m)
    const title=esc(head.match(/^title: (.+)$/m)[1])
    const date=head.match(/^last_reviewed: ([\d-]+)$/m)[1]
    const links=[...head.matchAll(/^  - (https:\/\/\S+)$/gm)].map(([,u])=>'<a href="'+esc(u)+'">'+esc(new URL(u).hostname)+'</a>').join('')
    let content=body.trim().split('\n').map(line=>{
      const check=line.match(/^- \[ \] (.+) \{#([\w-]+)\}$/)
      return check? `<label><input type="checkbox" id="${check[2]}">${esc(check[1])}</label>` : '<p>'+esc(line)+'</p>'
    }).join('')
    if(i===2){
      const file='incident-log.'+lang+'.txt'
      emit(file,body.trim())
      content=`<pre>${esc(body.trim())}</pre><div class="row"><button id="copy">${t('Kopijuoti','Copy')}</button><a class="download" download href="${file}">${t('Atsisiųsti','Download')}</a></div><output></output>`
    }
    if(i===5) content+=links
    if(i===1) content+=tree.questions.map(q=>`<label>${esc(q[lang])}<select name="${esc(q.id)}"><option value="">—</option>${q.options.map(o=>`<option value="${esc(o.value)}">${esc(o[lang])}</option>`).join('')}</select></label>`).join('')
    if(i<2) content+=`<label>${t('Kada pastebėjote incidentą?','When did you notice the incident?')} <small id="zone"></small><input type="datetime-local"></label><div id="timers" data-tree="${esc(JSON.stringify(i?tree:{clocks:[{id:'72',lt:'72 val.',en:'72 hours',anchor:'awareness',offset:{hours:72},applies_if:{}}]}))}"></div>`
    emit(url(i),`<!doctype html>
<html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer"><meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'">
<title>${title} · Cyber72</title><link rel="stylesheet" href="cyber72.css"><link rel="stylesheet" href="print.css" media="print">
<script type="module" src="app.mjs"></script>
<header><a class="logo" href="${url(0)}">Cyber<b>72</b></a><div class="row screen"><a href="${url(i,t('en','lt'))}">${t('EN','LT')}</a><button id="print">${t('Spausdinti','Print')}</button></div></header>
<nav>${labels.map((label,j)=>`<a href="${url(j)}" ${i===j?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
<main><h1>${title}</h1><aside>${t('Bandomoji versija. Turinys ir terminai tik pavyzdiniai.','Preview only. Sample content and timers.')}</aside><section>${content}</section></main>
<footer>${t('Tai nėra teisinė konsultacija. Peržiūrėta','Not legal advice. Last reviewed')} ${date} · ${t('Šaltiniai','Sources')} ${links}
<p>MB „Tafe“, ${t('kodas','code')} 308026391, Laisvės al. 85E-5, Kaunas, LT-44297, hello@tafe.lt</p>
${t('Žymos saugomos šioje naršyklėje. Įvesti duomenys nesiunčiami. Serveris gali registruoti IP adresus.','Checks stay in this browser. Inputs are never sent. The host may log IP addresses.')}</footer></html>`)
  })
}
const files=readdirSync('dist')
const hash=createHash('sha256')
let count=0
for(const f of files){
  const data=load('dist/'+f)
  hash.update(f).update(data)
  if(f.endsWith('.html')) for(const [,link] of data.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(!files.includes(link) && !link.startsWith('https://')) throw Error(link)
    count++
  }
}
const worker=load('worker.js')
emit('sw.js','const VERSION="'+hash.update(worker).digest('hex')+'", FILES='+JSON.stringify(['./',...files])+';\n'+worker)
console.log(count,'links checked (external URLs syntax only)')
