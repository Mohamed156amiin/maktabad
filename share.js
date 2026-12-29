'use strict';
const PG={};
/* Paylaşma resimleri: 1080x1920 */
const CW=1080,CH=1920,U=CW/90;let SH=null;
const BGC={};
async function bgOf(k){if(BGC[k])return BGC[k];const d=DES[k];return BGC[k]=await img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${CH}" viewBox="0 0 90 160">${d.bg}</svg>`))}
let ICN;const fontsOk=()=>Promise.all(['700 40px Literata','700 40px Amiri','400 30px Roboto'].map(f=>document.fonts.load(f,'Aaşا'))).catch(()=>{});
const ffam=a=>a?'Amiri,Literata,serif':'Literata,Amiri,serif';
function lines(x,t,w){const out=[],cjk=/[\u3040-\u30ff\u4e00-\u9fff]/.test(t),W=cjk?[...t]:t.split(' '),j=cjk?'':' ';let c='';for(let q of W){while(x.measureText(q).width>w){let n=q.length-1;while(n>1&&x.measureText(q.slice(0,n)).width>w)n--;if(c){out.push(c);c=''}out.push(q.slice(0,n));q=q.slice(n)}const y=c?c+j+q:q;if(x.measureText(y).width>w&&c){out.push(c);c=q}else c=y}if(c)out.push(c);return out}
function split(t,n){if(n===1)return[t];const w=t.split(' '),L=t.length/n,o=[];let c='';for(const q of w){c=(c+' '+q).trim();if(o.length<n-1&&c.length>=L*(/[.!?؟،,;:]$/.test(q)?.86:1.05)){o.push(c);c=''}}if(c)o.push(c);return o}
/* uzunluğa göre yazı boyu; sığmazsa birden çok resim */
function fitT(x,t,k,ar){const d=DES[k],w=CW-2*d.pad*U,h=d.q[1]*U,lh=ar?1.72:1.45,mx=(ar?7:6.2)*U,mn=(ar?4.3:3.55)*U;const q=s=>ar?'«'+s+'»':'“'+s.replace(/[“”]/g,c=>c==='“'?'‘':'’')+'”';
 const sz=(p,lo)=>{for(let f=mx;f>=lo;f*=.96){x.font=`700 ${f}px ${ffam(ar)}`;const l=lines(x,p,w);if(l.length*f*lh<=h)return f}return 0};
 for(let n=1;n<=12;n++){const P=split(t,n).map((s,i,a)=>q((i?'… ':'')+s+(i<a.length-1?' …':'')));const f=Math.min(...P.map(p=>sz(p,mn)));if(f)return{P,f,lh}}return{P:[q(t.slice(0,2400)+'…')],f:mn*.8,lh}}
async function drawShare(k,s){await fontsOk();const d=DES[k],b=book(s.b)||{},ar=s.t?isAr(s.t+s.t+s.t):!!b.rtl,bg=await bgOf(k);ICN=ICN||await img('icon.png');let cv=null;if(b.cover)try{cv=await img(BASE+'c/'+b.id+'.jpg?'+b.cover)}catch(e){}
 if(!cv){try{const g=genCov(b).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="300" height="435"');cv=await img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(g))}catch(e){}}
 const mc=document.createElement('canvas').getContext('2d'),F=s.im?{P:[null]}:fitT(mc,s.t,k,ar),out=[];
 for(let i=0;i<F.P.length;i++){const c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d');x.drawImage(bg,0,0,CW,CH);x.textBaseline='middle';
  // üst: simge, ad, isim
  x.font=`700 ${5*U}px Literata,serif`;const tw=x.measureText('Maktabad').width,iw=8*U,gp=1.7*U,x0=(CW-tw-iw-gp)/2;x.save();x.beginPath();x.roundRect?.(x0,7*U,iw,iw,1.8*U);x.clip();x.drawImage(ICN,x0,7*U,iw,iw);x.restore();x.fillStyle=d.top;x.textAlign='left';x.fillText('Maktabad',x0+iw+gp,11.2*U);
  const nm=meName();if(nm){let f=3.4*U;x.font=`500 ${f}px Roboto,Amiri,sans-serif`;while(x.measureText(nm).width>CW-24*U&&f>20){f*=.95;x.font=`500 ${f}px Roboto,Amiri,sans-serif`}x.textAlign='center';x.fillText(nm,CW/2,18.2*U)}
  // alıntı
  const qy=d.q[0]*U,qh=d.q[1]*U;if(s.im){const w0=CW-2*(d.pad-2)*U,r=Math.min(w0/s.im.width,qh/s.im.height),w=s.im.width*r,h=s.im.height*r,px=(CW-w)/2,py=qy+(qh-h)/2;x.save();x.shadowColor='#0005';x.shadowBlur=24;x.fillStyle='#fff';x.fillRect(px-14,py-14,w+28,h+28);x.restore();x.drawImage(s.im,px,py,w,h)}
  else{x.fillStyle=d.ink;x.textAlign='center';x.direction=ar?'rtl':'ltr';x.font=`700 ${F.f}px ${ffam(ar)}`;const l=lines(x,F.P[i],CW-2*d.pad*U),H=F.f*F.lh;let y=qy+(qh-l.length*H)/2+H/2;for(const t of l){x.fillText(t,CW/2,y);y+=H}}
  // alt: kapak, kitap, yazar, sayfa
  const cw=17*U,ch=cv?Math.min(26*U,cw*cv.height/cv.width):24.6*U,by=CH-d.b*U-ch,rt=!!b.rtl||ar,cx=rt?CW-d.l*U-cw:d.l*U;x.direction=rt?'rtl':'ltr';if(cv){x.save();x.shadowColor='#0008';x.shadowBlur=22;x.shadowOffsetY=6;x.fillStyle='#fff';x.fillRect(cx,by,cw,ch);x.restore();x.drawImage(cv,cx,by,cw,ch)}
  const tx=rt?cx-4*U:cx+cw+4*U,pill=F.P.length>1,avail=(rt?tx-9*U:CW-9*U-tx)-(pill?12*U:0);x.textAlign=rt?'right':'left';let tf=4.8*U,tl;x.fillStyle=d.ac;do{x.font=`700 ${tf}px ${ffam(rt)}`;tl=lines(x,b.title||'',avail);tf*=.94}while(tl.length>2&&tf>2.9*U);tf/=.94;if(tl.length>3){tl=tl.slice(0,3);tl[2]+='…'}
  const rows=tl.map(t=>[t,x.font,d.ac,tf*1.22]);const sf=3.5*U,sft=`500 ${sf}px Roboto,Amiri,sans-serif`;if(b.author){x.font=sft;const a=lines(x,b.author,avail);rows.push([a[0]+(a[1]?'…':''),sft,d.bot,sf*1.4])}if(s.p)rows.push([b.lang==='ar'?'صفحة '+s.p.toLocaleString('ar-EG',{useGrouping:false}):T('Bogga')+' '+s.p,sft,d.bot,sf*1.4]);
  let y=by+ch/2-rows.reduce((a,r)=>a+r[3],0)/2;for(const r of rows){x.font=r[1];x.fillStyle=r[2];x.fillText(r[0],tx,y+r[3]/2);y+=r[3]}
  if(pill){x.direction='ltr';x.font=`700 ${3.4*U}px Roboto`;x.textAlign='center';x.fillStyle=x.strokeStyle=d.bot;const px=rt?9*U+5*U:CW-14*U,py=by+ch/2;x.lineWidth=2.5;x.beginPath();x.roundRect?.(px-5.4*U,py-3*U,10.800*U,6*U,3*U);x.stroke();x.fillText(`${i+1} / ${F.P.length}`,px,py+2)}
  out.push(c)}
 return out}
function openShare(s){SH=s;if(R.on){$('#rd').style.display='none';bars()}ST.push(['share']);render()}
const SHT=k=>`<button class="${D.set.des===k?'on':''}" data-do="k:${k}"><canvas data-th="${k}" width="162" height="288"></canvas></button>`;
async function thumbs(m){const tok=SH.tok=(SH.tok||0)+1,s=SH;for(const c of $$('[data-th]',m)){if(s!==SH||!c.isConnected)return;try{const k=+c.dataset.th;const t=s.thumb?.[k]||(await drawShare(k,s))[0];if(!s.thumb)s.thumb={};if(!s.thumb[k]){const q=document.createElement('canvas');q.width=270;q.height=480;q.getContext('2d').drawImage(t,0,0,270,480);s.thumb[k]=q}c.width=270;c.height=480;c.getContext('2d').drawImage(s.thumb[k],0,0)}catch(e){logErr('naqshad: '+e.message)}await wait(0)}}
PG.share={h(){if(!SH)return[hd(T('La wadaag')),''];const k=D.set.des,a=[0,1,4,9,16];if(!a.includes(k))a[0]=k;return[hd(T('La wadaag'),`<span id="shs">…</span>`,SH.t?`<button class="rf" data-do="ed">${ic('pen',22)}</button>`:''),`<div class="shp" id="shp"></div><h2><em>${T('Naqshadaha')}</em><button data-go="designs">${DES.length} · ${T('arag dhammaan')} ›</button></h2><div class="thb">${a.map(SHT).join('')}</div><button class="bt ib" data-do="go">${ic('share',22)} ${T('La wadaag')}</button><button class="bt x ib" data-do="sv">${ic('down',22)} ${T('Sawir ahaan u kaydi')}</button>`]},
 async on(m){if(!SH)return;const s=SH;try{const c=await drawShare(D.set.des,s);if(s!==SH)return;s.cs=c;const p=$('#shp',m);if(!p)return;p.innerHTML='';for(const x of c){x.className='shc';p.append(x)}p.classList.toggle('many',c.length>1);$('#shs').textContent=c.length>1?c.length+' '+T('sawir'):T('Sawirka waa diyaar')}catch(e){logErr('sawir: '+e.message);toast(T('Sawirka lama samayn karo.'))}thumbs(m)},
 k(k){D.set.des=+k;save();re()},
 ed(){ask(T('Wax ka beddel qoraalka'),T('Hagaag'),v=>{v=v.replace(/\s+/g,' ').trim();if(v){SH.t=v;SH.thumb=null;re()}},{html:`<textarea class="in" rows="8" dir="auto" style="margin-bottom:14px">${esc(SH.t)}</textarea>`})},
 async files(){busy(T('Sawirka waa la diyaarinayaa'));const o=[];try{const n=(book(SH.b)?.title||'Maktabad').replace(/[^\p{L}\p{N} ]/gu,'').trim().slice(0,40)||'Maktabad';for(let i=0;i<SH.cs.length;i++){const f=`t/${n} ${SH.p||''}${SH.cs.length>1?' ('+(i+1)+')':''}.png`.replace(/ +/g,' ').replace(/[()]/g,'');await putBlob(f,await new Promise(r=>SH.cs[i].toBlob(r,'image/png')));o.push(f)}}finally{busy()}return o},
 async go(){if(!SH?.cs)return;const f=await this.files();nat('share',JSON.stringify(f),'image/png')},async sv(){if(!SH?.cs)return;let ok=1;for(const f of await this.files())ok=nat('savePic',f)&&ok;toast(ok?T('Sawirku wuxuu ku jiraa Gallery, galka Maktabad'):T('Sawirka lama kaydin karo.'),3500)}};
PG.designs={h:()=>[hd(T('Naqshadaha'),DES.length),`<div class="dsg">${DES.map((d,k)=>`<div>${SHT(k)}<small>${k+1}</small></div>`).join('')}</div>`],on:m=>{if(SH)thumbs(m)},k(k){D.set.des=+k;save();back()}};
