/* Replace sample CAD rates below before using these concepts for real clients. */
(function(){
  'use strict';
  const fmt = n=>new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD',maximumFractionDigits:0}).format(n);
  const round5=n=>Math.max(0,Math.round(n/5)*5);
  const $=id=>document.getElementById(id);
  const site=document.body.dataset.site;
  const form=$('estimate-form');
  const output=$('estimate-number');
  const breakdown=$('breakdown');
  const sub=$('estimate-context');
  const copy=$('copy-estimate');
  const val=id=>Number($(id).value);
  let summary='';
  function calculate(){
    let total=0, details=[], width=.12, qualifier='illustrative total';
    if(site==='cleaning'){
      const beds=val('bedrooms'),baths=val('bathrooms');
      const packageName=$('package').selectedOptions[0].textContent;
      const frequencyName=$('frequency').selectedOptions[0].textContent;
      const base=75+beds*28+baths*32;
      const pkg=val('package'),freq=val('frequency');
      const oven=$('oven').checked?35:0,fridge=$('fridge').checked?25:0;
      total=base*pkg*freq+oven+fridge;
      details=[['Home size',`${beds===0?'Studio':beds+' bedroom'+(beds>1?'s':'')} · ${baths} bath${baths>1?'s':''}`],['Service',packageName],['Frequency',frequencyName],['Extras',oven+fridge?fmt(oven+fridge):'None']];
      qualifier='estimated price per clean';
    }else if(site==='lawn'){
      const sizeName=$('lot').selectedOptions[0].textContent;
      const cadenceName=$('schedule').selectedOptions[0].textContent;
      const base=val('lot'),schedule=val('schedule');
      const edging=$('edging').checked?15:0,hedges=$('hedges').checked?30:0,leaves=$('leaves').checked?75:0;
      total=base*schedule+edging+hedges+leaves;
      details=[['Lawn size',sizeName],['Visit frequency',cadenceName],['Extras',edging+hedges+leaves?fmt(edging+hedges+leaves):'None']];
      qualifier='estimated price per visit';
    }else if(site==='painting'){
      const rooms=val('rooms'),sizeName=$('room-size').selectedOptions[0].textContent;
      const prepName=$('prep').selectedOptions[0].textContent;
      const base=val('room-size'),prep=val('prep');
      const ceiling=$('ceiling').checked?85*rooms:0,trim=$('trim').checked?65*rooms:0;
      total=rooms*(base+prep)+ceiling+trim;
      details=[['Rooms',rooms+' · '+sizeName],['Wall preparation',prepName],['Ceilings',ceiling?fmt(ceiling):'Not included'],['Trim',trim?fmt(trim):'Not included']];
      width=.15;qualifier='estimated project range';
    }
    const low=round5(total*(1-width)),high=round5(total*(1+width));
    output.textContent=`${fmt(low)}–${fmt(high)}`;
    sub.textContent=qualifier;
    breakdown.replaceChildren();
    details.forEach(([label,value])=>{const row=document.createElement('div');row.className='breakdown-row';const l=document.createElement('span');l.textContent=label;const v=document.createElement('strong');v.textContent=value;row.append(l,v);breakdown.append(row)});
    summary=`${document.title}\nSample estimate: ${fmt(low)}–${fmt(high)} CAD (${qualifier})\n`+details.map(d=>d.join(': ')).join('\n')+'\nDemonstration rates only. Not a binding quote.';
  }
  form.addEventListener('input',calculate);form.addEventListener('change',calculate);
  copy.addEventListener('click',async()=>{
    try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(summary)}else{const area=document.createElement('textarea');area.value=summary;area.style.position='fixed';area.style.left='-9999px';document.body.appendChild(area);area.select();if(!document.execCommand('copy'))throw Error('copy failed');area.remove()};copy.textContent='✓ Estimate copied';setTimeout(()=>copy.textContent='Copy estimate',2200)}catch(err){copy.textContent='Select the estimate to copy';setTimeout(()=>copy.textContent='Copy estimate',2400)}
  });
  calculate();
})();