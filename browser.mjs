import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFile,readdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
const browser = await chromium.launch({channel:'chrome'})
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
    const ctx = await browser.newContext({viewport:{width:base==='/'?1280:375,height:800},timezoneId:'Europe/Vilnius'})
    const page = await ctx.newPage()
    page.setDefaultTimeout(8000)
    const errors = []
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto('http://127.0.0.1:'+server.address().port+base)
    await page.waitForFunction(()=>navigator.serviceWorker.controller)
    const box = page.getByRole('checkbox').first()
    await box.check()
    await ctx.setOffline(true)
    await page.reload()
    await box.waitFor()
    assert(await box.isChecked())
    assert.match(await page.locator('.phases a small').first().innerText(),/^1\/\d+$/)
    const time = page.locator('input[type=datetime-local]').first()
    for(const home of ['index.en.html','index.html']){
      await page.goto(new URL(home,page.url()).href)
      assert.doesNotMatch(await page.locator('body').innerText(),/undefined/)
      assert.equal(await page.locator('#timers a').count(),0)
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
    const guide=await page.locator('#timers time').getAttribute('datetime')
    await page.goto(new URL("legal.en.html",page.url()).href)
    assert.equal(await time.inputValue(),awareness)
    for(const [name,value] of Object.entries({entity:'yes',significant:'yes',financial:'no'})){
      await page.locator('select[name='+name+']').selectOption(value)
    }
    await page.getByText(/Starts when you submit/).first().waitFor()
    assert.equal(await page.locator('#timers time[datetime="'+guide+'"]').count(),1)
    assert.match(await page.locator('#timers').innerText(),/Answer every question/)
    const submission=page.locator('input[type=datetime-local]:visible').nth(1)
    await submission.fill('2019-01-01T12:00')
    assert.match(await page.locator('#timers [role=alert]').innerText(),/Submission time.*cannot precede/)
    assert.equal(await page.locator('#timers time[datetime="'+guide+'"]').count(),1)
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
      await page.goto(new URL('index'+suffix+'.html',page.url()).href)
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
    await page.emulateMedia({media:'print'})
    assert(await page.locator('nav').isHidden())
    assert((await page.pdf()).length>1000)
    assert.deepEqual(errors,[])
    console.log(base,'offline reload, checks, timer and print passed')
    await ctx.close()
    server.close()
  }
} finally { await browser.close() }
