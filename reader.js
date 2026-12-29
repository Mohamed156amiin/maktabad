'use strict';
/* Okuma ekranı */
const R={};
const TONES={white:['#ffffff','#111'],cream:['#fdf8ec','#2a261f'],night:['#212b40','#dfe5f0'],black:['#000000','#d5d5d5']};
const vw=()=>innerWidth,vh=()=>innerHeight;
async function openReader(id,p){const b=book(id);if(!b)return;if(!b.file){return paperRead(id)}
 if(R.on)closeReader();R.on=1;R.b=b;R.z=b.zoom||1;R.tx=0;R.ty=0;R.hosts={};R.sel=null;R.panel=0;
 const v=$('#rd');v.hidden=false;v.innerHTML=`<div class="rh"><button data-a="x" aria-label="Dib">${ic('back',26)}</button><b>${esc(b.title)}</b><button data-a="hl">${ic('hl')}</button><button data-a="bm">${ic('mark')}</button><button class="aa" data-a="aa">Aa</button></div><div class="desk"><div class="stage"></div><div class="load">${star(70,30,9)}</div></div><div class="ab" hidden></div><div class="pg"><button class="gobar"><span class="ub"><i></i></span><div><span class="p1"></span><b class="p2"></b></div></button></div><div class="nb2"><button class="nbh"><h3>${T('Qoraallada buuggan')} <span></span></h3></button><div class="nbb" hidden></div></div><div class="sheet" hidden></div>`;
 R.v=v;R.desk=$('.desk',v);R.st=$('.stage',v);skin();
 $('.rh',v).onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(a==='x')back();if(a==='aa')aaSheet();if(a==='bm')bmToggle();if(a==='hl')hlTap();};
 $('.gobar',v).onclick=goSheet;$('.nbh',v).onclick=()=>notesPanel($('.nbb',v).hidden);gest(R.desk,document);
 if(D.set.bright>=0)nat('bright',D.set.bright);nat('keep',true);
 const me=R.tok={};
 try{const e=new Eng(b,b.fmt,BASE+'b/'+b.file);await e.open();if(R.tok!==me){e.close();return}R.e=e;
  if(!e.units&&e.fmt!=='pdf'){await e.count(f=>{$('.load',v).innerHTML=star(70,f*100,9)});b.units=e.units;b.pages=e.n;save()}
  if(b.pages!==e.n){b.pages=e.n;save()}
  R.p=Math.min(e.n,Math.max(1,p||b.pos||Math.min(e.n,(b.read||0)+1)));if(R.tok!==me)return;
  $('.load',v).remove();dayStart(b);b.last=Date.now();if(b.st==='plan')b.st='now';save();
  if(vw()>=900&&vh()>=560)notesPanel(true);await layout()}
 catch(x){if(R.tok!==me)return;logErr('furid: '+x.message);closeReader();if(x.message!=='fure')toast(T('Buuggan lama furi karo. Faylku wuu xumaaday.'),4000)}}
function closeReader(){if(!R.on)return;tick();R.on=0;R.tok=null;const b=R.b;if(R.p){b.pos=R.p;b.zoom=R.z;save()}R.e?.close();R.e=null;R.p=0;R.io?.disconnect();$('#rd').hidden=true;$('#rd').innerHTML='';nat('keep',false);nat('bright',-1);bars();}
const view=()=>(D.set.each&&R.b.view)||D.set.view;
const spread=()=>R.e&&scrollM()===false&&(view()==='D'||(D.set.land&&vw()>vh()));
const scrollM=()=>D.set.mode==='scroll';
function skin(){const v=view(),t=D.set.tone;R.v.className='t-'+t+' v-'+v+(R.b.rtl?' rtl':'')+(vw()>vh()?' lnd':'')+(vw()>=900&&vh()>=560?' lap':'');const dk=t==='night'||t==='black';const c=getComputedStyle(R.v).backgroundColor.match(/\d+/g);nat('bars','#'+c.slice(0,3).map(x=>(+x).toString(16).padStart(2,'0')).join(''),!dk)}
/* yerleşim */
function box(){const r=R.desk,sp=spread(),a=view()==='A',px=a?20:26,py=a?12:16;let w=r.clientWidth-px,h=r.clientHeight-py;const[pw,ph]=R.e.size(R.p);let s=sp?w/(2*pw):w/pw;const land=vw()>vh()&&vh()<560;if(!land)s=Math.min(s,h/ph);return{s,pw,ph,sp,W:sp?2*pw*s:pw*s,H:ph*s}}
/* Çerçeveler taşınınca yeniden yüklenir; bu yüzden her yaprak (leaf) sahnede kalır, yalnızca görünürlüğü değişir. */
function mkLeaf(p,par){const l=document.createElement('div');l.className='leaf off';l.innerHTML='<div class="pgx"><div class="bgx"></div><div class="ctx"></div></div>';l._h=l.firstChild;l._p=p;par.append(l);return l}
function sizeLeaf(l,s){const[a,b]=R.e.size(l._p>0&&l._p<=R.e.n?l._p:1);l._h.style.cssText=`width:${a}px;height:${b}px;transform:scale(${s})`;l._w=a*s;l._hh=b*s;l._s=s;l.style.width=l._w+'px';l.style.height=l._hh+'px'}
function getPage(p,s,par=R.st){if(R.hosts[p])return R.hosts[p];const e=R.e,l=mkLeaf(p,par);sizeLeaf(l,s);
 const q=(async()=>{if(p<1||p>e.n){l.classList.add('blank');return l}const ct=$('.ctx',l);
  try{await e.page(p,ct,s*Math.min(2,Math.max(1,R.z)))}catch(x){if(R.e===e){logErr('bog '+p+': '+x.message);ct.innerHTML='<p style="padding:40px;font-size:18px">'+T('Boggan lama muujin karo.')+'</p>'}}
  if(R.e!==e)return l;sizeLeaf(l,l._s);
  if(e.fmt!=='pdf'&&!e.dx)l._h.insertAdjacentHTML('beforeend',`<div class="run">${esc(R.b.title)}</div><div class="num">${R.b.lang==='ar'?p.toLocaleString('ar-EG',{useGrouping:false}):p}</div>`);
  l._ct=ct;l.onHl=()=>paintMarks(p,ct);paintMarks(p,ct);if(ct._f)gest(ct._doc,ct._doc);return l})();
 q._l=l;R.hosts[p]=q;return q}
