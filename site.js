/* Layout logic. Most owners only need to edit site-content.js and styles.css. */
'use strict';
const c = window.SITE_CONTENT;
const get = path => path.split('.').reduce((value,key)=>value?.[key],c);
document.querySelectorAll('[data-text]').forEach(el=>{el.textContent=get(el.dataset.text) ?? '';});
document.querySelectorAll('nav [data-page]').forEach(el=>{if(el.dataset.page===document.body.dataset.page)el.setAttribute('aria-current','page');});
document.getElementById('year').textContent=new Date().getFullYear();
const mission=document.getElementById('mission-copy');
if(mission)c.mission.paragraphs.forEach(text=>{const p=document.createElement('p');p.textContent=text;mission.append(p);});
const visual=document.getElementById('hero-visual');
if(visual && c.hero.photo){const img=document.createElement('img');img.src=c.hero.photo;img.alt=c.hero.photoAlt;img.addEventListener('load',()=>{visual.replaceChildren(img);visual.classList.add('has-photo');});}
const packages=document.getElementById('packages');
if(packages)c.packages.forEach(pkg=>{
 const card=document.createElement('article');card.className='card';
 const title=document.createElement('h2');title.style.fontSize='1.85rem';title.textContent=pkg.name;
 const price=document.createElement('p');price.className='price serif';price.textContent=pkg.price;
 const desc=document.createElement('p');desc.textContent=pkg.description;
 const list=document.createElement('ul');pkg.features.forEach(text=>{const li=document.createElement('li');li.textContent=text;list.append(li);});
 const note=document.createElement('p');note.className='note';note.textContent=pkg.note;
 const link=document.createElement('a');link.className='button';link.href='contact.html?service='+encodeURIComponent(pkg.name);link.textContent='Ask about this package';
 card.append(title,price,desc,list,note,link);packages.append(card);
});
const form=document.getElementById('inquiry-form');
if(form){
 const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email);
 const detail=document.getElementById('email-detail');
 if(validEmail){const a=document.createElement('a');a.href='mailto:'+c.email;a.textContent=c.email;detail.append(a);}else{detail.textContent='Contact email coming soon. The owner must add an email before inquiries can be sent.';}
 if(c.phone){const a=document.createElement('a');a.href='tel:'+c.phone.replace(/[^+0-9]/g,'');a.textContent=c.phone;document.getElementById('phone-detail').append(a);}
 if(c.instagram && /^https:\/\//.test(c.instagram)){const a=document.createElement('a');a.href=c.instagram;a.textContent='Follow on Instagram';a.rel='noopener noreferrer';a.target='_blank';document.getElementById('instagram-detail').append(a);}
 const select=document.getElementById('service');c.packages.forEach(pkg=>{const option=document.createElement('option');option.value=pkg.name;option.textContent=pkg.name;select.append(option);});
 const selected=new URLSearchParams(location.search).get('service');if(c.packages.some(pkg=>pkg.name===selected))select.value=selected;
 form.addEventListener('submit',event=>{
  event.preventDefault();const data=new FormData(form);
  const body=['Wedding inquiry for '+c.businessName,'','Name: '+data.get('name'),'Email: '+data.get('email'),'Wedding date: '+(data.get('date')||'Not set'),'Venue: '+(data.get('venue')||'Not set'),'Service: '+data.get('service'),'','About our celebration:',data.get('message')].join('\n');
  document.getElementById('draft').value=body;document.getElementById('draft-panel').hidden=false;
  const open=document.getElementById('open-email');open.hidden=!validEmail;
  if(validEmail)open.href='mailto:'+c.email+'?subject='+encodeURIComponent('Wedding inquiry: '+data.get('name'))+'&body='+encodeURIComponent(body);
  document.getElementById('form-status').textContent=validEmail?'Draft ready. Open your email app or copy the text. You still need to send the email.':'Draft ready to copy. Email delivery is not configured yet; the owner must add a contact email.';
 });
 document.getElementById('copy-draft').addEventListener('click',async()=>{
  const draft=document.getElementById('draft');
  try{await navigator.clipboard.writeText(draft.value);document.getElementById('form-status').textContent='Draft copied. Paste it into your email app and send it.';}catch{draft.focus();draft.select();document.getElementById('form-status').textContent='Select and copy the draft using Ctrl+C or your device copy command.';}
 });
}
