'use strict';
/* Shihaab'ın sesi ve kitap metnini cümlelere ayırma (sorular için) */
const TTSL={so:'so',ar:'ar',en:'en-US',tr:'tr-TR',it:'it-IT',es:'es-ES',fr:'fr-FR',zh:'zh-CN'};
const VLN=['so','ar','en','tr','it','es','fr','zh'];
const SOV=[[T('Shihaab'),T('Rag dhalinyaro ah, cod qoto dheer oo cad'),1,1],[T('Shihaab · qoto dheer'),T('Aad u qoto dheer'),.9,.98],[T('Shihaab · khafiif'),T('Cod fudud'),1.1,1],[T('Shihaab · degan'),T('Tartiib, hurdada ka hor'),.97,.84],[T('Shihaab · firfircoon'),T('Dhaqso oo nool'),1.03,1.14]];
const vlang=l=>TTSL[l]?l:'en';
const voPick=()=>{try{return JSON.parse(nat('kg','vo')||'{}')}catch(e){return{}}};
let VOX=[];                                   // telefondaki sesler [{n,l,net}]
function loadVoices(){try{VOX=JSON.parse(nat('voices')||'[]')}catch(e){VOX=[]}}
EVH.voices=()=>{loadVoices();if(['voice','vlang'].includes(ST[ST.length-1][0])&&!R.on)re()};
const voicesOf=l=>l==='so'?WEB?[]:SOV.map((v,i)=>({n:String(i),t:v[0],d:v[1]})):VOX.filter(v=>v.l.toLowerCase().startsWith(l)).sort((a,b)=>(!!a.net-!!b.net)||a.n.localeCompare(b.n)).slice(0,5).map((v,i)=>({n:v.n,t:T('Cod')+' '+(i+1),d:v.net?T('Internet ayuu u baahan yahay'):T('Internet la’aan ayuu shaqeeyaa')}));
function voCfg(l,rate){l=vlang(l);const p=voPick()[l],s=D.set.vr||1;if(l==='so'){const v=SOV[+p||0]||SOV[0];return{g:'so',l,rate:(rate||s)*v[3],pitch:v[2]}}const L=voicesOf(l);return{g:'sys',l:TTSL[l],v:(L.find(x=>x.n===p)||L[0])?.n||'',rate:rate||s,pitch:1}}
/* ---------- Somali yazısını okunur hale getirme ---------- */
const SN=['eber','kow','laba','saddex','afar','shan','lix','toddoba','siddeed','sagaal'],ST_=['','toban','labaatan','soddon','afartan','konton','lixdan','toddobaatan','siddeetan','sagaashan'];
function soNum(n){n=Math.floor(Math.abs(n));if(n<10)return SN[n];if(n<100){const u=n%10,t=ST_[Math.floor(n/10)];return u?(n<20?SN[u]+' iyo toban':t+' iyo '+SN[u]):t}
 if(n<1000){const h=Math.floor(n/100),r=n%100;return(h>1?SN[h]+' ':'')+'boqol'+(r?' iyo '+soNum(r):'')}
 if(n<1e6){const k=Math.floor(n/1000),r=n%1000;return(k>1?soNum(k)+' ':'')+'kun'+(r?(r>99&&r%100?' ':' iyo ')+soNum(r):'')}
 if(n<1e9){const k=Math.floor(n/1e6),r=n%1e6;return soNum(k)+' malyan'+(r?' iyo '+soNum(r):'')}return String(n).split('').map(d=>SN[d]).join(' ')}
