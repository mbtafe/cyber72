// Build-time markup of the home page: one start screen, then the nine playbook steps.
import {steps} from './steps.mjs'
import {art, backdrop, wave} from './art.mjs'

const arrow = '<span aria-hidden="true">→</span>'

// Split the playbook into intro and phases, refusing any line the steps could not show.
function parse(body) {
  const [intro,...phases] = body.split(/^## /m)
  return {intro, phases: phases.map(phase=>{
    const [heading,...lines] = phase.split('\n')
    const [,when,rest] = heading.match(/^([^:]+)(?::\s*(.*))?$/)
    const items = []
    let group = ''
    for (const line of lines) {
      if (!line.trim()) continue
      if (line.startsWith('### ')) { group = line; continue }
      const item = line.match(/^- \[ \] .+ \{#playbook-(\d+)\}$/)
      if (!item) throw Error('Playbook line outside a checklist: '+line)
      items.push({group, line, n:Number(item[1])})
    }
    return {when, rest, items}
  })}
}

export function home({lang, body, render, page, title, call, directory, contacts}) {
  const t = (lt,en)=>lang==='lt'?lt:en
  const {intro, phases} = parse(body)
  const [how,...notes] = intro.trim().split(/\n\n/)
  const shown = new Set()
  const dayName = day => day ? t(day+' diena','Day '+day) : t('Vėliau','Later')
  const hours = h => h ? h+' '+t('val.','h') : ''
  const calculator = page('legal-overview')
  const caveat = `<p class="caveat">${t('Orientyras, ne teisinis terminas. Kai kurie pranešimai privalomi per 4 ar 24 val.','A guide, not your legal deadline. Some reports are due within 4 or 24 hours.')} <a href="${calculator}">${t('Terminų skaičiuoklė','Deadline helper')}</a></p>`

  const sections = steps.map((step,i)=>{
    const [name,line] = step[lang]
    const items = phases[step.phase-1].items.filter(x=>x.n>=step.checks[0] && x.n<=step.checks[1])
    if (items.length !== step.checks[1]-step.checks[0]+1) throw Error('Missing checks in '+step.id)
    items.forEach(x=>shown.add(x.n))
    let markdown = '', group
    for (const item of items) {
      if (item.group !== group) markdown += '\n\n'+(group = item.group)+'\n\n'
      markdown += item.line+'\n'
    }
    const first = steps.findIndex(s=>s.phase===step.phase)===i
    const rest = phases[step.phase-1].rest
    const aim = first && rest ? `<p class="aim">${rest[0].toUpperCase()+rest.slice(1)}</p>` : ''
    const templates = step.templates.map(id=>`<li><a href="${page(id)}">${title(id)}</a></li>`).join('')
    const guides = step.guides.map(id=>`<li><a href="${page(id)}">${title(id)}</a></li>`).join('')
    // A step without templates shows its runbooks on the step itself.
    const cards = templates
      ? `<ul class="templates" aria-label="${t('Šablonai šiam žingsniui','Templates for this step')}">${templates}</ul>`
      : `<ul class="templates runbook" aria-label="${t('Instrukcijos šiam žingsniui','Runbooks for this step')}">${guides}</ul>`
    const prev = i ? '#'+steps[i-1].id : '#home'
    const last = i===steps.length-1
    return `<section class="step s${i+1}" id="${step.id}" aria-labelledby="h-${step.id}">
<div class="wrap">
<div class="visual">${art(step.art)}</div>
<div class="content">
<p class="meta"><span class="chip">${dayName(step.day)}</span>${step.hours?`<span class="time">${hours(step.hours)}</span>`:''}<span class="count">${i+1} / ${steps.length}</span></p>
<h2 id="h-${step.id}" tabindex="-1">${name}</h2>
<p class="lead">${line}</p>
${step.aimUnderMore?'':aim}
${i===0 ? `<a class="urgent" href="${page('contacts')}">${t('Dingo pinigai? Skambinkite bankui dabar.','Money missing? Call your bank now.')} ${arrow}</a>` : ''}
${cards}
${step.report ? `<p class="must"><a href="${calculator}">${t('Ar man privaloma pranešti?','Do I have to report?')} ${arrow}</a></p>${caveat}` : ''}
<details class="more"><summary>${t('Plačiau','More')}<span class="done" data-total="${items.length}">0/${items.length}</span></summary>
<div class="checks">${step.aimUnderMore?aim:''}${i===0?render(how):''}${render(markdown)}${templates?`<ul class="guides">${guides}</ul>`:''}</div></details>
<div class="pager screen"><a class="prev" href="${prev}"><span aria-hidden="true">←</span> ${t('Atgal','Previous')}</a><a class="next-step" href="${last?'#home':'#'+steps[i+1].id}">${last?t('Pradžia','Home'):t('Toliau','Next')} ${arrow}</a></div>
<p class="always screen"><a href="${page('incident-log')}">${t('Šablonai','Templates')}</a><a href="${page('contacts')}">${t('Kontaktai','Contacts')}</a><a href="${page('responders')}">${t('Instrukcijos','Runbooks')}</a></p>
</div></div></section>`
  }).join('\n')
  const total = phases.reduce((sum,p)=>sum+p.items.length,0)
  if (shown.size !== total) throw Error('Steps show '+shown.size+' of '+total+' playbook checks')

  const dots = steps.map((step,i)=>`<li class="d${step.day}"><a href="#${step.id}"><b>${i+1}</b><span>${step.day?t(step.day+' d.','D'+step.day):t('Vėliau','Later')}</span><small>${step.hours}</small><span class="sr"> ${step[lang][0]}</span></a></li>`).join('')
  const readout = (id,label,value)=>`<p><span>${label}</span><b id="${id}">${value}</b></p>`
  const h1 = t('Žingsniai patyrus <em>kibernetinę ataką</em>','Steps to take after a <em>cyberattack</em>')
  const [nksc, vdai] = ['nksc','vdai'].map(id=>contacts.find(c=>c.id===id))
  const hotline = nksc.phones.find(p=>p.number==='1843')
  // Only addresses already listed in contacts.json may appear on the start screen.
  const report = (contact,url)=>{
    if (!contact.links.some(l=>l.url===url)) throw Error('Not in contacts.json: '+url)
    return `<a class="report" href="${url}" aria-label="${contact.id.toUpperCase()}: ${t('kaip pranešti','how to report')}">${t('Kaip pranešti','How to report')} ${arrow}</a>`
  }
  const quick = `<section class="quick" aria-labelledby="quick-title"><h2 id="quick-title">${t('Greitos nuorodos','Quick links')}</h2><ul>
<li><h3>NKSC</h3><a class="dial" href="tel:${hotline.tel}">${hotline.number}</a>${t('','<p>Calls from Lithuania</p>')}${report(nksc,'https://www.nksc.lt/pranesti.html')}</li>
<li><h3>VDAI</h3><p>${t('Jei paveikti asmens duomenys','If personal data is affected')}</p>${report(vdai,'https://vdai.lrv.lt/lt/adsp-ir-dap/pranesimas-apie-asmens-duomenu-saugumo-pazeidima/')}</li>
</ul></section>`

  return `<div id="home">
<header><a class="logo" href="${page('playbook')}">Cyber<b>72</b></a><div class="tools screen"><a href="${page('incident-log')}">${t('Šablonai','Templates')}</a>${call}</div></header>
${backdrop()}
<div class="hero">
<h1>${h1}</h1>
<a class="start" href="#${steps[0].id}"><span class="label">${t('Pradėti','Start')}</span>${arrow}</a>
${quick}
</div>${wave()}
</div>
<main id="guide">
<div id="rail" class="screen">
<div class="clocks">${readout('elapsed',t('Praėjo','Elapsed'),'00:00:00')}${readout('left24',t('Liko iš 24 val.','Left of 24 h'),'24:00:00')}${readout('left72',t('Liko iš 72 val.','Left of 72 h'),'72:00:00')}<button id="reset" hidden>${t('Iš naujo','Reset')}</button></div>
<p id="passed" role="status" hidden><a href="${calculator}"></a></p>
<p class="note">${t('Laikas skaičiuojamas nuo laikmačio paleidimo. Jei pastebėjote anksčiau, terminai baigsis anksčiau.','The timer counts from the moment you start it. If you noticed earlier, your deadlines end earlier.')} <a href="${calculator}">${t('Terminų skaičiuoklė','Deadline helper')}</a> <span id="tab-only" hidden>${t('Tik šiame lange.','This tab only.')}</span></p>
<nav class="dots" aria-label="${t('Žingsniai','Steps')}"><ol>${dots}</ol></nav>
</div>
<div class="order">${notes.map(render).join('')}</div>
${sections}
</main>
<dialog id="confirm" aria-labelledby="confirm-title"><h2 id="confirm-title">${t('Iš naujo nustatyti laikmatį?','Reset the timer?')}</h2><p>${t('Pažymėti veiksmai liks.','Your ticked actions stay.')}</p><div><button value="no" autofocus>${t('Atšaukti','Cancel')}</button><button value="yes">${t('Nustatyti iš naujo','Reset timer')}</button></div></dialog>
${directory}`
}
