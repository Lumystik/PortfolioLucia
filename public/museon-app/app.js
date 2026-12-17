'use strict';
/* [AGENT NOTE] Museon app prototype. One state object S (saved in localStorage), one popup M, one menu.
   Every click goes through ACT[data-a]; every field with data-f writes to the open popup's draft M.d. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ?embed: shown inside the portfolio. Starts fresh on every visit, keeps nothing, and leaves the visitor's Back button alone. */
const EMB=/[?&]embed\b/.test(location.search);
const KEY='museon-app-1';let S;
if(!EMB)try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||S.v!==1)S=SEED();
const save=()=>{if(EMB)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(e&&e.name=='QuotaExceededError')toast('This browser has no room left to save the latest changes')}};
const U={sort:{due:1},k:'due',up:1,q:{},flt:'',mode:'month',day:TODAY,mini:'2024-04',rooms:[],del:'',ck:'date',cup:-1};
let M=null,seq=0;const nid=()=>'x'+Date.now().toString(36)+(seq++);
/* dates */
const MN='January February March April May June July August September October November December'.split(' '),DN='Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' ');
const D=s=>new Date(s+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10),add=(s,n)=>{const d=D(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)};
const fd=s=>MN[+s.slice(5,7)-1]+' '+ +s.slice(8),dow=s=>(D(s).getUTCDay()+6)%7,mon=s=>add(s,-dow(s));
const dmy=s=>s.split('-').reverse().join('/'),mv=(ym,n)=>{const d=new Date(Date.UTC(+ym.slice(0,4),+ym.slice(5,7)-1+n,1));return iso(d).slice(0,7)};
const ymt=ym=>MN[+ym.slice(5,7)-1]+' '+ym.slice(0,4);
const cells=ym=>{const a=mon(ym+'-01'),last=add(mv(ym,1)+'-01',-1),n=Math.ceil((dow(ym+'-01')+ +last.slice(8))/7)*7;return Array.from({length:n},(_,i)=>add(a,i))};
/* lookups */
const P=id=>S.people.find(p=>p.id==id),J=id=>S.projects.find(p=>p.id==id),T=id=>S.tasks.find(t=>t.id==id),E=id=>S.events.find(e=>e.id==id),I=id=>S.items.find(i=>i.id==id);
const up=()=>S.projects.filter(p=>!p.done);
/* pieces */
const IC={search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',r:'<path d="M4 12h16m-6-6 6 6-6 6"/>',l:'<path d="M20 12H4m6-6-6 6 6 6"/>',up:'<path d="M6 18 18 6M8 6h10v10"/>',dn:'<path d="m6 9 6 6 6-6"/>',cl:'<path d="m15 6-6 6 6 6"/>',cr:'<path d="m9 6 6 6-6 6"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',chat:'<path d="M4 20l1.3-4A8 8 0 1 1 8.500 19z"/>',ok:'<path d="m5 12 5 5 9-10"/>',spin:'<path d="M19 7v4h-4M19 11a7.500 7.500 0 1 0-1 6" stroke-dasharray="26 3 2 4"/>',dots:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',Personal:'<circle cx="12" cy="8" r="4"/><path d="M5 21c0-5 3-8 7-8s7 3 7 8"/>',Press:'<path d="M4 4h13v16H4zM17 9h3v11h-3M7 8h7M7 12h7M7 16h7"/>',Info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500h.01"/>',Booking:'<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM14 6v12"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const at=(a,i='')=>`data-a="${a}" data-i="${esc(i)}"`;
const btn=(a,l,i='',c='')=>`<button class="b ${c}" ${at(a,i)}>${l}</button>`;
const rnd=(a,n,l,i='',c='')=>`<button class="o ${c}" ${at(a,i)} aria-label="${esc(l)}" title="${esc(l)}">${ic(n)}</button>`;
const av=(id,x='')=>{const p=P(id);return p?(p.img?`<img class="av" src="${esc(p.img)}" alt="${esc(p.name)}" title="${esc(p.name)}">`:`<span class="av" title="${esc(p.name)}">${esc(p.name[0])}</span>`):`<span class="av">${x||'–'}</span>`};
const avs=(l,n=3)=>{l=l.filter(P);return`<span class="avs">${l.slice(0,n).map(i=>av(i)).join('')}${l.length>n?`<span class="av">+${l.length-n}</span>`:''}</span>`};
const pr=p=>`<span class="pr ${p}">${p}</span>`;
const SI={done:'ok','in progress':'spin',pending:'dots',cancelled:'x'},ST=Object.keys(SI),PR=['HIGH','MEDIUM','LOW'];
const srch=k=>(U.q[k]!=null?`<input class="sr" data-q="${k}" value="${esc(U.q[k])}" placeholder="Search" aria-label="Search">`:'')+rnd('q',U.q[k]!=null?'x':'search',U.q[k]!=null?'Close search':'Search',k);
const hit=(k,...f)=>!U.q[k]||f.join(' ').toLowerCase().includes(U.q[k].toLowerCase());
const hd=(t,r='')=>`<div class="hd"><h2>${t}</h2><div>${r}</div></div>`;
const toast=t=>{const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)};

function table(list,o={}){
 const v={due:t=>t.due,name:t=>t.name.toLowerCase(),prio:t=>PR.indexOf(t.prio),status:t=>ST.indexOf(t.status),owner:t=>P(t.owner)?.name||''}[U.k];
 list=[...list].sort((a,b)=>{const x=v(a),y=v(b);return(x<y?-1:x>y?1:0)*U.up});
 const h=(k,l)=>`<button class="${U.k==k?'on '+(U.up<0?'up':''):''}" ${at('sort',k)} aria-label="Sort by ${l}">${l}${U.k==k?ic('dn'):''}</button>`;
 return`<div class="tb ${o.own?'ow':''} ${o.big?'big':''}"><div class="th">${h('name',o.own?'task name':'task &amp; project')}${h('due','due date')}${h('prio','priority')}${h('status','status')}${o.own?h('owner','owner'):''}</div><div class="sc" style="max-height:${o.h||'17.5rem'}">${list.map(t=>`<div class="tr ${t.status=='done'||t.status=='cancelled'?'x':''}"><button ${at('task',t.id)}>${esc(t.name)}${o.own?'':`<small style="color:${J(t.proj)?.color||'#6b6a6a'}">${esc(J(t.proj)?.name||'No project')}</small>`}</button><time>${fd(t.due)}</time>${pr(t.prio)}<button class="st" ${at('status',t.id)} aria-label="Status: ${t.status}">${ic(SI[t.status])}${t.status}</button>${o.own?`<button ${at('owner',t.id)} aria-label="Change owner" style="--z:${o.big?2.6:1.9}rem;justify-self:center">${av(t.owner,'+')}</button>`:''}</div>`).join('')||`<p class="no">${o.no||'No tasks here yet.'}</p>`}</div></div>`}

/* what appears on a day */
function onDay(d,only){
 const show=c=>only?c==only:!S.hide.includes(c);
 const t=S.tasks.filter(t=>t.due==d&&show(t.proj)&&t.status!='cancelled'&&J(t.proj)).map(t=>({id:t.id,task:1,title:t.name,color:J(t.proj).color,cal:t.proj}));
 const e=S.events.filter(e=>e.date==d&&show(e.cal)).sort((a,b)=>a.start<b.start?-1:1).map(e=>({...e,color:J(e.cal)?.color||(e.cal=='ester'?'#000':'#6b6a6a')}));
 return[...t,...e]}
function mini(ym,o={}){
 return`<div class="mc" style="${o.s||''}">${[...'mtwtfss'].map(x=>`<span>${x}</span>`).join('')}${cells(ym).map(d=>{const c=o.dots?[...new Set(onDay(d,o.only).map(x=>x.color))].slice(0,3):[];return`<button class="${d.slice(0,7)!=ym?'out ':''}${d==TODAY&&!o.pick?'now ':''}${d==o.sel?(o.pick?'now':'sel'):''}" ${at(o.a||'day',d)} aria-label="${fd(d)}">${d.slice(8)}${c.length?`<u>${c.map(x=>`<i style="background:${x}"></i>`).join('')}</u>`:''}</button>`}).join('')}</div>`}
const arr=(a)=>`<span class="ar"><button ${at(a,-1)} aria-label="Previous month">${ic('cl')}</button><button ${at(a,1)} aria-label="Next month">${ic('cr')}</button></span>`;
const card=p=>`<button class="p" style="--c:${p.color}" ${at('go','project-'+p.id)}><svg viewBox="0 0 144 120" preserveAspectRatio="none"><path d="${p.type=='exhibition'?'M10 .6H76q5 0 9 3.500L94 11.500q4 3.500 9 3.500H134q9.400 0 9.400 9.400V110q0 9.400-9.400 9.400H10Q.6 119.400.6 110V10Q.6.6 10 .6z':'M10 .6H134q9.400 0 9.400 9.400V110q0 9.400-9.400 9.400H10Q.6 119.400.6 110V10Q.6.6 10 .6z'}"/></svg>${pr(p.prio)}<b>${esc(p.name)}</b><span><span>${fd(p.date)}</span>${avs(p.team,2)}</span></button>`;