function paintMarks(p,ct){if(!ct._root)return;const win=ct._doc.defaultView;if(!win?.CSS?.highlights||!win.Highlight)return;const ms=D.marks.filter(m=>m.b===R.b.id&&m.u===ct._u);
 if(ct._f){for(let c=0;c<4;c++){const rs=ms.filter(m=>m.c===c).map(m=>rng(ct._root,m.s,m.e)).filter(Boolean);win.CSS.highlights.set('c'+c,new win.Highlight(...rs))}}
 else{R.pm=R.pm||{};R.pm[p]=[ct,ms];for(let c=0;c<4;c++){const rs=[];for(const k in R.pm){const[q,l]=R.pm[k];if(!q.isConnected){delete R.pm[k];continue}for(const m of l)if(m.c===c){const r=rng(q._root,m.s,m.e);if(r)rs.push(r)}}CSS.highlights.set('c'+c,new Highlight(...rs))}}}
function drop(p){const q=R.hosts[p];if(!q)return;delete R.hosts[p];q._l.remove()}
function prune(){const k=R.sp?3:2,b=R.sp?pair(R.p):R.p;for(const p in R.hosts)if(p<b-k||p>b+k+1)drop(p)}
const pair=p=>p%2?p-1:p;
/* bir görünümdeki yaprakları hazırlar ve ortaya yerleştirir */
async function build(p,s){const e0=R.e,ps=spread()?[pair(p),pair(p)+1]:[p],L=await Promise.all(ps.map(q=>getPage(q,s)));if(R.e!==e0||!e0)return{L,W:1,H:1};const rtl=e0.rtl;const ord=rtl?L.slice().reverse():L;for(const l of L){if(l._s!==s)sizeLeaf(l,s)}
 const W=ord.reduce((a,l)=>a+l._w,0),H=Math.max(...L.map(l=>l._hh)),dw=R.desk.clientWidth,dh=R.desk.clientHeight;let x=(dw-W)/2;ord.forEach((l,i)=>{l.style.left=x+'px';l.style.top=(dh-H)/2+(H-l._hh)/2+'px';x+=l._w;const lf=L.length>1?i===0:rtl;l.classList.toggle('lf',lf);l.classList.toggle('rt',!lf)});return{L,W,H}}
const show=(v,o)=>v.L.forEach(l=>l.classList.toggle('off',!o));
async function layout(){if(!R.e)return;R.io?.disconnect();R.io=null;R.st.onscroll=null;const id=R.lid=(R.lid||0)+1;R.sp=spread();if(scrollM())return layScroll();
 if(R.wasScr){for(const p in R.hosts)drop(p);R.st.innerHTML='';R.wasScr=0}R.st.className='stage';R.st.classList.toggle('two',R.sp);meta();const g=R.g=box();const w=await build(R.p,g.s);if(!R.e||id!==R.lid)return;
 for(const l of $$('.leaf',R.st))if(!w.L.includes(l))l.classList.add('off');show(w,1);R.cur=w;measure();fitZ();if(R.g.H*R.z>R.desk.clientHeight+4)topPos();meta();arrive();near()}
