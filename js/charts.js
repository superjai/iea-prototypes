/* Small line charts for indicator figures. In WordPress these would be Graphic Data "Insert Figure" blocks. */
(function(){
  const NS='http://www.w3.org/2000/svg';
  const el=(n,a,p,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;if(p)p.appendChild(e);return e;};
  const h=(n,c,p,t)=>{const e=document.createElement(n);if(c)e.className=c;if(t!=null)e.textContent=t;if(p)p.appendChild(e);return e;};
  function ticks(lo,hi){const s=(hi-lo)/4,m=Math.pow(10,Math.floor(Math.log10(s))),r=s/m,st=(r<1.5?1:r<3?2:r<7?5:10)*m,o=[];for(let v=Math.floor(lo/st)*st;v<hi+st*.999;v+=st)o.push(+v.toFixed(10));return o;}
  const ICON={Above:'▲',Below:'▼',Near:'●',Rising:'↗',Falling:'↘',Steady:'→'};
  function draw(box){
    const d=window.IEA_DATA[box.dataset.chart];if(!d)return;
    const goal=box.dataset.goal||d.title,fmt=v=>(Math.abs(v)<Math.pow(10,-d.dp)/2?0:v).toLocaleString('en-US',{minimumFractionDigits:d.dp,maximumFractionDigits:d.dp});
    h('h3','goal',box,goal);h('p','sub',box,(goal===d.title?'':d.title+'. ')+d.sub);
    const rd=h('p','reading',box),lab=(k,t)=>{const s=h('span','',rd);const i=h('i','',s,ICON[k]);i.setAttribute('aria-hidden','true');s.appendChild(document.createTextNode(t));};
    lab(d.status,d.status==='Near'?'Near average':d.status+' average');lab(d.trend,d.trend+' over five years');
    const wrap=h('div','chart',box),tip=h('div','tip');tip.hidden=true;
    const pts=d.points.filter(p=>p[1]!=null);
    function render(){
      wrap.textContent='';
      const W=Math.max(250,Math.round(wrap.clientWidth||340)),H=W>520?230:190,big=Math.max(...pts.map(p=>Math.abs(p[1])))>=1000,L=big?52:40,R=12,T=22,B=26;
      const vals=pts.map(p=>p[1]).concat(d.mean),tk=ticks(Math.min(...vals,vals.every(v=>v>=0)&&!box.dataset.free?0:Infinity),Math.max(...vals)),lo=tk[0],hi=tk[tk.length-1];
      const y0=pts[0][0],y1=pts[pts.length-1][0],X=y=>L+(y-y0)/(y1-y0)*(W-L-R),Y=v=>H-B-(v-lo)/(hi-lo)*(H-T-B);
      const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,role:'img',tabindex:0,'aria-label':`${d.title}, ${y0} to ${y1}, in ${d.unit}. Latest value ${fmt(pts[pts.length-1][1])}. Average ${fmt(d.mean)}. Use the arrow keys to read each year.`},wrap);
      tk.forEach(t=>{el('line',{x1:L,x2:W-R,y1:Y(t),y2:Y(t),stroke:'#e3eaee'},svg);el('text',{x:L-7,y:Y(t)+4,'text-anchor':'end'},svg,t.toLocaleString('en-US',{maximumFractionDigits:2}));});
      el('text',{x:0,y:10},svg,d.unit);
      const step=(y1-y0)>30||W<300?10:5;for(let y=Math.ceil(y0/step)*step;y<=y1;y+=step)el('text',{x:X(y),y:H-7,'text-anchor':'middle'},svg,y);
      el('line',{x1:L,x2:W-R,y1:Y(d.mean),y2:Y(d.mean),stroke:'#4a5b68','stroke-width':1.5,'stroke-dasharray':'6 4'},svg);
      el('text',{x:W-R,y:10,'text-anchor':'end'},svg,((d.unit.length+24)*6.4<W?'Dashed: average ':'Avg ')+fmt(d.mean));
      let path='',pen=false;d.points.forEach(p=>{if(p[1]==null){pen=false;return;}path+=(pen?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1);pen=true;});
      el('path',{d:path,fill:'none',stroke:'var(--series-1)','stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'},svg);
      const last=pts[pts.length-1],part=d.partial.includes(last[0]);
      el('circle',{cx:X(last[0]),cy:Y(last[1]),r:4.5,fill:part?'#fff':'var(--series-1)',stroke:part?'var(--series-1)':'#fff','stroke-width':2},svg);
      const cur=el('g',{visibility:'hidden'},svg),cl=el('line',{y1:T,y2:H-B,stroke:'#4a5b68'},cur),cd=el('circle',{r:5,fill:'var(--series-1)',stroke:'#fff','stroke-width':2},cur);
      let i=pts.length-1;wrap.appendChild(tip);
      const show=k=>{i=Math.max(0,Math.min(pts.length-1,k));const p=pts[i],x=X(p[0]);cur.setAttribute('visibility','visible');cl.setAttribute('x1',x);cl.setAttribute('x2',x);cd.setAttribute('cx',x);cd.setAttribute('cy',Y(p[1]));
        tip.textContent='';h('b','',tip,fmt(p[1])+' '+(d.unit.length<16?d.unit:''));tip.appendChild(document.createTextNode(p[0]+(d.partial.includes(p[0])?' (year to date)':'')));tip.hidden=false;const s=wrap.clientWidth/W,tw=tip.offsetWidth;tip.style.left=Math.max(0,Math.min(wrap.clientWidth-tw,x*s+(x>W/2?-tw-10:10)))+'px';};
      const hide=()=>{cur.setAttribute('visibility','hidden');tip.hidden=true;};
      const move=e=>{const r=svg.getBoundingClientRect(),yr=y0+((e.clientX-r.left)/r.width*W-L)/(W-L-R)*(y1-y0);let b=0;pts.forEach((p,k)=>{if(Math.abs(p[0]-yr)<Math.abs(pts[b][0]-yr))b=k;});show(b);};
      svg.addEventListener('pointermove',move);svg.addEventListener('pointerdown',move);svg.addEventListener('pointerleave',hide);svg.addEventListener('blur',hide);svg.addEventListener('focus',()=>{if(svg.matches(':focus-visible'))show(i);});
      svg.addEventListener('keydown',e=>{const k={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:pts.length-1}[e.key];if(k!=null){e.preventDefault();show(k);}if(e.key==='Escape')hide();});
    }
    const det=h('details','',box);h('summary','disc',det,'Data and source');
    const src=h('p','src',det);src.appendChild(document.createTextNode((d.note?d.note+' ':'')+'Status compares '+d.recent[0]+'–'+d.recent[1]+' with '+d.ref[0]+'–'+d.ref[1]+'. Source: '));const a=h('a','',src,d.source);a.href=d.url;a.target='_blank';a.rel='noopener';
    const sc=h('div','',det);sc.tabIndex=0;const tb=h('table','',sc),tr=h('tr','',h('thead','',tb));['Year',d.unit].forEach(t=>{const c=h('th','',tr,t);c.scope='col';});const body=h('tbody','',tb);[...pts].reverse().forEach(p=>{const r=h('tr','',body);h('td','',r,p[0]);h('td','',r,fmt(p[1]));});
    let w=0;const fit=()=>{const n=wrap.clientWidth;if(n&&n!==w){w=n;render();}};fit();new ResizeObserver(fit).observe(wrap);
  }
  document.querySelectorAll('[data-chart]').forEach(draw);
})();