/* ---------- pages ---------- */
const V={
dashboard(){
 const n=s=>S.tasks.filter(t=>t.status==s).length,c={done:n('done'),pending:n('pending'),'in progress':n('in progress'),cancelled:n('cancelled')},tot=c.done+c.pending+c['in progress']||1,C=2*Math.PI*56;
 let off=-.17*C;const seg=(v,col)=>{const l=v/tot*C,r=`<circle cx="70" cy="70" r="56" stroke="${col}" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-off}"/>`;off+=l;return r};
 const ring=seg(c.pending,'#d9d9d9')+seg(c['in progress'],'url(#ht)')+seg(c.done,'#6b6a6a');
 const F={done:'#6b6a6a',pending:'#d9d9d9','in progress':'repeating-linear-gradient(135deg,#6b6a6a 0 2px,#d9d9d9 2px 4px)',cancelled:'#fff;outline:1px solid #6b6a6a'};
 const un=S.mails.filter(m=>m.un),ch=[...S.chats].sort((a,b)=>(b.un>0)-(a.un>0)||(a.who=='sarah'?-1:0)).slice(0,2);
 const mine=U.flt?S.tasks.filter(t=>t.status==U.flt):S.tasks.filter(t=>t.owner=='ester'&&t.status!='cancelled');
 return`<div class="row r1"><section class="c">${hd(U.flt?'All '+U.flt:'My task',(U.flt?btn('flt','show my tasks','','k'):'')+btn('task','+ add new task'))}${table(mine,{no:U.flt?'No tasks with this status.':'You have no tasks. Add the first one.'})}</section>
 <section class="c">${hd('Task overview')}<svg class="ring" viewBox="0 0 140 140" role="img" aria-label="${c.done} done, ${c.pending} pending, ${c['in progress']} in progress"><defs><pattern id="ht" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#d9d9d9"/><rect width="2.2" height="5" fill="#6b6a6a"/></pattern></defs>${ring}</svg><div class="lg">${['done','pending','in progress','cancelled'].filter(s=>s!='cancelled'||c[s]).map(s=>`<button class="${U.flt==s?'on':''}" style="--f:${F[s]}" ${at('flt',s)} aria-pressed="${U.flt==s}">${c[s]} ${s[0].toUpperCase()+s.slice(1)}</button>`).join('')}</div></section>
 <section class="c">${hd('Projects',btn('project','+ add new project'))}<div class="ps">${up().slice(0,6).map(card).join('')||'<p class="no">No upcoming projects.</p>'}</div><a class="o go" href="#projects" aria-label="Open projects">${ic('up')}</a></section></div>
 <div class="row r2"><section class="c sn">${hd('Smart notes')}<div class="blob"><i></i></div><button class="in" ${at('notes')}><span style="flex:1">Write something or talk with AI</span>${ic('mic')}</button></section>
 <section class="c"><div class="hd"><h2>Calendar</h2></div><div class="hd" style="margin:0 0 .4rem"><span style="font-size:1.25rem">${ymt(U.mini)}</span>${arr('mini')}</div>${mini(U.mini,{dots:1,s:'--rg:.28rem;margin-right:.2rem'})}<a class="o go" href="#calendar" aria-label="Open calendar">${ic('up')}</a></section>
 <div class="col"><section class="c">${hd(un.length+' New mails')}<div class="ml">${['Personal','Press','Info','Booking'].map(k=>`<button ${at('mail',k)}>${ic(k)}<span>${un.filter(m=>m.c==k).length}&ensp;${k}</span></button>`).join('')}</div></section>
 <section class="c ch"><div class="hd" style="margin-bottom:.9rem"><h2>Chats</h2></div>${ch.map(c=>`<button ${at('chat',c.who)}>${av(c.who)}${c.un?`<em>${c.un}</em>`:''}<span><b>${esc(P(c.who)?.name)}</b><small>${esc(c.msgs.at(-1)?.t)}</small></span></button>`).join('')||'<p class="no">No chats yet.</p>'}</section></div>
 <div class="col"><section class="c">${hd('Collection')}<span class="avs" style="--z:5.6rem">${S.items.slice(0,2).map(i=>`<img class="av" src="${esc(i.img)}" alt="${esc(i.title)}">`).join('')}</span><a class="o go" href="#collection" aria-label="Open collection">${ic('up')}</a></section>
 <section class="c">${hd('Contacts')}<span class="avs" style="--z:5.6rem">${avs(['sarah','mark',...S.people.map(p=>p.id).filter(x=>x!='ester')].filter((x,i,a)=>P(x)&&a.indexOf(x)==i).slice(0,2))}</span><a class="o go" href="#contacts" aria-label="Open contacts">${ic('up')}</a></section></div></div>`},

calendar(){
 const all=['ester',...up().map(p=>p.id)],oth=['mark','sarah'].filter(P),ck=(id,l,c)=>`<button class="ck ${S.hide.includes(id)?'':'on'}" style="--c:${c}" ${at('vis',id)} aria-pressed="${!S.hide.includes(id)}">${esc(l)}</button>`;
 const ev=(x,s='')=>x.task?`<button class="dt" draggable="true" data-g="${x.id}" style="--c:${x.color};${s}" ${at('task',x.id)} title="${esc(x.title)}"><span>${esc(x.title)}</span></button>`:`<button class="ev ${P(x.cal)&&x.cal!='ester'?'ot':''} ${x.title=='Opening'||x.cal=='ester'?'op':''}" draggable="true" data-g="${x.id}" style="--c:${x.color};${s}" ${at('event',x.id)} title="${esc(x.title)}"><span>${esc(x.title)} ${U.mode=='month'||!x.start?x.start:'<br>'+x.start+'–'+x.end}</span>${P(x.cal)&&x.cal!='ester'?av(x.cal):''}</button>`;
 const f=x=>hit('cal',x.title);let body,title=ymt(U.day.slice(0,7));
 if(U.mode=='month'){const ym=U.day.slice(0,7);
  body=`<div class="dn">${DN.map(d=>`<span>${innerWidth<=700?d.slice(0,3):d}</span>`).join('')}</div><div class="mg sc">${cells(ym).map(d=>{const l=onDay(d).filter(f),sm=innerWidth<=700?1:0,k=l.length>3-sm?2-sm:3;return`<div class="dy ${d.slice(0,7)!=ym?'out':''}" data-d="${d}" data-a="cell" data-i="${d}"><button class="${d==TODAY?'now':''}" ${at('day',d)} aria-label="${fd(d)}">${d.slice(8)}</button>${l.slice(0,k).map(x=>ev(x)).join('')}${l.length>k?`<button class="dt" style="--c:#0000" ${at('day',d)}>+${l.length-k}${sm?'':' more'}</button>`:''}</div>`}).join('')}</div>`}
 else{const n=U.mode=='week'?7:1,a=n==7?mon(U.day):U.day,ds=Array.from({length:n},(_,i)=>add(a,i));title=n==1?DN[dow(a)]+', '+fd(a):fd(a)+' – '+(a.slice(5,7)==ds[6].slice(5,7)?+ds[6].slice(8):fd(ds[6]));
  const mi=t=>+t.slice(0,2)+ +t.slice(3)/60;let abs='';
  ds.forEach((d,i)=>{const l=onDay(d).filter(x=>x.start&&f(x)),lanes=[];l.forEach(x=>{let k=lanes.findIndex(e=>e<=x.start);if(k<0)k=lanes.length;lanes[k]=x.end;x.k=k});l.forEach(x=>{const w=`(100% - 3.4rem)/${n}`;abs+=ev(x,`left:calc(3.4rem + ${w}*${i} + ${w}/${lanes.length}*${x.k} + 2px);width:calc(${w}/${lanes.length} - 4px);top:${mi(x.start)*2.9}rem;height:${Math.max(.5,mi(x.end)-mi(x.start))*2.9}rem`)})});
  body=`<div class="ad" style="--n:${n}"><span></span>${ds.map(d=>`<div data-d="${d}"><h3>${n==7?`${DN[dow(d)].slice(0,3)} `:''}<b class="${d==TODAY?'now':''}">${d.slice(8)}</b></h3>${onDay(d).filter(x=>!x.start&&f(x)).map(x=>ev(x)).join('')}</div>`).join('')}</div><div class="sc" id="wk"><div class="wk" style="--n:${n};padding-top:.5rem">${Array.from({length:24},(_,h)=>{const t=String(h).padStart(2,'0')+':00';return`<b>${t}</b>`+ds.map(d=>`<div class="hr" data-d="${d}" data-h="${t}" ${at('cell',d+' '+t)}></div>`).join('')}).join('')}<div style="position:absolute;inset:.5rem 0 0;pointer-events:none" class="ab">${abs}</div></div></div>`}
 return`<div class="cal"><div><section class="c"><div class="hd"><h2>${ymt(U.mini)}</h2>${arr('mini')}</div>${mini(U.mini,{sel:U.day,dots:1})}</section>
 <section class="c"><h2 style="margin-bottom:1.3rem">Visible Calendars</h2><button class="ck ${S.hide.length?'':'on'}" ${at('vis','*')} aria-pressed="${!S.hide.length}">Show all calendars</button><p class="ul">my calendars</p>${all.map(i=>i=='ester'?ck(i,'Ester','#000'):ck(i,J(i).name,J(i).color)).join('')}<p class="ul">others calendars</p>${oth.map(i=>ck(i,P(i).name,'#6b6a6a')).join('')}</section></div>
 <section class="c full"><div class="hd"><h2 style="display:flex;gap:.6rem;align-items:center">${title}<span class="ar"><button ${at('step',-1)} aria-label="Previous ${U.mode}">${ic('cl')}</button><button ${at('step',1)} aria-label="Next ${U.mode}">${ic('cr')}</button></span></h2><div>${srch('cal')}${btn('mode',U.mode+ic('dn'))}${btn('event','+ create')}${btn('gcal','sync with google calendar','','k')}</div></div>${body}</section></div>`},

projects(){
 const l=S.projects.filter(p=>p.done&&hit('done',p.name,p.type)).sort((a,b)=>(a[U.ck]<b[U.ck]?-1:1)*U.cup),h=(k,t)=>`<button class="${U.ck==k?'on '+(U.cup>0?'up':''):''}" ${at('csort',k)}>${t}${U.ck==k?ic('dn'):''}</button>`;
 return`<section class="c" style="margin-bottom:1.5rem;min-height:16rem">${hd('Upcoming',srch('up')+btn('project','+ add new project'))}<div class="ps" style="gap:1.5rem">${up().filter(p=>hit('up',p.name,p.type)).sort((a,b)=>a.date<b.date?-1:1).map(card).join('')||'<p class="no">No upcoming projects match.</p>'}</div></section>
 <section class="c" style="min-height:30rem">${hd('Completed',srch('done'))}<div class="tb cp big"><div class="th">${h('name','project name')}${h('date','date')}${h('type','typology')}<span>team members</span></div>${l.map(p=>`<div class="tr"><button ${at('go','project-'+p.id)}>${esc(p.name)}</button><time>${dmy(p.date)}${p.end?' - '+dmy(p.end):''}</time><span>${p.type}</span>${avs(p.team)}</div>`).join('')||'<p class="no">No completed projects match.</p>'}</div></section>`},

project(id){const p=J(id);if(!p)return lost('project','projects');
 const ts=S.tasks.filter(t=>t.proj==id&&hit('pt',t.name)),ex=p.type=='exhibition';
 const tk=`<section class="c">${hd('Task',srch('pt')+btn('task','+ add new task','+'+id))}${table(ts,{own:1,big:!ex,h:ex?'16rem':'44rem'})}</section>`,
 cl=`<section class="c"><div class="hd"><h2>${ymt(U.mini)}</h2>${arr('mini')}</div>${mini(U.mini,{dots:1,only:id})}</section>`,
 tm=`<section class="c">${hd('Team members',rnd('team','plus','Add or remove members',id))}<button ${at('members',id)} aria-label="See the team" class="avs" style="--z:5.1rem">${avs(p.team)}</button>${p.team.length?'':'<p class="no">Nobody yet.</p>'}</section>`,
 fl=`<section class="c fl">${hd('File',rnd('addfile','plus','Add a file',id))}<ul>${p.files.map((f,i)=>`<li>${ic('file')}<button ${at('file',id+'|'+i)}>${esc(f)}</button><button class="rm" ${at('rmfile',id+'|'+i)} aria-label="Remove ${esc(f)}">${ic('x')}</button></li>`).join('')||'<li class="no">No files yet.</li>'}</ul></section>`,
 ds=p.desc?`<section class="c"><h2 style="margin-bottom:.8rem">Description</h2><p style="color:#555;white-space:pre-wrap">${esc(p.desc)}</p></section>`:'';
 return`<div class="c pg"><div class="tt">${rnd('back','l','Back to projects','projects')}<h1>${esc(p.name)} _ ${fd(p.date).toLowerCase()}</h1><div>${btn('project','edit',id)}${btn('pdone',p.done?'move to upcoming':'mark as completed',id)}${rnd('del','trash','Delete project','project|'+id)}</div></div>
 ${ex?`<div class="xd"><section class="c">${hd('Collection display',p.items.length?btn('pick','+ add heritage',id):'')}${p.items.filter(I).length?`<div class="hg sc" style="--w:11.5rem;max-height:46rem;gap:1.5rem">${p.items.map(I).filter(Boolean).map(i=>`<div class="hw">${tile(i)}${rnd('unpick','x','Remove from the exhibition',id+'|'+i.id)}</div>`).join('')}</div>`:`<div class="drop">${btn('pick','+ add heritage',id)}</div>`}</section><div>${tk}<div class="xs"><div>${cl}</div><div>${tm}${fl}</div></div>${ds}</div></div>`:`<div class="pd"><div>${tk}${ds}</div><div>${cl}${tm}${fl}</div></div>`}</div>`},

collection(){const full=r=>S.items.some(i=>i.room==r),l=S.items.filter(i=>(!U.rooms.length||U.rooms.includes(i.room))&&hit('col',i.title,i.code,i.room));
 return`<div class="cal"><div style="grid-template-rows:1fr;grid-template-columns:1fr"><section class="c"><h2 style="margin-bottom:1.3rem">Rooms view</h2><button class="ck ${U.rooms.length?'':'on'}" ${at('room','*')} aria-pressed="${!U.rooms.length}">Show all rooms</button><p class="ul">Rooms</p>${ROOMS.map(r=>`<button class="ck ${U.rooms.includes(r)?'on':''}" ${full(r)?'':'disabled title="No objects in this room"'} ${at('room',r)} aria-pressed="${U.rooms.includes(r)}">${r}</button>`).join('')}</section></div>
 <section class="c full">${hd('Heritage',srch('col')+btn('heritage','+ add heritage')+btn('sinapsi','sync with Sinapsi','','k'))}<div class="sc"><div class="hg">${l.map(tile).join('')||'<p class="no">No objects match.</p>'}</div></div></section></div>`},

item(id){const x=I(id);if(!x)return lost('object','collection');const n=S.items.indexOf(x),o=v=>esc(v||'–');
 const inx=up().filter(p=>p.items.includes(id));
 return`<div class="c pg"><div class="tt">${rnd('back','l','Back to the collection','collection')}<h1>${esc(x.title)}</h1><div>${btn('heritage','edit',id)}${btn('xml','export XML',id)}${btn('pdf','export PDF',id)}${rnd('del','trash','Delete object','heritage|'+id)}</div></div><div class="it"><div class="c" style="padding:1.5rem"><img class="ph" src="${esc(x.img)}" alt="${esc(x.title)}"><div class="hd" style="margin-bottom:.6rem"><h2>Identity area</h2><span style="display:flex;align-items:center;gap:.2rem" class="ar"><button ${at('sib',-1)} aria-label="Previous object">${ic('cl')}</button>${n+1}/${S.items.length}<button ${at('sib',1)} aria-label="Next object">${ic('cr')}</button></span></div><div class="kv">${[['Reference code','#'+x.code],['Title',x.title],['Dating',x.dating],['Level of description',x.level],['Dimensions',x.dim],['Name of creator',x.creator],['Donation',x.donation],['Repository',x.repo],['Room',x.room]].map(([k,v])=>`<p><b>${k}:</b> ${o(v)}</p>`).join('')}</div></div>
 <div><section class="c kv"><h2 style="color:#000;margin-bottom:1.3rem">Content and structure area</h2><p><b>Scope and content:</b><br>${o(x.scope)}</p><br><p><b>Usage:</b><br>${o(x.usage)}</p><br><p><b>Notes:</b><br>${o(x.notes)}</p></section>
 <section class="c"><h2 style="margin-bottom:1.3rem">Digital object metadata</h2><div class="md"><div>${ic('file')} <b>Master file</b><br>Media type: <span>text</span><br>Mime-type: <span>application/pdf</span></div><div>${ic('file')} <b>Reference copy</b><br>Filename: <span>${o(x.file)}</span><br>Media type: <span>image</span><br>File size: <span>${o(x.size)}</span><br>Uploaded: <span>${o(x.up)}</span></div></div></section>
 <section class="c"><h2 style="margin-bottom:1.3rem">On display in</h2><div class="ps">${inx.map(card).join('')||'<p class="no" style="padding:0">Not in any upcoming exhibition.</p>'}</div></section></div></div></div>`},

contacts(){const g=(k,t)=>`<section class="c" style="min-height:36rem">${hd(t,rnd('cdel','trash','Remove a contact',k,U.del==k?'on':'')+btn('staff',k=='ext'?'+ add partner':'+ add staff member','+'+k))}<div class="pp">${S.people.filter(p=>p.group==k).map(p=>person(p,U.del==k)).join('')||'<p class="no">Nobody here yet.</p>'}</div></section>`;return`<div class="ct">${g('staff','Staff members')}${g('ext','External partners')}</div>`}
};
const tile=i=>`<button class="h" ${at('go','item-'+i.id)}><img src="${esc(i.img)}" alt="" loading="lazy"><b>${esc(i.title)}</b><span>#${esc(i.code)}</span></button>`;
const person=(p,x)=>`<article class="pe">${x?rnd('del','x','Delete '+p.name,'contact|'+p.id):''}${av(p.id)}<button ${at('staff',p.id)} title="Edit contact"><h3>${esc(p.name)}</h3></button><p>${esc(p.role)}</p><span>${esc(p.phone)}</span><u>${esc(p.email).replace('@','<wbr>@')}</u>${btn('chat',ic('chat')+'Send message',p.id)}</article>`;
const lost=(w,to)=>`<div class="c pg"><div class="tt">${rnd('back','l','Back',to)}<h1>This ${w} no longer exists</h1></div></div>`;

