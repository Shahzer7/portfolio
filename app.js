const projects={
 steady:{name:'Steady.OCD',type:'iOS · Self-help',summary:'An iPhone self-help app for everyday life with OCD.',detail:'Steady.OCD brings together learning, flashcards, self-checks, practice and progress views. The project includes illustrated resources and a conversational support interface. These screenshots show the app’s prepared promotional presentation.',focus:'Native iOS development · Self-help resources · Practice & progress',image:'steady',caption:'Steady.OCD promotional app screenshot. Current release availability has not been confirmed.'},
 tripoo:{name:'Tripoo',type:'iOS · Travel planner',summary:'Destination inspiration, day-by-day itineraries and saved trips in one iPhone app.',detail:'Tripoo connects the early “where next?” moment with the practical work of putting a trip together. Destination exploration leads into a structured itinerary, with saved plans and optional travel reminders.',focus:'Native iOS · Itinerary planning · Saved trips',image:'tripoo',caption:'App Store screenshot prepared for Tripoo. Displayed as a project preview.',links:[['Product & support','https://shahzer7.github.io/tripoo-support/'],['Photo credits','https://shahzer7.github.io/tripoo-support/credits.html']]},
 navora:{name:'Navora',type:'Web · College research',summary:'A research and application planning website for international students exploring US colleges.',detail:'The directory includes 200 universities and 200 liberal arts college listings, with application rounds, funding information and links to official sources. Research coverage varies by institution. Students can build a shortlist and track applications, with Booboo providing help from the directory.',focus:'JavaScript · Firebase · Responsive web development',caption:'The portfolio illustration is a simplified representation of the directory.',links:[['Explore Navora','https://shahzer7.github.io/navora/'],['Public source','https://github.com/Shahzer7/navora']]},
 couplecall:{name:'CoupleCall',type:'iOS · In development',summary:'An iPhone space for partners to call, chat and share the everyday.',detail:'CoupleCall brings a paired experience into a native mobile app. The work covers the connection flow, conversations, calling and a shared home screen. This preview shows an earlier interface study with sample content.',focus:'SwiftUI · Partner onboarding · Messaging & calling',image:'couplecall',caption:'Earlier interface study with sample content. This is not a public download.'},
 roomie:{name:'Roomie',type:'iOS · Prototype',summary:'A roommate finder that starts with the way people live.',detail:'The native iOS prototype connects location, budget and lifestyle preferences with profile discovery. Introductions and mutual interest lead into conversations. The preview uses demonstration profiles, rather than a live roommate listing.',focus:'SwiftUI · Lifestyle preferences · Discovery & introductions',image:'roomie',caption:'Simulator prototype with sample profiles. Public availability has not been confirmed.'},
 currency:{name:'Currency Rate',type:'iOS · Utility',summary:'An iPhone currency converter with a straightforward interface and live exchange rates.',detail:'Currency Rate: Convert All focuses on quick everyday conversion. The public product website provides app information, support and privacy details.',focus:'Swift · Currency conversion · Mobile interface development',image:'currency',caption:'Product interface preview. Visit the product page for current information.',links:[['Product & support','https://shahzer7.github.io/currency-rate-convert-all/']]}
};
const dialog=document.querySelector('#project-dialog'),body=document.querySelector('#dialog-body');
let returnFocus;
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
 const p=projects[button.dataset.project];returnFocus=button;body.replaceChildren();
 function add(tag,text){const el=document.createElement(tag);el.textContent=text;body.append(el);return el}
 add('span',p.type).className='detail-status';add('h2',p.name).id='dialog-title';add('p',p.summary);add('p',p.detail);add('p',p.focus).className='detail-status';
 for(const [label,url] of p.links||[]){const a=add('a',label+' ↗');a.href=url;a.className='detail-link'}
 if(p.image){const img=add('img','');img.src='assets/'+p.image+'.webp';img.alt=p.name+' project preview'}
 add('p',p.caption).className='caption';dialog.showModal();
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
