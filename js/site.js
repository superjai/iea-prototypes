(function(){
  const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
  const phone=matchMedia('(max-width:700px)'),small=matchMedia('(max-width:1040px)');
  /* menus */
  const drops=$$('.menu button.top'),nav=$('.nav'),burger=$('.burger'),sb=$('.searchbtn'),sp=$('.searchbar');
  const set=(b,o)=>{b.setAttribute('aria-expanded',o);document.getElementById(b.getAttribute('aria-controls')).hidden=!o;};
  const closeDrops=x=>drops.forEach(b=>b!==x&&set(b,false));
  const drawer=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');if(o&&small.matches)set(drops[0],true);};
  drops.forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';closeDrops(b);set(b,o);if(o&&!small.matches)set(sb,false);}));
  if(burger)burger.addEventListener('click',()=>{const o=!nav.classList.contains('open');closeDrops();set(sb,false);drawer(o);});
  if(sb)sb.addEventListener('click',()=>{const o=sp.hidden;closeDrops();drawer(false);set(sb,o);if(o)$('input',sp).focus();});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!nav)return;const b=drops.find(x=>x.getAttribute('aria-expanded')==='true');if(!sp.hidden){set(sb,false);sb.focus();}else if(nav.classList.contains('open')){closeDrops();drawer(false);burger.focus();}else if(b){set(b,false);b.focus();}});
  document.addEventListener('click',e=>{if(nav&&!e.target.closest('.site')){closeDrops();drawer(false);}});
  if(nav)small.addEventListener('change',()=>{closeDrops();drawer(false);});
  /* accordions: open on desktop, closed on phones */
  const acc=()=>$$('.acc,.foot details').forEach(d=>{d.open=!phone.matches||d.hasAttribute('data-open');});acc();phone.addEventListener('change',acc);
  /* chip filters */
  $$('[data-filter]').forEach(f=>{const list=document.getElementById(f.dataset.filter),max=+list.dataset.max||99,say=$('.sr',f);
    const go=v=>{let n=0;$$('[data-tags]',list).forEach(c=>{const m=v==='all'||c.dataset.tags.split(' ').includes(v);c.hidden=!(m&&n<max);if(m&&n<max)n++;});$$('.chip',f).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));return n;};
    f.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){const n=go(b.dataset.v);if(say)say.textContent=n+(n===1?' item shown':' items shown');}});go('all');});
  /* tabs */
  $$('[role=tablist]').forEach(l=>{const t=$$('[role=tab]',l);const pick=(b,f)=>{t.forEach(x=>{const o=x===b;x.setAttribute('aria-selected',o);x.tabIndex=o?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!o;});if(f){b.focus();}l.scrollTo({left:b.offsetLeft-l.offsetLeft-40});};
    t.forEach((b,i)=>{b.addEventListener('click',()=>pick(b));b.addEventListener('keydown',e=>{const k={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:t.length-1}[e.key];if(k!=null){e.preventDefault();pick(t[(k+t.length)%t.length],1);}});});
    const hash=()=>{const b=t.find(x=>'#'+x.getAttribute('aria-controls')===location.hash);if(b){pick(b);l.scrollIntoView({block:'start'});}};addEventListener('hashchange',hash);hash();
    $$('a[data-tab]').forEach(a=>a.addEventListener('click',e=>{const b=document.getElementById(a.dataset.tab);if(b&&t.includes(b)){e.preventDefault();pick(b);l.scrollIntoView({block:'start'});b.focus({preventScroll:true});}}));});
  /* map and region list highlight each other */
  $$('[data-region]').forEach(a=>['pointerenter','pointerleave','focusin','focusout'].forEach(ev=>a.addEventListener(ev,()=>{const on=ev==='pointerenter'||ev==='focusin';$$('[data-region="'+a.dataset.region+'"]').forEach(x=>x.classList.toggle('on',on));})));
  /* region switcher */
  const sw=$('#switch');if(sw)sw.addEventListener('change',()=>{const u=sw.value;if(u&&u!=='#'){if(u.startsWith('http')){window.open(u,'_blank','noopener');sw.value='#';}else location.href=u;}});
  /* current section in the sticky region menu */
  const st=$('.sticky');if(st){const ls=$$('a',st),se=ls.map(a=>$(a.getAttribute('href')));let cur;const spy=()=>{let i=0;se.forEach((s,k)=>{if(s&&s.getBoundingClientRect().top<140)i=k;});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)i=ls.length-1;if(i===cur)return;cur=i;ls.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));const u=$('ul',st);u.scrollTo({left:ls[i].offsetLeft-u.offsetLeft-60});};addEventListener('scroll',spy,{passive:true});spy();}
  /* timed callouts hide themselves after their last day */
  $$('[data-until]').forEach(e=>{if(new Date()>new Date(e.dataset.until+'T23:59:59'))e.hidden=true;});
  /* phone preview on the index page */
  const fr=$('.phone iframe');if(fr)$$('[data-preview]').forEach(b=>b.addEventListener('click',()=>{fr.src=b.dataset.preview;$$('[data-preview]').forEach(x=>x.setAttribute('aria-pressed',x===b));}));
})();