function measure(){R.g.W=R.cur.W;R.g.H=R.cur.H}
function near(){prune();clearTimeout(R.nt);R.nt=setTimeout(()=>{if(!R.on||!R.e||scrollM()||R.busy)return;const g=R.g.s,b=R.sp?pair(R.p):R.p;for(const q of R.sp?[b+2,b+3,b-1,b-2]:[b+1,b-1])if(q>=1&&q<=R.e.n)getPage(q,g)},120)}
function fitZ(){const g=R.g,dw=R.desk.clientWidth,dh=R.desk.clientHeight,W=g.W*R.z,H=g.H*R.z;const mx=Math.max(0,(W-dw)/2+(R.z>1?14:0)),my=Math.max(0,(H-dh)/2+(H>dh?14:0));R.tx=Math.min(mx,Math.max(-mx,R.tx));R.ty=Math.min(my,Math.max(-my,R.ty));R.mx=mx;R.my=my;R.st.style.transform=`translate(${R.tx}px,${R.ty}px) scale(${R.z})`}
function topPos(){const g=R.g;R.ty=1e6;R.tx=R.e.rtl?-1e6:1e6;fitZ()}
const step=()=>R.sp?2:1;
async function turn(d,anim=true){if(R.busy||!R.e)return;const from=R.sp?pair(R.p):R.p,to=from+d*step();if(d<0&&to<(R.sp?0:1))return;if(d>0&&to>R.e.n){tick(1);return finAsk()}
 R.busy=1;if(d>0)tick(1);selOff();const p=Math.min(R.e.n,Math.max(1,to)),tok=R.tok;
 try{const old=R.cur,w=await build(p,R.g.s);if(R.tok!==tok||!R.e)return;R.p=p;const left=(d>0)!==!!R.e.rtl;show(w,1);
  if(anim&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
   if(view()==='C'&&!R.sp)await curl(old,w,d>0);
   else{const o={duration:210,easing:'cubic-bezier(.3,.7,.3,1)',fill:'both'},x=(R.desk.clientWidth/R.z)*(left?1:-1),A=[...old.L.map(l=>l.animate([{transform:'none'},{transform:`translateX(${-x}px)`}],o)),...w.L.map(l=>l.animate([{transform:`translateX(${x}px)`},{transform:'none'}],o))];await Promise.race([Promise.all(A.map(a=>a.finished)),wait(500)]);show(old,0);show(w,1);A.forEach(a=>a.cancel())}}
  show(old,0);show(w,1);R.cur=w;measure();if(R.g.H*R.z>R.desk.clientHeight+4||R.z>1)topPos();else fitZ();meta();arrive()}
 catch(e){R.busy=0;if(!R.e||R.tok!==tok)return;logErr('rogid: '+e.message);await layout()}finally{R.busy=0;if(R.e)near()}}
/* kıvrılan sayfa: katlanma çizgisi kayar, altından öbür sayfa görünür */
function curl(old,nw,fw_){const rt=R.e.rtl,top=(fw_?old:nw).L[0],un=(fw_?nw:old).L[0],W=top._w,H=top._hh;un.style.zIndex=1;top.style.zIndex=2;
 const f=document.createElement('div');f.className='flap'+(rt?' r':'');f.style.height=H+'px';f.style.top=top.style.top;R.st.append(f);const L0=parseFloat(top.style.left),T0=performance.now(),dur=window.CDUR||430,tok=R.tok;
 return new Promise(res=>{const fr=t=>{let k=Math.min(1,Math.max(0,(t-T0)/dur));if(R.tok!==tok)k=1;k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const q=fw_?k:1-k,x=W*(1-q),sl=26*Math.sin(Math.PI*q),fw=Math.min(W-x,W*.3,x);
  top.style.clipPath=rt?`polygon(${W-x+sl}px 0px,${W+30}px -20px,${W+30}px ${H+20}px,${W-x-sl}px ${H}px)`:`polygon(-30px -20px,${x+sl}px 0px,${x-sl}px ${H}px,-30px ${H+20}px)`;
  f.style.width=fw+'px';f.style.left=(L0+(rt?W-x:x-fw))+'px';f.style.transform=`skewX(${(rt?1:-1)*Math.atan(2*sl/H)*57.3}deg)`;
  if(k<1)requestAnimationFrame(fr);else{top.classList.toggle('off',fw_);top.style.clipPath='';top.style.zIndex=un.style.zIndex='';f.remove();res()}};requestAnimationFrame(fr);setTimeout(()=>{if(f.isConnected){top.style.clipPath='';top.style.zIndex=un.style.zIndex='';f.remove();res()}},(window.CDUR||430)+1100)})}
