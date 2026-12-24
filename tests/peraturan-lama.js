/* Apa jadi jika peraturan BelajarMagik belum diterbitkan: log masuk masih berfungsi, kemajuan kekal pada peranti, dan sampai ke akaun selepas diterbitkan.
   Guna: node tests/peraturan-lama.js <firestore.rules MateMagik semasa> */
const {B,start,ctx,ok}=require('./lib');const fs=require('fs');
const rules=async(f)=>{const r=await fetch('http://127.0.0.1:8089/emulator/v1/projects/matemagic-45e80:securityRules',{method:'PUT',body:JSON.stringify({rules:{files:[{name:'firestore.rules',content:fs.readFileSync(f,'utf8')}]}})});if(!r.ok)throw new Error(await r.text())};
(async()=>{const b=await start(),em=`lama${Date.now()}@test.com`;const p=await ctx(b);p.setDefaultTimeout(9000);try{
await rules(process.argv[2]);
await p.goto(B);await p.evaluate(()=>{localStorage.setItem('mm_list','["x"]');localStorage.setItem('mm_p_x','{"xp":9}')});
await p.goto(B+'#daftar');await p.click('[data-a=role][data-v=student]');await p.fill('#n','Ali');await p.selectOption('#y','4');await p.fill('#em',em);await p.fill('#pw','bolabiru77');await p.check('#ok');await p.click('#daftar .btn.wide');await p.waitForSelector('.plan');ok(1,'daftar dengan peraturan lama');await p.waitForTimeout(2500);
console.log('     mesej:',(await p.innerText('#sync')).replace(/\s+/g,' '));
await p.goto(B+'apps/bm/');await p.waitForSelector('#bmbar');await p.waitForTimeout(700);await p.evaluate(()=>{const a=BM_APPS.SIMPAN.bm,q=JSON.parse(localStorage.getItem(a.key));q.xp=77;localStorage.setItem(a.key,JSON.stringify(q))});await p.waitForTimeout(800);
await rules('firestore.rules');await p.goto(B+'#belajar');await p.reload();await p.waitForTimeout(3500);console.log('     mesej:',(await p.innerText('#sync')).replace(/\s+/g,' '));
const c2=await ctx(b);c2.setDefaultTimeout(9000);await c2.goto(B+'#masuk');await c2.fill('#em',em);await c2.fill('#pw','bolabiru77');await c2.click('#masuk .btn.wide');await c2.waitForSelector('.plan');await c2.waitForTimeout(2500);await c2.goto(B+'apps/bm/');await c2.waitForSelector('#bmbar');ok(await c2.evaluate(()=>JSON.parse(localStorage.getItem(BM_APPS.SIMPAN.bm.key)).xp)===77,'kemajuan sampai ke peranti kedua selepas peraturan diterbitkan');
await p.goto(B+'#akaun');await p.click('[data-a=logout]');await p.waitForSelector('.hero');ok(await p.evaluate(()=>localStorage.getItem('mm_p_x')==='{"xp":9}'&&localStorage.getItem('mm_list')==='["x"]'),'data MateMagik pada peranti tidak disentuh');
}catch(x){ok(0,x.message.split('\n')[0]);await p.screenshot({path:'/tmp/shots/lama.png'})}console.log(p.errs.filter(x=>x.startsWith('PE')));await rules('firestore.rules');await b.close();process.exit()})()
