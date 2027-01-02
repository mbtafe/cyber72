// Home page only: incident timer, step bar, previous/next and reset.
import {deadline,elapsed,remaining} from './clock.mjs'
const $ = s=>document.querySelector(s)
const all = s=>[...document.querySelectorAll(s)]
const t = (lt,en)=>document.documentElement.lang==='lt'?lt:en
const KEY = 'cyber72:started', STEP = 'cyber72:step'
const root = document.documentElement
const steps = all('.step'), dots = all('.dots a'), rail = $('#rail')
const calm = matchMedia('(prefers-reduced-motion: reduce)')
root.classList.add('js')

let started = 0, current = -1, tabOnly = false
const unsaved = ()=>{ tabOnly=true; $('#tab-only').hidden=false }
function load() {
  // Once saving has failed, the time in memory is the only copy.
  if (tabOnly) return
  try {
    const value = Number(localStorage.getItem(KEY))
    started = value>0 && value<=Date.now()+60000 ? value : 0
  } catch { unsaved() }
}
function paint() {
  const now = Date.now()
  const left = hours => remaining(started ? deadline(started,{hours}) : now+hours*3600000, now)
  $('#elapsed').textContent = elapsed(started || now, now)
  let over = 0
  for (const hours of [24,72]) {
    const value = left(hours)
    $('#left'+hours).textContent = value ?? '00:00:00'
    $('#left'+hours).parentElement.classList.toggle('over',value===null)
    if (value===null) over = hours
  }
  const passed = $('#passed')
  passed.hidden = !over
  const message = over ? t(`Praėjo ${over} val. Dar nepranešėte? Patikrinkite terminus dabar.`,`${over} h passed. Not reported yet? Check your deadlines now.`) : ''
  if (passed.firstChild.textContent!==message) passed.firstChild.textContent = message
  root.classList.toggle('running',Boolean(started))
  $('#reset').hidden = !started
  $('.start .label').textContent = started ? t('Tęsti','Resume') : t('Pradėti','Start')
}
function begin() {
  if (started) return
  started = Date.now()
  try { localStorage.setItem(KEY,started) } catch { unsaved() }
  paint()
}

// Keep the CSS offset for anchors equal to the real height of the sticky rail.
const measure = ()=>root.style.setProperty('--rail',(getComputedStyle(rail).position==='sticky' ? rail.offsetHeight : 0)+'px')
new ResizeObserver(measure).observe(rail)

// On short screens the rail scrolls away, so never measure from above the window.
const edge = ()=>Math.max(0,rail.getBoundingClientRect().bottom) + innerHeight*.35
function mark() {
  const line = edge()
  let index = 0
  steps.forEach((step,i)=>{ if (step.getBoundingClientRect().top<line) index=i })
  if (index===current) return
  current = index
  dots.forEach((dot,i)=>i===index ? dot.setAttribute('aria-current','step') : dot.removeAttribute('aria-current'))
  const list = $('.dots ol'), item = dots[index].parentElement
  list.scrollTo({left:item.offsetLeft-(list.clientWidth-item.offsetWidth)/2, behavior:calm.matches?'auto':'smooth'})
}
let settle
// A tap outranks a save still pending from earlier scrolling.
const remember = id=>{ clearTimeout(settle); try { sessionStorage.setItem(STEP,id) } catch {} }
// Scrolling saves only the step where the reader stops inside the guide, never those passed on the way.
function settled() {
  mark()
  const guide = $('#guide').getBoundingClientRect()
  if (guide.top<=1 && guide.bottom>edge()) remember(steps[current].id)
}
let queued = false
addEventListener('scroll',()=>{
  clearTimeout(settle)
  settle = setTimeout(settled,1000)
  if (queued) return
  queued = true
  requestAnimationFrame(()=>{ queued=false; mark() })
},{passive:true})

function go(id) {
  const target = document.getElementById(id)
  measure()
  history.replaceState(null,'',id==='home' ? location.pathname : '#'+id)
  if (id==='home') {
    scrollTo({top:0, behavior:calm.matches?'auto':'smooth'})
    $('.start').focus({preventScroll:true})
  } else {
    remember(id)
    target.scrollIntoView()
    target.querySelector('h2').focus({preventScroll:true})
  }
}
function resume() {
  let id
  try { id = sessionStorage.getItem(STEP) } catch {}
  return steps.some(step=>step.id===id) ? id : steps[0].id
}

document.addEventListener('click',event=>{
  const link = event.target.closest('a[href^="#"]')
  const own = link && link.closest('.dots,.pager,.first,.start')
  const step = event.target.closest('.step'), fresh = !started
  if (step) remember(step.id)
  if (event.target.closest('.step,.dots,.first,.start')) begin()
  if (!own || event.metaKey || event.ctrlKey || event.shiftKey) return
  event.preventDefault()
  go(link.matches('.start') ? (fresh ? steps[0].id : resume()) : link.getAttribute('href').slice(1))
})

const dialog = $('#confirm')
$('#reset').onclick = ()=>{ dialog.returnValue=''; dialog.showModal() }
for (const button of dialog.querySelectorAll('button')) button.onclick = ()=>dialog.close(button.value)
dialog.onclose = ()=>{
  if (dialog.returnValue!=='yes') return
  started = 0
  try { localStorage.removeItem(KEY); sessionStorage.removeItem(STEP) } catch { unsaved() }
  paint()
  go('home')
}

function progress() {
  steps.forEach((step,i)=>{
    const boxes = [...step.querySelectorAll('[type=checkbox]')]
    const done = boxes.filter(box=>box.checked).length
    step.querySelector('.done').textContent = done+'/'+boxes.length
    dots[i].classList.toggle('complete',done===boxes.length)
  })
}
document.addEventListener('change',event=>{
  const step = event.target.closest('.step')
  if (step) { remember(step.id); begin(); progress() }
})

// Illustrations play when their step comes into view.
const seen = new IntersectionObserver(entries=>{
  for (const entry of entries) entry.target.classList.toggle('seen',entry.isIntersecting)
},{threshold:.15})
steps.forEach(step=>seen.observe(step))
seen.observe($('.hero'))

// The other language opens at the same step.
const language = $('.language'), base = language.getAttribute('href')
language.addEventListener('click',()=>{ language.href = base+location.hash })

// Paper gets every check, open or not.
let closed = []
addEventListener('beforeprint',()=>{ closed = all('details.more:not([open])'); closed.forEach(d=>d.open=true) })
addEventListener('afterprint',()=>{ closed.forEach(d=>d.open=false) })

addEventListener('storage',event=>{ if (event.key===KEY || event.key===null) { load(); paint() } })
addEventListener('pageshow',()=>{ load(); paint(); progress() })
document.addEventListener('visibilitychange',paint)
load()
paint()
progress()
mark()
setInterval(paint,1000)
