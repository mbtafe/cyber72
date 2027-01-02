import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFile,readdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
const browser = await chromium.launch({channel:'chrome'})
const HOUR = 3600000
async function guide(origin, width) {
  const ctx = await browser.newContext({viewport:{width,height:800},timezoneId:'Europe/Vilnius',serviceWorkers:'block'})
  const page = await ctx.newPage()
  page.setDefaultTimeout(8000)
  const errors = [], outside = []
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()) })
  ctx.on('request',r=>{ if(!r.url().startsWith(origin)) outside.push(r.url()) })
  const started = ()=>page.evaluate(()=>localStorage.getItem('cyber72:started'))
  const focused = id=>page.waitForFunction(id=>document.activeElement===document.querySelector('#'+id+' h2'),id)
  const current = n=>page.waitForFunction(n=>document.querySelector('.dots [aria-current=step] b')?.textContent===String(n),n)
  await page.goto(origin)

  // Like a person, wait for the smooth scroll to end before the next tap.
  const still = async()=>{
    const y = ()=>page.evaluate(()=>scrollY)
    let before
    do { before = await y(); await page.waitForTimeout(300) } while (before !== await y())
  }
  // The start screen: one sentence, Start, three quick links and no 112.
  assert.equal(await page.locator('#home h1').innerText(),'Žingsniai patyrus kibernetinę ataką')
  assert.deepEqual(await page.locator('.quick > ul a').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),
    ['tel:1843','https://www.nksc.lt/pranesti.html','https://vdai.lrv.lt/lt/adsp-ir-dap/pranesimas-apie-asmens-duomenu-saugumo-pazeidima/'])
  assert.equal(await page.locator('a[href="tel:112"]').count(),0)
  assert(await page.evaluate(()=>document.getAnimations().length>0))

  // The bank list opens in place, without moving what was tapped or saving a start time.
  const summary = page.locator('.bank summary')
  assert(await page.locator('.bank li a').first().isHidden())
  const before = (await summary.boundingBox()).y
  await summary.press('Enter')
  assert.equal((await summary.boundingBox()).y,before)
  assert.deepEqual(await page.locator('.bank a').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),
    ['tel:+37052684422','tel:+37052682800','tel:+37052393444','tel:+37052219091','contacts.html'])
  assert(await page.getByText('Neskambinkite numeriu iš gautos žinutės.').isVisible())
  assert.equal(await started(),null)
  await summary.press('Enter')

  // No timer, countdown or reset control anywhere on the page.
  assert.equal(await page.locator('[role=timer], #elapsed, #left24, #left72, #passed, #reset, dialog').count(),0)

  // No date entry, and neither loading nor scrolling saves a start time.
  assert.equal(await page.locator('input:not([type=checkbox])').count(),0)
  await page.mouse.wheel(0,2000)
  await page.waitForFunction(()=>scrollY>500)
  assert.equal(await started(),null)
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))

  // Closed, a step shows only its name, its action, the bank bar on step 1, More info and Back/Next.
  const shown = await page.locator('.step').evaluateAll(steps=>steps.map(step=>
    [...step.querySelectorAll('h2,.lead,.urgent,summary,.pager a,.aim,.templates,.must,.caveat,.checks,.always')]
      .filter(el=>el.checkVisibility({contentVisibilityAuto:true})).map(el=>el.matches('a')?el.className:el.className||el.tagName)))
  assert.deepEqual(shown,shown.map((_,i)=>['H2','lead',...(i?[]:['urgent']),'SUMMARY','prev','next-step']))
  assert.match(await page.locator('#phase-1 summary').innerText(),/^Daugiau\s*0\/5$/)
  assert(await page.locator('.order a[href="legal.html"]').isVisible())
  // Opening More info does not move the control that was tapped.
  const control = page.locator('#phase-3 summary')
  await control.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
  const place = (await control.boundingBox()).y
  await control.press('Enter')
  assert(Math.abs((await control.boundingBox()).y-place)<1)
  await control.press('Enter')
  await page.evaluate(()=>{ localStorage.clear(); sessionStorage.clear() })
  await page.reload()

  await page.getByRole('link',{name:'Pradėti'}).click()
  await focused('phase-1')
  await current(1)
  // The step menu is a column at the left that stays on screen.
  const menu = ()=>page.evaluate(()=>{
    const rail = document.querySelector('#rail').getBoundingClientRect()
    const items = [...document.querySelectorAll('.dots a')].map(a=>a.getBoundingClientRect())
    return rail.left===0 && rail.top===0 && rail.right<=document.querySelector('.step .wrap').getBoundingClientRect().left &&
      items.every((box,i)=>box.bottom<=innerHeight && (!i || box.top>=items[i-1].bottom))
  })
  await still()
  assert(Math.abs(await page.locator('#phase-1').evaluate(el=>el.getBoundingClientRect().top))<2)
  assert(await menu())
  // The current step is a circle on its own number, wholly beside the content.
  const bulge = ()=>page.waitForFunction(()=>{
    const knob = document.querySelector('.knob'), circle = knob.getBoundingClientRect()
    const number = document.querySelector('.dots [aria-current=step] b'), box = number.getBoundingClientRect()
    return knob.textContent===number.textContent && Math.abs(circle.top+circle.height/2-box.top-box.height/2)<1 &&
      circle.right<=document.querySelector('.step .wrap').getBoundingClientRect().left &&
      document.querySelector('.frost').style.clipPath.startsWith('path(')
  })
  const slide = ()=>page.locator('.knob').evaluate(el=>getComputedStyle(el).transitionDuration)
  await bulge()
  // Every number keeps its name; wide screens show the current one, others on hover and focus.
  assert.equal(await page.locator('.dots').getByRole('link',{name:/^\d .*\S{4}/}).count(),9)
  if (width>=900) {
    const names = ()=>page.locator('.dots .label').evaluateAll(list=>list.map((el,i)=>getComputedStyle(el).opacity==='1'?i+1:0).filter(Boolean))
    assert.deepEqual(await names(),[1])
    await page.locator('.dots a[href="#phase-3"]').hover()
    assert.deepEqual(await names(),[1,4])
    await page.mouse.move(width-1,1)
    await page.locator('.dots a[href="#phase-4"]').focus()
    await page.keyboard.press('Tab')
    assert.deepEqual(await names(),[1,6])
    await page.evaluate(()=>document.activeElement.blur())
  }
  const first = Number(await started())
  assert(Math.abs(Date.now()-first)<10000)

  await page.locator('#phase-1 .next-step').click()
  await focused('step-2')
  await current(2)
  await bulge()
  assert.equal(await slide(),'0.45s')
  await page.locator('#step-2 .prev').click()
  await focused('phase-1')
  await page.locator('#phase-1 .prev').click()
  await page.waitForFunction(()=>scrollY===0)
  await page.locator('.dots a[href="#phase-5"]').click()
  await focused('phase-5')
  await current(9)
  await still()
  assert(await menu())
  await bulge()
  await page.locator('#phase-5 .next-step').click()
  await page.waitForFunction(()=>scrollY===0)
  assert.equal(Number(await started()),first)

  // Resume opens the step the person was on, not one passed on the way back to Start.
  const saved = ()=>page.evaluate(()=>sessionStorage.getItem('cyber72:step'))
  const savedIs = id=>page.waitForFunction(id=>sessionStorage.getItem('cyber72:step')===id,id)
  const resumesAt = async id=>{
    assert.equal(await saved(),id)
    await page.locator('.start').click()
    await focused(id)
    await still()
  }
  const toTop = async()=>{
    for (let i=0; i<200 && await page.evaluate(()=>scrollY>0); i++) {
      await page.mouse.wheel(0,-300)
      await page.waitForTimeout(50)
    }
    await page.waitForFunction(()=>scrollY===0)
    await page.waitForTimeout(1200)
  }
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
  await page.locator('.dots a[href="#phase-1"]').click()
  await focused('phase-1')
  // Scrolling alone counts once it stops.
  await page.evaluate(()=>document.querySelector('#phase-3').scrollIntoView({behavior:'instant'}))
  await savedIs('phase-3')
  await toTop()
  await resumesAt('phase-3')
  await page.keyboard.press('Home')
  await page.waitForFunction(()=>scrollY===0)
  await page.waitForTimeout(1200)
  await resumesAt('phase-3')
  // Template, then the logo, straight from a tap on Next (no pause to settle).
  await page.locator('#phase-3 .next-step').click()
  await focused('phase-4')
  await page.locator('#phase-4 .prev').click()
  await focused('phase-3')
  const template = async()=>{
    await page.locator('#phase-3 details').evaluate(el=>{ el.open=true })
    await page.locator('#phase-3 .templates a').first().click()
  }
  await template()
  await page.waitForURL(/nksc-early-warning/)
  await page.locator('.logo').click()
  await page.waitForFunction(()=>document.querySelector('.start .label')?.textContent==='Tęsti' && scrollY===0)
  await page.waitForTimeout(1200)
  await resumesAt('phase-3')
  await template()
  await page.waitForURL(/nksc-early-warning/)
  await page.goBack()
  await page.waitForTimeout(1200)
  assert.equal(await saved(),'phase-3')
  // A tap outranks the save still pending from the scroll before it.
  await page.evaluate(()=>new Promise(done=>{
    addEventListener('scroll',done,{once:true})
    scrollTo({top:document.querySelector('#phase-3').getBoundingClientRect().top+scrollY-innerHeight*.8,behavior:'instant'})
  }))
  await page.evaluate(()=>document.querySelector('#phase-3 h2').click())
  await page.waitForTimeout(1300)
  assert.equal(await saved(),'phase-3')
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))

  // Reload keeps the start; the other language opens at the same step.
  await page.reload()
  assert.equal(await page.locator('.start .label').innerText(),'Tęsti')
  await page.locator('.dots a[href="#phase-3"]').click()
  await focused('phase-3')
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
  await page.locator('.language').click()
  await page.waitForURL(/index\.en\.html#phase-3$/)
  assert.equal(await page.locator('.start .label').innerText(),'Resume')
  assert.equal(Number(await started()),first)

  // A start time saved days ago still only means Resume; a broken or future one means Start.
  for (const [value,label] of [[Date.now()-100*HOUR,'Resume'],['junk','Start'],[String(Date.now()+HOUR),'Start']]) {
    await page.evaluate(value=>localStorage.setItem('cyber72:started',value),value)
    await page.reload()
    assert.equal(await page.locator('.start .label').innerText(),label)
  }
  assert.match(await page.locator('footer').innerText(),/Checks and the time you started the steps stay in this browser\./)
  assert.deepEqual(await ctx.cookies(),[])

  // A change to a check saves the start time too.
  await page.locator('.dots a[href="#phase-1"]').click()
  await focused('phase-1')
  await page.evaluate(()=>localStorage.removeItem('cyber72:started'))
  await page.reload()
  assert.equal(await started(),null)
  await page.locator('#phase-1 summary').click()
  await page.locator('#playbook-01').check()
  assert(await started())
  assert.match(await page.locator('#phase-1 .done').innerText(),/^1\/5$/)
  // A finished step turns the circle lime.
  await current(1)
  assert(!await page.locator('.knob.complete').count())
  for (const check of await page.locator('#phase-1 [type=checkbox]').all()) await check.check()
  await page.locator('.knob.complete').waitFor()
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))

  // Printing shows all forty checks, with or without "More" open.
  await page.emulateMedia({media:'print'})
  assert(await page.locator('#rail').isHidden())
  await page.evaluate(()=>dispatchEvent(new Event('beforeprint')))
  assert(await page.locator('.step :is(.templates,.guides) a').evaluateAll(links=>
    links.length>0 && links.every(a=>a.getBoundingClientRect().height>0)))
  await page.evaluate(()=>dispatchEvent(new Event('afterprint')))
  assert(await page.locator('.step input[type=checkbox]').evaluateAll(boxes=>
    boxes.length===40 && boxes.every(box=>box.checkVisibility({contentVisibilityAuto:true}) && box.getBoundingClientRect().height>0)))
  // Paper gets the bank numbers as well.
  await page.evaluate(()=>dispatchEvent(new Event('beforeprint')))
  assert(await page.locator('.bank li a').first().isVisible())
  await page.evaluate(()=>dispatchEvent(new Event('afterprint')))
  assert((await page.pdf({format:'A4'})).length>1000)
  await page.emulateMedia({media:'screen',reducedMotion:'reduce'})
  await page.reload()
  await page.getByRole('link',{name:'Resume'}).click()
  await focused('phase-1')
  assert.equal(await page.evaluate(()=>document.getAnimations().length),0)

  for (const size of [320,375]) {
    await page.setViewportSize({width:size,height:568})
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow at '+size)
    // Open, each bank stays on one line with its number inside the card.
    await page.locator('.bank summary').click()
    assert(await page.locator('.bank li a').evaluateAll(rows=>rows.every(row=>
      row.getBoundingClientRect().height<=45 && row.scrollWidth<=row.clientWidth && row.firstChild.getClientRects().length===1 &&
      row.firstChild.getBoundingClientRect().height<24)),'bank rows at '+size)
    await page.locator('.bank summary').click()
    // On a phone the menu is a slim rail, nothing overflows with More info open, and art follows the action.
    assert(await page.locator('#rail').evaluate(el=>el.offsetWidth<=56),'rail at '+size)
    assert(await page.locator('.step').evaluateAll(steps=>steps.every(step=>
      step.querySelector('.visual').getBoundingClientRect().top>=step.querySelector('.pager').getBoundingClientRect().bottom)))
    await page.locator('.more').evaluateAll(list=>list.forEach(d=>d.open=true))
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
      [...document.querySelectorAll('.step .wrap')].every(wrap=>wrap.scrollWidth<=wrap.clientWidth)),'open overflow at '+size)
    await page.locator('.more').evaluateAll(list=>list.forEach(d=>d.open=false))
  }
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
  for (const selector of ['.start','.quick a[href="tel:1843"]','.bank summary'])
    assert(await page.locator(selector).evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight),selector+' below the fold')
  // A short phone scrolls the menu, and the circle follows without animating.
  await page.setViewportSize({width:667,height:375})
  await page.locator('.dots a[href="#phase-5"]').click()
  await focused('phase-5')
  await current(9)
  await bulge()
  assert.equal(await slide(),'0s')
  assert.equal(await page.evaluate(()=>document.getAnimations().length),0)
  assert.deepEqual(outside,[])
  assert.deepEqual(errors,[])
  await ctx.close()

  // Without storage, Resume still works until the page is closed.
  const closed = await browser.newContext({serviceWorkers:'block'})
  await closed.addInitScript(()=>{ Storage.prototype.setItem = ()=>{ throw Error('blocked') } })
  const tab = await closed.newPage()
  await tab.goto(origin)
  await tab.getByRole('link',{name:'Pradėti'}).click()
  await tab.waitForFunction(()=>document.querySelector('.start .label').textContent==='Tęsti')
  await tab.evaluate(()=>dispatchEvent(new PageTransitionEvent('pageshow')))
  assert.equal(await tab.locator('.start .label').textContent(),'Tęsti')
  await closed.close()
}
try {
  for (const base of ['/', '/cyber72/']) {
    const server = createServer(async(req,res)=>{
      const file = req.url.slice(base.length).split('?')[0] || 'index.html'
      if (!req.url.startsWith(base) || !/^[\w.-]+$/.test(file)) return res.writeHead(404).end()
      try {
        const mime = {html:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',json:'application/json'}
        const data = await readFile('dist/'+file)
        res.writeHead(200,{'Content-Type':mime[file.split('.').pop()] || 'text/plain'}).end(data)
      } catch { res.writeHead(404).end() }
    })
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    server.unref()
    await guide('http://127.0.0.1:'+server.address().port+base, base==='/'?1280:375)
    const ctx = await browser.newContext({viewport:{width:base==='/'?1280:375,height:800},timezoneId:'Europe/Vilnius'})
    const page = await ctx.newPage()
    page.setDefaultTimeout(8000)
    const errors = []
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto('http://127.0.0.1:'+server.address().port+base)
    await page.waitForFunction(()=>navigator.serviceWorker.controller)
    const more = ()=>page.locator('#phase-1 details').evaluate(el=>{ el.open=true })
    await more()
    const box = page.getByRole('checkbox').first()
    await box.check()
    await ctx.setOffline(true)
    await page.reload()
    await page.locator('.bank summary').click()
    assert(await page.locator('.bank li a').first().isVisible())
    await more()
    await box.waitFor()
    assert(await box.isChecked())
    assert.match(await page.locator('#phase-1 .done').innerText(),/^1\/\d+$/)
    const time = page.locator('input[type=datetime-local]').first()
    for(const home of ['index.en.html','index.html','legal.en.html','legal.html']){
      await page.goto(new URL(home,page.url()).href)
      assert.doesNotMatch(await page.locator('body').innerText(),/undefined/)
    }
    for(const [name,value] of Object.entries({entity:'yes',significant:'yes',financial:'no'})){
      await page.locator('select[name='+name+']').selectOption(value)
    }
    await time.fill('0027-01-01T10:00')
    assert.equal(await time.getAttribute('aria-invalid'),'true')
    assert.equal(await page.locator('#timers time').count(),0)
    await time.fill('2020-01-01T10:00')
    await page.locator('[data-expired=true]').first().waitFor()
    await time.fill('2099-01-01T10:00')
    await page.getByText('Laikas negali būti ateityje.').waitFor()
    await time.fill(await page.evaluate(()=>new Date(Date.now()-60000-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)))
    await page.locator('[data-expired=false]').first().waitFor()
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    const awareness=await time.inputValue()
    const guideTime=await page.evaluate(value=>new Date(+new Date(value)+72*3600000).toISOString(),awareness)
    await page.goto(new URL("legal.en.html",page.url()).href)
    assert.equal(await time.inputValue(),awareness)
    await page.getByText(/Starts when you submit/).first().waitFor()
    assert.equal(await page.locator('#timers time[datetime="'+guideTime+'"]').count(),1)
    assert.match(await page.locator('#timers').innerText(),/Answer every question/)
    const submission=page.locator('input[type=datetime-local]:visible').nth(1)
    await submission.fill('2019-01-01T12:00')
    assert.match(await page.locator('#timers [role=alert]').innerText(),/Submission time.*cannot precede/)
    assert.equal(await page.locator('#timers time[datetime="'+guideTime+'"]').count(),1)
    await time.fill('2025-01-01T12:00')
    await submission.fill("2025-01-31T12:00")
    assert.match(await page.locator("#timers time").last().getAttribute("datetime"),/^2025-02-28T21:59:59/)
    await page.getByText('Open template').first().click()
    await page.waitForURL(/nksc-early-warning.en.html/)
    await page.goBack()
    await page.locator('[role=timer]').first().waitFor()
    await page.reload()
    await page.locator('[role=timer]').first().waitFor()
    for(const [name,value] of Object.entries({entity:'no',personal_data:'no',people_risk:'unlikely',sector:'none'})){
      await page.locator('select[name='+name+']').selectOption(value)
    }
    await page.getByText(/No matching deadlines/).waitFor()
    for(const suffix of ['', '.en']){
      await page.goto(new URL('legal'+(suffix?'':'.en')+'.html',page.url()).href)
      await time.fill('2025-01-01T10:00')
      await page.goto(new URL('legal'+suffix+'.html',page.url()).href)
      assert.equal(await time.inputValue(),'2025-01-01T10:00')
      for(const [name,value] of Object.entries({entity:'no',significant:'no',financial:'no',personal_data:'no',people_risk:'unlikely',sector:'none'})){
        await page.locator('select[name='+name+']').selectOption(value)
      }
      for(const media of ['print','screen']){
        await page.emulateMedia({media})
        assert.equal(await page.locator('input[type=datetime-local]:visible').count(),1)
        assert(await time.isVisible())
      }
    }
    await ctx.grantPermissions(['clipboard-read','clipboard-write'])
    for(const file of (await readdir('dist')).filter(f=>f.endsWith('.html'))){
      await page.goto(new URL(file,page.url()).href)
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),file)
      if(file.startsWith('legal') && await page.locator('table').count()){
        const original=page.viewportSize()
        for(const width of [320,375,1280]){
          await page.setViewportSize({width,height:800})
          assert(await page.locator('table,th,td').evaluateAll(nodes=>nodes.every(node=>{
            const rect=node.getBoundingClientRect()
            return rect.width>0 && rect.left>=0 && rect.right<=innerWidth && node.scrollWidth<=node.clientWidth+1
          })),file+' at '+width)
        }
        await page.setViewportSize(original)
      }
      if(await page.locator('.log').count()){
        const original=page.viewportSize()
        for(const width of [320,375]){
          await page.setViewportSize({width,height:800})
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
            [...document.querySelectorAll('.log .scroll')].every(box=>
              (box.querySelector('tr').cells.length<=2 || box.scrollWidth>box.clientWidth) && getComputedStyle(box).overflowX==='auto' &&
              [...box.querySelectorAll('td,th')].every(cell=>getComputedStyle(cell).overflowWrap==='normal'))),file)
        }
        await page.setViewportSize({width:688,height:1000})
        await page.emulateMedia({media:'print'})
        assert(await page.locator('.log').isHidden())
        assert(await page.locator('#export').isVisible())
        assert(await page.locator('#export').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
        assert((await page.pdf({format:'A4'})).length>1000)
        await page.emulateMedia({media:'screen'})
        await page.setViewportSize(original)
      }
      if(!await page.locator('#copy').count()) continue
      const txt=await page.locator('[download]').getAttribute('href')
      const expected=await readFile('dist/'+txt,'utf8')
      await page.click('#copy')
      await page.waitForFunction(()=>document.querySelector('output').textContent.length)
      assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),expected)
      const download=page.waitForEvent('download')
      await page.click('[download]')
      assert.equal(await readFile(await (await download).path(),'utf8'),expected)
    }
    await page.goto(new URL('contacts.html',page.url()).href)
    await page.emulateMedia({media:'print'})
    assert(await page.locator('nav').isHidden())
    assert((await page.pdf()).length>1000)
    assert.deepEqual(errors,[])
    console.log(base,'guide, offline reload, checks, deadlines and print passed')
    await ctx.close()
    server.close()
  }
} finally { await browser.close() }
