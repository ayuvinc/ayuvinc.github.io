/* Visitor counter (GoatCounter: no cookies, no IP addresses stored).
   Change CODE if the GoatCounter site is registered under another name.
   The number appears in the footer; if the service is down, nothing is shown. */
{
const CODE='ayuvinc',base='https://'+CODE+'.goatcounter.com';
if(/(^|\.)ayuvinc\.com$/.test(location.hostname)){
  const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter=base+'/count';document.head.append(s);
  fetch(base+'/counter/TOTAL.json').then(r=>r.ok?r.json():null).then(d=>{
    const f=document.querySelector('footer .in')||document.querySelector('footer'),n=d&&String(d.count||'').trim();
    if(!f||!/^\d[\d,.\s\u2009\u202f]*$/.test(n))return;
    const e=document.createElement('span');e.className='visits';e.textContent='Visitors: '+n;f.append(e);
  }).catch(()=>{});
}
}
