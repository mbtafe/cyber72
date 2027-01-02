// Home page only: saved start time, step menu and previous/next.
const $ = s=>document.querySelector(s)
const all = s=>[...document.querySelectorAll(s)]
const t = (lt,en)=>document.documentElement.lang==='lt'?lt:en
const KEY = 'cyber72:started', STEP = 'cyber72:step'
const root = document.documentElement
const steps = all('.step'), dots = all('.dots a')
const calm = matchMedia('(prefers-reduced-motion: reduce)')
root.classList.add('js')

let started = 0, current = -1, tabOnly = false
const unsaved = ()=>{ tabOnly=true }
function load() {
  // Once saving has failed, the time in memory is the only copy.
  if (tabOnly) return
  try {
    const value = Number(localStorage.getItem(KEY))
    started = value>0 && value<=Date.now()+60000 ? value : 0
  } catch { unsaved() }
}
// The saved start time is never shown; it only turns Start into Resume.
const paint = ()=>{ $('.start .label').textContent = started ? t('Tęsti','Resume') : t('Pradėti','Start') }
function begin() {
  if (started) return
  started = Date.now()
  try { localStorage.setItem(KEY,started) } catch { unsaved() }
  paint()
}

// The current step is a circle in a bulge of the rail's right edge.
const rail = $('#rail'), frost = $('.frost'), knob = $('.knob')
function place(slide) {
  if (current<0) return
  const box = rail.getBoundingClientRect(), number = dots[current].querySelector('b').getBoundingClientRect()
  if (!box.height) return
  const css = getComputedStyle(rail), px = name=>parseFloat(css.getPropertyValue(name))
  const left = px('--in'), right = left+px('--w'), radius = px('--r'), half = px('--knob')/2
  const apex = px('--cx')+half+px('--gap'), span = half+px('--ease')
  const top = left, bottom = box.height-left
  const y = Math.min(bottom,Math.max(top,number.top+number.height/2-box.top))
  const from = Math.max(top,y-span), to = Math.min(bottom,y+span)
  // The corners give way when the bulge reaches an end of the rail.
  const upper = Math.min(radius,from-top), lower = Math.min(radius,bottom-to)
  rail.classList.toggle('slide',slide)
  frost.style.clipPath = `path("M${left+radius} ${top}H${right-upper}Q${right} ${top} ${right} ${top+upper}V${from}`+
    `C${right} ${from+(y-from)*.55} ${apex} ${y-(y-from)*.5} ${apex} ${y}C${apex} ${y+(to-y)*.5} ${right} ${to-(to-y)*.55} ${right} ${to}`+
    `V${bottom-lower}Q${right} ${bottom} ${right-lower} ${bottom}H${left+radius}Q${left} ${bottom} ${left} ${bottom-radius}`+
    `V${top+radius}Q${left} ${top} ${left+radius} ${top}Z")`
  knob.style.transform = `translateY(${y}px)`
  knob.textContent = current+1
  knob.classList.toggle('complete',dots[current].classList.contains('complete'))
}
new ResizeObserver(()=>place(false)).observe(rail)
$('.dots ol').addEventListener('scroll',()=>place(false),{passive:true})

// The line a step has to reach to count as the current one.
const edge = ()=>innerHeight*.35
function mark() {
  const line = edge()
  let index = 0
  steps.forEach((step,i)=>{ if (step.getBoundingClientRect().top<line) index=i })
  if (index===current) return
  const slide = current>=0
  current = index
  dots.forEach((dot,i)=>i===index ? dot.setAttribute('aria-current','step') : dot.removeAttribute('aria-current'))
  const list = $('.dots ol'), item = dots[index].parentElement
  // Only a short screen scrolls the menu; the page itself is never moved from here.
  place(slide)
  list.scrollTo({top:item.offsetTop-(list.clientHeight-item.offsetHeight)/2, behavior:calm.matches?'auto':'smooth'})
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
  const own = link && link.closest('.dots,.pager,.start')
  const step = event.target.closest('.step'), fresh = !started
  if (step) remember(step.id)
  if (event.target.closest('.step,.dots,.start')) begin()
  if (!own || event.metaKey || event.ctrlKey || event.shiftKey) return
  event.preventDefault()
  go(link.matches('.start') ? (fresh ? steps[0].id : resume()) : link.getAttribute('href').slice(1))
})

function progress() {
  steps.forEach((step,i)=>{
    const boxes = [...step.querySelectorAll('[type=checkbox]')]
    const done = boxes.filter(box=>box.checked).length
    step.querySelector('.done').textContent = done+'/'+boxes.length
    dots[i].classList.toggle('complete',done===boxes.length)
  })
  place(false)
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
seen.observe($('#home'))

// The other language opens at the same step.
const language = $('.language'), base = language.getAttribute('href')
language.addEventListener('click',()=>{ language.href = base+location.hash })

// Paper gets everything under More info, open or not.
let closed = []
addEventListener('beforeprint',()=>{ closed = all('details.more:not([open]),details.bank:not([open])'); closed.forEach(d=>d.open=true) })
addEventListener('afterprint',()=>{ closed.forEach(d=>d.open=false) })

addEventListener('storage',event=>{ if (event.key===KEY || event.key===null) { load(); paint() } })
addEventListener('pageshow',()=>{ load(); paint(); progress() })
load()
paint()
progress()
mark()
