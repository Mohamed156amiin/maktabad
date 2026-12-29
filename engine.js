'use strict';
/* Bütün kitap türleri tek düzene çevrilir: sabit sayfalar. PW: sayfanın mantıksal genişliği. */
const PW=400,FH=620,MX=34,MT=46,MB=42;
const FF=['Literata:literata:400-normal:400-italic:700-normal','Amiri:amiri-arabic','Calibri:carlito:400-normal:400-italic:700-normal','Carlito:carlito:400-normal:400-italic:700-normal','Cambria:caladea:400-normal:400-italic:700-normal','Times New Roman:tinos:400-normal:400-italic:700-normal','Times:tinos:400-normal:700-normal','Arial:arimo:400-normal:400-italic:700-normal','Helvetica:arimo:400-normal:700-normal'];
const FCSS=FF.map(x=>{const[n,f,...v]=x.split(':');if(f==='amiri-arabic')return['400','700'].map(w=>`@font-face{font-family:Amiri;font-weight:${w};src:url(${BASE}f/amiri-arabic-${w}-normal.woff2)}`).join('');
 return v.map(k=>{const[w,s]=k.split('-');const sets=f==='literata'&&!(w==='700'&&s==='italic')?['latin','latin-ext','cyrillic']:['latin','latin-ext'];const R={latin:'U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2000-206F,U+20AC,U+2122,U+2212','latin-ext':'U+100-130,U+132-151,U+154-2BA,U+1E00-1EFF,U+20A0-20AB,U+20AD-20C0',cyrillic:'U+301,U+400-45F,U+490-491,U+4B0-4B1,U+2116'};
  return sets.map(z=>`@font-face{font-family:'${n}';font-weight:${w};font-style:${s};src:url(${BASE}f/${f}-${z}-${w}-${s}.woff2);unicode-range:${R[z]}}`).join('')}).join('')}).join('');
const FLOW=rtl=>`${FCSS}
html{box-sizing:content-box!important;width:${PW-2*MX}px!important;height:${FH-MT-MB}px!important;padding:${MT}px ${MX}px ${MB}px!important;margin:0 ${rtl?'0 0 auto':'auto 0 0'}!important;column-width:${PW-2*MX}px!important;column-gap:${2*MX}px!important;column-fill:auto!important;overflow:hidden!important;font:20px/1.5 Literata,Amiri,serif;color:#111;background:none!important;-webkit-text-size-adjust:100%;overflow-wrap:break-word;max-width:none!important;min-width:0!important}
${rtl?'html{font:22px/1.7 Amiri,Literata,serif}':''}
body{margin:0!important;padding:0!important;max-width:none!important;width:auto!important;height:auto!important;min-height:0!important;background:none!important;position:static!important;columns:auto!important;${rtl?'direction:rtl!important;text-align:right;':''}}
img,svg,video{max-width:100%!important;max-height:${FH-MT-MB-4}px!important;object-fit:contain;break-inside:avoid}table{max-width:100%;border-collapse:collapse}pre,code{white-space:pre-wrap!important;font-size:.85em}h1,h2,h3,h4{line-height:1.25;break-after:avoid}a{color:inherit;text-decoration:none}p{orphans:2;widows:2}
::highlight(c0){background:#ffd75e;color:#111}::highlight(c1){background:#9fe0b5;color:#111}::highlight(c2){background:#a9cdf7;color:#111}::highlight(c3){background:#f7b6c6;color:#111}::selection{background:#ffd75e99}
*{-webkit-touch-callout:none}`;
const extOf=n=>(n.match(/\.([a-z0-9]{2,5})$/i)?.[1]||'').toLowerCase();
async function sniff(url,name){const h=new Uint8Array(await(await fetch(url+'?f=0&t=80')).arrayBuffer()),s=String.fromCharCode(...h),e=extOf(name);
 if(s.startsWith('%PDF')||e==='pdf')return'pdf';if(s.slice(60,68)==='BOOKMOBI')return e==='azw3'?'azw3':'mobi';
 if(s.startsWith('PK')){if(e==='docx'||e==='epub')return e;if(e==='fbz'||name.endsWith('.fb2.zip'))return'fbz';await lib('lib/eng.js');const z=await ENG.JSZip.loadAsync(await(await fetch(url)).blob());if(z.file('word/document.xml'))return'docx';if(z.file('META-INF/container.xml'))return'epub';throw Error('nooc')}
 if(s.startsWith('\xD0\xCF\x11\xE0'))throw Error('doc');if(e==='fb2'||/FictionBook/.test(s))return'fb2';if(e==='txt'||e==='text'||e==='md')return'txt';if(e==='azw'||e==='kfx')throw Error('DRM');throw Error('nooc')}
