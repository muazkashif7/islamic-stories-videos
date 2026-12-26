import puppeteer from 'puppeteer-core';import fs from 'fs';
const [,,mode,a,b]=process.argv;const TL=JSON.parse(fs.readFileSync('timeline.json'));
const br=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files'],defaultViewport:{width:720,height:1280}});
const pg=await br.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto('http://127.0.0.1:8769/index.html');await pg.waitForFunction('window.ready===true');await pg.evaluate(t=>setTL(t),TL);
if(mode==='stills'){for(const t of a.split(',').map(Number)){await pg.evaluate(t=>renderAt(t),t);await pg.screenshot({path:`st_${String(Math.round(t*100)).padStart(5,'0')}.jpg`,type:'jpeg',quality:80})}}
else{fs.mkdirSync(`fr${a}`,{recursive:true});const f0=+a,f1=+b;for(let f=f0;f<f1;f++){await pg.evaluate(t=>renderAt(t),f/30);await pg.screenshot({path:`fr${a}/${String(f-f0).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})}}
await br.close();
