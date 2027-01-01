import {marked} from 'marked'
import {readFileSync as read, writeFileSync as write, copyFileSync, mkdirSync, rmSync, readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const load = path=>read(path,'utf8')
const emit = (name,data)=>write('dist/'+name,data)
const esc = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
for(const file of ['app.mjs','clock.mjs','cyber72.css','print.css','favicon.svg']) emit(file,load(file))
for(const file of ['atkinson-latin.woff2','atkinson-latin-ext.woff2']) copyFileSync('fonts/'+file,'dist/'+file)
copyFileSync('fonts/OFL.txt','dist/atkinson-OFL.md')
const icon = d=>'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const printIcon = icon('M7 9V4h10v5M7 18H4v-7h16v7h-3M7 14h10v6H7z')
const phoneIcon = icon('M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z')
// Convert each log row into a fillable record, keeping surrounding instructions.
function plainLog(text){
  return text.replace(/^\|.*\|(?:\n\|.*\|)+/gm,block=>{
    const [headers,separator,...rows]=block.split('\n').map(line=>line.slice(1,-1).split('|').map(cell=>cell.trim()))
    if(!separator.every(cell=>/^-+$/.test(cell)) || !rows.length) throw Error(block)
    return rows.map(row=>{
      if(row.length!==headers.length) throw Error(block)
      return row.map((cell,i)=>headers[i]+' — '+cell).join('\n')
    }).join('\n\n')
  })
}
const tree = JSON.parse(load('content/legal/decision-tree.json'))
const pages = ['runbooks/playbook','legal/legal-overview','templates/incident-log','runbooks/responders','runbooks/prepare','legal/contacts']
for(const dir of ['legal','templates','runbooks']){
  for(const file of readdirSync('content/'+dir).filter(f=>f.endsWith('.lt.md'))){
    const path=dir+'/'+file.slice(0,-6)
    if(!pages.includes(path)) pages.push(path)
  }
}
if(pages.length!==35) throw Error('Incomplete content')
const ids=pages.map(path=>path.split('/')[1])
const names=['index','legal','templates','runbooks','prepare','contacts',...ids.slice(6)]
for(const lang of ['lt','en']){
  const t = (lt,en)=>lang==='lt'?lt:en
  const labels=t(['Pradžia','Teisė','Šablonai','IT veiksmai','Pasiruošimas','Kontaktai'],['Start','Legal','Templates','Runbooks','Prepare','Contacts'])
  const url = (i,l=lang)=>names[i]+(l==='lt'?'':'.en')+'.html'
  const docs=pages.map(path=>load('content/'+path+'.'+lang+'.md').trim().match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/))
  const titles=docs.map(([,head])=>esc(head.match(/^title: (.+)$/m)[1]))
  pages.forEach((path,i)=>{
    const [,head,body]=docs[i]
    const title=esc(head.match(/^title: (.+)$/m)[1])
    const date=head.match(/^last_reviewed: ([\d-]+)$/m)[1]
    const links=[...head.matchAll(/^  - (https:\/\/\S+)$/gm)].map(([,u])=>'<li><a href="'+esc(u)+'">'+esc(new URL(u).hostname)+'</a></li>').join('')
    const group=path.split('/')[0]
    const tab=i<6?i:({legal:1,templates:2,runbooks:3})[group]
    const list=[1,2,3].includes(tab)?pages.map((p,j)=>p.startsWith(group+'/') && ![0,4,5].includes(j)?`<a href="${url(j)}"${j===i?' aria-current="page"':''}>${titles[j]}</a>`:'').join(''):''
    const directory=list?'<details class="directory screen"'+(i===tab && i!==1?' open':'')+'><summary>'+labels[tab]+'</summary>'+list+'</details>':''
    function render(md){
      const html=marked.parse(md.replace(/^- \[ \] (.+) \{#([\w-]+)\}$/gm,'- CHECKID$2 $1'),{
        renderer:Object.assign(new marked.Renderer(),{html({text}){return esc(text)}, image(){throw Error('Unexpected image')}})
      })
      return html.replace(/href="([\w-]+)"/g,(match,id)=>{
        if(!ids.includes(id)) throw Error(path+' -> '+id)
        return 'href="'+url(ids.indexOf(id))+'"'
      }).replace(/CHECKID([\w-]+) (.*?)(?=<\/p>|<\/li>|\n)/g,'<label><input type="checkbox" id="$1"><span>$2</span></label>')
    }
    let content=render(body)
    if(group==='templates'){
      const parts=body.split(/^## (Tekstas|Text|Žurnalas|Log)\s*$/m)
      if(parts.length!==3) throw Error(path)
      const end=parts[2].search(/^## /m)
      if(end<0) throw Error(path)
      const text=parts[2].slice(0,end).trim()
      const file=ids[i]+'.'+lang+'.txt'
      const log=/^\|/m.test(text)
      const exported=log?plainLog(text):text
      emit(file,exported)
      const filled=esc(exported).replace(/\{\{\w+\}\}/g,'<span class="fill">$&</span>')
      content=render(parts[0])+`<div class="document"><div class="bar"><h2>${parts[1]}</h2><div class="row screen"><button id="copy">${t('Kopijuoti','Copy')}</button><a class="download" download href="${file}">${t('Atsisiųsti','Download')}</a></div></div><output></output>${log?'<div class="log">'+render(text).replaceAll('<table>','<div class="scroll" tabindex="0"><table>').replaceAll('</table>','</table></div>')+'</div>':''}<pre id="export" ${log?'hidden':''}>${filled}</pre></div>`+render(parts[2].slice(end))
    }
    let article=content, jump=''
    const onPage=t('Šiame puslapyje','On this page')
    if(i===0){
      const [intro,...phases]=article.split(/(?=<h2>)/)
      const marks=[]
      article=intro+'<div class="timeline">'+phases.map((phase,n)=>phase.replace(/^<h2>(.*?)<\/h2>/,(match,heading)=>{
        const [,when,rest]=heading.match(/^([^:]+)(?::\s*(.*))?$/)
        marks.push(`<a href="#phase-${n+1}"><b>${when}</b><small></small></a>`)
        return `<section class="phase" id="phase-${n+1}"><h2><span class="when">${when}${rest?'<span class="colon">:</span>':''}</span>${rest?' <span class="what">'+rest+'</span>':''}</h2>`
      })+'</section>').join('')+'</div>'
      jump=`<div class="jump phases screen" role="navigation" aria-label="${onPage}">${marks.join('')}</div>`
    }
    if(i===5){
      const marks=[]
      article=article.replace(/<h2>(.*?)<\/h2>/g,(match,heading)=>{
        marks.push(`<a href="#group-${marks.length+1}">${heading}</a>`)
        return `<h2 id="group-${marks.length}">${heading}</h2>`
      })
      // A phone puts the number on its own row, so a dash with no hours before it would start the next one.
      article=article.replace(/(<a href="tel:[^"]*">[^<]*<\/a>) – /g,'$1<span class="dash"> – </span>')
      jump=`<div class="jump groups screen" role="navigation" aria-label="${onPage}">${marks.join('')}</div>`
    }
    content=''
    if(i===1) content+=tree.questions.map(q=>`<label>${esc(q[lang])}<select name="${esc(q.id)}"><option value="">—</option>${q.options.map(o=>`<option value="${esc(o.value)}">${esc(o[lang])}</option>`).join('')}</select><small>${esc(q['help_'+lang]||'')} <a href="${esc(t(q.source_url,q.source_url.replace('/legal-content/LT/','/legal-content/EN/')))}">${t('Šaltinis','Source')}</a></small></label>`).join('')
    if(i<2) content+=`<label>${i?t('Kada sužinojote apie incidentą? Abejojate – rašykite pirmo rimto įtarimo laiką.','When did you become aware of the incident? If in doubt, enter the time of your first serious suspicion.'):t('Kada pastebėjote incidentą?','When did you notice the incident?')} <small id="zone"></small><input type="datetime-local"></label><div id="timers" data-tree="${esc(JSON.stringify(i?tree:{clocks:[{id:'72',lt:'72 val. nuo pastebėjimo',en:'72 hours from noticing',note_lt:'Tai orientyras, ne jūsų teisinis terminas. Kai kurie pranešimai privalomi per 4 ar 24 val. – pasitikrinkite skiltyje „Teisė“. ',note_en:'This is a guide, not your legal deadline. Some reports are due within 4 or 24 hours: check the Legal section. ',anchor:'awareness',offset:{hours:72},applies_if:{}}]}))}"></div>`
    emit(url(i),`<!doctype html>
<html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer"><meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'">
<title>${title} · Cyber72</title><link rel="icon" href="favicon.svg"><link rel="stylesheet" href="cyber72.css"><link rel="stylesheet" href="print.css" media="print">
<script type="module" src="app.mjs"></script>
<header><a class="logo" href="${url(0)}">Cyber<b>72</b></a><div class="tools screen"><button id="print">${printIcon}<span>${t('Spausdinti','Print')}</span></button><a class="language" href="${url(i,t('en','lt'))}">${t('EN','LT')}</a><a class="call" href="${url(5)}"${i===5?' aria-current="page"':''}>${phoneIcon}${labels[5]}</a></div></header>
<nav>${labels.map((label,j)=>`<a class="${j===5?'section contacts':'section'}" href="${url(j)}"${tab===j?' aria-current="'+(i===j?'page':'true')+'"':''}>${label}</a>`+(tab===j && list?'<div class="sub">'+list+'</div>':'')).join('')}</nav>
<main><h1>${title}</h1>${directory}${content?'<section class="panel">'+content+'</section>':''}${jump}<article>${article}</article></main>
<footer><p>${t('Tai nėra teisinė konsultacija. Peržiūrėta','Not legal advice. Last reviewed')} ${date}</p><p>${t('Šaltiniai','Sources')}</p><ul>${links}</ul>
<p>MB „Tafe“, ${t('kodas','code')} 308026391, Laisvės al. 85E-5, Kaunas, LT-44297, hello@tafe.lt</p>
<p>${t('Žymos saugomos šioje naršyklėje. Laikai ir atsakymai lieka šiame skirtuke. Įvesti duomenys nesiunčiami. Svetainę talpina „GitHub Pages“: saugumo tikslais ji registruoja ir saugo lankytojų IP adresus','Checks stay in this browser. Times and answers stay in this tab. Inputs are never sent. The site is hosted on GitHub Pages, which logs and stores visitors’ IP addresses for security')} (<a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">GitHub</a>).</p></footer></html>`)
  })
}
const files=readdirSync('dist')
const hash=createHash('sha256')
let count=0
for(const f of files){
  hash.update(f).update(read('dist/'+f))
  if(!f.endsWith('.html')) continue
  const data=load('dist/'+f)
  for(const [,link] of data.matchAll(/(?:href|src)="([^"]+)"/g)){
    const anchor=link.startsWith('#') && data.includes('id="'+link.slice(1)+'"')
    if(!anchor && !files.includes(link) && !/^(https:\/\/|tel:|mailto:)/.test(link)) throw Error(link)
    count++
  }
}
const worker=load('worker.js')
emit('sw.js','const VERSION="'+hash.update(worker).digest('hex')+'", FILES='+JSON.stringify(['./',...files])+';\n'+worker)
console.log(count,'links checked (external URLs syntax only)')
