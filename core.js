'use strict';
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const T=s=>s;                                   // çeviri yeri: diller kesinleşince burada
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(n,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24">${IC[n]}</svg>`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const VER='1.3',BASE=new URL('.',location.href).href;
/* ---------- telefon köprüsü ---------- */
const NV=window.Native;
const nat=(f,...a)=>{try{return NV[f](...a)}catch(e){logErr('nat.'+f+': '+e.message);return null}};
const ERR=[];function logErr(m){ERR.push(ymd(new Date())+' '+new Date().toTimeString().slice(0,8)+' '+m);if(ERR.length>60)ERR.shift();console.warn(m)}
addEventListener('error',e=>{if(e.message)logErr(e.message+' @'+(e.filename||'').split('/').pop()+':'+e.lineno)});
addEventListener('unhandledrejection',e=>logErr('söz: '+(e.reason?.message||e.reason)));
const EVH={};function ev(n,d){try{EVH[n]?.(d)}catch(e){logErr('ev.'+n+': '+e.message)}}
/* ---------- tarih ---------- */
const p2=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)};
const today=()=>ymd(new Date());
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
const MON=['Jannaayo','Febraayo','Maarso','Abriil','Maajo','Juun','Luulyo','Agoosto','Sebteembar','Oktoobar','Nofeembar','Diseembar'];
const MS=['Jan','Feb','Mar','Abr','Maj','Jun','Lul','Ago','Seb','Okt','Nof','Dis'];
const DAY=['Axad','Isniin','Talaado','Arbaco','Khamiis','Jimce','Sabti'],DS=['Axd','Isn','Tal','Arb','Kha','Jum','Sab'];
const fd=(s,y)=>{const d=pd(s);return d.getDate()+' '+MS[d.getMonth()]+(y||d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():'')};
const fdt=t=>{const d=new Date(t);return d.getDate()+' '+MS[d.getMonth()]+' '+d.getFullYear()+' · '+p2(d.getHours())+':'+p2(d.getMinutes())};
/* ---------- veri ---------- */
const DEF={v:1,me:{ad:'',soyad:'',gmail:'',tel:'',ulke:'',sehir:'',adres:'',is:'',x:[]},
 set:{theme:'auto',big:0,view:'B',each:1,land:1,tone:'cream',bright:-1,mode:'page',t1:'20:00',t2:'22:00',des:0,snd:1,lk:0,lkn:1,vr:1,sw:0,swa:0,sv:1},
 books:[],notes:[],marks:[],sums:[],log:{},goal:{},lists:{author:[],topic:['Taariikh','Diin','Ganacsi','Sheeko','Caafimaad','Cilmi'],lang:[],pub:[]},del:{},mt:0};
let D,setJ='';
const AC={};
function fill(d){d=d||{};const o=JSON.parse(JSON.stringify(DEF));for(const k in o){if(d[k]===undefined)continue;if(k==='me'||k==='set'||k==='lists')Object.assign(o[k],d[k]);else o[k]=d[k]}return o}
function load(){let d=null;for(const w of['data','data.bak','day']){try{d=JSON.parse(NV.load(w)||'null');if(d&&d.books)break;d=null}catch(e){logErr('oku '+w+': '+e.message)}}D=fill(d);setJ=JSON.stringify({...D.set,m:0,bright:0});purge()}
let bkT;
function save(files){D.mt=Math.max(Date.now(),(D.mt||0)+1);const sj=JSON.stringify({...D.set,m:0,bright:0});if(setJ&&sj!==setJ)D.set.m=D.mt;setJ=sj;const ok=nat('save',JSON.stringify(D));if(ok===false)toast(T('Kaydintu way fashilantay. Hubi meesha bannaan.'));syncPlans();clearTimeout(bkT);bkT=setTimeout(()=>nat('bkAuto'),15000);if(files)nat('dirtyBooks');dirty()}
const book=id=>D.books.find(b=>b.id===id);
const live=()=>D.books.filter(b=>!b.trash&&!b.gone);
const meName=()=>((D.me.ad||'')+' '+(D.me.soyad||'')).trim();
function purge(){let c=0;const lim=Date.now()-30*864e5;for(const b of D.books)if(b.trash&&!b.gone&&b.trash<lim){wipe(b);c++}if(c)nat('save',JSON.stringify(D))}
function wipe(b){if(b.file)nat('del','b/'+b.file);b.gone=Date.now();b.plan=null}   // kapak, notlar ve sayılar kalır
const LANGS=[['so','Soomaali',0],['ar','العربية',1],['en','English',0],['tr','Türkçe',0],['it','Italiano',0],['fr','Français',0],['es','Español',0],['zh','中文',0],['fa','فارسی',1],['ur','اردو',1]];
const allLang=()=>[...LANGS,...D.lists.lang];
const langName=c=>allLang().find(l=>l[0]===c)?.[1]||c||'';
/* ---------- plan hesabı (Java tarafında da aynısı var) ---------- */
function dayStart(b,t=today()){if(!b.ds||b.ds.d!==t)b.ds={d:t,r:b.read||0};return b.ds.r}
function planDays(pl,from,to){let n=0;for(let d=from,i=0;d<=to&&i<4000;d=addD(d,1),i++)if(pl.days[pd(d).getDay()])n++;return n}
function target(b,t=today()){const pl=b.plan;if(!pl||b.st!=='now'||!b.pages)return null;const r0=dayStart(b,t),left=b.pages-r0,done=Math.max(0,(b.read||0)-r0);
 if(t<pl.start)return{t:0,done,left:0,wait:1};
 const late=t>pl.end;if(!late&&!pl.days[pd(t).getDay()])return{t:0,done,left:0,rest:1};
 const n=late?1:Math.max(1,planDays(pl,t,pl.end)),q=Math.max(0,Math.ceil(left/n));return{t:q,done,left:Math.max(0,q-done),late}}