/* aşağı kaydırma */
async function layScroll(){const e=R.e;R.wasScr=1;for(const p in R.hosts)drop(p);R.g={s:(R.desk.clientWidth-20)/PW};R.st.className='stage scr';R.st.style.transform='';const s=R.g.s*R.z,st=R.st;st.innerHTML='<div class="scw"></div>';const w=st.firstChild;w.style.width=Math.max(R.desk.clientWidth,PW*s+20)+'px';const fr=document.createDocumentFragment();for(let p=1;p<=e.n;p++){const o=document.createElement('div'),[,b]=e.size(p);o.className='slot';o.dataset.q=p;o.style.cssText=`width:${PW*s}px;height:${b*s}px`;fr.append(o)}w.append(fr);
 const io=R.io=new IntersectionObserver(es=>{for(const x of es){const p=+x.target.dataset.q;if(x.isIntersecting)getPage(p,s,x.target).then(l=>{if(R.e!==e)return;l.classList.remove('off');l.classList.add(e.rtl?'lf':'rt');x.target.style.height=l._hh+'px'});else drop(p)}},{root:st,rootMargin:'80% 0px'});
 st.scrollTop=w.children[R.p-1].offsetTop-4;$$('.slot',w).forEach(x=>io.observe(x));let t;const cur=()=>{const m=st.scrollTop+R.desk.clientHeight*.45;let lo=0,hi=e.n-1;while(lo<hi){const k=(lo+hi+1)>>1;if(w.children[k].offsetTop<=m)lo=k;else hi=k-1}return lo+1};
 st.onscroll=()=>{cancelAnimationFrame(t);t=requestAnimationFrame(()=>{if(R.e!==e||!scrollM())return;const p=cur();if(p!==R.p){if(p>R.p)tick(1);R.p=p;meta();arrive()}else if(p===e.n&&st.scrollTop+R.desk.clientHeight>=w.offsetHeight-6&&Date.now()-R.t0>3000){tick(1);if(!R.fa){R.fa=1;finAsk()}}})};R.cur={L:[],W:PW*s,H:1};meta();arrive()}
/* sayfa sayımı: sayfada en az 3 saniye kalınınca okundu sayılır */
function arrive(){R.t0=Date.now();R.b.pos=R.p;clearTimeout(R.sv);R.sv=setTimeout(()=>{if(R.on)save()},800);nat('keep',true);clearTimeout(R.kt);R.kt=setTimeout(()=>nat('keep',false),6e5)}
function tick(f){if(!R.e||!f||Date.now()-R.t0<3000)return;const last=R.sp?Math.min(R.e.n,pair(R.p)+1):R.p,b=R.b;if(last>(b.read||0)){const jump=last-(b.read||0)>step();addRead(b,last,jump?step():undefined);const g=target(b);if(g&&g.t&&g.done>=g.t&&!R.cel&&g.done-step()<g.t){R.cel=1;toast(T('Hambalyo! Bogagga maanta waad dhammaysay.'),3500)}meta()}}
function finAsk(){const b=R.b;if(b.st==='done')return toast(T('Waa boggii ugu dambeeyay.'));ask(T('Waa boggii ugu dambeeyay. Buugga ma dhammaysay?'),T('Haa, waan dhammeeyay'),()=>{finish(b);closeReader();go('book',b.id);toast(T('Hambalyo! Buugga waa dhammaaday.'),3500)},{no:T('Weli')})}
function meta(){const b=R.b,e=R.e,v=R.v,g=target(b),pct=g&&g.t?Math.min(100,g.done/g.t*100):R.p/e.n*100;$('.gobar .ub i',v).style.width=pct+'%';$('.p1',v).textContent=T('Bogga')+' '+(R.sp&&pair(R.p)&&pair(R.p)<e.n?pair(R.p)+'–'+(pair(R.p)+1):R.p)+' / '+e.n;$('.p2',v).textContent=g&&g.t?(g.left?g.left+' '+T('bog ayaa haray'):T('Maanta waa dhammaatay')):Math.round(R.p/e.n*100)+'%';
 $('[data-a=bm]',v).classList.toggle('on',(b.bm||[]).includes(R.p));$('.nbh span',v).textContent=D.notes.filter(n=>n.b===b.id).length+'  '+($('.nbb',v).hidden?'⌃':'⌄');if(!$('.nbb',v).hidden)notesBody()}
