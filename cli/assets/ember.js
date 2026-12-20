'use strict';
document.querySelectorAll('[data-enhanced]').forEach(e=>e.hidden=false);
const search=document.querySelector('#search');
if(search){
 const cards=[...document.querySelectorAll('[data-entry]')];
 const filters=['department','level','review'].map(id=>document.getElementById(id));
 const update=()=>{
   const tokens=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
   const [dept,level,review]=filters.map(f=>f.value);
   let count=0;
   for(const card of cards){
     const show=(!dept||card.dataset.dept===dept)&&(!level||card.dataset.level===level)&&(!review||card.dataset.status===review)&&tokens.every(t=>card.dataset.search.toLowerCase().includes(t));
     card.hidden=!show;if(show)count++;
   }
   document.getElementById('count').textContent=count+' '+(count===1?'entry':'entries');
   document.getElementById('empty').hidden=count!==0;
 };
 search.addEventListener('input',update);
 filters.forEach(el=>el.addEventListener('change',update));
 update();
}
const fmt=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:3}).format(n);
const functions={
 energy:v=>[v.watts*v.hours*v.count,'Wh/day'],
 runtime:v=>[v.energy/v.watts,'hours (ideal estimate)'],
 water:v=>[v.stock/v.daily,'days at entered rate'],
 volume:v=>[v.length*v.width*v.height/1000,'liters'],
 area:v=>[Math.ceil(v.length*v.width/v.coverage),'units (rounded up)']
};
for(const form of document.querySelectorAll('[data-calculator]')){
 const run=()=>{
   const output=form.querySelector('output');
   const values=Object.fromEntries([...form.querySelectorAll('input')].map(input=>[input.name,input.valueAsNumber]));
   if(!form.checkValidity()||Object.values(values).some(v=>!Number.isFinite(v)||v<0)||('hours'in values&&values.hours>24)||('count'in values&&!Number.isInteger(values.count))){output.textContent='Enter valid non-negative values; hours ≤ 24 and device count must be a whole number.';return;}
   const [value,unit]=functions[form.dataset.calculator](values);
   output.textContent=Number.isFinite(value)?fmt(value)+' '+unit:'Result out of range. Check inputs.';
 };
 form.addEventListener('submit',event=>{event.preventDefault();run()});
 form.addEventListener('input',run);
 run();
}
