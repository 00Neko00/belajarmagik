const {chromium}=require('playwright');const B=process.env.BM_URL||'http://127.0.0.1:8077/';
exports.B=B;
exports.start=async()=>{const b=await chromium.launch();return b};
exports.ctx=async(b,o={})=>{const c=await b.newContext({viewport:{width:1280,height:900},serviceWorkers:'block',...o});await c.addInitScript(()=>{window.BM_EMU=1});
 await c.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')if(!/ERR_FAILED|useEmulator|emulator|registration blocked by Playwright/i.test(m.text()))p.errs.push(m.text().slice(0,300))});return p};
exports.ok=(c,m)=>console.log((c?'ok   ':'FAIL ')+m);
