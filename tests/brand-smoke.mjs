import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser=await chromium.launch({headless:true});
try{
  for(const width of [1440,390]){
    const context=await browser.newContext({viewport:{width,height:900}});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    for(const path of ['/','/products/retatrutide/','/research-guides/','/blog/','/coas/','/wholesale/']){
      const response=await page.goto('http://127.0.0.1:8765'+path,{waitUntil:'load'});
      assert.equal(response.status(),200,path);
      if(await page.locator('#age-confirmation').isVisible())await page.locator('#age-continue').click();
      const name=page.locator('header .brand-name').first();
      await name.waitFor({state:'visible'});
      assert.equal((await name.innerText()).trim(),'Lotus Biotech',path);
      const dimensions=await name.boundingBox();
      assert.ok(dimensions.width>80&&dimensions.x>=0&&dimensions.x+dimensions.width<=width,path+' brand must fit the viewport');
      assert.ok((await page.title()).includes('Lotus Biotech'),path+' title');
    }
    await page.goto('http://127.0.0.1:8765/products/retatrutide/',{waitUntil:'load'});
    await page.locator('#quote-spec').selectOption({label:'30 mg × 10 vials · RT30'});
    await page.locator('#quote-qty').fill('2');
    await page.locator('#add-quote').click();
    await page.locator('[data-review]').first().click();
    const href=await page.locator('#quote-whatsapp').getAttribute('href');
    const body=new URL(href).searchParams.get('text');
    assert.match(body,/Lotus Biotech/);
    assert.match(body,/RT30/);
    assert.match(body,/2/);
    assert.equal(new URL(href).hostname,'wa.me');
    assert.equal(errors.length,0,errors.join(' | '));
    console.log('PASS '+width+'px: six page types show Lotus Biotech and RT30 inquiry remains functional');
    await context.close();
  }
}finally{await browser.close();}
