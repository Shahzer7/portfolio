const projects={
 steady:{name:'Steady.OCD',type:'iOS · Self-help',summary:'An iPhone self-help app for everyday life with OCD.',detail:'Steady.OCD brings together learning, flashcards, self-checks, practice and progress views. The project includes illustrated resources and a conversational support interface. These screenshots show the app’s prepared promotional presentation.',focus:'Native iOS development · Self-help resources · Practice & progress',image:'steady',caption:'Steady.OCD promotional app screenshot. Current release availability has not been confirmed.'},
 tripoo:{name:'Tripoo',type:'iOS · Travel planner',summary:'Destination inspiration, day-by-day itineraries and saved trips in one iPhone app.',detail:'Tripoo connects the early “where next?” moment with the practical work of putting a trip together. Destination exploration leads into a structured itinerary, with saved plans and optional travel reminders.',focus:'Native iOS · Itinerary planning · Saved trips',image:'tripoo',caption:'App Store screenshot prepared for Tripoo. Displayed as a project preview.',links:[['Product & support','https://shahzer7.github.io/tripoo-support/'],['Photo credits','https://shahzer7.github.io/tripoo-support/credits.html']]},
 navora:{name:'Navora',type:'Web · College research',summary:'A research and application planning website for international students exploring US colleges.',detail:'The directory includes 200 universities and 200 liberal arts college listings, with application rounds, funding information and links to official sources. Research coverage varies by institution. Students can build a shortlist and track applications, with Booboo providing help from the directory.',focus:'JavaScript · Firebase · Responsive web development',caption:'Captured from the live Navora directory.',links:[['Explore Navora','https://shahzer7.github.io/navora/'],['Public source','https://github.com/Shahzer7/navora']]},
 couplecall:{name:'CoupleCall',type:'iOS · In development',summary:'An iPhone space for partners to call, chat and share the everyday.',detail:'CoupleCall brings a paired experience into a native mobile app. The work covers the connection flow, conversations, calling and a shared home screen. This preview shows an earlier interface study with sample content.',focus:'SwiftUI · Partner onboarding · Messaging & calling',image:'couplecall',caption:'Earlier interface study with sample content. This is not a public download.'},
 roomie:{name:'Roomie',type:'iOS · Prototype',summary:'A roommate finder that starts with the way people live.',detail:'The native iOS prototype connects location, budget and lifestyle preferences with profile discovery. Introductions and mutual interest lead into conversations. The preview uses demonstration profiles, rather than a live roommate listing.',focus:'SwiftUI · Lifestyle preferences · Discovery & introductions',image:'roomie',caption:'Simulator prototype with sample profiles. Public availability has not been confirmed.'},
 currency:{name:'Currency Rate',type:'iOS · Utility',summary:'An iPhone currency converter with a straightforward interface and live exchange rates.',detail:'Currency Rate: Convert All focuses on quick everyday conversion. The public product website provides app information, support and privacy details.',focus:'Swift · Currency conversion · Mobile interface development',image:'currency',caption:'Product interface preview. Visit the product page for current information.',links:[['Product & support','https://shahzer7.github.io/currency-rate-convert-all/']]}
};
Object.assign(projects,{"bloom": {"name": "Bloom", "type": "iOS", "summary": "Affirmations, a companion and Home Screen widgets.", "focus": "SwiftUI prototype"}, "glucose": {"name": "Glucose Log", "type": "iOS", "summary": "Glucose, meals and medication logs with exportable reports.", "focus": "Native iOS"}, "dusttrail": {"name": "Dust Trail", "type": "Game", "summary": "A small 3D Western game for iPhone and iPad.", "focus": "SwiftUI \u00b7 SceneKit prototype"}, "chess": {"name": "Chess", "type": "Game", "summary": "A chess interface experiment.", "focus": "Prototype"}, "medical": {"name": "Medical Tender Calculator", "type": "Web", "summary": "Purchase rates, VAT and tender comparisons.", "focus": "Business tool"}, "clothing": {"name": "Clothing Tender Calculator", "type": "Web", "summary": "A calculator for clothing and supplies tenders.", "focus": "Business tool"}, "essaylens": {"name": "EssayLens", "type": "Web", "summary": "An essay review website.", "focus": "HTML \u00b7 CSS \u00b7 JavaScript"}, "scholars": {"name": "Scholarscafe", "type": "Web", "summary": "An earlier education project.", "focus": "Early project"}, "launchpad": {"name": "Scholars Launchpad", "type": "Web", "summary": "An education website prototype.", "focus": "TypeScript"}, "safeher": {"name": "Safeher Bangladesh", "type": "Concept", "summary": "An early project under development.", "focus": "Concept"}, "schat": {"name": "S-chat", "type": "Web", "summary": "An earlier chat project.", "focus": "Python"}, "cjourney": {"name": "C Programming Journey", "type": "Learning", "summary": "Programming exercises and a grading system.", "focus": "C"}});

const visualAssets={
 steady:{icon:'steady',image:'steady'},tripoo:{icon:'tripoo',image:'tripoo'},
 navora:{icon:'navora.svg',image:'navora-screen'},couplecall:{icon:'couplecall',image:'couplecall'},
 roomie:{icon:'roomie',image:'roomie'},currency:{icon:'currency',image:'currency'},
 bloom:{icon:'bloom',image:'bloom'},glucose:{icon:'glucose',image:'glucose'},
 chess:{icon:'chess',image:'chess'},dusttrail:{image:'dusttrail'}
};
for(const [id,assets] of Object.entries(visualAssets))Object.assign(projects[id],assets);
document.querySelectorAll('.project-info h3 button').forEach(button=>{
 const icon=visualAssets[button.dataset.project]?.icon;
 if(!icon)return;
 const img=new Image(32,32);img.alt='';img.src='assets/'+(icon.endsWith('.svg')?icon:icon+'-icon.webp');button.prepend(img);
});

