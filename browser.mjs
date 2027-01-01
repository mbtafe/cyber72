import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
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
    const time = page.locator('input[type=datetime-local]').first()
    await time.fill('2020-01-01T10:00')
    await page.locator('[data-expired=true]').first().waitFor()
    await time.fill('2099-01-01T10:00')
    await page.locator('[data-expired=false]').first().waitFor()
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await page.goto(new URL("legal.en.html",page.url()).href)
    await page.locator("select").selectOption("yes")
    await page.getByText(/Starts when you submit/).waitFor()
    await page.locator("input").nth(1).fill("2027-01-31T12:00")
    assert.match(await page.locator("time").getAttribute("datetime"),/^2027-02-28T21:59:59/)
    await page.locator("select").selectOption("no")
    await page.getByText(/No matching deadlines/).waitFor()
    await page.emulateMedia({media:'print'})
    assert(await page.locator('nav').isHidden())
    assert((await page.pdf()).length>1000)
    assert.deepEqual(errors,[])
    console.log(base,'offline reload, checks, timer and print passed')
    await ctx.close()
    server.close()
  }
} finally { await browser.close() }