function goTo(p){p=Math.max(1,Math.min(R.e.n,p|0));sheetOff();if(p===R.p)return;R.p=p;R.ty=0;layout()}
/* parmak hareketleri */
function gest(el,doc){let s=null,pn=null,tapT=0,tp=0,lx=0;const act=()=>doc.getSelection&&!doc.getSelection().isCollapsed;
 const P=t=>[t.screenX,t.screenY];
 el.addEventListener('touchstart',e=>{R.tch=Date.now();if(!R.e||e.target.closest?.('.cropx'))return;if(e.touches.length===2){s=null;const[a,b]=e.touches,A=P(a),B=P(b);pn={d:Math.hypot(A[0]-B[0],A[1]-B[1]),z:R.z,x:(A[0]+B[0])/2,y:(A[1]+B[1])/2,tx:R.tx,ty:R.ty}}else if(e.touches.length===1){const[x,y]=P(e.touches[0]);s={x,y,t:Date.now(),tx:R.tx,ty:R.ty,sel:act()}}},{passive:true});
 el.addEventListener('touchmove',e=>{if(!R.e)return;if(pn&&e.touches.length===2){if(e.cancelable)e.preventDefault();const[a,b]=e.touches,A=P(a),B=P(b),d=Math.hypot(A[0]-B[0],A[1]-B[1]);const z=Math.min(5,Math.max(1,pn.z*d/pn.d));if(scrollM()){pn.nz=z;return}const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,cx=pn.x-vw()/2,cy=pn.y-vh()/2,k=z/pn.z;R.z=z;R.tx=(pn.tx-cx)*k+cx+(mx-pn.x);R.ty=(pn.ty-cy)*k+cy+(my-pn.y);fitZ();return}
  if(!s||scrollM())return;const[x,y]=P(e.touches[0]),dx=x-s.x,dy=y-s.y;if(act()){s.sel=1;return}s.mv=s.mv||Math.hypot(dx,dy)>10;if(!s.mv)return;if(R.mx>0||R.my>0){if(e.cancelable)e.preventDefault();R.tx=s.tx+dx;R.ty=s.ty+dy;const ox=R.tx;fitZ();s.ov=R.mx>0?ox-R.tx:dx}else s.ov=dx},{passive:false});
 el.addEventListener('touchend',e=>{R.tch=Date.now();if(!R.e)return;if(pn){if(e.touches.length)return;const z=pn.nz;pn=null;s=null;if(scrollM()){if(z){R.z=z;layScroll()}}else zEnd();return}
  if(!s)return;const q=s;s=null;const t=e.changedTouches[0],[x,y]=P(t),dx=x-q.x,dy=y-q.y,dt=Date.now()-q.t;if(q.sel||act()){if(!q.mv&&dt<300&&act()){doc.getSelection().removeAllRanges();selOff()}return}
  if(scrollM()){if(Math.hypot(dx,dy)<10&&dt<300)tap(x);return}
  if(q.mv){if(Math.abs(q.ov||0)>46&&Math.abs(dx)>Math.abs(dy)*1.2)turn((q.ov<0)!==!!R.e.rtl?1:-1);return}
  if(dt<320)tap(x)},{passive:true});
 el.addEventListener('mousedown',e=>{if(!R.e||Date.now()-(R.tch||0)<900||e.button||e.target.closest?.('.cropx'))return;const m={x:e.screenX,y:e.screenY,t:Date.now(),tx:R.tx,ty:R.ty,s:act()};const w=el.defaultView||window,mv=q=>{if(R.z>1.05&&!e.target.closest?.('.textLayer span')&&el===R.desk){R.tx=m.tx+q.screenX-m.x;R.ty=m.ty+q.screenY-m.y;fitZ()}},up=q=>{w.removeEventListener('mousemove',mv);w.removeEventListener('mouseup',up);if(R.e&&!m.s&&!act()&&Math.hypot(q.screenX-m.x,q.screenY-m.y)<6&&Date.now()-m.t<500){const r=el===R.desk?0:R.cur?.L.find(l=>l._ct?._doc===doc);let x=q.clientX;if(r){const b=r._ct._f.getBoundingClientRect();x=b.left+q.clientX*b.width/r._ct._f.offsetWidth}tap(x)}};w.addEventListener('mousemove',mv);w.addEventListener('mouseup',up)});
 el.addEventListener('wheel',e=>{if(!R.e||scrollM())return;if(e.ctrlKey||e.metaKey){e.preventDefault();R.z=Math.min(5,Math.max(1,R.z*Math.exp(-e.deltaY/300)));fitZ();zEnd();return}if(R.mx||R.my){e.preventDefault();R.tx-=e.deltaX;R.ty-=e.deltaY;fitZ();return}const n=Date.now();if(n-(R.wh||0)<450||Math.abs(e.deltaY)+Math.abs(e.deltaX)<12)return;R.wh=n;if(Math.abs(e.deltaX)>Math.abs(e.deltaY))turn((e.deltaX>0)!==!!R.e.rtl?1:-1);else turn(e.deltaY>0?1:-1)},{passive:false});
 if(doc!==document)doc.addEventListener('keydown',keyR);
 function tap(x){const n=Date.now();if(n-tapT<290&&Math.abs(x-lx)<40){clearTimeout(tp);tapT=0;R.z=R.z>1.05?1:2;if(scrollM())return layScroll();R.tx=R.z>1?(vw()/2-x):0;R.ty=0;fitZ();zEnd();return}tapT=n;lx=x;clearTimeout(tp);tp=setTimeout(()=>{if(!R.on||!R.e)return;if(R.sheet){sheetOff();return}if(!$('.nbb',R.v).hidden&&!R.v.classList.contains('lap')){notesPanel(false);return}if(scrollM()||R.z>1.05)return;const f=x/R.desk.clientWidth;if(f<.27)turn(R.e.rtl?1:-1);else if(f>.73)turn(R.e.rtl?-1:1)},295)}
 if(doc!==document||!R.dsel){if(doc===document)R.dsel=1;let st;doc.addEventListener('selectionchange',()=>{if(!R.on||doc.activeElement?.matches?.('input,textarea'))return;clearTimeout(st);st=setTimeout(()=>selChk(doc),250)})}
 if(doc!==document||!R.dctx){if(doc===document)R.dctx=1;doc.addEventListener('contextmenu',e=>{if(!e.target.closest?.('input,textarea'))e.preventDefault()})}if(doc!==document)doc.addEventListener('click',e=>e.preventDefault(),true)}
