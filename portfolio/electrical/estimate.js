/* This portfolio calculator uses made-up CAD example rates, NOT market quotes. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const cfg=JSON.parse($('calculator-data').textContent);
const fmt=n=>new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD',maximumFractionDigits:0}).format(n);
const round10=n=>Math.round(n/10)*10;
const form=$('calculator');let summary='';
const service=$('service'),quantity=$('quantity'),unit=$('unit'),result=$('result-price'),meta=$('result-type'),breakdown=$('breakdown');
function show(){const sc=cfg.services[Number(service.value)];const q=Math.min(10000,Math.max(1,parseInt(quantity.value,10)||1));quantity.value=q;
 unit.textContent='Approximate '+sc[1]+' required';
 const finish=Number($('finish').value),access=Number($('access').value),base=sc[2]*q,extra=$('extra').checked?cfg.extra_price:0;
 const subtotal=Math.max(cfg.minimum,base*finish*access+extra),low=round10(subtotal*(1-cfg.margin)),high=round10(subtotal*(1+cfg.margin));
 result.textContent=fmt(low)+' – '+fmt(high);meta.textContent='Illustrative project budget · CAD';
 const rows=[['Service',sc[0]],['Quantity',q+' '+sc[1]],['Example base rate',fmt(sc[2])+' / '+sc[1]],['Scope', $('finish').selectedOptions[0].textContent],['Site access', $('access').selectedOptions[0].textContent],['Optional allowance',extra?fmt(extra):'Not included']];
 breakdown.replaceChildren();rows.forEach(([k,v])=>{const div=document.createElement('div');div.className='resrow';const a=document.createElement('span');a.textContent=k;const b=document.createElement('strong');b.textContent=v;div.append(a,b);breakdown.appendChild(div)});
 summary=`${cfg.brand} — FICTIONAL PORTFOLIO CONCEPT\nIllustrative estimate: ${fmt(low)} – ${fmt(high)} CAD\n`+rows.map(r=>r.join(': ')).join('\n')+'\nDemonstration only. Excludes taxes, permits, hidden conditions. Not a binding quote.';
}
form.addEventListener('input',show);form.addEventListener('change',()=>{show()});
service.addEventListener('change',()=>{quantity.value=cfg.services[Number(service.value)][3];show()});
$('copy').addEventListener('click',async()=>{const button=$('copy');try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(summary)}else{const t=document.createElement('textarea');t.value=summary;document.body.appendChild(t);t.select();if(!document.execCommand('copy'))throw Error('copy unavailable');t.remove()}button.textContent='✓ Copied to clipboard';}catch(e){button.textContent='Select and copy estimate';const target=$('result-price');const range=document.createRange();range.selectNodeContents(target);window.getSelection().removeAllRanges();window.getSelection().addRange(range)}setTimeout(()=>{button.textContent='Copy estimate'},2400)});
$('print').addEventListener('click',()=>window.print());
show();
})();