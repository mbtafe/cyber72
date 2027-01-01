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
    await navigator.clipboard.writeText($('pre').textContent)
    $('output').textContent=t('Nukopijuota','Copied')
  } catch { $('output').textContent=t('Pažymėkite ir nukopijuokite tekstą.','Select and copy the text manually.') }
}
const input=$('[type=datetime-local]')
if(input){
  const root=$('#timers')
  const tree=JSON.parse(root.dataset.tree)
  $('#zone').textContent=Intl.DateTimeFormat().resolvedOptions().timeZone
  function render(){
    root.replaceChildren()
    const answers=Object.fromEntries(Array.from(document.querySelectorAll('select'),s=>[s.name,s.value]))
    const start=new Date(input.value)
    if(input.value && (start.getHours()!==Number(input.value.slice(11,13)) || isNaN(+start))){
      root.textContent=t('Toks vietos laikas negalioja.','Invalid local time.')
      return
    }
    for(const c of applicable(tree,answers)){
      const title=document.createElement('h2')
      title.textContent=c[lang]
      root.append(title)
      if(!input.value) continue
      const end=due(tree,c.id,+start)
      const time=document.createElement('time')
      time.dateTime=new Date(end).toISOString()
      time.textContent=new Date(end).toLocaleString(lang,{timeZoneName:'short'})
      const timer=document.createElement('strong')
      timer.role='timer'
      timer.dataset.end=end
      root.append(time,timer)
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
  document.addEventListener('input',render)
  render()
  setInterval(tick,1000)
}
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js')