/* ---------- popups ---------- */
const fld=(l,f,ph,x='')=>`<label class="f"><h3>${l}</h3><input data-f="${f}" value="${esc(M.d[f])}" placeholder="${ph}" class="${M.err==f?'er':''}" ${x}></label>`;
const area=(l,f,ph)=>`<label class="f"><h3>${l}</h3><textarea data-f="${f}" placeholder="${ph}">${esc(M.d[f])}</textarea></label>`;
const pickd=()=>`<div class="c"><h3>Select date</h3><div class="hd" style="margin:.4rem 0"><span>${ymt(M.ym)} · ${fd(M.d[M.df])}</span>${arr('pm')}</div>${mini(M.ym,{a:'pd',pick:1,sel:M.d[M.df],s:'--rg:.3rem'})}</div>`;
const crew=(l=S.people)=>`<div class="pk">${M.d.team.map(i=>`<button ${at('crewx',i)} aria-label="Remove ${esc(P(i)?.name)}">${av(i)}</button>`).join('')}${rnd('crew','plus','Add team members')}</div>`;
const foot=(l,k)=>`<div class="ft">${k?btn('del',ic('x')+'Delete',k,'r big'):''}${btn('save',l+ic('r'),'','big')}</div>`;
const calPick=()=>{const p=J(M.d.proj??M.d.cal),q=P(M.d.cal);return btn('proj',esc(p?p.name:q?q.name:'select project'),'',`dd" style="--c:${p?p.color:'#000'}`)};
const PO={
task:()=>['s',`<div class="gr"><div><div class="c">${fld('Task','name','Insert name')}<div class="f"><h3>Project</h3>${calPick()}</div></div><div class="c"><h3 style="margin-bottom:1rem">Set property</h3><div class="tl"><span class="ul" style="margin:0">status</span><span class="ul" style="margin:0">priority</span><span class="ul" style="margin:0">owner</span><button class="st" style="justify-self:center" ${at('dst')}>${M.d.status}</button><button style="justify-self:center" ${at('dpr')}>${pr(M.d.prio)}</button><button style="--z:2.2rem;justify-self:center" ${at('down')} aria-label="Choose owner">${av(M.d.owner,'+')}</button></div></div></div>${pickd()}</div>${foot(M.d.id?'Save':'Add new',M.d.id&&'task|'+M.d.id)}`],
project:()=>['',`<div class="gr"><div><div class="c">${fld('Project name','name','Insert name')}<div class="f"><h3>Typology</h3><div class="pk">${btn('type',M.d.type)}${btn('dpr2',M.d.prio+' priority')}</div></div></div><div class="c"><h3 style="margin-bottom:.8rem">Add team members</h3>${crew()}</div></div>${pickd()}<div class="c">${area('Project description','desc','Insert project description')}</div></div>${foot(M.d.id?'Save':'Add new',M.d.id&&'project|'+M.d.id)}`],
event:()=>['',`<div class="gr"><div><div class="c">${fld(M.d.id?'Activity':'New activity','title','Insert name')}<div class="f"><h3>Project</h3>${calPick()}</div></div><div class="c">${area('Description','desc','Insert description')}</div></div>${pickd()}<div><div class="c"><h3 style="margin-bottom:.8rem">Settings</h3>${M.d.start?`<div class="tl" style="margin-bottom:.8rem"><label>start<input type="time" data-f="start" value="${M.d.start}" class="sr ${M.err=='start'?'er':''}" style="width:100%;animation:none;padding:0 .4rem"></label><label>end<input type="time" data-f="end" value="${M.d.end}" class="sr" style="width:100%;animation:none;padding:0 .4rem"></label></div>`:''}<button class="ck ${M.d.start?'':'on'}" ${at('allday')} aria-pressed="${!M.d.start}">all day</button></div><div class="c"><h3 style="margin-bottom:.8rem">Add team members</h3>${crew()}</div></div></div>${foot(M.d.id?'Save':'Create',M.d.id&&'activity|'+M.d.id)}`],
staff:()=>['s',`<div class="gr"><div class="c">${fld('Name','name','Insert name')}<div class="f"><h3>Choose photo</h3><div class="pk" style="--z:5rem">${M.d.img?`<img class="av" src="${esc(M.d.img)}" alt="">`:''}${rnd('photo','plus','Choose a photo')}</div><p style="color:var(--g);margin-top:.6rem">Max 1 MB</p></div></div><div class="c">${fld('Role','role','Insert role')}${fld('Number','phone','Insert number','type="tel"')}${fld('Email','email','Insert email','type="email"')}<div class="f"><h3>Choose kind of access</h3>${btn('access',M.d.access,'','dd')}</div></div></div>${foot(M.d.id?'Save':'Add new',M.d.id&&'contact|'+M.d.id)}`],
heritage:()=>{const s=M.step,img=`<div class="c"><h3 style="margin-bottom:.8rem">${M.d.img?'Image':'Add image'}</h3>${M.d.img?`<img src="${esc(M.d.img)}" alt="" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:1.2rem;margin-bottom:.8rem">`:''}${rnd('photo','plus','Choose an image')}<p style="color:var(--g);margin-top:.6rem">Max 1 MB</p></div>`;
 return['',`<div class="gr">${img}${s==1?`<div class="c">${fld('Reference code','code','Insert code')}${fld('Title','title','Insert name')}${fld('Dating','dating','Insert dating')}${fld('Level of description','level','Insert description (e.g. item - machine)')}</div><div class="c">${fld('Dimensions','dim','Insert dimensions')}${fld('Name of creator','creator','Insert name')}${fld('Donation','donation','Insert donor')}${fld('Repository','repo','Insert repository')}</div>`:s==2?`<div class="c">${area('Scope and content','scope','Describe the object')}${area('Usage','usage','What was it used for?')}</div><div class="c">${area('Notes','notes','Insert notes')}</div>`:`<div class="c"><div class="f"><h3>Room</h3>${btn('droom',esc(M.d.room),'','dd')}</div><div class="f"><h3>Kind</h3>${btn('kind',M.d.kind,'','dd')}</div></div><div class="c kv" style="font-size:1rem"><h3 style="color:#000;margin-bottom:.6rem">Check the record</h3><p><b>#${esc(M.d.code)}</b> ${esc(M.d.title)}</p><p>${esc(M.d.dating||'No dating')}</p><p>${esc(M.d.level||'No level of description')}</p><p>${esc(M.d.repo||'No repository')}</p></div>`}</div><div class="ft">${s>1?btn('hstep',ic('l')+'Back',-1,'big'):''}${s<3?btn('hstep',s+' / 3 Next'+ic('r'),1,'big k'):btn('save',(M.d.id?'Save':'Add new')+ic('r'),'','big k')}</div>`]},
pick:()=>{const p=J(M.d.p),shown=i=>up().some(q=>q.items.includes(i.id)),F={'temporary item':i=>i.kind=='temporary item','in exhibition':shown,'permanent item':i=>i.kind!='temporary item','not exhibited':i=>!shown(i),'show all':()=>1},x=I(M.d.cur)||S.items[0];
 return['',`<div class="two" style="grid-template-columns:minmax(0,1fr) minmax(0,1.28fr)"><div class="c">${hd('Select Items',srch('pk'))}<div class="pk" style="margin-bottom:1rem">${Object.keys(F).map(k=>`<button class="chip ${M.flt==k?'on':''}" ${at('pflt',k)}>${k}</button>`).join('')}</div><div class="sc li" style="flex:1">${S.items.filter(i=>F[M.flt](i)&&hit('pk',i.title,i.code)).map(i=>{const had=p.items.includes(i.id),on=M.d.sel.includes(i.id);return`<button class="${on?'on':''}" ${at('psel',i.id)} ${had?'disabled style="opacity:.5"':''} aria-pressed="${on}"><span class="ck ${on||had?'on':''}" style="padding:0"></span><span><b>${esc(i.title)}</b><br><small>${had?'already on display':i.kind}</small></span></button>`}).join('')||'<p class="no">No items match.</p>'}</div></div><div class="c sc"><h2>${esc(x.title)}</h2><p style="color:var(--g);margin:.3rem 0 1.3rem">#${esc(x.code)}</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:1.5rem"><img src="${esc(x.img)}" alt="" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:1.5rem"><div style="color:var(--g)"><h3 style="color:#000;margin-bottom:.8rem">Details</h3><p><b>Description:</b> ${esc(x.scope||'–')}</p><br><p><b>Usage:</b> ${esc(x.usage||'–')}</p><br><p><b>Dating:</b> ${esc(x.dating||'–')}</p><br><p><b>Room:</b> ${esc(x.room)}</p></div></div></div></div><div class="ft"><button class="b big k" ${at('save')} ${M.d.sel.length?'':'disabled'}>Add ${M.d.sel.length||''} to ${esc(p.name)}${ic('r')}</button></div>`]},
members:()=>{const p=J(M.d.p);return['',`${hd('Team members',btn('team','+ add or remove',p.id))}<div class="pp sc" style="max-height:60vh">${p.team.map(P).filter(Boolean).map(x=>person(x)).join('')}</div>`]},
chat:()=>{const c=S.chats.find(c=>c.who==M.d.who),p=P(M.d.who);return['',`<div class="two"><div class="c">${hd('Chats',rnd('newchat','plus','New chat'))}<div class="sc li">${S.chats.filter(c=>P(c.who)).map(c=>`<button class="${c.who==M.d.who?'on':''} ${c.un?'un':''}" ${at('chat',c.who)}>${av(c.who)}<span><b>${esc(P(c.who).name)}</b><p>${esc(c.msgs.at(-1)?.t||'New chat')}</p></span><small>${c.msgs.length?fd(c.msgs.at(-1).d):''}</small></button>`).join('')}</div></div><div class="c">${p?`<h2 style="display:flex;gap:.8rem;align-items:center;margin-bottom:1.3rem;--z:2.4rem">${av(p.id)}${esc(p.name)}</h2><div class="sc" style="flex:1" id="th">${(c?.msgs||[]).map(m=>`<p class="bb ${m.f=='me'?'me1':''}">${esc(m.t)}</p>`).join('')}${M.wait?'<p class="bb">…</p>':''}</div><form class="wr" data-s="msg"><input data-f="txt" value="${esc(M.d.txt)}" placeholder="Message..." aria-label="Message" autocomplete="off"><button class="o" aria-label="Send">${ic('r')}</button></form>`:'<p class="no">Choose a person to write to.</p>'}</div></div>`]},
mail:()=>{const l=S.mails.filter(m=>m.c==M.d.c),x=S.mails.find(m=>m.id==M.d.cur);return['',`<div class="two"><div class="c"><h2 style="margin-bottom:.9rem">Mails</h2><div class="pk" style="margin-bottom:.9rem">${['Personal','Press','Info','Booking'].map(k=>`<button class="chip ${M.d.c==k?'on':''}" ${at('mail',k)}>${k} ${S.mails.filter(m=>m.un&&m.c==k).length||''}</button>`).join('')}</div><div class="sc li" style="flex:1">${l.map(m=>`<button class="${m.id==M.d.cur?'on':''} ${m.un?'un':''}" ${at('read',m.id)}>${ic(m.c)}<span><b>${esc(m.f)}</b><p>${esc(m.s)}</p></span>${m.un?'<small>new</small>':'<small></small>'}</button>`).join('')}</div></div><div class="c">${x?`<h2>${esc(x.s)}</h2><p style="color:var(--g);margin:.5rem 0 1.5rem">from ${esc(x.f)}</p><p style="font-size:1.2rem;line-height:1.45;flex:1">${esc(x.t)}</p><div class="pk">${btn('m2t','+ make it a task',x.id)}${btn('unread','mark as new',x.id)}</div>`:'<p class="no">Choose a mail to read.</p>'}</div></div>`]},
notes:()=>{const n=S.notes.find(n=>n.id==M.d.n);return['',`<div class="two"><div class="c">${hd('Previous notes',rnd('newnote','plus','New note'))}<div class="sc li">${S.notes.map(x=>`<button class="${x.id==M.d.n?'on':''}" ${at('note',x.id)} style="grid-template-columns:1fr auto"><span><b>${esc(x.title)}</b><p>${esc(x.lines[0]?.t||'Empty note')}</p></span><small>${+x.date.slice(8)} ${MN[+x.date.slice(5,7)-1].toLowerCase()}</small></button>`).join('')}</div></div><div class="c">${hd(esc(n?.title||'Smart notes'),(n?rnd('del','trash','Delete note','note|'+n.id):'')+btn('play',M.play?'stop':'play a sample meeting'))}<div class="nt"><div class="blob ${M.wait||M.rec||M.play?'live':''}"><i></i></div><div class="sc" id="th">${(n?.lines||[]).map((l,i)=>line(l,i)).join('')}${M.part?`<p>${esc(M.part)}</p>`:''}${M.wait?'<p class="ai">Thinking…</p>':''}${n?.lines.length?'':'<p style="padding-top:.5rem">Write or dictate. Things to do are underlined: press one to turn it into a task.</p>'}</div></div><form class="wr" data-s="note"><input data-f="txt" value="${esc(M.d.txt)}" placeholder="${CAP.sample?'Write something or talk with AI':'Write something'}" aria-label="Write a note" autocomplete="off">${CAP.dictation?`<button type="button" class="o ${M.rec?'rec':''}" ${at('mic')} aria-label="${M.rec?'Stop dictation':'Dictate'}">${ic('mic')}</button>`:''}<button class="o" aria-label="Add to note">${ic('r')}</button></form></div></div>`]},
confirm:()=>['xs1',`<h2 style="margin-bottom:1.6rem">Are you sure to delete ${M.d.w}?</h2><p>Deleting will permanently remove ${M.d.w}${M.d.x||''}<br>from the system. <b style="font-weight:600">This cannot be undone!</b></p><div class="ft" style="justify-content:space-between;margin-top:2.4rem">${btn('goback',ic('l')+'Go back','','k big')}${btn('yes',ic('x')+'Delete','','r big')}</div>`],
out:()=>['s',`<h2 style="margin-bottom:.8rem">${M.d.h}</h2><p style="margin-bottom:1.2rem;color:#555;font-size:1.1rem">${M.d.p}</p>${M.d.pre?`<pre tabindex="0">${esc(M.d.pre)}</pre>`:''}<div class="ft">${CAP.downloads?btn('dl','Save '+esc(M.d.name)+ic('r'),'','big k'):'<p style="color:var(--g)">Saving files is not available in this view.</p>'}</div>`]};

/* ---------- smart notes ---------- */
const CAP={};
const ACTN=/((?:we(?: also)? (?:need|have) to|don['’]t forget to|remember to|I['’]ll|please)\s+)((?:(?!\band (?:perhaps|we)\b)[^.,;:?!])+)/gi;
const START=/^(assign|contact|update|send|prepare|call|write|book|check|organi[sz]e|create|ask|print|order|plan|draft)\b[^.,;:?!]*/i;
function line(l,i){
 if(l.r=='ai')return`<div class="ai" style="margin-bottom:.6rem">${esc(l.t)}${(l.tasks||[]).map((t,k)=>`<br>${t.ok?`<span class="pm ok">✓ ${esc(t.name)} added</span>`:`<button class="pm" ${at('sug',i+'|'+k)}>+ ${esc(t.name)}</button>`}`).join('')}</div>`;
 const mk=(t)=>(l.ok||[]).includes(t)?`<span class="pm ok">✓ ${esc(t)}</span>`:`<button class="pm" ${at('phrase',i+'|'+t)}>${esc(t)}</button>`;
 let h='',p=0,m;const t=l.t;
 const s=t.match(START);if(s){h=mk(s[0].trim());p=s[0].length}
 ACTN.lastIndex=p;while(m=ACTN.exec(t)){const a=m.index+m[1].length;h+=esc(t.slice(p,a))+mk(m[2].trim());p=a+m[2].length}
 return`<p>${h+esc(t.slice(p))}</p>`}
const curNote=()=>{let n=S.notes.find(n=>n.id==M.d.n);if(!n){n={id:nid(),title:'New note',date:TODAY,lines:[]};S.notes.unshift(n);M.d.n=n.id}return n};
async function say(t){const n=curNote();if(!n.lines.length&&n.title=='New note')n.title=t.split(/\s+/).slice(0,4).join(' ').slice(0,32);n.lines.push({r:'me',t});save();pop();bottom();
 if(!CAP.sample){const k=$$('.pm:not(.ok)').length;if(k){n.lines.push({r:'ai',t:k>1?'I found '+k+' things to do in this note. Press the underlined words to turn them into tasks.':'I found one thing to do in this note. Press the underlined words to turn it into a task.'});save();setTimeout(()=>{if(M?.t=='notes'){pop();bottom()}},500)}return}M.wait=1;pop();bottom();
 try{const a=await CAP.sample.json(`You are the assistant inside Museon, a museum management app. Today is ${TODAY}. The user is Ester, the museum manager. Reply in the user's language.
Projects: ${JSON.stringify(up().map(p=>({id:p.id,name:p.name,date:p.date})))}
Tasks: ${JSON.stringify(S.tasks.filter(t=>t.status!='done').map(t=>[t.name,t.proj,t.due,t.prio,t.status,P(t.owner)?.name]))}
Activities: ${JSON.stringify(S.events.map(e=>[e.title,e.date,e.start]))}
Conversation so far: ${JSON.stringify(n.lines.slice(-8).map(l=>[l.r,l.t]))}
Answer the last message in at most three short sentences. If it contains something to do, propose up to three tasks. You cannot change anything yourself: the user adds a task by pressing it.
Return only JSON: {"reply":string,"tasks":[{"name":string,"project":one of the project ids,"due":"YYYY-MM-DD","priority":"HIGH"|"MEDIUM"|"LOW"}]}`,{cache:false});
  if(S.notes.includes(n)&&a&&typeof a.reply=='string')n.lines.push({r:'ai',t:a.reply,tasks:(Array.isArray(a.tasks)?a.tasks:[]).slice(0,3).filter(t=>t&&typeof t.name=='string').map(t=>({name:t.name.slice(0,120),proj:J(t.project)?t.project:up()[0]?.id,due:/^\d{4}-\d\d-\d\d$/.test(t.due)&&!isNaN(D(t.due))?t.due:TODAY,prio:PR.includes(t.priority)?t.priority:'MEDIUM'}))});
 }catch(e){if(e?.code=='not_granted')CAP.sample=null;toast(e?.code=='rate_limited'?'Claude is busy. Your note is saved, try again in a minute.':'No answer this time. Your note is saved.')}
 save();if(M?.t=='notes'){M.wait=0;pop();bottom()}}
function play(){if(M.play){clearTimeout(M.play);M.play=0;return pop()}M.d.n='';const n=curNote();n.title='Morning meeting';const L=TALK.split('\n');let i=0,c=0;const me=M;
 const step=()=>{if(M!==me||!me.play)return;c+=3;me.part=L[i].slice(0,c);if(c>=L[i].length){n.lines.push({r:'me',t:L[i]});me.part='';i++;c=0;save();if(i>=L.length)me.play=0;pop();bottom()}else{const b=$('#th');let p=$('.lv',b);if(!p){p=document.createElement('p');p.className='lv';b.append(p)}p.textContent=me.part;bottom()}if(me.play)me.play=setTimeout(step,c?24:260)};
 me.play=setTimeout(step,200);pop()}
const bottom=()=>{const b=$('#th');if(b)b.scrollTop=1e6};

/* ---------- drawing ---------- */
function draw(el,h){const a=document.activeElement,inn=el.contains(a),k=inn&&(a.dataset.q?`[data-q="${a.dataset.q}"]`:a.dataset.f?`[data-f="${a.dataset.f}"]`:a.dataset.a?`[data-a="${a.dataset.a}"][data-i="${CSS.escape(a.dataset.i||'')}"]`:''),pos=inn&&a.type!='time'&&a.type!='email'?a.selectionStart:null,sc=$$('.sc',el).map(x=>x.scrollTop);
 el.innerHTML=h;$$('.sc',el).forEach((x,i)=>x.scrollTop=sc[i]||0);
 if(k){const f=$(k,el);if(f){f.focus({preventScroll:true});if(pos!=null)try{f.setSelectionRange(pos,pos)}catch(e){}}}}
let last='';
function view(){const h=(location.hash||'#dashboard').slice(1),m=h.match(/^(project|item)-(.+)$/),pg=m?m[1]:V[h]?h:'dashboard',i={dashboard:0,calendar:1,projects:2,project:2,collection:3,item:3,contacts:4}[pg];
 $('#nv').style.setProperty('--n',i);$$('#nv a').forEach((a,j)=>{a.classList.toggle('on',i==j);i==j?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 const fresh=last!=h+U.mode;draw($('#v'),V[pg](m?.[2]));
 if(fresh){if(last.replace(/(month|week|day)$/,'')!=h)scrollTo(0,0);const w=$('#wk');if(w)w.scrollTop=8*w.firstElementChild.children[25]?.offsetHeight||0;const on=$('#nv a.on');if(on&&innerWidth<=700)$('#nv').scrollLeft=on.offsetLeft-60}last=h+U.mode}
let from;
function pop(){const m=$('#mo');if(!M){m.innerHTML='';m.className='';document.body.style.overflow='';return}
 const was=m.dataset.t==M.t&&m.innerHTML;m.className=was?'still':'';m.dataset.t=M.t;const[c,h]=PO[M.t]();
 draw(m,`<div class="po ${c}" role="dialog" aria-modal="true" aria-label="${M.t}">${h}${rnd('close','x','Close')}</div>`);document.body.style.overflow='hidden';
 if(!was){const f=$('input:not([type=time])',m);(f&&innerWidth>700?f:$('.po>.o',m)).focus({preventScroll:true})}}
function open(t,d,x={}){if(!M)from=document.activeElement?.dataset?.a?[document.activeElement.dataset.a,document.activeElement.dataset.i]:null;if(M?.play)clearTimeout(M.play);M={t,d,...x};if(M.df)M.ym=d[M.df].slice(0,7);pop()}
function shut(){if(M?.play)clearTimeout(M.play);if(M?.rec)CAP.dictation?.stop?.();M=null;pop();view();if(from)$(`[data-a="${from[0]}"][data-i="${CSS.escape(from[1]||'')}"]`)?.focus({preventScroll:true})}
const all=()=>{save();view();if(M)pop()};
/* menu */
let mcb;function menu(b,o,cb){unmenu();const e=document.createElement('div');e.id='mn';e.setAttribute('role','menu');e.innerHTML=o.map((x,i)=>`<button role="menuitem" data-m="${i}" class="${x.on?'on':''}">${x.h||esc(x.l??x)}</button>`).join('')||'<button disabled>Nothing to choose</button>';document.body.append(e);const r=b.getBoundingClientRect();e.style.left=Math.max(8,Math.min(r.left,innerWidth-e.offsetWidth-8))+'px';e.style.top=(r.bottom+4+e.offsetHeight>innerHeight?Math.max(8,r.top-e.offsetHeight-4):r.bottom+4)+'px';mcb=i=>{unmenu();b.isConnected&&b.focus();cb(o[i].v??o[i].l??o[i])};$('button',e)?.focus({preventScroll:true})}
const unmenu=()=>$('#mn')?.remove();
const who=(x,h)=>x.map(p=>({v:p.id,h:`<span style="--z:1.8rem">${av(p.id)}</span>${esc(p.name)}${h?.includes(p.id)?'&ensp;'+ic('ok'):''}`}));
const stm=(b,cb)=>menu(b,ST.map(s=>({v:s,h:ic(SI[s])+s})),cb);

/* ---------- files ---------- */
async function dl(name,data){try{await CAP.downloads.save({filename:name,data});toast('File saved')}catch(e){toast(e?.code=='declined'?'File not saved':'The file could not be saved here')}}
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'object';
const REC=x=>[['Reference code','#'+x.code],['Title',x.title],['Dating',x.dating],['Level of description',x.level],['Dimensions',x.dim],['Name of creator',x.creator],['Donation',x.donation],['Repository',x.repo],['Room',x.room],['Scope and content',x.scope],['Usage',x.usage],['Notes',x.notes]];
const xml=x=>'<?xml version="1.0" encoding="UTF-8"?>\n<object>\n'+REC(x).map(([k,v])=>{const t=k.toLowerCase().replace(/ /g,'_');return`  <${t}>${esc(v||'')}</${t}>`}).join('\n')+'\n</object>\n';
function pdf(x){const L=[];REC(x).forEach(([k,v])=>{L.push(['F2',k]);let l='';String(v||'-').split(/\s+/).forEach(w=>{if((l+' '+w).length>84){L.push(['F1',l]);l=w}else l=l?l+' '+w:w});L.push(['F1',l],['F1',''])});
 const q=s=>s.replace(/[–—]/g,'-').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[^\x20-\xff]/g,'?').replace(/[\\()]/g,'\\$&');
 const pages=[];for(let i=0;i<L.length;i+=42)pages.push(L.slice(i,i+42));
 const o=['<</Type/Catalog/Pages 2 0 R>>',`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_,i)=>5+i*2+' 0 R').join(' ')}]>>`,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>','<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>'];
 pages.forEach((p,i)=>{const s=`BT /F2 22 Tf 56 780 Td (${q(x.title)}) Tj 0 -36 Td 16 TL ${p.map(([f,t])=>`/${f} 11 Tf (${q(t)}) Tj T*`).join('\n')} ET`;o.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${6+i*2} 0 R>>`,`<</Length ${s.length}>>stream\n${s}\nendstream`)});
 let d='%PDF-1.4\n';const off=o.map((b,i)=>{const n=d.length;d+=`${i+1} 0 obj${b}endobj\n`;return n}),xr=d.length;d+=`xref\n0 ${o.length+1}\n0000000000 65535 f \n${off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size ${o.length+1}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
 return Uint8Array.from(d,c=>c.charCodeAt(0))}
function ics(){const z=s=>s.replace(/-/g,''),t=s=>String(s).replace(/[\;,]/g,'\\$&').replace(/\n/g,'\\n');return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Museon//Prototype//EN',...S.events.filter(e=>!S.hide.includes(e.cal)).flatMap(e=>['BEGIN:VEVENT',`UID:${e.id}@museon`,'DTSTAMP:20240402T080000Z',...(e.start?[`DTSTART:${z(e.date)}T${e.start.replace(':','')}00`,`DTEND:${z(e.date)}T${e.end.replace(':','')}00`]:[`DTSTART;VALUE=DATE:${z(e.date)}`]),`SUMMARY:${t(e.title)}`,`DESCRIPTION:${t(e.desc||J(e.cal)?.name||P(e.cal)?.name||'')}`,'END:VEVENT']),'END:VCALENDAR'].join('\r\n')}
const csv=()=>[REC({}).map(r=>r[0]),...S.items.map(i=>REC(i).map(r=>r[1]||''))].map(r=>r.map(c=>`"${String(/^[=+@-]/.test(c)?"'"+c:c).replace(/"/g,'""')}"`).join(',')).join('\n');

/* ---------- actions ---------- */
const newTask=(x={})=>open('task',{name:'',proj:up()[0]?.id,due:TODAY,prio:'MEDIUM',status:'pending',owner:'ester',desc:'',...x},{df:'due'});
const bad=(f,t)=>{M.err=f;pop();$(`[data-f="${f}"]`)?.focus();toast(t)};
const go=h=>{if(M){M=null;pop()}nav(h)};
const nav=h=>{EMB?location.replace('#'+h):location.hash=h};
const SAVE={
task(d){if(!d.name.trim())return bad('name','Give the task a name');if(!J(d.proj))return toast('Choose a project first');const o=M.done;d.id?Object.assign(T(d.id),d):S.tasks.push({...d,id:nid()});o?.();return d.id?'Task saved':'Task added'},
project(d){if(!d.name.trim())return bad('name','Give the project a name');if(d.id)Object.assign(J(d.id),d);else{const c=['#1600ff','#d63f00','#8a24c8','#0f7288','#a3156d','#4f6b00'];S.projects.push({...d,id:nid(),color:c[S.projects.filter(p=>!p.done).length%6],files:[],items:[]})}return d.id?'Project saved':'Project added'},
event(d){if(!d.title.trim())return bad('title','Give the activity a name');if(d.start&&!(d.end>d.start))return bad('start','The end must be after the start');d.id?Object.assign(E(d.id),d):S.events.push({...d,id:nid()});S.hide=S.hide.filter(h=>h!=d.cal);return d.id?'Activity saved':'Activity added'},
staff(d){if(!d.name.trim())return bad('name','Insert a name');if(d.email&&!/^\S+@\S+$/.test(d.email))return bad('email','Check the email address');d.id?Object.assign(P(d.id),d):S.people.push({...d,id:nid()});return d.id?'Contact saved':'Contact added'},
heritage(d){d.id?Object.assign(I(d.id),d):S.items.push({...d,id:nid()});return d.id?'Record saved':'Object added to '+d.room},
pick(d){J(d.p).items.push(...d.sel);return d.sel.length+(d.sel.length>1?' objects':' object')+' on display'}};
const chatWith=w=>{let c=S.chats.find(c=>c.who==w);if(!c)S.chats.unshift(c={who:w,un:0,msgs:[]});c.un=0;return c};
const RE=['Thank you, I will take care of it.','Perfect, see you later.','Got it. I will let you know by this afternoon.','Yes, confirmed.'];
const A={
go:i=>go(i),back:i=>go(i),close:shut,goback(){const b=M.back;b?(M=b,pop()):shut()},
sort(k){U.k==k?U.up*=-1:(U.k=k,U.up=1);view()},csort(k){U.ck==k?U.cup*=-1:(U.ck=k,U.cup=1);view()},
q(k){U.q[k]!=null?delete U.q[k]:U.q[k]='';M?pop():view();$(`[data-q="${k}"]`)?.focus()},
flt(s){U.flt=U.flt==s?'':s;view()},
task(i){if(!i||i[0]=='+')return newTask(i[1]?{proj:i.slice(1)}:{});open('task',{...T(i)},{df:'due'})},
status:(i,b)=>stm(b,v=>{T(i).status=v;all()}),owner:(i,b)=>menu(b,who(S.people),v=>{T(i).owner=v;all()}),
dst:(i,b)=>stm(b,v=>{M.d.status=v;pop()}),dpr:(i,b)=>menu(b,PR,v=>{M.d.prio=v;pop()}),dpr2:(i,b)=>A.dpr(i,b),down:(i,b)=>menu(b,who(S.people),v=>{M.d.owner=v;pop()}),
proj(i,b){const ev=M.t=='event';menu(b,[...up().map(p=>({v:p.id,h:`<i style="width:.65rem;height:.65rem;border-radius:50%;background:${p.color}"></i>${esc(p.name)}`})),...(ev?who(['ester','mark','sarah'].map(P).filter(Boolean)):[])],v=>{M.d[ev?'cal':'proj']=v;pop()})},
type:(i,b)=>menu(b,['event','exhibition'],v=>{M.d.type=v;pop()}),access:(i,b)=>menu(b,['viewer','editor','administrator'],v=>{M.d.access=v;pop()}),
droom:(i,b)=>menu(b,ROOMS,v=>{M.d.room=v;pop()}),kind:(i,b)=>menu(b,['permanent item','temporary item'],v=>{M.d.kind=v;pop()}),
pd(d){M.d[M.df]=d;M.ym=d.slice(0,7);pop()},pm(n){M.ym=mv(M.ym,+n);pop()},
crew:(i,b)=>menu(b,who(S.people.filter(p=>!M.d.team.includes(p.id))),v=>{M.d.team=[...M.d.team,v];pop()}),crewx(i){M.d.team=M.d.team.filter(x=>x!=i);pop()},
allday(){M.d.start?(M.d.start=M.d.end=''):(M.d.start='08:00',M.d.end='09:00');pop()},
save(){const r=SAVE[M.t](M.d);if(r){const b=M.back;M=b||null;save();view();pop();if(!b&&from)$(`[data-a="${from[0]}"][data-i="${CSS.escape(from[1]||'')}"]`)?.focus({preventScroll:true});toast(r)}},
project(i){const p=J(i);open('project',p?{...p,team:[...p.team]}:{name:'',type:'event',prio:'MEDIUM',date:'2024-05-01',team:['ester'],desc:''},{df:'date'})},
pdone(i){const p=J(i);p.done=!p.done;all();toast(p.done?'Moved to Completed':'Moved to Upcoming')},
event(i){const e=E(i);open('event',e?{...e,team:[...e.team]}:{title:'',cal:'ester',date:U.day,start:'08:00',end:'09:00',team:[],desc:'',...(typeof i=='object'?i:{})},{df:'date'})},
cell(i){const[d,h]=i.split(' ');A.event(h?{date:d,start:h,end:h=='23:00'?'23:59':String(+h.slice(0,2)+1).padStart(2,'0')+':00'}:{date:d})},
day(d){U.day=d;U.mini=d.slice(0,7);U.mode='day';location.hash=='#calendar'?view():go('calendar')},
mini(n){U.mini=mv(U.mini,+n);if(location.hash=='#calendar'&&U.mode=='month')U.day=U.mini+'-01';view()},
step(n){n=+n;U.day=U.mode=='month'?mv(U.day.slice(0,7),n)+'-01':add(U.day,n*(U.mode=='week'?7:1));U.mini=U.day.slice(0,7);view()},
mode:(i,b)=>menu(b,['day','week','month'].map(m=>({l:m,on:m==U.mode})),v=>{U.mode=v;view()}),
vis(i){const ids=['ester','mark','sarah',...up().map(p=>p.id)];S.hide=i=='*'?(S.hide.length?[]:ids):S.hide.includes(i)?S.hide.filter(x=>x!=i):[...S.hide,i];all()},
room(r){U.rooms=r=='*'?[]:U.rooms.includes(r)?U.rooms.filter(x=>x!=r):[...U.rooms,r];view()},
heritage(i){const x=I(i),n=Math.max(0,...S.items.map(i=>+i.code||0))+1;open('heritage',x?{...x}:{code:String(n).padStart(6,'0'),title:'',dating:'',level:'',dim:'',creator:'',donation:'',repo:'Museo della Seta Como',scope:'',usage:'',notes:'',room:'Temporary exhibition',kind:'permanent item',img:''},{step:1})},
hstep(n){n=+n;if(n>0&&M.step==1){M.d.code=M.d.code.replace(/^#/,'').trim();if(!M.d.title.trim())return bad('title','Give the object a title');if(!M.d.code)return bad('code','Insert a reference code');if(S.items.some(i=>i.code==M.d.code&&i.id!=M.d.id))return bad('code','This code is already used');if(!M.d.img)return toast('Add an image first')}M.err='';M.step+=n;pop()},
sib(n){const i=S.items.findIndex(x=>'#item-'+x.id==location.hash);go('item-'+S.items[(i+ +n+S.items.length)%S.items.length].id)},
pick(i){U.q.pk=undefined;open('pick',{p:i,sel:[],cur:S.items.find(x=>!J(i).items.includes(x.id))?.id},{flt:'show all'})},pflt(k){M.flt=k;pop()},psel(i){const s=M.d.sel;M.d.cur=i;M.d.sel=s.includes(i)?s.filter(x=>x!=i):[...s,i];pop()},
unpick(i){const[p,x]=i.split('|');J(p).items=J(p).items.filter(y=>y!=x);all();toast('Removed from the exhibition')},
team:(i,b)=>menu(b,who(S.people,J(i).team),v=>{const p=J(i);p.team=p.team.includes(v)?p.team.filter(x=>x!=v):[...p.team,v];all()}),members:i=>open('members',{p:i}),
addfile:i=>file('',f=>{J(i).files.push(f.name);all();toast('File name added. The file itself is not stored in this prototype.')}),
file(){toast('This is a placeholder from the design, with no document behind it')},rmfile(i){const[p,n]=i.split('|');J(p).files.splice(+n,1);all()},
photo(){file('image/*',async f=>{if(f.size>1048576)return toast('The image is over 1 MB');try{const b=await createImageBitmap(f),k=Math.min(1,720/Math.min(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);M.d.img=c.toDataURL('image/jpeg',.8);M.d.file=f.name;M.d.size=(f.size/1024).toFixed(1)+' Kib';M.d.up=fd(TODAY)+', 2024';pop()}catch(e){toast('This image could not be read')}})},
staff(i){const p=P(i);open('staff',p?{...p}:{name:'',role:'',phone:'',email:'',group:i.slice(1)||'staff',access:'viewer',img:''})},cdel(k){U.del=U.del==k?'':k;view()},
chat(w){chatWith(w);save();if(M?.t=='chat'){M.d={who:w,txt:''};M.wait=0;pop()}else open('chat',{who:w,txt:''});view();bottom()},
newchat:(i,b)=>menu(b,who(S.people.filter(p=>p.id!='ester')),v=>A.chat(v)),
mail(c){M?.t=='mail'?(M.d={c},pop()):open('mail',{c})},read(i){S.mails.find(m=>m.id==i).un=false;M.d.cur=i;all()},unread(i){S.mails.find(m=>m.id==i).un=true;M.d.cur='';all()},
m2t(i){const m=S.mails.find(m=>m.id==i),b=M;newTask({name:'Reply to '+m.f+': '+m.s});M.back=b;},
notes(){open('notes',{n:'',txt:''})},note(i){if(M.play)clearTimeout(M.play);M={t:'notes',d:{n:i,txt:''}};pop()},newnote(){if(M.play)clearTimeout(M.play);M={t:'notes',d:{n:'',txt:''}};pop()},play:()=>play(),
phrase(v){const k=v.indexOf('|'),i=+v.slice(0,k),t=v.slice(k+1),n=curNote(),b=M;if(M.play){clearTimeout(M.play);M.play=0;M.part=''}newTask({name:t[0].toUpperCase()+t.slice(1)});M.back=b;M.done=()=>{const l=n.lines[i];l.ok=[...(l.ok||[]),t]}},
sug(v){const[i,k]=v.split('|'),t=curNote().lines[i].tasks[k],b=M;newTask({name:t.name,proj:t.proj,due:t.due,prio:t.prio});M.back=b;M.done=()=>{t.ok=1}},
mic(){const d=CAP.dictation;if(M.rec){d.stop();return}const me=M;d.start().then(()=>{me.rec=1;if(M===me)pop()}).catch(e=>{if(e?.code=='not_granted')CAP.dictation=null;toast('Dictation did not start. You can keep typing.');if(M===me)pop()})},
del(v){const[k,i]=v.split('|'),n=k=='project'?S.tasks.filter(t=>t.proj==i).length:0;open('confirm',{k,i,w:k=='contact'?'this contact':k=='heritage'?'this heritage':k=='note'?'this note':'the '+k,x:n?` and its ${n} task${n>1?"s":""}`:''},{back:M})},
yes(){const{k,i}=M.d,b=M.back,f=x=>x.id!=i;
 if(k=='task')S.tasks=S.tasks.filter(f);if(k=='activity')S.events=S.events.filter(f);if(k=='note')S.notes=S.notes.filter(f);
 if(k=='project'){S.projects=S.projects.filter(f);S.tasks=S.tasks.filter(t=>t.proj!=i);S.events=S.events.filter(e=>e.cal!=i);S.hide=S.hide.filter(h=>h!=i)}
 if(k=='contact'){S.people=S.people.filter(f);S.chats=S.chats.filter(c=>c.who!=i);S.events=S.events.filter(e=>e.cal!=i);S.tasks.forEach(t=>{if(t.owner==i)t.owner=''});[...S.projects,...S.events].forEach(p=>p.team=p.team.filter(x=>x!=i));S.hide=S.hide.filter(h=>h!=i)}
 if(k=='heritage'){S.items=S.items.filter(f);S.projects.forEach(p=>p.items=p.items.filter(x=>x!=i));U.rooms=U.rooms.filter(r=>S.items.some(x=>x.room==r))}
 if(k=='reset'){S=SEED();U.flt='';U.q={};U.rooms=[]}
 M=k=='note'?{t:'notes',d:{n:'',txt:''}}:b?.back||null;save();
 if(k=='project'&&location.hash=='#project-'+i)nav('projects');else if(k=='heritage'&&location.hash=='#item-'+i)nav('collection');else view();pop();toast(k=='reset'?'Starting content is back':'Deleted')},
me:(i,b)=>menu(b,[{v:'c',l:'My calendar'},{v:'r',l:'Reset to the starting content'}],v=>v=='c'?go('calendar'):open('confirm',{k:'reset',w:'all your changes'})),
xml(i){const x=I(i);open('out',{h:'Export XML',p:'The record as XML.'+(window.claude?' It is saved with a .txt ending, because this page cannot save .xml files: rename it after saving.':''),pre:xml(x),name:slug(x.title)+(window.claude?'.xml.txt':'.xml'),data:()=>xml(x)})},
pdf(i){const x=I(i);open('out',{h:'Export PDF',p:'A text PDF with all the fields of this record.',pre:REC(x).map(([k,v])=>k+': '+(v||'–')).join('\n'),name:slug(x.title)+'.pdf',data:()=>pdf(x)})},
gcal(){open('out',{h:'Sync with Google Calendar',p:'This prototype is not connected to Google. You can save the visible activities as a calendar file and import it in Google Calendar.',name:'museon-activities.ics',data:ics})},
sinapsi(){open('out',{h:'Sync with Sinapsi',p:'This prototype is not connected to Sinapsi. You can save the whole collection as a table instead.',name:'museon-collection.csv',data:csv})},
dl(){dl(M.d.name,M.d.data())}};
function file(acc,cb){const f=$('#fi');f.accept=acc;f.value='';f.onchange=()=>f.files[0]&&cb(f.files[0]);f.click()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{const l=EMB&&e.target.closest('a[href^="#"]');if(l){e.preventDefault();nav(l.getAttribute('href').slice(1))}const m=e.target.closest('[data-m]');if(m)return mcb(+m.dataset.m);const had=$('#mn');if(had&&!e.target.closest('#mn')){unmenu();if(!e.target.closest('[data-a]'))return}
 const b=e.target.closest('[data-a]');if(b&&!b.disabled)return A[b.dataset.a](b.dataset.i,b);if(e.target.id=='mo'&&M&&!['task','project','event','staff','heritage'].includes(M.t))shut()});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.f&&M){M.d[t.dataset.f]=t.value;if(M.err==t.dataset.f){M.err='';t.classList.remove('er')}}if(t.dataset.q){U.q[t.dataset.q]=t.value;M?pop():view()}});
document.addEventListener('submit',e=>{e.preventDefault();const t=(M?.d.txt||'').trim();if(!t||M.wait)return;M.d.txt='';if(e.target.dataset.s=='note')return void say(t);
 const me=M,w=M.d.who,c=chatWith(w);c.msgs.push({f:'me',t,d:TODAY});me.wait=1;all();bottom();setTimeout(()=>{if(!S.chats.includes(c))return;c.msgs.push({f:'them',t:RE[c.msgs.length%RE.length],d:TODAY});const here=M===me&&M.d.who==w;if(here)me.wait=0;else c.un++;save();if(here){pop();bottom()}if(!M||here)view()},1500)});
document.addEventListener('keydown',e=>{const mn=$('#mn');if(mn){const l=$$('button',mn),i=l.indexOf(document.activeElement);if(e.key=='Escape'||e.key=='Tab'){e.preventDefault();unmenu()}if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();l[(i+(e.key=='ArrowDown'?1:-1)+l.length)%l.length].focus()}return}
 if(!M)return;if(e.key=='Escape')return M.back?A.goback():shut();if(e.key=='Enter'&&e.target.matches('#mo input[data-f]')&&!e.target.form){e.preventDefault();M.t=='heritage'&&M.step<3?A.hstep(1):SAVE[M.t]&&A.save()}
 if(e.key=='Tab'){const l=$$('#mo button:not(:disabled),#mo input,#mo textarea'),a=document.activeElement;if(e.shiftKey&&a==l[0]){e.preventDefault();l.at(-1).focus()}else if(!e.shiftKey&&a==l.at(-1)){e.preventDefault();l[0].focus()}}});
/* drag a task or an activity to another day or hour */
let drag;document.addEventListener('dragstart',e=>{const g=e.target.closest?.('[data-g]');if(g){drag=g.dataset.g;e.dataTransfer.setData('text/plain',drag);e.dataTransfer.effectAllowed='move'}});
document.addEventListener('dragover',e=>{const c=drag&&e.target.closest?.('[data-d]');$$('.ov').forEach(x=>x!=c&&x.classList.remove('ov'));if(c){e.preventDefault();c.classList.add('ov')}});
document.addEventListener('drop',e=>{const c=drag&&e.target.closest?.('[data-d]');if(!c)return;e.preventDefault();const t=T(drag),x=E(drag),h=c.dataset.h;if(t)t.due=c.dataset.d;if(x){x.date=c.dataset.d;if(h&&x.start){const m=s=>+s.slice(0,2)*60+ +s.slice(3),f=n=>String(n/60|0).padStart(2,'0')+':'+String(n%60).padStart(2,'0'),l=m(x.end)-m(x.start);x.start=h;x.end=f(Math.min(1439,m(h)+l))}else if(h){x.start=h;x.end=h=='23:00'?'23:59':String(+h.slice(0,2)+1).padStart(2,'0')+':00'}}drag='';all();toast('Moved to '+fd(c.dataset.d))});
document.addEventListener('dragend',()=>{drag='';$$('.ov').forEach(x=>x.classList.remove('ov'))});
addEventListener('hashchange',()=>{unmenu();if(M){if(M.play)clearTimeout(M.play);M=null;pop()}U.del='';view()});addEventListener('resize',unmenu);
view();
/* outside Claude the page saves files the ordinary way */
if(!window.claude)CAP.downloads={async save({filename,data}){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data]));a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)}};
/* the portfolio page around an embedded copy can open a screen: "calendar", or "dashboard+talk" for the sample meeting */
if(EMB)addEventListener('message',e=>{if(e.source!==parent||e.origin!==location.origin||typeof e.data?.museon!='string')return;unmenu();if(M)shut();const[h,x]=e.data.museon.split('+');U.mode='month';if(location.hash=='#'+h)view();else nav(h);if(x=='talk')setTimeout(()=>{A.notes();play()},150)});
/* extras the page gets only when it runs inside Claude */
if(window.claude?.use)for(const n of['sample','downloads','dictation'])window.claude.use(n).then(x=>{if(!x)return;CAP[n]=x;
 if(n=='dictation'){x.onPartial(({text})=>{if(M?.t=='notes'&&M.rec){const f=$('[data-f=txt]');if(f)f.value=(M.d.txt?M.d.txt+' ':'')+text}});x.onFinal(({text})=>{if(M?.t=='notes'){M.d.txt=(M.d.txt?M.d.txt+' ':'')+text.trim();const f=$('[data-f=txt]');if(f)f.value=M.d.txt}});x.onState(({state})=>{if(state=='idle'&&M?.rec){M.rec=0;pop()}})}
 if(M?.t=='notes'||M?.t=='out')pop()}).catch(()=>{});