function addRead(b,to,cnt){const t=today();dayStart(b,t);to=Math.min(b.pages||to,Math.max(0,to));const n=cnt??Math.max(0,to-(b.read||0));b.read=to;b.last=Date.now();
 if(n){const l=D.log[t]=D.log[t]||{};l[b.id]=(l[b.id]||0)+n}calcGoal();save()}
function calcGoal(){const t=today();let a=0,d=0;for(const b of live()){const g=target(b,t);if(g&&g.t){a+=g.t;d+=Math.min(g.t,g.done)}}
 for(const b of D.books)if(b.st==='done'&&b.fin===t&&b.gt){a+=b.gt;d+=b.gt}
 if(a)D.goal[t]={t:a,d};else delete D.goal[t]}
const dayPg=d=>Object.values(D.log[d]||{}).reduce((a,b)=>a+b,0);
const dayFrac=d=>{const g=D.goal[d];return g?Math.min(1,g.d/g.t):dayPg(d)>0?1:0};
function streak(){let n=0,d=today();if(dayFrac(d)<1)d=addD(d,-1);while(dayFrac(d)>=1&&n<9999){n++;d=addD(d,-1)}return n}
function finish(b,date){const g=target(b);b.gt=g?Math.max(g.t,g.done):0;b.st='done';b.read=b.pages||b.read;b.fin=date||today();b.m=Date.now();calcGoal();save()}
function syncPlans(){const a=live().filter(b=>b.plan&&b.st==='now').map(b=>({id:b.id,title:b.title,pages:b.pages,read:b.read||0,dd:b.ds?.d||'',dr:b.ds?.r||0,start:b.plan.start,end:b.plan.end,days:b.plan.days,t1:b.plan.on1?b.plan.t1:'',t2:b.plan.on2?b.plan.t2:''}));nat('plans',JSON.stringify(a));lockP()}
/* ---------- küçük pencere, uyarı ---------- */
let toT;function toast(m,ms=2600){const t=$('#to');t.textContent=m;t.className='on';clearTimeout(toT);toT=setTimeout(()=>t.className='',ms)}
function ask(m,yes,cb,o={}){const d=$('#dlg');d.innerHTML=`<div><p>${m}</p>${o.html||''}<button class="bt ${o.red?'del':''}" data-y>${yes}</button><button class="bt x" data-n>${o.no||T('Ka noqo')}</button></div>`;d.hidden=false;$('[data-n]',d).onclick=()=>{closeDlg();o.cancel?.()};$('[data-y]',d).onclick=()=>{const v=cb.length?$('input,textarea',d)?.value:0;closeDlg();cb(v)};return d}
function closeDlg(){const d=$('#dlg');if(d.hidden)return false;d.hidden=true;d.innerHTML='';return true}
function busy(m){const b=$('#busy');if(!m){b.hidden=true;return}b.hidden=false;b.innerHTML=`<div>${star(90,0,8)}<b>${m}</b><small></small></div>`}
function busyP(f,t){const b=$('#busy');if(b.hidden)return;$('svg',b).outerHTML=star(90,Math.round(f*100),8);$('small',b).textContent=t||Math.round(f*100)+'%'}
/* ---------- yıldız ---------- */
const spts=(c,r,inn=.7654)=>Array.from({length:16},(_,i)=>{const q=i%2?r*inn:r,a=i*Math.PI/8;return(c+q*Math.sin(a)).toFixed(2)+' '+(c-q*Math.cos(a)).toFixed(2)}).join('L');
const SP='M'+spts(50,45)+'Z';
const star=(z,p=0,w=9,fill='none',tr='var(--tile)',col='var(--g)')=>`<svg class="str" width="${z}" height="${z}" viewBox="0 0 100 100"><path d="${SP}" fill="${fill}" stroke="${tr}" stroke-width="${w}"/>${p>0?`<path d="${SP}" fill="none" pathLength="100" stroke="${col}" stroke-width="${w}" stroke-dasharray="${Math.min(100,p)} 101" stroke-linecap="butt"/>`:''}</svg>`;
const dstar=(z,f)=>f>=1?star(z,100,10,'var(--g)','var(--g)'):star(z,f*100,10);
/* ---------- dosya yardımcıları ---------- */
const b64=async bl=>{const u=new Uint8Array(await bl.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
async function putBlob(path,bl){if(NV.putB)return NV.putB(path,bl);const C=3*512*1024;let ok=nat('put',path,'',true);for(let i=0;i<bl.size;i+=C)ok=nat('put',path,await b64(bl.slice(i,i+C)),false);return ok}
const LS={};const lib=u=>LS[u]=LS[u]||new Promise((r,j)=>{const s=document.createElement('script');s.src=BASE+u;s.onload=r;s.onerror=()=>{delete LS[u];j(Error(u))};document.head.append(s)});
const img=src=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>j(Error('sawir'));i.src=src});
