'use strict';
const phone = '919471847753';
const plants = [
 {id:'monstera',name:'Monstera',hindi:'मॉन्स्टेरा',category:'Indoor',desc:'Bold leaves for a bright corner',position:'0% 0%',care:'Bright, indirect light. Water when the upper soil starts to dry.',details:'A statement foliage plant for a bright indoor space.'},
 {id:'hibiscus',name:'Hibiscus',hindi:'गुड़हल',category:'Flowering',desc:'A splash of garden colour',position:'100% 0%',care:'A sunny position and regular watering in well-drained soil.',details:'A colourful flowering plant for balconies and outdoor gardens.'},
 {id:'mango',name:'Mango sapling',hindi:'आम का पौधा',category:'Fruit',desc:'Grow your own fruit tree',position:'0% 100%',care:'Choose a sunny, warm outdoor spot. Ask the nursery about suitable varieties and planting space.',details:'Explore fruit tree options for your home garden.'},
 {id:'areca',name:'Areca Palm',hindi:'एरेका पाम',category:'Outdoor',desc:'A fresh, tropical touch',position:'100% 100%',care:'Filtered light and well-drained soil. Avoid waterlogging.',details:'Lush green fronds to frame a balcony, patio or a sheltered corner.'}
];
const products = document.querySelector('#products');
const search = document.querySelector('#search');
const dialog = document.querySelector('#dialog');
const dialogBody = document.querySelector('#dialog-body');
const toast = document.querySelector('#toast');
let category='All', toastTimer, list = new Map(), view = '';
const getPlant=id=>plants.find(p=>p.id===id);
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
function updateCount(){document.querySelectorAll('.count').forEach(el=>el.textContent=[...list.values()].reduce((a,b)=>a+b,0));}
function renderPlants(){
 const q=search.value.trim().toLowerCase();
 const shown=plants.filter(p=>(category==='All'||p.category===category)&&[p.name,p.hindi,p.desc,p.category].some(t=>t.toLowerCase().includes(q)));
 products.innerHTML=shown.length?shown.map(p=>`<article class="product"><button class="product-photo" style="background-position:${p.position}" data-details="${p.id}" aria-label="View ${p.name}"><span class="category-tag">${p.category}</span></button><h3>${p.name}</h3><p class="product-desc">${p.desc}</p><div class="product-actions"><button class="button outline" data-details="${p.id}">View details</button><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to enquiry list">+</button></div></article>`).join(''):'<div class="empty"><strong>No plants found</strong><p>Try a different search or category.</p><button class="button outline" id="reset-search">Clear filters</button></div>';
}
function setCategory(value){category=value;document.querySelectorAll('.filter').forEach(b=>{const active=b.dataset.category===category;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderPlants();}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>setCategory(b.dataset.category)));
search.addEventListener('input',renderPlants);
function add(id){if(!getPlant(id))return;list.set(id,Math.min((list.get(id)||0)+1,99));updateCount();notify(getPlant(id).name+' added to your enquiry list.');}
function openDialog(label,html){view=label;dialog.setAttribute('aria-label',label);dialogBody.innerHTML=html;if(!dialog.open)dialog.showModal();}
function whatsappUrl(message){return 'https://wa.me/'+phone+'?text='+encodeURIComponent(message);}
function details(id){const p=getPlant(id);if(!p)return;openDialog('Plant details',`<div class="dialog-photo" style="background-position:${p.position}" role="img" aria-label="Illustrative image of ${p.name}"></div><p class="eyebrow">${p.category} PLANT</p><h2>${p.name}</h2><p>${p.hindi} · ${p.details}</p><p><strong>Plant care:</strong> ${p.care}</p><p class="demo-notice">Illustrative plant listing. Ask the nursery to confirm available varieties and pricing.</p><div class="dialog-actions"><button class="button primary" data-add="${p.id}">Add to enquiry</button><button class="button outline" data-plant-whatsapp="${p.id}">Ask availability</button></div>`);}
function enquiryMessage(){return 'Hello Green India Nursery! I would like to enquire about the following plants:\n'+[...list].map(([id,n])=>'- '+getPlant(id).name+' × '+n).join('\n')+'\nPlease share availability and pricing. Thank you!';}
function renderEnquiry(){const rows=[...list].map(([id,n])=>`<div class="enquiry-row"><strong>${getPlant(id).name}</strong><div class="qty"><button data-qty="${id}" data-delta="-1" aria-label="Decrease ${getPlant(id).name} quantity">−</button><span>${n}</span><button data-qty="${id}" data-delta="1" aria-label="Increase ${getPlant(id).name} quantity">+</button></div><button class="remove-item" data-remove="${id}" aria-label="Remove ${getPlant(id).name}">Remove</button></div>`).join('');openDialog('Plant enquiry list',`<h2>Your plant enquiry</h2><p>${list.size?'Choose quantities before preparing your WhatsApp message.':'Add a plant from the collection to start an enquiry.'}</p>${rows}<div class="dialog-actions">${list.size?'<button class="button primary" id="prepare-enquiry">Prepare WhatsApp enquiry</button>':''}<button class="button outline" data-close>Keep exploring</button></div><p class="demo-notice">No order or payment is placed. Availability and pricing are confirmed directly by the nursery.</p>`);}
function messagePreview(message,title='Chat with the nursery'){openDialog(title,`<h2>${title}</h2><p>Review or edit your enquiry below before opening WhatsApp.</p><form id="message-form"><label>Your message<textarea id="message" rows="6" required maxlength="1500"></textarea></label><div class="dialog-actions"><button type="submit" class="button primary">Open WhatsApp</button><button type="button" class="button outline" id="copy-message">Copy message</button></div></form><p class="demo-notice">This demo only prepares your message. WhatsApp opens separately, and nothing is sent automatically. Confirm the nursery's number before sending.</p>`);document.querySelector('#message').value=message;}
function gardenForm(){openDialog('Garden consultation',`<h2>Tell us about your space.</h2><p>Prepare a garden enquiry with your project details.</p><form id="garden-form"><label>Project type<select name="type" required><option value="">Choose a project</option><option>Home garden</option><option>Terrace or balcony garden</option><option>Park or outdoor space</option><option>Bulk plant supply</option><option>Other</option></select></label><label>Your area / location<input name="location" placeholder="e.g. Rajhara" required maxlength="100"></label><label>What do you have in mind?<textarea name="brief" placeholder="Tell us about your space or preferred plants" required maxlength="700"></textarea></label><button type="submit" class="button primary">Prepare enquiry</button></form><p class="demo-notice">No information is stored or submitted by this demo. You'll review your message before opening WhatsApp.</p>`);}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.matches('[data-details]'))details(b.dataset.details);
 else if(b.matches('[data-add]')){add(b.dataset.add);if(dialog.open && view==='Plant details')renderEnquiry();}
 else if(b.matches('[data-open-enquiry]'))renderEnquiry();
 else if(b.matches('[data-open-whatsapp]'))messagePreview('Hello Green India Nursery! I would like to know more about your plants and garden services.');
 else if(b.id==='garden-enquiry')gardenForm();
 else if(b.matches('[data-plant-whatsapp]')){const p=getPlant(b.dataset.plantWhatsapp);messagePreview('Hello Green India Nursery! Is '+p.name+' available? Please share the variety, size and price.','Ask about '+p.name);}
 else if(b.matches('[data-close],.dialog-close'))dialog.close();
 else if(b.matches('[data-qty]')){const id=b.dataset.qty,n=(list.get(id)||0)+Number(b.dataset.delta);if(n<=0)list.delete(id);else list.set(id,Math.min(n,99));updateCount();renderEnquiry();}
 else if(b.matches('[data-remove]')){list.delete(b.dataset.remove);updateCount();renderEnquiry();}
 else if(b.id==='prepare-enquiry')messagePreview(enquiryMessage(),'Your plant enquiry');
 else if(b.id==='reset-search'){search.value='';setCategory('All');}
 else if(b.id==='copy-message'){const value=document.querySelector('#message').value; if(navigator.clipboard){navigator.clipboard.writeText(value).then(()=>notify('Message copied.')).catch(()=>{document.querySelector('#message').select();notify('Select and copy your message.');});}else{document.querySelector('#message').select();notify('Select and copy your message.');}}
});
document.addEventListener('submit',e=>{
 if(e.target.id==='garden-form'){e.preventDefault();const f=new FormData(e.target);messagePreview('Hello Green India Nursery! I would like to discuss a garden project.\nProject: '+f.get('type')+'\nLocation: '+f.get('location')+'\nDetails: '+f.get('brief')+'\nPlease let me know how to proceed.','Your garden enquiry');}
 if(e.target.id==='message-form'){e.preventDefault();const message=document.querySelector('#message').value.trim();if(message)window.open(whatsappUrl(message),'_blank','noopener,noreferrer');}
});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const menu=document.querySelector('#menu'),nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');}
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Close menu':'Open menu');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
renderPlants();updateCount();
