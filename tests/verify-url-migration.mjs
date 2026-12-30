import assert from 'node:assert/strict';
const base=process.argv[2]||'http://127.0.0.1:3000';
const pairs=[
['/industries/corporate-multi-site-offices/','/industries/corporate-and-multi-site-cleaning-london/'],
['/industries/embassies-sensitive-environments/','/industries/embassy-cleaning-london/'],
['/industries/technology-ai-companies/','/industries/technology-company-cleaning-london/'],
['/industries/theatres-cinemas-visitor-centres/','/industries/theatres-cinema-cleaning-london/'],
['/industries/gyms-health-clubs/','/industries/gym-health-club-cleaning-london/'],
['/industries/co-working-spaces/','/industries/co-working-cleaning-london/'],
['/industries/education-settings/','/industries/school-and-education-cleaning-london/'],
['/locations/london/bank/','/locations/london/bank-station/'],
['/locations/kings-cross/','/locations/london/kings-cross-euston/'],
['/locations/stratford/','/locations/london/stratford-olympic-park/'],
['/contact/','/contactus/'],
['/blog/retail-cleaning-welcoming-professional-store/','/blogs/retail-cleaning-guide/'],
['/blogs/how-often-should-office-be-cleaned-london-guide/','/blogs/office-cleaning-schedule-london/'],
['/blogs/office-cleaning-cost-london-2026-pricing-guide/','/blogs/office-cleaning-costs-london/']
];
let n=0; const errs=[];
async function check(name,fn){try{await fn();n++;console.log('PASS',name)}catch(e){errs.push(name+': '+e.message);console.log('FAIL',name,e.message)}}
for(const [from,to] of pairs)await check(from,async()=>{
 const a=await fetch(base+from,{redirect:'manual'});assert.equal(a.status,308);assert.equal(new URL(a.headers.get('location'),base).pathname,to);
 const b=await fetch(base+to);assert.equal(b.status,200);const html=await b.text();assert.ok(html.includes('rel="canonical" href="https://dazzle.london'+to+'"'), 'Canonical mismatch '+to);
});
await check('query preservation',async()=>{
 const resp=await fetch(base+'/contact/?service=commercial-cleaning-london&location=canary-wharf',{redirect:'manual'});
 const target=new URL(resp.headers.get('location'),base);assert.equal(target.pathname,'/contactus/');assert.equal(target.searchParams.get('location'),'canary-wharf');assert.equal(target.searchParams.get('service'),'commercial-cleaning-london');
});
for(const [slug,word] of [['barbican','Barbican'],['bank-station','Bank'],['kings-cross-euston','King'],['stratford-olympic-park','Stratford']])await check('nested area identity '+slug,async()=>{
 const resp=await fetch(base+'/locations/london/'+slug+'/');assert.equal(resp.status,200);const html=await resp.text();const h1=html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1];assert.ok(h1?.includes(word),h1);
});
await check('sitemap canonical inventory',async()=>{
 const resp=await fetch(base+'/sitemap.xml');assert.equal(resp.status,200);const xml=await resp.text();const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);assert.equal(urls.length,new Set(urls).size);
 for(const [from,to] of pairs){assert.ok(urls.includes('https://dazzle.london'+to),to);assert.ok(!urls.includes('https://dazzle.london'+from),from)}
 assert.ok(!urls.includes('https://dazzle.london/locations/london/crawley-gatwick/'));
 for (let i=0;i<urls.length;i+=6) {
  await Promise.all(urls.slice(i,i+6).map(async (canonical)=>{
   const path=new URL(canonical).pathname;
   const page=await fetch(base+path,{redirect:'manual'});
   assert.equal(page.status,200,`Non-200 sitemap URL ${path}`);
   const html=await page.text();
   assert.ok(html.includes('rel="canonical" href="'+canonical+'"'),`Sitemap canonical mismatch ${path}`);
  }));
 }
 console.log('Sitemap canonical URL count',urls.length);
});
console.log('RESULT',n,'passed',errs.length,'failed');if(errs.length)process.exitCode=1;
