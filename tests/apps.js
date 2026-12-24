const {B,start,ctx,ok}=require('./lib');const S='/tmp/shots/';(async()=>{const b=await start();const IDS=process.argv[2]?process.argv[2].split(','):'bm en sn sj rb mz b2 e2 n2 s2 g2 r2 z2 am fz km bi ak ta zh ar de ja'.split(' ');
const N={b2:10,g2:8,s2:10,z2:7,n2:8,e2:9,r2:8,bm:4,en:4,sn:4,sj:4,rb:4,am:10,fz:10,km:10,bi:10,ak:10};
const run=async i=>{const p=await ctx(b,{viewport:{width:640,height:480}});try{await p.goto(B+'config.js');await p.evaluate(y=>{localStorage.setItem('bmk.sesi',JSON.stringify({uid:'tetamu',role:'student',name:'Zara',kid:'k1',lang:'ms'}));localStorage.setItem('bmk.murid.tetamu',JSON.stringify([{id:'k1',name:'Zara',y,ys:new Date().getFullYear(),groups:[]}]))},N[i]||4);
 await p.goto(B+'#buka-'+i);await p.waitForSelector('#bmbar',{timeout:15000});await p.waitForTimeout(1200);await p.screenshot({path:S+'app-'+i+'.png'});
 // progress through the app's own storage call
 await p.evaluate(i=>{const a=BM_APPS.SIMPAN[i];const o=JSON.parse(localStorage.getItem(a.key));const k=Object.keys(BM_TOPIK[i]||{})[0]||'x';o.xp=(o.xp||0)+20;if(o.units)o.units[k]={n:10,c:4,best:40};if(i==='am')o.pr={[BM_TOPIK.am[k][3][0]]:[4,10]};localStorage.setItem(a.key,JSON.stringify(o))},i).catch(e=>ok(0,i+' eval '+e.message.split('\n')[0]));
 await p.waitForTimeout(1000);const st=await p.evaluate(i=>({days:BMK.days('tetamu','k1'),raw:Object.keys(localStorage).filter(k=>!k.startsWith('bmk')).length,pr:BMK.progress('tetamu',BMK.kid())[i]}),i);
 const txt=await p.evaluate(()=>(document.body.innerText+document.querySelector('#bmbar').textContent).includes('Zara'));
 ok(Object.values(st.days).some(d=>d[i])&&!st.raw&&txt,i+' '+JSON.stringify(st.pr||null).slice(0,90)+(st.raw?' RAWKEYS '+st.raw:'')+(txt?'':' noname'));
 await p.reload();await p.waitForSelector('#bmbar');
 await p.click('#bmbar a');await p.waitForSelector('.plan');ok(await p.locator('.done.on').count()>=0&&(await p.textContent('.streak b'))==='1',i+' streak '+await p.textContent('.streak b'));
 }catch(e){ok(0,i+' '+e.message.split('\n')[0])}const er=[...new Set(p.errs)];if(er.length)console.log(i,'errs',er.slice(0,3));await p.context().close()};
const q=[...IDS];await Promise.all([0,1,2].map(async()=>{while(q.length)await run(q.shift())}));await b.close()})()