const dialog=document.querySelector('#project-dialog'),body=document.querySelector('#dialog-body');
const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const entries=Object.keys(projects),search=document.querySelector('#project-search');
const cards=[...document.querySelectorAll('.project,.extra-card,.archive-row')];
let returnFocus,activeProject,activeFilter='all',beforeProjectHash='';
const category=p=>p.type.toLowerCase().startsWith('ios')?'ios':p.type.toLowerCase().startsWith('web')?'web':'other';
function visibleProjects(){return entries.filter(id=>{
 const p=projects[id],query=search.value.toLowerCase().trim();
 return (activeFilter==='all'||category(p)===activeFilter)&&(!query||[p.name,p.type,p.summary,p.focus].join(' ').toLowerCase().includes(query));
})}
function filterProjects(){
 const visible=visibleProjects(),ids=new Set(visible);
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===activeFilter)));
 for(const card of cards){
  const id=card.matches('.project')?card.id:card.dataset.project;
  card.hidden=!ids.has(id);
 }
 const featured=visible.filter(id=>document.querySelector('.project#'+id));
 const indexed=visible.filter(id=>!document.querySelector('.project#'+id));
 document.querySelector('.projects').hidden=!featured.length;
 document.querySelector('#all-projects').hidden=!indexed.length;
 document.querySelector('#empty-results').hidden=!!visible.length;
 document.querySelector('#filter-status').textContent=visible.length+' of '+entries.length+' projects';
 if(!reduceMotion())document.querySelector('.projects').animate([{opacity:.45},{opacity:1}],{duration:220});
}
function openProject(id,trigger,writeHistory=true){
 const p=projects[id];if(!p)return;
 if(!dialog.open){beforeProjectHash=location.hash;returnFocus=trigger||document.querySelector('[data-project="'+id+'"]')}
 activeProject=id;body.replaceChildren();
 const add=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;body.append(el);return el};
 if(p.icon){const img=add('img','');img.className='dialog-icon';img.width=56;img.height=56;img.alt='';img.src='assets/'+(p.icon.endsWith('.svg')?p.icon:p.icon+'-icon.webp')}
 add('span',p.type).className='detail-status';
 add('h2',p.name).id='dialog-title';
 add('p',p.summary);add('p',p.focus).className='detail-status';
 for(const [label,url] of p.links||[]){const a=add('a',label+' ↗');a.href=url;a.className='detail-link'}
 if(p.image){const img=add('img','');img.className='project-shot';img.src='assets/'+p.image+'.webp';img.alt=p.name+' project preview'}
 else add('p','Preview not available.').className='caption';
 if(p.caption)add('p',p.caption).className='caption';
 const visible=visibleProjects(),sequence=visible.includes(id)?visible:entries;
 document.querySelector('#project-position').textContent=(sequence.indexOf(id)+1)+' / '+sequence.length;
 if(writeHistory){
  const url=new URL(location.href);url.hash='project='+id;
  history[dialog.open?'replaceState':'pushState'](null,'',url);
 }
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 if(!reduceMotion())body.animate([{opacity:.3,translate:'0 7px'},{opacity:1,translate:'0 0'}],{duration:240,easing:'ease-out'});
}
function step(direction){
 const visible=visibleProjects(),sequence=visible.includes(activeProject)?visible:entries;
 openProject(sequence[(sequence.indexOf(activeProject)+direction+sequence.length)%sequence.length]);
}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.project,button)));
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{
 if(location.hash.startsWith('#project=')){
  const url=new URL(location.href);url.hash=beforeProjectHash;history.replaceState(null,'',url);
 }
 returnFocus?.focus({preventScroll:true});
});
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
document.querySelector('#previous-project').addEventListener('click',()=>step(-1));
document.querySelector('#next-project').addEventListener('click',()=>step(1));
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{activeFilter=button.dataset.filter;filterProjects()}));
search.addEventListener('input',filterProjects);
document.querySelector('#clear-filters').addEventListener('click',()=>{activeFilter='all';search.value='';filterProjects();search.focus()});
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!dialog.open&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){
  e.preventDefault();search.focus();
 }
});
function restoreProject(){
 const match=location.hash.match(/^#project=([a-z]+)$/);
 if(match&&projects[match[1]])openProject(match[1],null,false);
 else if(dialog.open)dialog.close();
}
addEventListener('popstate',restoreProject);
addEventListener('hashchange',restoreProject);
for(const button of document.querySelectorAll('[data-filter]')){
 const count=entries.filter(id=>button.dataset.filter==='all'||category(projects[id])===button.dataset.filter).length;
 button.querySelector('span').textContent=String(count).padStart(2,'0');
}
filterProjects();restoreProject();
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(changes=>{
  for(const entry of changes)if(entry.isIntersecting){
   if(!reduceMotion())entry.target.classList.add('arrived');
   observer.unobserve(entry.target);
  }
 },{threshold:.08});
 document.querySelectorAll('.project,.extra-card,.about,.archive-list').forEach(el=>observer.observe(el));
}