function keyR(e){if(!R.on||!R.e||e.target.matches?.('input,textarea')||$('#rd').style.display==='none')return;const k=e.key;if(k==='Escape'){back();return}if(e.ctrlKey||e.metaKey){if(k==='='||k==='+'){e.preventDefault();setZ(R.z+.25)}else if(k==='-'){e.preventDefault();setZ(R.z-.25)}else if(k==='0'){e.preventDefault();setZ(1)}else if(/^[ca]$/i.test(k))e.preventDefault();return}if(scrollM())return;const f=k==='ArrowRight'?1:k==='ArrowLeft'?-1:0;if(f){e.preventDefault();turn(R.e.rtl?-f:f)}else if(k===' '||k==='PageDown'){e.preventDefault();turn(e.shiftKey?-1:1)}else if(k==='PageUp'){e.preventDefault();turn(-1)}}
addEventListener('keydown',e=>{if(R.on)keyR(e);else if(e.key==='Escape'&&(ST.length>1||!$('#dlg').hidden||!$('#pop').hidden))back()});
let zT;function zEnd(){R.b.zoom=R.z;clearTimeout(zT);zT=setTimeout(async()=>{if(!R.e||scrollM())return;if(R.e.fmt==='pdf')for(const l of R.cur.L)if(l._ct)await R.e.repaint(l._ct,R.g.s*Math.min(3,R.z)).catch(()=>{});save()},260);const l=$('.zp',R.v);if(l)l.textContent=Math.round(R.z*100)+'%'}
function setZ(z){R.z=Math.min(5,Math.max(1,z));if(scrollM())layScroll();else{topPos();fitZ()}zEnd()}
/* seçim */
function selChk(doc){if(!R.on||!R.e)return;const s=doc.getSelection();if(!s||s.isCollapsed||!s.rangeCount){if(R.sel)selOff(1);return}const r=s.getRangeAt(0);let ct=null;
 for(const c of $$('.leaf:not(.off) .ctx',R.st))if(c._root&&c._doc===doc&&(c._root===r.startContainer||c._root.contains(r.startContainer))){ct=c;break}if(!ct)return;
 let txt=s.toString().replace(/\s*\n\s*/g,' ').replace(/\s+/g,' ').trim();if(!txt)return;let a,b;try{a=offs(ct._root,r.startContainer,r.startOffset);b=ct._root.contains(r.endContainer)?offs(ct._root,r.endContainer,r.endOffset):ct._root.textContent.length}catch(e){return}
 let p=+ct.dataset.p;R.sel={u:ct._u,s:a,e:b,p,t:txt,doc};bar()}
function bar(){const v=$('.ab',R.v);v.hidden=false;v.innerHTML=`<div class="cs">${[0,1,2,3].map(c=>`<button class="k${c}" data-c="${c}"></button>`).join('')}</div><div class="ax"><button data-c="0">${ic('hl')}${T('Calaamadee')}</button><button data-n>${ic('pen')}${T('Qoraal')}</button><button class="a" data-s>${ic('share')}${T('La wadaag')}</button></div>`;
 v.onclick=e=>{const b=e.target.closest('button');if(!b||!R.sel)return;const q=R.sel;if(b.dataset.c!==undefined){addMark(q,+b.dataset.c);selClear()}else if('n'in b.dataset){addMark(q,0);selClear();notesPanel(true,q.t)}else{addMark(q,0);selClear();openShare({t:q.t,b:R.b.id,p:q.p})}}}
