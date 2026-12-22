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
let returnFocus;
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
 const p=projects[button.dataset.project];returnFocus=button;body.replaceChildren();
 function add(tag,text){const el=document.createElement(tag);el.textContent=text;body.append(el);return el}
 if(p.icon){const icon=add('img','');icon.className='dialog-icon';icon.width=56;icon.height=56;icon.alt='';icon.src='assets/'+(p.icon.endsWith('.svg')?p.icon:p.icon+'-icon.webp')}
 add('span',p.type).className='detail-status';add('h2',p.name).id='dialog-title';add('p',p.summary);add('p',p.focus).className='detail-status';
 for(const [label,url] of p.links||[]){const a=add('a',label+' ↗');a.href=url;a.className='detail-link'}
 if(p.image){const img=add('img','');img.className='project-shot';img.src='assets/'+p.image+'.webp';img.alt=p.name+' project preview'}
 else add('p','Preview not available.').className='caption';
 if(p.caption)add('p',p.caption).className='caption';dialog.showModal();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)body.animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
}));
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 const filter=button.dataset.filter;
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 let count=0;
 document.querySelectorAll('.project').forEach(p=>{p.hidden=filter!=='all'&&p.dataset.type!==filter;if(!p.hidden)count++});
 document.querySelector('#filter-status').textContent=count+' projects';
}));

// Content stays readable when motion is disabled or observation is unavailable.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('arrived');observer.unobserve(entry.target)}
 },{threshold:.08});
 document.querySelectorAll('.project,.extra-card,.about,.archive-list').forEach(el=>observer.observe(el));
}