const soOrd=n=>{if(n===1)return'koowaad';const w=soNum(n);return w.endsWith('toban')?w.slice(0,-5)+'tobnaad':w.endsWith('kow')?w.slice(0,-3)+'koowaad':w.endsWith('a')?w+'ad':w+'aad'};
function soText(t){return t.normalize('NFKC').replace(/[’‘`´ʼ]/g,"'").replace(/(\d)[,.](\d{3})(?!\d)/g,'$1$2').replace(/(\d+)\s*[-–]?\s*aad\b/gi,(_,n)=>soOrd(+n)).replace(/(\d+)[.,](\d+)/g,(_,a,b)=>soNum(+a)+' dhibic '+(b.length<3?soNum(+b):b.split('').map(x=>SN[x]).join(' '))).replace(/(\d+)\s*%/g,(_,n)=>'boqolkiiba '+soNum(+n)).replace(/%/g,' boqolkiiba ').replace(/\$\s*(\d+)/g,(_,n)=>soNum(+n)+' doolar').replace(/(\d+)\s*[–-]\s*(\d+)/g,(_,a,b)=>soNum(+a)+' ilaa '+soNum(+b)).replace(/\d+/g,n=>' '+soNum(+n)+' ').replace(/&/g,' iyo ')
 .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/ph/gi,'f').replace(/p/gi,'b').replace(/v/gi,'f').replace(/z/gi,'s').replace(/[;:]/g,',').replace(/…/g,'.').replace(/[^a-zA-Z'.,?!\s-]/g,' ').replace(/\s+/g,' ').replace(/\s([,.?!])/g,'$1').trim()}
const spk=(t,l)=>vlang(l)==='so'?soText(t):t.replace(/\s+/g,' ').trim();
/* ---------- cümlelere bölme ---------- */
const SEG={};const segr=l=>{try{return SEG[l]=SEG[l]||new Intl.Segmenter(l,{granularity:'sentence'})}catch(e){return null}};
function cutS(t,l){const o=[],S=segr(l);if(S)for(const x of S.segment(t))o.push([x.index,x.index+x.segment.length]);else{const r=/[^.!?؟。！？]+[.!?؟。！？]*["”»’)]*\s*/g;let m;while(m=r.exec(t))o.push([m.index,m.index+m[0].length])}
 const q=[];for(let[a,b]of o){if(q.length&&/(^|\s)(\p{Lu}|\d{1,3}|Dr|Mr|Mrs|Prof|vb|Sh)\.\s*$/u.test(t.slice(...q[q.length-1]))&&b-q[q.length-1][0]<220)q[q.length-1][1]=b;else q.push([a,b])}
 const z=[],M=l==='zh'?90:230;for(let[a,b]of q){while(b-a>M){const s=t.slice(a,a+M);let k=Math.max(s.lastIndexOf(', '),s.lastIndexOf('، '),s.lastIndexOf('; '),s.lastIndexOf('，'),s.lastIndexOf('؛'));if(k<M*.35)k=s.lastIndexOf(' ');if(k<M*.2)k=M-1;z.push([a,a+k+1]);a+=k+1}z.push([a,b])}return z}
const okS=t=>/[\p{L}\p{N}]/u.test(t);
/* metin düğümleri → [{s,e,t}] ; s,e: root içindeki karakter sırası */
const BLK=/^(P|DIV|H[1-6]|LI|UL|OL|TD|TH|TR|TABLE|SECTION|ARTICLE|BLOCKQUOTE|PRE|HEADER|FOOTER|FIGCAPTION|DT|DD|BODY|BR|HR|ASIDE|CAPTION)$/;
function domS(root,l){const w=root.ownerDocument.createTreeWalker(root,5),out=[];let off=0,buf='',map=[],n;const fl=()=>{if(okS(buf))for(const[a,b]of cutS(buf,l)){const t=buf.slice(a,b);if(!okS(t))continue;const i=a+t.search(/\S/),j=a+t.trimEnd().length-1;out.push({s:map[i],e:map[j]+1,t:t.replace(/\s+/g,' ').trim()})}buf='';map=[]};let last=null;
 while(n=w.nextNode()){if(n.nodeType===1){if(n.tagName==='BR'){if(buf&&!/\s$/.test(buf)){buf+=' ';map.push(off)}}continue}const p=n.parentNode;if(/^(SCRIPT|STYLE)$/.test(p.tagName)){off+=n.length;continue}let k=p;while(k!==root&&!BLK.test(k.tagName))k=k.parentNode;if(k!==last){fl();last=k}for(let i=0;i<n.length;i++){buf+=n.data[i];map.push(off+i)}off+=n.length}fl();return out}
/* PDF sayfası: yazı katmanıyla aynı sıra */
function pdfS(items,l,skipNo){const ln=[];let off=0,cur={t:'',m:[],h:0,y:null};for(const it of items){if(it.str===undefined)continue;if(cur.y===null&&it.str.trim())cur.y=it.transform[5];cur.h=Math.max(cur.h,it.height||0);for(let i=0;i<it.str.length;i++){cur.t+=it.str[i];cur.m.push(off+i)}off+=it.str.length;if(it.hasEOL){ln.push(cur);cur={t:'',m:[],h:0,y:null}}}if(cur.t)ln.push(cur);const L=ln.filter(x=>x.t.trim());if(skipNo)for(const i of[L.length-1,0])if(L[i]&&/^[\s\-–—|•·]*[\d٠-٩]{1,4}[\s\-–—|•·]*$/.test(L[i].t))L.splice(i,1);
 const gaps=L.slice(1).map((x,i)=>Math.abs((L[i].y??0)-(x.y??0))).filter(g=>g>0).sort((a,b)=>a-b),md=gaps[gaps.length>>1]||14;const out=[];let buf='',map=[];const fl=()=>{if(okS(buf))for(const[a,b]of cutS(buf,l)){const t=buf.slice(a,b);if(!okS(t))continue;const i=a+t.search(/\S/),j=a+t.trimEnd().length-1;out.push({s:map[i],e:map[j]+1,t:t.replace(/\s+/g,' ').trim()})}buf='';map=[]};
 L.forEach((x,i)=>{const pr=L[i-1];if(pr&&(Math.abs((pr.y??0)-(x.y??0))>md*1.6||(pr.h&&x.h&&Math.abs(pr.h-x.h)>pr.h*.25)))fl();if(buf){if(/\p{Ll}[-\u00ad]$/u.test(buf.trimEnd())&&/^\s*\p{Ll}/u.test(x.t)){buf=buf.trimEnd().slice(0,-1);map=map.slice(0,buf.length)}else if(!/\s$/.test(buf)){buf+=' ';map.push(x.m[0])}}buf+=x.t;map.push(...x.m)});fl();return out}
/* bir bölümün (PDF'te sayfanın) cümleleri ve sayfa numaraları */
async function unitS(e,u){const l=vlang(e.b.lang);if(e.fmt==='pdf'){const pg=await e.pdf.getPage(u+1),tc=await pg.getTextContent();return pdfS(tc.items,l,true).map(x=>({...x,u:u+1,p:u+1}))}
 const box=document.createElement('div');box.className='meas';document.body.append(box);try{const m=await e.mount(u,box),r=m.d.body,st=e.start[u];return domS(r,l).map(x=>{const q=rng(r,x.s,x.s+1),b=q&&(q.getClientRects()[0]||q.getBoundingClientRect());let i=b?Math.floor((b.left+1)/m.w):0;if(e.rtl)i=-i;return{...x,u,p:st+1+Math.max(0,Math.min(m.n-1,i))}})}finally{box.remove()}}
const nUnits=e=>e.fmt==='pdf'?e.n:e.nu;
const unitOf=(e,p)=>e.fmt==='pdf'?p-1:e.unit(p)[0];
async function engOf(b){const e=new Eng(b,b.fmt,BASE+'b/'+b.file);await e.open();return e}
/* bütün kitabın metni (özet ve soru için), sayfa sayfa */
const TXC={};
async function bookTx(b,prog){if(TXC.id===b.id)return TXC.p;const e=await engOf(b),P={};try{for(let u=0;u<nUnits(e);u++){try{for(const x of await unitS(e,u))P[x.p]=(P[x.p]?P[x.p]+' ':'')+x.t}catch(x){logErr('metin '+u+': '+x.message)}prog?.((u+1)/nUnits(e));if(u%6===5)await wait(0)}}finally{e.close()}TXC.id=b.id;TXC.p=P;return P}
const rdCmd=o=>nat('rd',JSON.stringify(o));
const pi=(n,s)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M8 5.500v13l10.500-6.500z" fill="currentColor"/></svg>`;
const RATES=[.7,.8,.9,1,1.1,1.25,1.5,1.75,2];
function setRate(r){D.set.vr=Math.min(2,Math.max(.7,Math.round(r*100)/100));save()}
const opt=(L,cur)=>L.map(x=>`<button class="i" data-v="${x[0]}"><span><b>${x[1]}</b></span><span class="o ${x[0]===cur?'on':''}"></span></button>`).join('');
function pickO(t,L,cur,cb){const p=pop(t,opt(L,cur));$('div',p).onclick=e=>{const b=e.target.closest('[data-v]');if(b){popOff();cb(b.dataset.v)}}}
function rateSheet(){pickO(T('Xawaaraha'),RATES.map(r=>[r,r+'×']),D.set.vr||1,v=>{setRate(+v);re()})}
/* ---------- sayfa: ses seçimi ---------- */
const PRV={so:'Subaxdii hore ayay Xaliimo albaabka furtay, waxayna bilowday inay buugga akhrido.',ar:'في صباح هادئ فتحت حليمة الباب، وبدأت تقرأ الكتاب.',en:'Early in the morning, Halima opened the door and began to read the book.',tr:'Sabah erkenden Halime kapıyı açtı ve kitabı okumaya başladı.',it:'Di buon mattino, Halima aprì la porta e cominciò a leggere il libro.',es:'Por la mañana temprano, Halima abrió la puerta y empezó a leer el libro.',fr:'Tôt le matin, Halima ouvrit la porte et commença à lire le livre.',zh:'清晨，哈丽玛打开门，开始读这本书。'};
PG.voice={h(l){l=l||'so';const V=voicesOf(l),c=voPick()[l]||V[0]?.n;return[hd(T('Codka'),T('Bilaash')),`<div class="qs">${VLN.map(x=>`<button data-do="l:${x}" class="${x===l?'a':''}">${langName(x)}</button>`).join('')}</div>${V.length?`<div class="k">${V.map(v=>`<div class="i"><button class="tx1" data-do="v:${esc(v.n)}"><span><b>${v.t}</b><small>${v.d}</small></span></button><button class="u" data-do="p:${esc(v.n)}" aria-label="${T('Tijaabi')}">${pi('play',20)}</button><button class="o ${v.n===c?'on':''}" data-do="v:${esc(v.n)}"></button></div>`).join('')}</div>`:`<div class="nt">${WEB&&l==='so'?T('Codka Soomaaligu wuxuu ku jiraa taleefanka.'):T('Codka luqaddan taleefanka kuma jiro.')}</div>`}${l==='so'||WEB?'':`<button class="bt x" data-do="more">${T('Codad kale taleefanka ku dar')}</button>`}<div class="k"><button class="i" data-do="rate"><span><b>${T('Xawaaraha')}</b></span><b>${D.set.vr||1}×</b>${GO}</button></div>`]},
 on(){if(!VOX.length)loadVoices()},l(x){ST[ST.length-1][1]=x;re()},v(n){const l=ST[ST.length-1][1]||'so',p=voPick();p[l]=n;nat('ks','vo',JSON.stringify(p));re();this.p(n)},p(n){const l=ST[ST.length-1][1]||'so',o=voPick(),q=o[l];o[l]=n;nat('ks','vo',JSON.stringify(o));const c=voCfg(l);if(q===undefined)delete o[l];else o[l]=q;nat('ks','vo',JSON.stringify(o));rdCmd({c:'say',t:spk(PRV[l],l),v:c})},
 more(){nat('ttsSet')},rate(){rateSheet()},leave(){rdCmd({c:'hush'})}};
PG.vlang={h(){return[hd(T('Luqad iyo cod'),T('Codka uu Shihaab kugula hadlo')),`<div class="k">${VLN.map(l=>{const V=voicesOf(l),c=voPick()[l],v=V.find(x=>x.n===c)||V[0];return`<button class="i" data-go="voice:${l}"><span><b>${langName(l)}</b><small>${T('Bilaash')}</small></span><small>${v?v.t.split(' · ').pop():T('Lama helin')}</small>${GO}</button>`}).join('')}</div><div class="nt">${T('Dhammaan codadku waa bilaash. Lacag kaama baxayso.')}</div>`]},on(){if(!VOX.length)loadVoices()}};