function addMark(q,c){const id=D.marks.find(m=>m.b===R.b.id&&m.u===q.u&&m.s<q.e&&m.e>q.s);if(id){id.c=c;id.s=q.s;id.e=q.e;id.t=q.t;id.m=Date.now()}else D.marks.push({id:uid(),b:R.b.id,u:q.u,s:q.s,e:q.e,p:q.p,t:q.t,c,ts:Date.now(),m:Date.now()});save();repaintMarks()}
function repaintMarks(){for(const p in R.hosts)R.hosts[p].then(h=>h.onHl?.())}
function selClear(){try{R.sel?.doc.getSelection().removeAllRanges()}catch(e){}selOff()}
function selOff(q){R.sel=null;const a=R.v&&$('.ab',R.v);if(a&&!a.dataset.crop){a.hidden=true;a.innerHTML=''}if(!q)try{getSelection().removeAllRanges()}catch(e){}}
function hlTap(){if(R.crop)return cropOff();const ct=R.cur?.L.find(l=>l._ct)?._ct;if(R.e?.fmt==='pdf'&&ct&&!ct._txt)return cropOn();toast(T('Qoraalka far ku hay, kadib qaybta aad rabto dooro.'),3200)}
/* taranmış sayfa: kutu ile seçme */
function cropOn(){if(R.z>1){R.z=1;fitZ()}if(scrollM())return toast(T('U beddel "Bog rogid" si aad sawir uga gooyso.'));const ct=R.cur.L.find(l=>l._ct)?._ct,h=ct.parentNode;R.crop=1;toast(T('Farta ku jiid qaybta aad rabto.'));const o=document.createElement('div');o.className='cropx';o.innerHTML='<i></i>';h.append(o);const i=o.firstChild;let a=null,r=null;const pt=e=>{const t=e.touches[0],q=o.getBoundingClientRect(),k=parseFloat(h.style.width)/q.width;return[Math.max(0,Math.min(q.width,t.clientX-q.left))*k,Math.max(0,Math.min(q.height,t.clientY-q.top))*k]};
 o.addEventListener('touchstart',e=>{e.stopPropagation();a=pt(e)});o.addEventListener('touchmove',e=>{e.preventDefault();e.stopPropagation();const b=pt(e);r=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])];i.style.cssText=`left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`},{passive:false});
 o.addEventListener('touchend',e=>{e.stopPropagation();if(!r||r[2]<30||r[3]<14)return;const v=$('.ab',R.v);v.hidden=false;v.dataset.crop=1;v.innerHTML=`<div class="ax"><button data-x>${ic('x')}${T('Ka noqo')}</button><button class="a" data-s>${ic('share')}${T('La wadaag')}</button></div>`;v.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if('x'in b.dataset)return cropOff();const pg=ct._pg,k=ct._css*Math.min(4,1100/r[2]),vp=pg.getViewport({scale:k}),c=document.createElement('canvas'),q=k/ct._css;c.width=r[2]*q;c.height=r[3]*q;await pg.render({canvasContext:c.getContext('2d',{alpha:false}),viewport:vp,transform:[1,0,0,1,-r[0]*q,-r[1]*q]}).promise;const p=+ct.dataset.p;cropOff();openShare({im:c,b:R.b.id,p})}})}
function cropOff(){R.crop=0;$$('.cropx',R.v).forEach(x=>x.remove());const v=$('.ab',R.v);delete v.dataset.crop;v.hidden=true;v.innerHTML=''}
/* alt pencereler */
function sheet(h){const s=$('.sheet',R.v);R.sheet=1;s.hidden=false;s.innerHTML='<div class="hn"></div>'+h;return s}
function sheetOff(){if(!R.sheet)return false;R.sheet=0;const s=$('.sheet',R.v);s.hidden=true;s.innerHTML='';return true}
function aaSheet(){if(sheetOff())return;const S=D.set,s=sheet(`<div class="rw2"><button class="q s1" data-z="-1">A−</button><b class="zp">${Math.round(R.z*100)}%</b><button class="q s2" data-z="1">A+</button></div><div class="rw2"><span>${T('Midabka')}</span><div class="cs">${Object.keys(TONES).map(k=>`<button data-t="${k}" class="${S.tone===k?'on':''}" style="background:${TONES[k][0]}"></button>`).join('')}</div></div><div class="rw2"><span>${T('Iftiinka')}</span><input type="range" min="2" max="100" value="${S.bright<0?50:Math.round(S.bright*100)}" style="--v:${S.bright<0?50:Math.round(S.bright*100)}%"></div><div class="vw4">${['A','B','C','D'].map(k=>`<button data-v="${k}" class="${view()===k?'a':''}">${mini(k)}<small>${VN[k]}</small></button>`).join('')}</div><div class="sg"><button data-m="page" class="${S.mode==='page'?'a':''}">${T('Bog rogid')}</button><button data-m="scroll" class="${S.mode==='scroll'?'a':''}">${T('Hoos u jiidid')}</button></div><div><button class="bt x" data-h="ask">${T('Weydii Shihaab')}</button></div>`);
 s.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.h){sheetOff();listen();return}if(d.z)return setZ(Math.round((R.z+.25*d.z)*4)/4);if(d.t)S.tone=d.t;if(d.v){if(S.each)R.b.view=d.v;else S.view=d.v;if(!R.b.view&&!S.each)S.view=d.v}if(d.m)S.mode=d.m;save();skin();sheetOff();aaSheet();layout()};
 const r=$('input',s);r.oninput=()=>{r.style.setProperty('--v',r.value+'%');S.bright=r.value/100;nat('bright',S.bright)};r.onchange=()=>save()}
