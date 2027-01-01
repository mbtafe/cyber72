import {applicable,due,remaining} from './clock.mjs'
const $ = s=>document.querySelector(s)
const lang=document.documentElement.lang
const t=(lt,en)=>lang==='lt'?lt:en
$('#print').onclick=()=>window.print()
for(const box of document.querySelectorAll('[type=checkbox]')){
  const key='cyber72:'+box.id
  try { box.checked=localStorage.getItem(key)==='1' } catch {}
  box.onchange=()=>{
    try {localStorage.setItem(key,box.checked?'1':'0')}
    catch {alert(t('Nepavyko išsaugoti.','Could not save.'))}
  }
}
if($('#copy')) $('#copy').onclick=async()=>{
  try {
    await navigator.clipboard.writeText($('#export').textContent)
    $('output').textContent=t('Nukopijuota','Copied')
  } catch { $('#export').hidden=false; $('output').textContent=t('Pažymėkite ir nukopijuokite tekstą.','Select and copy the text manually.') }
}
const input=$('[type=datetime-local]')
if(input){
  const root=$('#timers')
  const tree=JSON.parse(root.dataset.tree)
  $('#zone').textContent=Intl.DateTimeFormat().resolvedOptions().timeZone
  const fields=new Map([['awareness',input]])
  for(const clock of tree.clocks){
    const key=clock.earlier_of?'classification':clock.anchor
    if(fields.has(key)||clock.no_fixed_term) continue
    const label=document.createElement('label')
    label.textContent=key==='classification'?t('Klasifikavimo laikas (nebūtina)','Classification time (optional)'):
      t('Pateikimo laikas · ','Submission time · ')+tree.clocks.find(c=>c.id===key)[lang]
    const field=document.createElement('input')
    field.type='datetime-local'
    label.append(field)
    root.before(label)
    fields.set(key,field)
  }
  const controls=new Map(fields)
  for(const select of document.querySelectorAll('select')) controls.set(select.name,select)
  const prefix='cyber72:'+ (tree.questions?'legal:':'plan:')
  const storageKey=key=>key==='awareness'?'cyber72:plan:awareness':prefix+key
  function restore(){
    try {
      for(const [key,control] of controls) control.value=sessionStorage.getItem(storageKey(key))??control.value
    } catch {}
    render()
  }
  window.addEventListener('pageshow',restore)
  function render(){
    root.replaceChildren()
    const answers=Object.fromEntries(Array.from(document.querySelectorAll('select'),s=>[s.name,s.value]))
    const clocks=applicable(tree,answers)
    const times=Object.create(null)
    for(const [key,field] of fields){
      const visible=key==='awareness'||clocks.some(c=>c.anchor===key||(c.earlier_of&&key==='classification'))
      field.parentElement.hidden=!visible
    }
    for(const [key,field] of fields){
      field.removeAttribute('aria-invalid')
      if(field.parentElement.hidden || (!field.value && !field.validity.badInput)) continue
      const start=new Date(field.value)
      let error
      if(!Number.isFinite(+start) || start.getFullYear()<2000 || start.getHours()!==Number(field.value.split('T')[1].slice(0,2))){
        error=t('Įveskite galiojantį vietos laiką nuo 2000 m.','Enter a valid local date and time from 2000 onwards.')
      } else if(+start>Date.now()){
        error=t('Laikas negali būti ateityje.','Time cannot be in the future.')
      } else if(+start<times.awareness){
        error=t('Laikas negali būti ankstesnis už sužinojimo laiką.','Time cannot precede awareness.')
      }
      if(error){
        field.setAttribute('aria-invalid','true')
        const message=document.createElement('p')
        message.role='alert'
        message.textContent=field.parentElement.firstChild.textContent.trim()+' — '+error
        root.append(message)
        continue
      }
      times[key]=+start
    }
    if(Object.values(answers).some(value=>!value)){
      const warning=document.createElement('p')
      warning.textContent=t('Atsakykite į visus klausimus: kol bent vienas neatsakytas, dalies terminų nerodome. Nežinote – rinkitės „Nežinau“.','Answer every question: while any is blank, some deadlines are not shown. If you do not know, choose “Not sure”.')
      root.append(warning)
    }
    if(!clocks.length && Object.values(answers).every(Boolean)){
      root.textContent=t('Pagal atsakymus terminų nerasta. Galite savanoriškai pranešti.','No matching deadlines. You can report voluntarily.')
      if(answers.personal_data!=='no') root.append(t(' Paveikti asmens duomenys? Pažeidimą vis tiek užrašykite savo žurnale (BDAR 33 str. 5 d.). ',' Personal data affected? You must still record the breach in your own log (GDPR Art. 33(5)). '))
      for(const [name,url] of [['NKSC','https://www.nksc.lt/pranesti-incidenta.html'],[t('Policija','Police'),'https://www.epolicija.lt/']]){
        const link=document.createElement('a')
        link.href=url
        link.textContent=name
        root.append(link)
      }
    }
    for(const c of clocks){
      const box=document.createElement('div')
      box.className='clock'
      root.append(box)
      const title=document.createElement('h2')
      title.textContent=c[lang]
      box.append(title)
      const {state,end}=due(c,times)
      if(state==='now' || (state==='waiting' && c.anchor!=='awareness')){
        const status=document.createElement('p')
        status.className='status'
        status.textContent=state==='now'?t('Veikite dabar','Act now'):
          t('Terminas skaičiuojamas nuo pateikimo · ','Starts when you submit · ')+tree.clocks.find(a=>a.id===c.anchor)[lang]
        box.append(status)
      } else if(state!=='waiting'){
        const time=document.createElement('time')
        time.dateTime=new Date(end).toISOString()
        time.textContent=new Date(end).toLocaleString(lang==='en'?'en-GB':'lt',{timeZoneName:'short'})
        const timer=document.createElement('strong')
        timer.role='timer'
        timer.dataset.end=end
        box.append(time,timer)
      }
      const note=document.createElement('p')
      note.textContent=(c['note_'+lang]||'')+(c['counts_from_'+lang]?' '+c['counts_from_'+lang]:'')
      if(note.textContent) box.append(note)
      if(c.source_url){
        const source=document.createElement('a')
        source.className='source'
        source.href=lang==='en'?c.source_url.replace('/legal-content/LT/','/legal-content/EN/'):c.source_url
        source.textContent=(lang==='en'?c.authority_en||c.authority:c.authority)+' · '+(lang==='en'?c.legal_basis_en:c.legal_basis)
        box.append(source)
      }
      if(c.template){
        const link=document.createElement('a')
        link.className='open'
        link.href=(c.template==='incident-log'?'templates':c.template)+(lang==='en'?'.en':'')+'.html'
        link.textContent=t('Atverti šabloną','Open template')
        box.append(link)
      }
    }
    tick()
  }
  function tick(){
    for(const timer of root.querySelectorAll('strong')){
      const left=remaining(+timer.dataset.end)
      timer.dataset.expired=left===null
      timer.textContent=left??t('Terminas praėjo','Expired')
    }
  }
  document.addEventListener('input',()=>{
    try {
      for(const [key,control] of controls) sessionStorage.setItem(storageKey(key),control.value)
    } catch {}
    render()
  })
  restore()
  setInterval(tick,1000)
}
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js')
function highlight(){
  document.querySelector('.next')?.classList.remove('next')
  const next=document.querySelector('input[type=checkbox]:not(:checked)')?.closest('label')
  next?.classList.add('next')
  for(const link of document.querySelectorAll('.phases a')){
    const phase=$(link.getAttribute('href'))
    const boxes=[...phase.querySelectorAll('[type=checkbox]')]
    const done=boxes.filter(box=>box.checked).length
    link.querySelector('small').textContent=done+'/'+boxes.length
    link.classList.toggle('done',done===boxes.length)
    if(phase.contains(next)) link.setAttribute('aria-current','step')
    else link.removeAttribute('aria-current')
  }
}
document.addEventListener('change',highlight)
highlight()