const isAr=s=>{const a=(s.match(/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/g)||[]).length,l=(s.match(/\p{L}/gu)||[]).length;return l>20&&a/l>.5};
const PK={};async function pak(d,f){const[b,i]=await(PK[d]=PK[d]||Promise.all([fetch(BASE+'lib/'+d+'.bin').then(r=>r.arrayBuffer()),fetch(BASE+'lib/'+d+'.json').then(r=>r.json())]));if(!i[f])throw Error('pak '+f);return new Uint8Array(b.slice(i[f][0],i[f][0]+i[f][1]))}
let measHost;
function frame(src,w,h){const f=document.createElement('iframe');f.setAttribute('sandbox','allow-same-origin');f.setAttribute('scrolling','no');f.style.cssText=`width:${w}px;height:${h}px;border:0;position:absolute;left:0;top:0`;
 if(src.url)f.src=src.url;else f.srcdoc=src.html;return f}
const onload_=f=>new Promise((r,j)=>{const t=setTimeout(()=>r(),15000);f.onload=()=>{clearTimeout(t);r()}});
class Eng{
 constructor(b,fmt,url){this.b=b;this.fmt=fmt;this.url=url;this.rtl=!!b.rtl;this.units=b.units||null}
 async open(){const f=this.fmt;
  if(f==='pdf'){await lib('lib/pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc=BASE+'lib/pdf.worker.min.js';
   const size=+this.b.size,url=this.url,first=new Uint8Array(await(await fetch(url+'?f=0&t='+Math.min(size,65536))).arrayBuffer());
   const rt=new pdfjsLib.PDFDataRangeTransport(size,first);let dead=0;rt.requestDataRange=(a,e)=>{if(!dead)fetch(`${url}?f=${a}&t=${e}`).then(r=>r.arrayBuffer()).then(x=>{if(!dead)rt.onDataRange(a,new Uint8Array(x))}).catch(e=>logErr('pdf '+e.message))};
   const k=pdfjsLib.getDocument({range:rt,length:size,rangeChunkSize:262144,disableAutoFetch:true,disableStream:true,isEvalSupported:false,cMapUrl:'x/',cMapPacked:true,standardFontDataUrl:'x/',useWorkerFetch:false,CMapReaderFactory:class{async fetch({name}){return{cMapData:await pak('cmaps',name+'.bcmap'),compressionType:1}}},StandardFontDataFactory:class{async fetch({filename}){return pak('standard_fonts',filename)}}});
   k.onPassword=(cb,why)=>{ask(why===2?T('Furaha sax ma aha. Isku day mar kale.'):T('Faylkan wuxuu leeyahay fure.'),T('Fur'),v=>cb(v),{html:'<input class="in" type="password" style="margin-bottom:14px">',cancel:()=>{this.close();this.rej?.(Error('fure'))}})};
   this.task=k;this.pdf=await Promise.race([k.promise,new Promise((_,j)=>this.rej=j)]);this.n=this.pdf.numPages;this.kill=()=>{dead=1;k.destroy()};
   const p1=await this.pdf.getPage(1),v=p1.getViewport({scale:1});this.base=[PW,Math.round(PW*v.height/v.width)];this.sz={};try{this.m=(await this.pdf.getMetadata()).info||{}}catch(e){this.m={}}
   return this}
  await lib('lib/eng.js');const blob=await(await fetch(this.url)).blob();
  if(f==='docx')await this.docx(blob);
  else if(f==='txt')await this.txt(blob);
  else{let k;const file=new File([blob],this.b.file||'a.'+f);
   if(f==='epub')k=await ENG.epub(blob);else if(f==='fb2')k=await ENG.fb2(blob);else if(f==='fbz'){const z=await ENG.JSZip.loadAsync(blob),e=Object.keys(z.files).find(x=>x.endsWith('.fb2'));k=await ENG.fb2(new Blob([await z.file(e).async('arraybuffer')]))}
   else k=await ENG.mobi(file);
   this.k=k;this.sec=k.sections.filter(s=>s.linear!=='no');if(!this.sec.length)this.sec=k.sections;const u={};this.src=async i=>({url:u[i]=u[i]||await this.sec[i].load()});this.nu=this.sec.length;
   const m=k.metadata||{};const str=x=>typeof x==='string'?x:x&&typeof x==='object'&&!Array.isArray(x)?(x.name?str(x.name):Object.values(x).find(v=>typeof v==='string')||''):Array.isArray(x)?x.map(str).filter(Boolean).join(', '):'';
   this.m={Title:str(m.title),Author:str(m.author),Lang:str(m.language).slice(0,2).toLowerCase(),Pub:str(m.publisher)}}
  if(this.units)this.setU(this.units);return this}
 setU(u){this.units=u;this.start=[];let s=0;for(const n of u){this.start.push(s);s+=n}this.n=s}
 async txt(blob){const buf=await blob.arrayBuffer();let s;const h=new Uint8Array(buf.slice(0,3));try{s=h[0]===0xff&&h[1]===0xfe?new TextDecoder('utf-16le').decode(buf):h[0]===0xfe&&h[1]===0xff?new TextDecoder('utf-16be').decode(buf):new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch(e){s=new TextDecoder('windows-1256').decode(buf);if(!isAr(s.slice(0,9000)))s=new TextDecoder(this.b.lang==='tr'?'windows-1254':'windows-1252').decode(buf)}
  s=s.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');this.sample=s.slice(0,6000);let ps=s.split(/\n\s*\n/);if(ps.length<3)ps=s.split('\n');const ch=[];let c='',l=0;for(const p of ps){c+=`<p>${esc(p.trim()).replace(/\n/g,/\n.{0,48}\n/.test(p)?'<br>':' ')}</p>`;l+=p.length;if(l>18000){ch.push(c);c='';l=0}}if(c)ch.push(c);
  this.src=async i=>({html:`<!DOCTYPE html><meta charset="utf-8"><style>p{margin:0 0 .7em;text-indent:1.2em}</style><body>${ch[i]}</body>`});this.nu=ch.length;this.m={}}
 async docx(blob){const box=document.createElement('div'),st=document.createElement('div');box.className='meas';document.body.append(box);
  try{const z=await ENG.JSZip.loadAsync(blob);const core=await z.file('docProps/core.xml')?.async('string')||'';const g=t=>new DOMParser().parseFromString(core||'<a/>','text/xml').getElementsByTagName(t)[0]?.textContent||'';this.m={Title:g('dc:title'),Author:g('dc:creator')};
   const th=Object.keys(z.files).find(x=>/docProps\/thumbnail\.(jpe?g|png)/i.test(x));if(th)this.thumb=new Blob([await z.file(th).async('arraybuffer')],{type:'image/jpeg'});
   await ENG.docx(blob,box,st,{className:'dx',inWrapper:false,breakPages:true,ignoreLastRenderedPageBreak:false,useBase64URL:true,experimental:true,renderComments:false,renderChanges:false});
   const css=st.innerHTML,secs=$$('section.dx',box);this.sample=(box.textContent||'').slice(0,6000);
   this.dx=secs.map(s=>{const w=parseFloat(s.style.width)*(s.style.width.endsWith('pt')?4/3:1)||794,h=parseFloat(s.style.minHeight)*(s.style.minHeight.endsWith('pt')?4/3:1)||1123;return[w,h]});
   const htm=secs.map(s=>s.outerHTML);this.src=async i=>({html:`<!DOCTYPE html><meta charset="utf-8">${css}<style>${FCSS}html,body{margin:0;background:none}body{font-family:Calibri,Amiri,sans-serif}section.dx{background:none!important;margin:0!important;box-shadow:none!important;height:${this.dx[i][1]}px;min-height:0!important;overflow:visible!important}${FLOW(0).slice(FLOW(0).indexOf('::highlight(c0)'))}</style><body>${htm[i]}</body>`});this.nu=secs.length}finally{box.remove()}}
 // bir bölümü çerçeveye koyar, sayfa sayısını döndürür
 async mount(i,host){const dx=this.dx?.[i],w=dx?dx[0]:PW,h=dx?dx[1]:FH,f=frame(await this.src(i),w,h),l=onload_(f);host.append(f);await l;const d=f.contentDocument;if(!d||!d.documentElement)throw Error('bog');
  let n=1;
  if(dx){const s=$('section.dx',d),a=s&&$('article',s);if(this.rtl&&a)a.dir='rtl';await d.fonts.ready;
   if(a){const cs=d.defaultView.getComputedStyle(s),pl=parseFloat(cs.paddingLeft),pr=parseFloat(cs.paddingRight),used=$$(':scope>header,:scope>footer',s).reduce((q,e)=>q+(d.defaultView.getComputedStyle(e).position==='absolute'?0:e.offsetHeight),0),av=h-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-used,ah=a.scrollHeight;
    if(ah>av+2&&ah<=av*1.14)a.style.zoom=String(Math.floor(av/ah*1000)/1000);
    else if(ah>av+2){const cw=w-pl-pr;a.style.cssText+=`;height:${av}px;width:${cw}px;column-width:${cw}px;column-gap:${pl+pr}px;column-fill:auto;flex:none`;n=Math.max(1,Math.round((a.scrollWidth+pl+pr)/w));if(this.rtl)f.dataset.dxr=1}}}
  else{const st=d.createElement('style');st.textContent=FLOW(this.rtl);(d.head||d.documentElement).append(st);for(const e of [d.documentElement,d.body])if(e){e.removeAttribute('dir')}
   if(d.fonts)await Promise.race([Promise.all([d.fonts.load('20px Literata'),this.rtl?d.fonts.load('20px Amiri','ا'):0]).then(()=>d.fonts.ready),wait(4000)]);
   n=Math.max(1,Math.round((d.documentElement.scrollWidth+MX/2)/PW))}
  f.dataset.n=n;return{f,d,n,w,h}}
 async count(prog){if(this.fmt==='pdf')return;const box=document.createElement('div');box.className='meas';document.body.append(box);const u=[];
  try{for(let i=0;i<this.nu;i++){box.innerHTML='';let n=1;try{const m=await this.mount(i,box);n=m.n;if((this.sample||'').length<4000)this.sample=(this.sample||'')+(m.d.body?.textContent||'').slice(0,3000)}catch(e){logErr('qayb '+i+': '+e.message)}u.push(n);prog?.((i+1)/this.nu);if(i%4===3)await wait(0)}}finally{box.remove()}
  this.setU(u)}
 unit(p){let u=0;while(u+1<this.units.length&&this.start[u+1]<p)u++;return[u,p-1-this.start[u]]}
 size(p){if(this.fmt==='pdf')return this.sz[p]||this.base;if(this.dx){const[u]=this.unit(p);return[PW,Math.round(PW*this.dx[u][1]/this.dx[u][0])]}return[PW,FH]}
 // sayfayı host içine çizer. sc: ekrandaki ölçek (netlik için)
 async page(p,host,sc=1){host.dataset.p=p;
  if(this.fmt==='pdf'){const pg=await this.pdf.getPage(p),v0=pg.getViewport({scale:1});this.sz[p]=[PW,Math.round(PW*v0.height/v0.width)];const css=PW/v0.width,v=pg.getViewport({scale:css});
   const c=document.createElement('canvas');host._pg=pg;host._css=css;c.className='pc';c.style.cssText=`width:${v.width}px;height:${v.height}px`;await this.paint(pg,c,css,sc);
   const tl=document.createElement('div');tl.className='textLayer';tl.style.cssText=`width:${v.width}px;height:${v.height}px;--scale-factor:${css}`;
   host.append(c,tl);let tc;try{tc=await pg.getTextContent();await pdfjsLib.renderTextLayer({textContentSource:tc,container:tl,viewport:v,textDivs:[]}).promise}catch(e){logErr('qoraal: '+e.message)}
   host._doc=document;host._root=tl;host._u=p;host._txt=(tl.textContent||'').trim().length>3;return}
  const[u,i]=this.unit(p),m=await this.mount(u,host),dx=!!this.dx;const n=m.n,k=PW/m.w;m.f.style.width=(m.w*n)+'px';m.f.style.transformOrigin='0 0';
  let off=this.rtl?(n-1-i):i;if(dx&&this.rtl&&n>1){const s=$('section.dx',m.d);s.style.marginLeft=(m.w*(n-1))+'px'}
  if(!dx&&this.rtl)m.d.documentElement.style.setProperty('margin-left',(PW*(n-1))+'px','important');
  m.f.style.transform=`translateX(${-off*PW}px) scale(${k})`;host._doc=m.d;host._root=m.d.body;host._u=u;host._txt=true;host._f=m.f;host._x0=off*m.w;host._x1=(off+1)*m.w}
 async paint(pg,c,css,sc){let q=css*sc*Math.min(3,devicePixelRatio||1);const v0=pg.getViewport({scale:1}),mx=Math.sqrt(14e6/(v0.width*v0.height));q=Math.min(q,mx);const v=pg.getViewport({scale:q});c.width=Math.floor(v.width);c.height=Math.floor(v.height);await pg.render({canvasContext:c.getContext('2d',{alpha:false}),viewport:v}).promise}
 async repaint(host,sc){const c=$('canvas.pc',host);if(!c||!host._pg)return;const n=document.createElement('canvas');n.className='pc';n.style.cssText=c.style.cssText;await this.paint(host._pg,n,host._css,sc);if(c.isConnected)c.replaceWith(n)}
 async cover(){const fit=async(im,w0,h0)=>{const w=360,h=Math.round(Math.min(620,Math.max(400,w*h0/w0))),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);const k=Math.max(w/w0,h/h0);x.drawImage(im,(w-w0*k)/2,(h-h0*k)/2,w0*k,h0*k);return new Promise(r=>c.toBlob(r,'image/jpeg',.86))};
  try{if(this.fmt==='pdf'){const pg=await this.pdf.getPage(1),c=document.createElement('canvas'),v=pg.getViewport({scale:1}),q=540/v.width,vv=pg.getViewport({scale:q});c.width=vv.width;c.height=vv.height;await pg.render({canvasContext:c.getContext('2d',{alpha:false}),viewport:vv}).promise;return await fit(c,c.width,c.height)}
   const bl=this.thumb||await this.k?.getCover?.();if(bl){const u=URL.createObjectURL(bl);try{const i=await img(u);return await fit(i,i.naturalWidth,i.naturalHeight)}finally{URL.revokeObjectURL(u)}}}catch(e){logErr('jaldi: '+e.message)}return null}
 async toc(){try{const out=[];if(this.fmt==='pdf'){const o=await this.pdf.getOutline()||[];const w=async(a,l)=>{for(const x of a){if(out.length>300)return;let d=x.dest;try{if(typeof d==='string')d=await this.pdf.getDestination(d);const p=d&&typeof d[0]==='object'?await this.pdf.getPageIndex(d[0])+1:null;if(p)out.push([x.title,p,l])}catch(e){}if(x.items?.length&&l<2)await w(x.items,l+1)}};await w(o,0)}
   else if(this.k?.toc){const all=this.k.sections,w=async(a,l)=>{for(const x of a){if(out.length>300)return;try{const r=await this.k.resolveHref(x.href),i=this.sec.indexOf(all[r.index]);if(i>=0)out.push([x.label,this.start[i]+1,l])}catch(e){}if(x.subitems?.length&&l<2)await w(x.subitems,l+1)}};await w(this.k.toc,0)}return out}catch(e){return[]}}
 async text(){if(this.fmt==='pdf'){let s='';for(let p=1;p<=Math.min(6,this.n);p++){const t=await(await this.pdf.getPage(p)).getTextContent();s+=t.items.map(i=>i.str).join(' ')}return s}return this.sample||''}
 close(){try{this.kill?.();this.k?.destroy?.()}catch(e){}}
}
/* seçim ve işaret konumu: metindeki karakter sırası */
function offs(root,node,o){const r=root.ownerDocument.createRange();r.selectNodeContents(root);r.setEnd(node,o);return r.toString().length}
function rng(root,s,e){const w=root.ownerDocument.createTreeWalker(root,4);let n,k=0;const r=root.ownerDocument.createRange();let a=0;while(n=w.nextNode()){const l=n.length;if(!a&&k+l>s){r.setStart(n,s-k);a=1}if(a&&k+l>=e){r.setEnd(n,e-k);return r}k+=l}return null}