async function goSheet(){if(sheetOff()||!R.e)return;const n=R.e.n,s=sheet(`<h3>${T('Aad bogga')}</h3><div class="rw2"><button class="q" data-d="-1">−</button><input class="in gi" inputmode="numeric" value="${R.p}"><button class="q" data-d="1">+</button><button class="u" data-g>${T('Aad')}</button></div><input type="range" min="1" max="${n}" value="${R.p}" style="--v:${R.p/n*100}%;${R.b.rtl?'direction:rtl':''}"><div class="toc"></div>`);const i=$('.gi',s),r=$('[type=range]',s);const u=v=>{v=Math.max(1,Math.min(n,v|0));i.value=v;r.value=v;r.style.setProperty('--v',v/n*100+'%')};r.oninput=()=>u(+r.value);
 s.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d)u(+i.value+ +b.dataset.d);else if('g'in b.dataset)goTo(+i.value);else if(b.dataset.p)goTo(+b.dataset.p)};
 const bm=(R.b.bm||[]).slice().sort((a,b)=>a-b),t=R.tocc=R.tocc&&R.tocb===R.b.id?R.tocc:await R.e.toc();R.tocb=R.b.id;const c=$('.toc',s);if(c)c.innerHTML=(bm.length?`<h3>${T('Calaamado bog')}</h3>`+bm.map(p=>`<button data-p="${p}"><span>${ic('mark',18)} ${T('Bogga')} ${p}</span></button>`).join(''):'')+(t.length?`<h3>${T('Tusmada')}</h3>`+t.map(x=>`<button data-p="${x[1]}" style="padding-inline-start:${x[2]*14}px"><span dir="auto">${esc(x[0])}</span><i>${x[1]}</i></button>`).join(''):'')}
function bmToggle(){if(!R.e)return;const b=R.b,a=b.bm=b.bm||[],i=a.indexOf(R.p);if(i<0)a.push(R.p);else a.splice(i,1);save();meta();toast(i<0?T('Bogga waa la calaamadeeyay'):T('Calaamaddii waa la qaaday'))}
function notesPanel(o,q){const n=$('.nbb',R.v);n.hidden=!o;if(o){sheetOff();notesBody(1);if(q){const t=$('textarea',n);t.value='“'+(q.length>180?q.slice(0,180)+'…':q)+'” ';t.focus()}}else n.innerHTML='';if(R.e)meta()}
function notesBody(f){const n=$('.nbb',R.v);if(!$('.wr',n)||f){n.innerHTML=`<div class="wr"><textarea rows="1" placeholder="${T('Halkan ku qor…')}"></textarea><button>${ic('plus',22)}</button></div><div class="nl"></div>`;const t=$('textarea',n);t.oninput=()=>{t.style.height='auto';t.style.height=Math.min(110,t.scrollHeight)+'px'};$('.wr button',n).onclick=()=>{const v=t.value.trim();if(!v)return;addNote(R.b.id,R.p,v);t.value='';t.style.height='';t.blur();toast(T('Waa la kaydiyay'));meta()}}
 $('.nl',n).innerHTML=noteRows(D.notes.filter(x=>x.b===R.b.id).sort((a,b)=>b.ts-a.ts));$('.nl',n).onclick=e=>{const i=e.target.closest('[data-pg]');if(i&&+i.dataset.pg)goTo(+i.dataset.pg)}}
addEventListener('resize',()=>{if(!R.on||!R.e)return;clearTimeout(R.rz);const ae=document.activeElement;if(ae&&ae.matches('input,textarea'))return;R.rz=setTimeout(()=>{skin();layout()},160)});
