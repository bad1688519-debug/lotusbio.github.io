(() => {
 const input=document.getElementById('coa-search');
 if(!input)return;
 const cards=[...document.querySelectorAll('.coa-card')];
 const groups=[...document.querySelectorAll('[data-coa-group]')];
 const filters=[...document.querySelectorAll('[data-coa-filter]')];
 const normalize=value=>String(value||'').toLowerCase()
  .replace(/[\-\u2010-\u2015]/g,'')
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const searchable=new Map(cards.map(card=>[card,normalize(card.dataset.coaSearch || card.textContent)]));
 const reportCount=count=>count+(count===1?' report':' reports');
 input.value=new URLSearchParams(location.search).get('q')||'';
 function update(syncAddress=false){
  const query=normalize(input.value);
  const terms=query?query.split(/\s+/):[];
  let count=0;
  for(const card of cards){
   card.hidden=!terms.every(term=>searchable.get(card).includes(term));
   if(!card.hidden)count++;
  }
  for(const group of groups){
   const visible=[...group.querySelectorAll('.coa-card')].filter(card=>!card.hidden).length;
   group.hidden=visible===0;
   group.querySelector('[data-group-count]').textContent=reportCount(visible);
  }
  for(const link of filters){
   if(normalize(link.dataset.coaFilter)===query)link.setAttribute('aria-current','true');
   else link.removeAttribute('aria-current');
  }
  document.getElementById('coa-count').textContent=reportCount(count);
  document.getElementById('coa-empty').hidden=count>0;
  document.querySelectorAll('[data-other-report-library]').forEach(link=>{
   const target=new URL(link.href,location.href);
   if(input.value.trim())target.searchParams.set('q',input.value.trim());
   else target.searchParams.delete('q');
   link.href=target.pathname+target.search+target.hash;
  });
  if(syncAddress){
   const url=new URL(location.href);
   if(input.value.trim())url.searchParams.set('q',input.value.trim());
   else url.searchParams.delete('q');
   try{history.replaceState(null,'',url);}catch{}
  }
 }
 input.addEventListener('input',()=>update(true));
 filters.forEach(link=>link.addEventListener('click',event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();input.value=link.dataset.coaFilter;update(true);
 }));
 document.querySelectorAll('.coa-categories a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{input.value='';update(true);}));
 update();
})();
