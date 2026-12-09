{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'$'+Math.round(+n||0).toLocaleString('es-CL');
const KEY='boda-preview-v2';

/* ---------- ilustraciones ---------- */
{
  const L=(id,a,b,ang)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${Math.cos(ang||1.2).toFixed(2)}" y2="${Math.sin(ang||1.2).toFixed(2)}"><stop offset="0" style="stop-color:${a}"/><stop offset="1" style="stop-color:${b}"/></linearGradient>`;
  const R=(id,a,b,cx,cy)=>`<radialGradient id="${id}" cx="${cx||.5}" cy="${cy||.5}" r=".7"><stop offset="0" style="stop-color:${a}"/><stop offset="1" style="stop-color:${b}"/></radialGradient>`;
  let d='';
  d+=R('gPA','color-mix(in srgb,var(--p2) 25%,#fff)','var(--p2)',.5,.9);
  d+=R('gPB','#fff','color-mix(in srgb,var(--p2) 55%,#fff)',.5,.8);
  d+=R('gPC','color-mix(in srgb,var(--p) 70%,#fff)','var(--p)');
  d+=R('gWA','#fff','#f1e4f3',.5,.85);
  d+=L('gLeaf','#9bb79f','#4f6f5a',.4);
  d+=L('gGold','#f7e3a1','#a8761c',1);
  d+=L('gGold2','#fff4cf','#c99a3a',1);
  d+=L('gSil','#ffffff','#9aa0b8',1);
  d+=`<radialGradient id="gSeal" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>`;
  d+=L('gArch','color-mix(in srgb,var(--p2) 22%,var(--surf))','color-mix(in srgb,var(--p2) 45%,var(--surf))',1.57);
  d+=L('gArchIn','var(--surf)','color-mix(in srgb,var(--p2) 18%,var(--surf))',1.57);
  d+=L('gCake','#ffffff','#ece2f5',1.57);
  d+=L('gEnv','color-mix(in srgb,var(--p2) 30%,#fff)','color-mix(in srgb,var(--p2) 55%,#fff)',1.57);
  d+=L('gEnv2','color-mix(in srgb,var(--p2) 42%,#fff)','color-mix(in srgb,var(--p2) 62%,#fff)',1.57);
  d+=`<pattern id="ptLiner" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" style="fill:var(--p)"/><circle cx="7" cy="7" r="2.2" fill="#fff" opacity=".35"/><circle cx="0" cy="0" r="1.4" style="fill:var(--acc)" opacity=".7"/><circle cx="14" cy="14" r="1.4" style="fill:var(--acc)" opacity=".7"/></pattern>`;
  // peonía
  let pe='<symbol id="peony" viewBox="-50 -50 100 100" overflow="visible"><circle r="40" fill="#3a1d5a" opacity=".12" cx="3" cy="5"/>';
  for(let i=0;i<10;i++)pe+=`<ellipse cy="-26" rx="17" ry="24" fill="url(#gPA)" transform="rotate(${i*36})"/>`;
  for(let i=0;i<7;i++)pe+=`<ellipse cy="-15" rx="13" ry="17" fill="url(#gPB)" transform="rotate(${i*51+18})"/>`;
  pe+='<circle r="13" fill="url(#gPC)"/>';
  for(let i=0;i<5;i++)pe+=`<ellipse cy="-6" rx="6" ry="8" fill="url(#gPB)" opacity=".85" transform="rotate(${i*72+10})"/>`;
  pe+='</symbol>';
  // rosa blanca
  let wr='<symbol id="wrose" viewBox="-50 -50 100 100" overflow="visible"><circle r="38" fill="#3a1d5a" opacity=".1" cx="3" cy="5"/>';
  for(let i=0;i<8;i++)wr+=`<ellipse cy="-24" rx="18" ry="22" fill="url(#gWA)" transform="rotate(${i*45})"/>`;
  for(let i=0;i<5;i++)wr+=`<ellipse cy="-12" rx="12" ry="15" fill="url(#gWA)" stroke="#e7d6ea" stroke-width="1" transform="rotate(${i*72+20})"/>`;
  wr+='<circle r="7" fill="#f3e6f1"/><circle r="3.5" style="fill:var(--acc)" opacity=".8"/></symbol>';
  const leaf='<symbol id="leaf" viewBox="0 -14 46 28" overflow="visible"><path d="M0 0C10-13 32-13 46 0 32 13 10 13 0 0Z" fill="url(#gLeaf)"/><path d="M2 0H40" stroke="#c9dcc9" stroke-width="1.2" opacity=".7"/></symbol>';
  const bud='<symbol id="bud" viewBox="-20 -20 40 40" overflow="visible">'+[0,1,2,3,4].map(i=>`<circle cy="-8" r="8" fill="url(#gPB)" transform="rotate(${i*72})"/>`).join('')+'<circle r="4.5" fill="url(#gGold)"/></symbol>';
  const rings=`<symbol id="rings" viewBox="0 0 200 150" overflow="visible"><ellipse cx="100" cy="138" rx="72" ry="8" fill="#3a1d5a" opacity=".14"/>
   <circle cx="78" cy="88" r="38" fill="none" stroke="url(#gGold)" stroke-width="11"/>
   <circle cx="124" cy="92" r="33" fill="none" stroke="url(#gSil)" stroke-width="9"/>
   <path d="M108 60A38 38 0 0 1 113 100" fill="none" stroke="url(#gGold)" stroke-width="11"/>
   <path d="M52 66A33 33 0 0 1 70 54" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
   <path d="M104 70A28 28 0 0 1 116 62" fill="none" stroke="#fff" stroke-width="2.5" opacity=".8" stroke-linecap="round"/>
   <polygon points="66,46 90,46 96,38 60,38" fill="url(#gGold2)"/>
   <polygon points="60,38 66,24 90,24 96,38" fill="#eef3ff"/><polygon points="66,24 78,38 90,24" fill="#c9d4ff"/><polygon points="60,38 66,24 72,38" fill="#fff"/><polygon points="84,38 90,24 96,38" fill="#b9c3ef"/>
  </symbol>`;
  const seal=`<symbol id="seal" viewBox="0 0 400 330" overflow="visible"><path d="M200 214c9-2 15 4 22 6s12 9 11 18-7 14-9 20-11 10-20 9-15 0-21-5-12-9-11-17 2-14 7-20 12-9 21-11z" style="fill:var(--seal)"/><path d="M200 214c9-2 15 4 22 6s12 9 11 18-7 14-9 20-11 10-20 9-15 0-21-5-12-9-11-17 2-14 7-20 12-9 21-11z" fill="url(#gSeal)"/><circle cx="200" cy="240" r="17" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/><text x="200" y="246" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="17" font-weight="700" fill="#fff" fill-opacity=".85" id="sealTxt">C&amp;T</text></symbol>`;
  const envB=`<symbol id="env-back" viewBox="0 0 400 330"><rect x="0" y="130" width="400" height="200" rx="8" fill="url(#gEnv2)"/><ellipse cx="200" cy="334" rx="190" ry="8" fill="#3a1d5a" opacity=".12"/></symbol>
  <symbol id="env-flap-open" viewBox="0 0 400 330"><path d="M0 134L200 14 400 134Z" fill="url(#gEnv2)"/><path d="M18 130L200 30 382 130Z" fill="url(#ptLiner)"/></symbol>
  <symbol id="env-front" viewBox="0 0 400 330"><path d="M0 132L200 236 400 132V322Q400 330 392 330H8Q0 330 0 322Z" fill="url(#gEnv)"/><path d="M0 330L170 220Q200 204 230 220L400 330Z" fill="#fff" opacity=".22"/></symbol>
  <symbol id="env-flap-closed" viewBox="0 0 400 330"><path d="M0 132L200 248 400 132Z" fill="url(#gEnv2)"/><path d="M0 132L200 248 400 132" fill="none" stroke="#3a1d5a" stroke-opacity=".12" stroke-width="2"/></symbol>`;
  // arco floral
  let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
  let fl='',lv='';
  for(let i=0;i<=22;i++){const t=Math.PI*(1-i/22),x=180+132*Math.cos(t),y=150-132*Math.sin(t)*.95;const sc=26+rnd()*22;
    lv+=`<use href="#leaf" x="${(x-10).toFixed(0)}" y="${y.toFixed(0)}" width="${sc*1.3}" height="${sc*.8}" transform="rotate(${(rnd()*360).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
    if(i%2===0)fl+=`<use href="#${rnd()>.45?'peony':'wrose'}" x="${(x-sc/2).toFixed(0)}" y="${(y-sc/2).toFixed(0)}" width="${sc.toFixed(0)}" height="${sc.toFixed(0)}"/>`;
    else if(rnd()>.4)fl+=`<use href="#bud" x="${(x-9).toFixed(0)}" y="${(y-9).toFixed(0)}" width="18" height="18"/>`;}
  for(const [x,y] of [[48,150],[44,200],[50,250],[312,150],[316,200],[310,250]]){const sc=24+rnd()*16;lv+=`<use href="#leaf" x="${x-8}" y="${y}" width="${sc*1.3}" height="${sc*.8}" transform="rotate(${(rnd()*360).toFixed(0)} ${x} ${y})"/>`;fl+=`<use href="#${rnd()>.5?'peony':'wrose'}" x="${x-sc/2}" y="${y-sc/2}" width="${sc}" height="${sc}"/>`;}
  const arch=`<symbol id="arch" viewBox="0 0 360 330" overflow="visible"><path d="M48 330V150A132 125 0 0 1 312 150V330Z" fill="url(#gArch)"/><path d="M78 330V156A102 98 0 0 1 282 156V330Z" fill="url(#gArchIn)"/><ellipse cx="180" cy="322" rx="150" ry="10" fill="#3a1d5a" opacity=".1"/><rect x="130" y="270" width="100" height="22" rx="11" style="fill:var(--p2)" opacity=".35"/>${lv}${fl}<use href="#rings" x="112" y="190" width="136" height="102"/></symbol>`;
  // torta
  const cake=`<symbol id="cake" viewBox="0 0 220 220" overflow="visible"><ellipse cx="110" cy="210" rx="80" ry="7" fill="#3a1d5a" opacity=".14"/><rect x="40" y="194" width="140" height="10" rx="5" fill="url(#gGold)"/><rect x="100" y="186" width="20" height="10" fill="url(#gGold)"/>
   <rect x="38" y="140" width="144" height="48" rx="8" fill="url(#gCake)"/><rect x="56" y="98" width="108" height="44" rx="7" fill="url(#gCake)"/><rect x="74" y="62" width="72" height="38" rx="6" fill="url(#gCake)"/>
   <path d="M38 148q0-8 8-8h128q8 0 8 8v4q-9 10-18 0t-18 2-18-4-18 6-18-4-18 2-18-4-18 6Z" style="fill:var(--p2)" opacity=".75"/>
   <path d="M56 106q0-8 8-8h92q8 0 8 8v3q-9 9-18 0t-18 3-18-4-18 5-18-4-18 4Z" style="fill:var(--p2)" opacity=".75"/>
   <path d="M74 69q0-7 7-7h58q7 0 7 7v3q-9 8-18 0t-18 3-18-3-18 4Z" style="fill:var(--p2)" opacity=".75"/>
   <rect x="38" y="176" width="144" height="5" fill="url(#gGold)" opacity=".8"/><rect x="56" y="132" width="108" height="4" fill="url(#gGold)" opacity=".8"/>
   <use href="#leaf" x="128" y="96" width="30" height="18" transform="rotate(30 128 96)"/><use href="#leaf" x="98" y="138" width="30" height="18" transform="rotate(150 98 138)"/><use href="#leaf" x="150" y="140" width="28" height="16" transform="rotate(60 150 140)"/>
   <use href="#peony" x="124" y="80" width="34" height="34"/><use href="#wrose" x="142" y="112" width="28" height="28"/><use href="#peony" x="150" y="148" width="30" height="30"/><use href="#wrose" x="66" y="150" width="26" height="26"/><use href="#bud" x="112" y="118" width="16" height="16"/><use href="#bud" x="88" y="168" width="14" height="14"/>
   <use href="#rings" x="84" y="22" width="52" height="40"/></symbol>`;
  const gift=`<symbol id="giftbox" viewBox="0 0 44 44"><rect x="5" y="17" width="34" height="23" rx="3" fill="url(#gPA)"/><rect x="3" y="11" width="38" height="9" rx="3" style="fill:var(--p2)"/><rect x="19" y="11" width="6" height="29" fill="url(#gGold)"/><path d="M22 11c-6-9-14-5-10 0zM22 11c6-9 14-5 10 0z" fill="url(#gGold)"/></symbol>
   <symbol id="coins" viewBox="0 0 44 44"><ellipse cx="22" cy="34" rx="15" ry="5" fill="url(#gGold)"/><rect x="7" y="24" width="30" height="10" fill="url(#gGold)"/><ellipse cx="22" cy="24" rx="15" ry="5" fill="url(#gGold2)"/><rect x="11" y="14" width="22" height="9" fill="url(#gGold)"/><ellipse cx="22" cy="14" rx="11" ry="4" fill="url(#gGold2)"/></symbol>`;
  const ic=`<symbol id="i-panel" viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="10" rx="2.5"/><rect x="13" y="3" width="8" height="6" rx="2.5"/><rect x="3" y="15" width="8" height="6" rx="2.5"/><rect x="13" y="11" width="8" height="10" rx="2.5"/></symbol>
   <symbol id="i-env" viewBox="0 0 24 24"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v.3l-9 5.4-9-5.4z"/><path d="M3 10.1l9 5.4 9-5.4v6.4a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z"/></symbol>
   <symbol id="i-tbl" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="3.2" r="2.2"/><circle cx="12" cy="20.8" r="2.2"/><circle cx="3.2" cy="12" r="2.2"/><circle cx="20.8" cy="12" r="2.2"/><circle cx="5.8" cy="5.8" r="1.9"/><circle cx="18.2" cy="18.2" r="1.9"/><circle cx="18.2" cy="5.8" r="1.9"/><circle cx="5.8" cy="18.2" r="1.9"/></symbol>
   <symbol id="i-guest" viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="4.5"/><path d="M3.5 20.5c0-4.4 3.8-7.5 8.5-7.5s8.5 3.1 8.5 7.5c0 .6-.4 1-1 1h-15c-.6 0-1-.4-1-1z"/></symbol>
   <symbol id="i-plan" viewBox="0 0 24 24"><path d="M6 2.5a1 1 0 0 1 2 0V4h8V2.5a1 1 0 0 1 2 0V4h.5A2.5 2.5 0 0 1 21 6.5V8H3V6.5A2.5 2.5 0 0 1 5.5 4H6z"/><path d="M3 10h18v8.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5zm4 3v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2z"/></symbol>
   <symbol id="i-menu" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="2.6" rx="1.3"/><rect x="3" y="10.7" width="18" height="2.6" rx="1.3"/><rect x="3" y="16.4" width="12" height="2.6" rx="1.3"/></symbol>
   <symbol id="i-cfg" viewBox="0 0 24 24"><path d="M10.3 2h3.4l.5 2.6 1.8.8 2.2-1.5 2.4 2.4-1.5 2.2.8 1.8 2.6.5v3.4l-2.6.5-.8 1.8 1.5 2.2-2.4 2.4-2.2-1.5-1.8.8-.5 2.6h-3.4l-.5-2.6-1.8-.8-2.2 1.5-2.4-2.4 1.5-2.2-.8-1.8L2 13.7v-3.4l2.6-.5.8-1.8-1.5-2.2 2.4-2.4 2.2 1.5 1.8-.8zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/></symbol>
   <symbol id="i-wa" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></symbol>`;
  const logo=`<linearGradient id="gLogo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9668d6"/><stop offset="1" stop-color="#442070"/></linearGradient>
   <radialGradient id="gLogoHi" cx=".3" cy=".2" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
   <symbol id="logo" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="url(#gLogo)"/><rect width="512" height="512" rx="112" fill="url(#gLogoHi)"/><use href="#rings" x="56" y="104" width="400" height="300"/></symbol>
   <symbol id="i-piggy" viewBox="0 0 24 24"><path d="M10.5 5.5c-4.4 0-8 2.9-8 6.6 0 2.1 1.1 3.9 2.9 5.1l-.4 2.3c-.1.6.4 1.1 1 1.1h1.6c.4 0 .8-.3.9-.7l.3-1.2c.6.1 1.1.2 1.7.2h1.2c.6 0 1.2-.1 1.7-.2l.3 1.2c.1.4.5.7.9.7H17c.6 0 1.1-.5 1-1.1l-.4-2c1-.7 1.8-1.6 2.2-2.6h1c.6 0 1.1-.5 1.1-1.1v-2.2c0-.6-.5-1.1-1.1-1.1h-1c-.4-.9-1-1.7-1.8-2.4l.5-2.4c.1-.5-.4-.9-.9-.7l-2.4 1.1c-1.4-.6-3-.9-4.7-.9zm5.6 5.1a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/><rect x="8" y="2.2" width="5" height="2.6" rx="1.3"/></symbol>
   <symbol id="i-crown" viewBox="0 0 24 24"><path d="M3 7.5l4.6 3.8L12 4.5l4.4 6.8L21 7.5l-1.9 10H4.9z"/><rect x="4.8" y="18.6" width="14.4" height="2.4" rx="1.2"/></symbol>
   <symbol id="i-flower" viewBox="0 0 24 24"><circle cx="12" cy="6.2" r="4"/><circle cx="17.6" cy="10.3" r="4"/><circle cx="15.4" cy="16.9" r="4"/><circle cx="8.6" cy="16.9" r="4"/><circle cx="6.4" cy="10.3" r="4"/><circle cx="12" cy="12" r="3" fill="#fff" fill-opacity=".55"/></symbol>
   <symbol id="i-bow" viewBox="0 0 24 24"><path d="M1.5 6.5c0-.8.9-1.3 1.6-.9l7.4 4.4v4L3.1 18.4c-.7.4-1.6-.1-1.6-.9zM22.5 6.5c0-.8-.9-1.3-1.6-.9l-7.4 4.4v4l7.4 4.4c.7.4 1.6-.1 1.6-.9z"/><rect x="9.6" y="9.2" width="4.8" height="5.6" rx="1.6"/></symbol>
   <symbol id="i-dl" viewBox="0 0 24 24"><path d="M11 3.5a1 1 0 0 1 2 0v9.1l3.2-3.2a1 1 0 1 1 1.4 1.4l-4.9 4.9a1 1 0 0 1-1.4 0L6.4 10.8a1 1 0 1 1 1.4-1.4l3.2 3.2z"/><rect x="4" y="17.5" width="16" height="3" rx="1.5"/></symbol>`;
  $('#defs').innerHTML=d+pe+wr+leaf+bud+rings+seal+envB+arch+cake+gift+ic+logo;
}

/* ---------- datos de ejemplo ---------- */
function seed(){
  const fams=[['F1','Familia Rojas Vidal','Novia','H'],['F2','Familia Muñoz Soto','Novio','H'],['F3','Abuelos Rojas','Novia'],['F4','Tíos Muñoz Lagos','Novio'],['F5','Amigas de la universidad','Novia'],['F6','Amigos del colegio','Novio'],['F7','Trabajo de Camila','Novia'],['F8','Trabajo de Tomás','Novio'],['F9','Padrinos de confirmación','Ambos'],['F10','Amigos en común','Ambos']].map(([id,n,lado,fija])=>({id,n,lado,fija:fija||''}));
  const guests=[];let k=0;
  const add=(nom,fam,par,o={})=>{k++;const f=fams.find(x=>x.id===fam);const est=o.est||'C';guests.push({id:'g'+k,nom,fam,lado:f.lado,par,rol:o.rol||'',tipo:o.tipo||'Adulto',menu:o.menu||'Normal',nota:o.nota||'',est,mesa:o.mesa||'',de:o.de||'',cel:o.de?'':'+56 9 5555 '+String(1000+k*37).slice(-4),resp:est==='P'?'':`2026-11-${String(5+k%20).padStart(2,'0')}`,ts:k});return 'g'+k;};
  add('Patricio Rojas','F1','Padre de la novia',{mesa:'H',rol:'directa'});add('Marcela Vidal','F1','Madre de la novia',{menu:'Vegetariano',mesa:'H',rol:'directa'});add('Ignacio Rojas','F1','Hermano de la novia',{mesa:'H',rol:'directa'});
  add('Jorge Muñoz','F2','Padre del novio',{mesa:'H',rol:'directa'});add('Carmen Soto','F2','Madre del novio',{menu:'Sin gluten',nota:'Celíaca',mesa:'H',rol:'directa'});let f=add('Felipe Muñoz','F2','Hermano del novio',{mesa:'H',rol:'directa'});add('Daniela Araya','F2','Pareja de Felipe',{de:f,est:'P',mesa:'H'});
  add('Hernán Rojas','F3','Abuelo de la novia',{nota:'Usa silla de ruedas, dejar pasillo libre',mesa:'1'});add('Gladys Pino','F3','Abuela de la novia',{menu:'Sin gluten',mesa:'1'});
  add('Luis Muñoz','F4','Tío del novio',{mesa:'2'});add('Verónica Lagos','F4','Tía del novio',{mesa:'2'});add('Matías Muñoz','F4','Primo del novio, 8 años',{tipo:'Niño',menu:'Infantil',mesa:'2'});
  add('Valentina Herrera','F5','Amiga, madrina de anillos',{menu:'Vegano',mesa:'3',rol:'dama'});add('Javiera Castro','F5','Amiga de la novia',{mesa:'3',rol:'dama'});f=add('Constanza Díaz','F5','Amiga de la novia',{est:'P',mesa:'3'});add('Rodrigo Pérez','F5','Pareja de Constanza',{de:f,est:'P',mesa:'3'});add('Antonia Reyes','F5','Amiga de la novia',{est:'R',nota:'Vive en Madrid, no alcanza a viajar'});
  f=add('Diego Contreras','F6','Amigo, padrino de matrimonio',{mesa:'4',rol:'caballero'});add('Catalina Ortiz','F6','Pareja de Diego',{de:f,mesa:'4'});add('Sebastián Morales','F6','Amigo del novio',{mesa:'4',rol:'caballero'});f=add('Nicolás Silva','F6','Amigo del novio',{est:'P',mesa:'4'});add('','F6','Acompañante',{de:f,est:'P',mesa:'4'});
  add('Francisca Núñez','F7','Compañera de trabajo');f=add('Paula Espinoza','F7','Compañera de trabajo',{menu:'Vegetariano',est:'P'});add('','F7','Acompañante',{de:f,est:'P'});add('Andrés Tapia','F7','Jefe de Camila');
  add('Cristóbal Vega','F8','Compañero de trabajo');add('Macarena Guzmán','F8','Compañera de trabajo');add('Pablo Gutiérrez','F8','Compañero de trabajo',{est:'R'});
  add('Rosa Fuentealba','F9','Madrina de ambos',{mesa:'1'});add('Héctor Riquelme','F9','Padrino de ambos',{menu:'Sin gluten',mesa:'1'});
  add('Josefa Lagos','F10','Amiga de ambos');add('Benjamín Soto','F10','Amigo de ambos',{est:'P'});
  return {v:2,seq:k,boda:{novia:'Camila',novio:'Tomás',fecha:'2027-03-13',hora:'17:00',lugar:'Casona Los Aromos, Pirque',ofic:'Carolina Méndez',ofTipo:'Oficial del Registro Civil',ofCel:'+56 9 5555 4321'},fams,guests,
    tables:[['H','Mesa de honor'],['1','Mesa 1'],['2','Mesa 2'],['3','Mesa 3'],['4','Mesa 4'],['5','Mesa 5']].map(([id,n])=>({id,n,cap:10})),tseq:5,defCap:10,
    prov:[['lugar','Lugar del evento','Casona Los Aromos',2800000,1400000],['banq','Banquetería','Banquetería Sabores del Valle',5600000,2000000],['deco','Decoración','Flores de Lavanda',1200000,600000],['dj','DJ','DJ Matías Ruiz',650000,200000],['anim','Animador','',0,0],['foto','Fotografía','Luz de Tarde Fotografía',1100000,550000],['cere','Ceremonia (quien los casa)','Registro Civil',0,0]].map(([k,l,prov,costo,pag])=>({k,l,prov,costo,pag})),
    gifts:[{id:'r1',g:'g4',tipo:'Dinero',est:'Entregado',monto:300000,desc:''},{id:'r2',g:'g13',tipo:'Objeto',est:'Lo dará',monto:0,desc:'Juego de copas de cristal'},{id:'r3',g:'g26',tipo:'Dinero',est:'Lo dará',monto:100000,desc:''},{id:'r4',g:'g30',tipo:'Objeto',est:'Entregado',monto:0,desc:'Batidora'}],rseq:4,
    cfg:{fs:'m',pal:'morado',mode:'system',motion:'on',dens:'c'}};
}
/* ---------- guardado: Google Sheets (Apps Script) o este navegador ---------- */
const GAS=typeof google!=='undefined'&&google.script&&google.script.run;
const CFGKEY='boda-cfg';
const DEFCFG={fs:'m',pal:'morado',mode:'system',motion:'on',dens:'c'};
const loadCfg=()=>{try{return Object.assign({},DEFCFG,JSON.parse(localStorage.getItem(CFGKEY))||{});}catch(e){return Object.assign({},DEFCFG);}};
function blank(){
  const s=seed();
  return {v:2,seq:0,boda:{novia:'Novia',novio:'Novio',fecha:'',hora:'',lugar:''},fams:[],guests:[],
    tables:[{id:'H',n:'Mesa de honor',cap:10},{id:'1',n:'Mesa 1',cap:10}],tseq:1,defCap:10,
    prov:s.prov.map(x=>({k:x.k,l:x.l,prov:'',costo:0,pag:0})),gifts:[],rseq:0,cfg:loadCfg()};
}
/* Sincronización: ambas versiones (Apps Script y GitHub) leen y escriben la misma planilla.
   Solo se envían los registros que cambiaron, así dos personas pueden editar a la vez. */
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const clone=o=>JSON.parse(JSON.stringify(o));
const TABS={fams:'id',guests:'id',tables:'id',prov:'k',gifts:'id',ahorros:'id'};
const EMPTY=()=>({v:2,boda:{},meta:{},fams:[],guests:[],tables:[],prov:[],gifts:[],ahorros:[]});
const CONNKEY='boda-conexion',CACHEKEY='boda-cache';
/* Enlace de la aplicación web de Apps Script: todo se guarda siempre en la nube (Google Sheets) */
const NUBE='https://script.google.com/macros/s/AKfycbyjgJJMh3f_lBKusxB_EFsa7Dsq_CNscCFQu0GC7kkcfL4nhNnZx6X6qt18TuIPb-s2/exec';
let CONN={};try{CONN=JSON.parse(localStorage.getItem(CONNKEY))||{};}catch(e){}
if(!GAS&&!CONN.u)CONN.u=NUBE;
const REMOTE=()=>!!(GAS||CONN.u)&&!!CONN.k;
function migrate(s){
  s.boda=Object.assign({novia:'Novia',novio:'Novio',fecha:'',hora:'',lugar:'',ofic:'',ofTipo:'',ofCel:''},s.boda||{});
  s.meta=Object.assign({defCap:s.defCap||10},s.meta||{});s.defCap=s.meta.defCap;
  ['fams','guests','tables','prov','gifts','ahorros'].forEach(t=>{s[t]=s[t]||[];});
  s.guests.forEach(g=>{if(g.rol==null)g.rol='';});
  if(!s.prov.some(p=>p.k==='cere'))s.prov.push({k:'cere',l:'Ceremonia (quien los casa)',prov:'',costo:0,pag:0});
  return s;
}
const cs=o=>JSON.stringify(o,Object.keys(o).sort());
function diff(a,b){
  const ops=[];a=a||EMPTY();
  for(const [t,key] of Object.entries(TABS)){
    const A=new Map((a[t]||[]).map(r=>[r[key],cs(r)])),B=new Set();
    for(const r of b[t]||[]){B.add(r[key]);if(A.get(r[key])!==cs(r))ops.push({t,put:r});}
    for(const k of A.keys())if(!B.has(k))ops.push({t,del:k});
  }
  const bo={};for(const k in b.boda)if(((a.boda||{})[k]||'')!==(b.boda[k]||''))bo[k]=b.boda[k];
  if(Object.keys(bo).length)ops.push({t:'boda',v:bo});
  const dc=b.defCap!=null?b.defCap:(b.meta||{}).defCap;if(dc!=null&&(a.meta||{}).defCap!==dc)ops.push({t:'meta',v:{defCap:dc}});
  return ops;
}
function applyOps(d,ops){
  for(const o of ops){
    if(o.t==='boda'){d.boda=Object.assign(d.boda||{},o.v);continue;}
    if(o.t==='meta'){d.meta=Object.assign(d.meta||{},o.v);continue;}
    const key=TABS[o.t],arr=d[o.t]=d[o.t]||[];
    if(o.del!=null){const i=arr.findIndex(r=>r[key]===o.del);if(i>=0)arr.splice(i,1);}
    else{const i=arr.findIndex(r=>r[key]===o.put[key]);if(i>=0)arr[i]=o.put;else arr.push(o.put);}
  }
  return d;
}
function remote(accion,extra){
  const req=Object.assign({k:CONN.k,accion},extra||{});
  if(GAS)return new Promise((res,rej)=>google.script.run.withSuccessHandler(t=>{const r=JSON.parse(t);r.ok?res(r.data):rej(r);}).withFailureHandler(e=>rej({error:'red',message:(e&&e.message)||String(e)})).rpc(JSON.stringify(req)));
  return fetch(CONN.u,{method:'POST',body:JSON.stringify(req)}).then(r=>r.json()).then(r=>{if(!r.ok)throw r;return r.data;},e=>{throw e&&e.error?e:{error:'red',message:String(e)};});
}
let S=null,base=null,saveT=null,inflight=false,needRender=false;
function setSync(t,cls){const el=$('#sync');if(el){el.textContent=t;el.className='sync '+(cls||'');}}
const syncOk=()=>setSync(REMOTE()?'Sincronizado con Google Sheets':'Guardado solo en este dispositivo',REMOTE()?'ok':'');
function cache(){try{localStorage.setItem(REMOTE()?CACHEKEY:KEY,JSON.stringify(REMOTE()?{S,base}:S));}catch(e){}}
function save(){
  try{localStorage.setItem(CFGKEY,JSON.stringify(S.cfg));}catch(e){}
  S.meta=S.meta||{};S.meta.defCap=S.defCap;cache();
  if(!REMOTE())return;
  setSync('Guardando…','w');clearTimeout(saveT);saveT=setTimeout(flush,600);
}
async function flush(){
  saveT=null;if(inflight)return;
  const ops=diff(base,S);if(!ops.length){syncOk();return;}
  inflight=true;const sent=clone(S);
  try{
    const data=migrate(await remote('aplicar',{ops}));
    const pend=diff(sent,S),merged=applyOps(clone(data),pend);merged.cfg=S.cfg;
    const others=diff(migrate(applyOps(clone(base||EMPTY()),ops)),data).length>0;
    base=data;S=migrate(merged);cache();syncOk();
    if(others)softRender();
  }catch(e){
    if(e&&e.error==='clave'){CONN.k='';saveConn();lock('La clave cambió. Escríbela de nuevo.');}
    else setSync('Sin conexión: los cambios se guardarán al volver internet.','bad');
  }finally{inflight=false;if(!saveT&&diff(base,S).length&&!document.hidden)saveT=setTimeout(flush,1500);}
}
async function pull(){
  if(!REMOTE()||inflight||saveT||!S)return;
  if(diff(base,S).length){flush();return;}
  try{const data=migrate(await remote('cargar')||EMPTY());if(diff(base,data).length){base=data;const c=S.cfg;S=clone(data);S.cfg=c;S.defCap=S.meta.defCap;cache();softRender();}syncOk();}
  catch(e){if(e&&e.error==='clave'){CONN.k='';saveConn();lock('La clave cambió. Escríbela de nuevo.');}else setSync('Sin conexión','bad');}
}
function softRender(){
  const a=document.activeElement;
  if(a&&a.closest&&a.closest('main')&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='radio'){needRender=true;return;}
  needRender=false;names();VIEWS[U.view]();
}
document.addEventListener('focusout',()=>setTimeout(()=>{if(needRender)softRender();},300));
setInterval(()=>{if(!document.hidden)pull();},15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pull();});
const U={view:'panel',tbl:'H',gid:null,sel:null,q:'',flt:'',ptab:'prov',showp:false,reset:false,ilado:'Novia',ifam:''};

/* ---------- utilidades ---------- */
const G=id=>S.guests.find(g=>g.id===id);
const FAM=id=>S.fams.find(f=>f.id===id)||{n:'Sin grupo',lado:'Ambos'};
const act=g=>g.est!=='R';
const hasFam=g=>!!g.fam&&S.fams.some(f=>f.id===g.fam);
const sub=g=>hasFam(g)?FAM(g.fam).n:(g.par||'');
const nm=g=>g.nom||('Acompañante de '+((G(g.de)||{}).nom||''));
const col=l=>l==='Novia'?'var(--novia)':l==='Novio'?'var(--novio)':'var(--acc)';
const ladoTxt=l=>l==='Novia'?'Novia · '+S.boda.novia:l==='Novio'?'Novio · '+S.boda.novio:'Ambos';
const ini=s=>(s||'+').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'+';
const ROL={directa:{l:'Familia directa',c:'var(--acc)',i:'i-crown'},dama:{l:'Dama de honor',c:'var(--novia)',i:'i-flower'},caballero:{l:'Caballero de honor',c:'var(--novio)',i:'i-bow'}};
const badge=(g,m)=>{const r=ROL[g.rol];if(!r)return'';const sv=`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${r.i}"/></svg>`;return m==='i'?`<span class="rbi" style="--rc:${r.c}" title="${r.l}">${sv}</span>`:`<span class="rb${m?' big':''}" style="--rc:${r.c}">${sv}${r.l}</span>`;};
const mono=(g,cls)=>`<span class="${cls||'mono'}${ROL[g.rol]?' rr':''}" style="--rc:${ROL[g.rol]?ROL[g.rol].c:'transparent'};background:linear-gradient(140deg,${col(g.lado)},color-mix(in srgb,${col(g.lado)} 55%,#2a1840))">${esc(g.nom?ini(g.nom):'+1')}</span>`;
const waNum=c=>(c||'').replace(/\D/g,'');
const waA=(cel,txt)=>cel?`<a class="wa" href="https://wa.me/${waNum(cel)}${txt?'?text='+encodeURIComponent(txt):''}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><use href="#i-wa"/></svg>${esc(cel)}</a>`:'<span class="mut">Sin celular</span>';
const at=t=>S.guests.filter(g=>g.mesa===t.id&&act(g)).sort((a,b)=>a.fam.localeCompare(b.fam)||a.ts-b.ts);
const free=t=>t.cap-at(t).length;
const TB=id=>S.tables.find(t=>t.id===id);
const fdate=s=>{if(!s)return'';const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long',year:'numeric'});};
const short=s=>{if(!s)return'';const [y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
const today=()=>{const n=new Date();return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;};
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600);};
const icon=(id,c)=>`<svg viewBox="0 0 24 24"${c?` class="${c}"`:''}><use href="#${id}"/></svg>`;

const NAV=[['panel','Panel','i-panel'],['ingreso','Ingreso','i-env'],['mesas','Mesas','i-tbl'],['invitados','Invitados','i-guest'],['plan','Planificación','i-plan'],['ahorro','Ahorro','i-piggy']];
$('#sideNav').innerHTML=NAV.map(([v,l,i])=>`<button class="navb" data-go="${v}">${icon(i)}${l}</button>`).join('');
$('#tabbar').innerHTML=NAV.slice(0,4).map(([v,l,i])=>`<button data-go="${v}">${icon(i)}${l}</button>`).join('')+`<button data-menu>${icon('i-menu')}Menú</button>`;

/* ---------- 1. panel ---------- */
function stats(){
  const v=S.guests.filter(act),c=S.guests.filter(g=>g.est==='C'),p=S.guests.filter(g=>g.est==='P'),r=S.guests.filter(g=>g.est==='R');
  const by=['Novia','Novio','Ambos'].map(l=>({l,n:v.filter(g=>g.lado===l).length,c:c.filter(g=>g.lado===l).length}));
  const cost=S.prov.reduce((s,x)=>s+(+x.costo||0),0),pag=S.prov.reduce((s,x)=>s+(+x.pag||0),0);
  return {v,c,p,r,by,cost,pag};
}
function renderPanel(){
  const st=stats(),seated=st.v.filter(g=>g.mesa).length,b=S.boda;
  const C=2*Math.PI*48;let off=0;
  const arcs=st.by.map(x=>{const len=st.v.length?x.n/st.v.length*C:0;const a=`<circle cx="60" cy="60" r="48" fill="none" stroke="${col(x.l)}" stroke-width="16" stroke-dasharray="${Math.max(0,len-2).toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}"/>`;off+=len;return a;}).join('');
  const provOk=S.prov.filter(x=>x.prov||x.costo).length,gd=S.gifts.filter(x=>x.est==='Entregado'),gp=S.gifts.filter(x=>x.est!=='Entregado');
  const full=S.tables.filter(t=>free(t)<=0).length;
  const lastG=[...S.guests].sort((a,b)=>b.ts-a.ts)[0];
  $('#v-panel').innerHTML=`
  <div class="hero"><div class="art"><svg viewBox="0 0 360 330" preserveAspectRatio="xMidYMax meet"><use href="#arch"/></svg></div>
   <div class="txt"><p class="mut">Nos casamos</p><div class="names">${esc(b.novia)} <i>&amp;</i> ${esc(b.novio)}</div>
    <p class="cap">${esc(fdate(b.fecha))} · ${esc(b.hora)}</p><p class="mut">${esc(b.lugar)}</p>${b.ofic||b.ofTipo?`<p class="mut small" style="margin-top:4px">Los casa: <b>${esc(b.ofic||'por definir')}</b>${b.ofTipo?' · '+esc(b.ofTipo):''}</p>`:''}
    <div class="cd" aria-label="Cuenta regresiva"><div><b id="cdD">0</b><span>días</span></div><div><b id="cdH">0</b><span>horas</span></div><div><b id="cdM">0</b><span>minutos</span></div><div><b id="cdS">0</b><span>segundos</span></div></div></div></div>
  <div class="kpis">
   <div class="card kpi"><b>${st.v.length}</b><span>invitados (sin contar los que no asisten)</span></div>
   <div class="card kpi"><b class="C">${st.c.length}</b><span>confirmados · ${st.v.length?Math.round(st.c.length/S.guests.filter(g=>g.est!=='R').length*100):0}%</span></div>
   <div class="card kpi"><b class="P">${st.p.length}</b><span>pendientes de confirmar</span></div>
   <div class="card kpi"><b>${fmt(st.cost)}</b><span>costo total del matrimonio</span></div>
  </div>
  <div class="grid2 sec">
   <div class="card"><h2>Invitados por lado</h2><div class="donut" style="margin-top:12px"><div class="dn"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" fill="none" stroke="var(--pale)" stroke-width="16"/>${arcs}</svg><div><b>${st.v.length}</b><span class="mut small">invitados</span></div></div>
    <div>${st.by.map(x=>`<div class="row"><span><i class="dot" style="background:${col(x.l)}"></i> ${x.l==='Ambos'?'Ambos':x.l}</span><div class="meter"><i style="width:${x.n?x.c/x.n*100:0}%;background:${col(x.l)}"></i></div><em>${x.c} de ${x.n} conf.</em></div>`).join('')}
    <p class="mut small" style="margin-top:6px">La barra muestra cuántos de cada lado ya confirmaron.</p></div></div></div>
   <div class="card"><h2>Costos</h2><div class="tot"><div><b>${fmt(st.pag)}</b><span class="mut small">pagado</span></div><div><b>${fmt(st.cost-st.pag)}</b><span class="mut small">por pagar</span></div></div>
    <div style="margin-top:10px">${S.prov.map(x=>`<div class="row"><span>${esc(x.l||'Otro costo')}</span><div class="meter"><i style="width:${x.costo?Math.min(100,x.pag/x.costo*100):0}%;background:var(--p)"></i></div><em>${x.costo?fmt(x.costo):'<span class="mut">sin definir</span>'}</em></div>`).join('')}</div></div>
  </div>
  ${(()=>{const a=ahorroTot();return `<button class="card sec mod" data-go="ahorro" style="width:100%;text-align:left;display:block"><div style="display:flex;flex-wrap:wrap;gap:10px 24px;align-items:baseline;justify-content:space-between"><h2 style="display:flex;align-items:center;gap:8px"><span class="ic">${icon('i-piggy')}</span>Ahorro</h2><span class="mut small">${(S.ahorros||[]).length} aportes</span></div>
   <div class="tot" style="margin-top:10px"><div><b>${fmt(a.t)}</b><span class="mut small">ahorrado</span></div><div><b style="color:var(--novia)">${fmt(a.na)}</b><span class="mut small">${esc(b.novia)}</span></div><div><b style="color:var(--novio)">${fmt(a.no)}</b><span class="mut small">${esc(b.novio)}</span></div><div><b>${fmt(Math.max(0,a.falta-a.t))}</b><span class="mut small">falta ahorrar</span></div></div>
   <div class="meter" style="margin-top:12px;height:12px"><i style="width:${a.pct}%;background:var(--ok)"></i></div>
   <p class="mut small" style="margin-top:6px">${a.falta>0?`El ahorro cubre el ${Math.round(a.pct)}% de lo que falta pagar (${fmt(a.falta)}).`:'Agrega costos en Planificación para ver cuánto cubre el ahorro.'}</p></button>`;})()}
  <div class="card sec"><h2>Cortejo y familia directa</h2><div class="grid2" style="margin-top:12px;gap:14px">
   ${Object.entries(ROL).map(([k,r])=>{const L=S.guests.filter(g=>g.rol===k);return `<div><p style="display:flex;align-items:center;gap:8px;font-weight:700;color:${r.c}"><span class="rbi" style="--rc:${r.c}"><svg viewBox="0 0 24 24"><use href="#${r.i}"/></svg></span>${k==='directa'?'Familia directa':k==='dama'?'Damas de honor':'Caballeros de honor'} <span class="mut small">(${L.length})</span></p><div class="cortejo" style="margin-top:8px">${L.map(g=>`<button class="btn gh sm" data-gid="${g.id}">${esc(nm(g))}</button>`).join('')||'<span class="mut small">Nadie aún. Márcalo en Ingreso o en Invitados.</span>'}</div></div>`;}).join('')}
   <div><p style="display:flex;align-items:center;gap:8px;font-weight:700;color:var(--p)"><span class="rbi" style="--rc:var(--p)"><svg viewBox="0 0 24 24"><use href="#i-plan"/></svg></span>Quién los casa</p><p style="margin-top:8px">${b.ofic?`<b>${esc(b.ofic)}</b>${b.ofTipo?' · '+esc(b.ofTipo):''}<br>${b.ofCel?waA(b.ofCel):''}`:`<button class="btn gh sm" data-go="plan">Definir en Planificación</button>`}</p></div>
  </div></div>
  <div class="sec"><h2>Cómo van los módulos</h2><div class="mods">
   <button class="card mod" data-go="ingreso"><span class="ic">${icon('i-env')}</span><b>Ingreso</b><b class="big">${S.guests.length}</b><span class="mut small">personas · ${S.guests.filter(g=>g.de).length} acompañantes</span><span class="small">Último: ${esc(lastG?nm(lastG):'—')}</span></button>
   <button class="card mod" data-go="mesas"><span class="ic">${icon('i-tbl')}</span><b>Mesas</b><b class="big">${seated} de ${st.v.length}</b><div class="meter"><i style="width:${st.v.length?seated/st.v.length*100:0}%;background:var(--p)"></i></div><span class="mut small">sentados · ${full} de ${S.tables.length} mesas llenas</span></button>
   <button class="card mod" data-go="invitados"><span class="ic">${icon('i-guest')}</span><b>Invitados</b><b class="big">${st.c.length} confirmados</b><div class="meter"><i style="width:${st.c.length/(S.guests.length||1)*100}%;background:var(--ok)"></i><i style="width:${st.p.length/(S.guests.length||1)*100}%;background:var(--warn)"></i><i style="width:${st.r.length/(S.guests.length||1)*100}%;background:var(--mut)"></i></div><span class="mut small">${st.p.length} pendientes · ${st.r.length} no asisten</span></button>
   <button class="card mod" data-go="plan"><span class="ic">${icon('i-plan')}</span><b>Planificación</b><b class="big">${provOk} de ${S.prov.length}</b><span class="mut small">proveedores definidos${provOk<S.prov.length?' · falta: '+esc(S.prov.filter(x=>!x.prov&&!x.costo).map(x=>x.l||'Otro costo').join(', ')):''}</span><span class="small">Regalos: ${gd.length} recibidos, ${gp.length} por recibir</span></button>
  </div></div>`;
  tick();
}
function tick(){
  if(!S)return;const b=S.boda;if(!$('#cdD')||!b.fecha)return;
  const [y,m,d]=b.fecha.split('-').map(Number),[h,mi]=(b.hora||'00:00').split(':').map(Number);
  let s=Math.max(0,Math.floor((new Date(y,m-1,d,h,mi)-new Date())/1000));
  $('#cdD').textContent=Math.floor(s/86400);$('#cdH').textContent=Math.floor(s%86400/3600);$('#cdM').textContent=Math.floor(s%3600/60);$('#cdS').textContent=s%60;
}
setInterval(tick,1000);

/* ---------- 2. ingreso ---------- */
const MENUS=['Normal','Vegetariano','Vegano','Sin gluten','Infantil'];
$('#inMenu').innerHTML=MENUS.map((m,i)=>`<label class="opt"><input type="radio" name="menu" value="${m}"${i?'':' checked'}><span>${m}</span></label>`).join('');
function renderIngreso(){
  $('#inLado').innerHTML=['Novia','Novio','Ambos'].map(l=>`<label class="opt"><input type="radio" name="lado" value="${l}"${U.ilado===l?' checked':''}><span><i class="dot" style="background:${col(l)}"></i>${esc(ladoTxt(l))}</span></label>`).join('');
  $('#recent').innerHTML=[...S.guests].sort((a,b)=>b.ts-a.ts).slice(0,6).map(g=>`<button type="button" data-gid="${g.id}">${mono(g)}<span style="flex:1"><b>${esc(nm(g))}</b><br><span class="mut small">${esc(sub(g))}</span></span><span class="pill ${g.est}">${g.est==='C'?'Confirmado':g.est==='P'?'Pendiente':'No asiste'}</span></button>`).join('');
  $('.inv small').textContent=`${S.boda.novia} & ${S.boda.novio} tienen el agrado de invitar a`;
  envPreview();
}
function envPreview(){
  const f=$('#fIn'),nom=f.nom.value.trim(),ac=f.ac.checked,acn=f.acn.value.trim();
  $('#eNom').textContent=nom||'Nombre del invitado';
  $('#eCo').textContent=ac?(acn?'y '+acn:'y acompañante'):'';
  $('#eFam').textContent=[f.par.value.trim(),U.ilado==='Ambos'?'Invitado de ambos':'Por parte de '+(U.ilado==='Novia'?S.boda.novia:S.boda.novio)].filter(Boolean).join(' · ');
  $('#env').style.setProperty('--seal',col(U.ilado));
  $('#acBox').hidden=!ac;
}
$('#fIn').addEventListener('input',e=>{
  if(e.target.name==='lado')U.ilado=e.target.value;
  $('#inErr').textContent='';envPreview();
});
$('#fIn').addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,nom=f.nom.value.trim(),cel=waNum(f.cel.value);
  const err=nom.length<3?'Escribe el nombre y apellido.':cel&&cel.length!==9?'El celular debe tener 9 dígitos (ej.: 9 1234 5678).':'';
  if(err){$('#inErr').textContent=err;return;}
  const fid='';
  const id=uid('g'),now=Date.now(),rol=f.rol.value;
  const fmtCel=cel?`+56 ${cel[0]} ${cel.slice(1,5)} ${cel.slice(5)}`:'';
  S.guests.push({id,nom,fam:fid,lado:U.ilado,par:f.par.value.trim()||(ROL[rol]?ROL[rol].l:'Invitado'),rol,tipo:f.tipo.value,menu:f.menu.value,nota:f.nota.value.trim(),est:'P',mesa:'',de:'',cel:fmtCel,resp:'',ts:now});
  if(f.ac.checked){S.guests.push({id:uid('g'),nom:f.acn.value.trim(),fam:fid,lado:U.ilado,par:'Acompañante de '+nom,rol:'',tipo:'Adulto',menu:'Normal',nota:'',est:'P',mesa:'',de:id,cel:'',resp:'',ts:now+1});}
  const env=$('#env');env.classList.add('sealed');
  toast(`Invitación sellada: ${nom}${f.ac.checked?' y acompañante':''}`);
  setTimeout(()=>{env.classList.remove('sealed');f.reset();renderIngreso();f.nom.focus();},1900);
  save();
});

/* ---------- 3. mesas ---------- */
function ring(t,hl){
  const ps=at(t),n=Math.max(t.cap,ps.length),R=n>12?84:80,sr=n>14?8:n>11?9.5:11,out=[];
  for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n,x=(100+R*Math.cos(a)).toFixed(1),y=(100+R*Math.sin(a)).toFixed(1),g=ps[i];
    out.push(g?`<circle cx="${x}" cy="${y}" r="${sr}" fill="${col(g.lado)}" stroke="${i>=t.cap?'var(--bad)':g.id===hl?'var(--ink)':'var(--surf)'}" stroke-width="${g.id===hl?4:2.5}"><title>${esc(nm(g))}</title></circle>`:`<circle cx="${x}" cy="${y}" r="${sr-1}" fill="var(--surf)" stroke="var(--p2)" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="3 3"/>`);}
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="103" cy="106" rx="58" ry="58" fill="#3a1d5a" opacity=".1"/><circle cx="100" cy="100" r="58" fill="url(#gArchIn)" stroke="var(--line)"/><circle cx="100" cy="100" r="50" fill="none" stroke="var(--p2)" stroke-opacity=".25" stroke-dasharray="1 5" stroke-width="2"/>${out.join('')}</svg>`;
}
const selCount=()=>{if(!U.sel)return 0;const [k,id]=U.sel.split(':');return k==='f'?S.guests.filter(g=>g.fam===id&&act(g)&&!g.mesa).length:1;};
const selName=()=>{if(!U.sel)return'';const [k,id]=U.sel.split(':');return k==='f'?FAM(id).n:nm(G(id));};
function renderMesas(){
  const v=S.guests.filter(act),wait=v.filter(g=>!g.mesa).sort((a,b)=>a.ts-b.ts),groups={};['Novia','Novio','Ambos'].forEach(l=>{const L=wait.filter(g=>g.lado===l);if(L.length)groups[l]=L;});
  const n=selCount(),t=TB(U.tbl)||S.tables[0];if(t)U.tbl=t.id;
  $('#v-mesas').innerHTML=`
  <div class="vh"><div><h1>Distribución de mesas</h1><p class="mut">Toca un invitado y luego la mesa. En computador también puedes arrastrarlo.</p></div>
   <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gh" data-act="vaciar">Vaciar mesas</button></div></div>
  ${U.sel?`<div class="hint"><span><b>${esc(selName())}</b> (${n} ${n===1?'persona':'personas'}). Toca una mesa que brille.</span><button class="btn sm" data-act="cancel">Cancelar</button></div>`:''}
  <div class="mlay">
   <div class="card wait"><h3>Por sentar <span class="mut num">(${wait.length})</span></h3>
    ${wait.length?`<div class="fams">${Object.keys(groups).map(l=>`<div class="fg"><p style="display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:.9rem;padding:4px 2px"><span><i class="dot" style="background:${col(l)}"></i> ${esc(ladoTxt(l))}</span><span class="num mut">${groups[l].length}</span></p><div class="pchips">${groups[l].map(g=>`<button class="pchip${U.sel==='g:'+g.id?' sel':''}" draggable="true" data-pick="g:${g.id}" title="${esc(g.par||'')}">${esc(nm(g))}${badge(g,'i')}</button>`).join('')}</div></div>`).join('')}</div>`:'<p class="mut" style="margin-top:8px">Todos los invitados tienen mesa.</p>'}
   </div>
   <div>
    <div class="floor"><div class="stage">Pista de baile</div><div class="tbls">${S.tables.map(tb=>{const c=at(tb).length,cls=U.sel?(free(tb)>=n?' fit':' nofit'):'';return `<button class="tbl${tb.id===U.tbl?' cur':''}${c>=tb.cap?' full':''}${cls}" data-tbl="${tb.id}" aria-label="${esc(tb.n)}, ${c} de ${tb.cap}">${ring(tb)}<span class="c"><b>${esc(tb.n)}</b><span>${c}/${tb.cap}</span></span></button>`;}).join('')}</div></div>
    ${t?`<div class="card tdet"><div class="vh" style="margin:0"><div style="flex:1 1 220px"><label class="fl" for="tName" style="margin-top:0">Nombre de la mesa</label><input id="tName" value="${esc(t.n)}"></div>
      <div><span class="fl" style="margin-top:0">Personas en esta mesa</span><div class="stp"><button data-cap="-1" aria-label="Quitar una silla">−</button><b>${t.cap}</b><button data-cap="1" aria-label="Agregar una silla">+</button></div></div></div>
      <ul class="seated">${at(t).map(g=>`<li><i class="dot" style="background:${col(g.lado)}"></i><span>${esc(nm(g))}<br><span class="mut small">${esc(sub(g))}</span></span><button data-unseat="${g.id}">Quitar</button></li>`).join('')||'<li class="mut">Mesa vacía. Toca un invitado y luego esta mesa.</li>'}</ul>
      ${free(t)<0?`<p style="color:var(--bad);font-weight:600;margin-top:8px">Hay ${-free(t)} persona(s) más que sillas. Agrega sillas o mueve a alguien.</p>`:''}
      ${!at(t).length?'<button class="btn gh sm" style="margin-top:12px" data-act="deltbl">Eliminar esta mesa</button>':''}</div>`:''}
    <details class="card tdet"><summary style="cursor:pointer;font-weight:700;min-height:30px">Configurar salón</summary>
      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:end;margin-top:12px">
       <div><span class="fl">Sillas por mesa nueva</span><div class="stp"><button data-def="-1" aria-label="Menos">−</button><b>${S.defCap}</b><button data-def="1" aria-label="Más">+</button></div></div>
       <button class="btn" data-act="addtbl">Agregar mesa</button>
       <button class="btn gh" data-act="allcap">Poner ${S.defCap} sillas en todas</button></div>
      <p class="mut small" style="margin-top:10px">${S.tables.length} mesas · ${S.tables.reduce((s,x)=>s+x.cap,0)} sillas en total para ${v.length} invitados.</p></details>
   </div></div>`;
  const tn=$('#tName');if(tn)tn.onchange=e=>{t.n=e.target.value.trim()||t.n;save();renderMesas();};
}
function seatSel(tid){
  const t=TB(tid),[k,id]=U.sel.split(':');
  const ms=k==='f'?S.guests.filter(g=>g.fam===id&&act(g)&&!g.mesa):[G(id)];
  if(free(t)<ms.length){toast(`No caben: quedan ${Math.max(0,free(t))} sillas en ${t.n}. Agrega sillas o elige otra mesa.`);return;}
  ms.forEach(g=>g.mesa=tid);U.sel=null;U.tbl=tid;save();renderMesas();toast(`${ms.length===1?nm(ms[0]):FAM(id).n} → ${t.n}`);
}
function auto(){
  S.guests.forEach(g=>g.mesa='');
  const gs=S.fams.map(f=>({f,ms:S.guests.filter(g=>g.fam===f.id&&act(g))})).filter(x=>x.ms.length).sort((a,b)=>(!!b.f.fija-!!a.f.fija)||b.ms.length-a.ms.length);
  for(const {f,ms} of gs){
    const fix=f.fija&&TB(f.fija);
    if(fix&&free(fix)>=ms.length){ms.forEach(g=>g.mesa=fix.id);continue;}
    const aff=t=>at(t).reduce((s,g)=>s+(g.lado===f.lado?2:0),0);
    const o=S.tables.filter(t=>t.id!=='H'&&free(t)>=ms.length).sort((a,b)=>aff(b)-aff(a)||free(a)-free(b));
    if(o.length){ms.forEach(g=>g.mesa=o[0].id);continue;}
    for(const g of ms){const t=S.tables.filter(t=>free(t)>0).sort((a,b)=>free(b)-free(a))[0];if(t)g.mesa=t.id;}
  }
  const left=S.guests.filter(g=>act(g)&&!g.mesa).length;
  save();renderMesas();toast(left?`Faltan sillas para ${left} personas. Agrega mesas o sillas.`:'Listo: cada familia quedó junta.');
}

/* ---------- 4. invitados ---------- */
function renderInv(){
  const q=U.q.toLowerCase(),list=S.guests.filter(g=>(!U.flt||(U.flt==='X'?!!ROL[g.rol]:g.est===U.flt))&&(!q||(nm(g)+' '+sub(g)+' '+g.cel).toLowerCase().includes(q))).sort((a,b)=>nm(a).localeCompare(nm(b)));
  if(!S.guests.length){$('#v-invitados').innerHTML='<div class="vh"><div><h1>Invitados</h1><p class="mut">Aún no hay invitados. Agrégalos en Ingreso.</p></div></div><button class="btn" data-go="ingreso">Ir a Ingreso</button>';return;}
  if(!U.gid||!G(U.gid))U.gid=(list[0]||S.guests[0]).id;
  const g=G(U.gid),f=FAM(g.fam),t=TB(g.mesa),tit=g.de?G(g.de):null,comp=S.guests.filter(x=>x.de===g.id),others=hasFam(g)?S.guests.filter(x=>x.fam===g.fam&&x.id!==g.id):[];
  const cnt=k=>S.guests.filter(x=>!k||(k==='X'?!!ROL[x.rol]:x.est===k)).length;
  const cel=g.cel||(tit&&tit.cel)||'';
  const msg=`Hola ${g.nom?g.nom.split(' ')[0]:''}! Te escribimos ${S.boda.novia} y ${S.boda.novio}. ¿Nos confirmas tu asistencia a nuestro matrimonio el ${short(S.boda.fecha)}?`;
  $('#v-invitados').innerHTML=`
  <div class="vh"><div><h1>Invitados</h1><p class="mut">La hoja de vida de cada persona, su mesa y su confirmación.</p></div></div>
  <div class="ilay${U.showp?' showp':''}">
   <div class="card ilist"><input type="search" id="iq" placeholder="Buscar nombre, relación o celular" aria-label="Buscar invitado" value="${esc(U.q)}">
    <div class="seg" style="margin-top:10px">${[['','Todos'],['C','Confirmados'],['P','Pendientes'],['R','No asisten'],['X','Cortejo y familia']].map(([k,l])=>`<label class="opt"><input type="radio" name="flt" value="${k}"${U.flt===k?' checked':''}><span style="min-height:36px;padding:0 12px;font-size:.85rem">${l} <span class="num">${cnt(k)}</span></span></label>`).join('')}</div>
    <div class="scrl">${list.map(x=>`<button class="gi" data-gid="${x.id}" aria-current="${x.id===g.id}">${mono(x)}<span class="t"><b>${esc(nm(x))}${badge(x,'i')}</b><span>${ROL[x.rol]?`<span style="color:${ROL[x.rol].c};font-weight:700">${ROL[x.rol].l}</span> · `:''}${esc(sub(x))}${x.mesa&&TB(x.mesa)?' · '+esc(TB(x.mesa).n):''}</span></span><i class="dot" style="background:var(--${x.est==='C'?'ok':x.est==='P'?'warn':'mut'})" title="${x.est}"></i></button>`).join('')||'<p class="mut">Nadie coincide.</p>'}</div></div>
   <article class="card prof">
    <div class="ph"><svg class="deco" viewBox="0 0 170 130" aria-hidden="true"><use href="#leaf" x="60" y="20" width="60" height="34" transform="rotate(-30 90 37)"/><use href="#leaf" x="100" y="60" width="56" height="32" transform="rotate(40 128 76)"/><use href="#peony" x="88" y="18" width="62" height="62"/><use href="#wrose" x="60" y="56" width="44" height="44"/><use href="#bud" x="130" y="80" width="22" height="22"/></svg>
     <div style="width:100%"><button class="btn gh sm back" data-back>← Volver a la lista</button></div>
     ${mono(g,'bigmono')}<div style="flex:1 1 200px">${ROL[g.rol]?`<div style="margin-bottom:6px">${badge(g,1)}</div>`:''}<h2>${esc(nm(g))}</h2><p class="mut">${esc(g.par)}</p>
      <div class="seg" style="margin-top:8px;gap:6px"><span class="pill" style="color:${col(g.lado)}"><i class="dot" style="background:${col(g.lado)}"></i>${esc(ladoTxt(g.lado))}</span>${hasFam(g)?`<span class="pill">${esc(f.n)}</span>`:''}<span class="pill">${esc(g.tipo)}</span></div></div></div>
    <div class="pb">
     <div><h3>Antecedentes</h3><dl>
      <dt>Celular</dt><dd>${g.cel?waA(g.cel):tit?`<span class="mut">Se contacta por ${esc(tit.nom)}</span><br>${waA(tit.cel)}`:'<span class="mut">Sin celular</span>'}</dd>
      ${hasFam(g)?`<dt>Familia</dt><dd>${esc(f.n)}</dd>`:''}
      <dt>Relación</dt><dd>${esc(g.par)}</dd>
      <dt>Distinción</dt><dd><div class="seg" style="gap:6px">${[['','Ninguna'],['directa','Familia directa'],['dama','Dama de honor'],['caballero','Caballero de honor']].map(([v,l])=>`<label class="opt"><input type="radio" name="rolp" value="${v}"${(g.rol||'')===v?' checked':''}><span style="min-height:34px;padding:0 10px;font-size:.82rem">${l}</span></label>`).join('')}</div></dd>
      <dt>Menú</dt><dd>${esc(g.menu)}</dd>
      <dt>Notas</dt><dd>${esc(g.nota||'—')}</dd>
      <dt>Acompañante</dt><dd>${tit?`Es acompañante de <button class="btn gh sm" data-gid="${tit.id}">${esc(tit.nom)}</button><br><span class="mut small">Asiste solo si ${esc(tit.nom.split(' ')[0])} asiste.</span>`:comp.length?comp.map(c=>`<button class="btn gh sm" data-gid="${c.id}">${esc(nm(c))}</button>`).join(' '):'Viene sin acompañante'}</dd>
     </dl>
     ${others.length?`<h3 style="margin-top:18px">Su familia o grupo</h3><div class="seg" style="margin-top:8px;gap:6px">${others.map(o=>`<button class="btn gh sm" data-gid="${o.id}">${esc(nm(o))}</button>`).join('')}</div>`:''}</div>
     <div><h3>Mesa</h3>${t&&act(g)?`<div class="minitbl">${ring(t,g.id)}<div><b style="font:600 1.5rem 'Cormorant Garamond',serif">${esc(t.n)}</b><p class="mut small">Comparte con ${at(t).filter(x=>x.id!==g.id).slice(0,6).map(x=>esc(nm(x))).join(', ')}${at(t).length>7?' y otros':''}.</p><button class="btn gh sm" style="margin-top:8px" data-go="mesas" data-tblgo="${t.id}">Ver en Mesas</button></div></div>`:`<p class="mut" style="margin-top:8px">${act(g)?'Aún no tiene mesa.':'No asiste, no necesita mesa.'}</p>${act(g)?`<button class="btn gh sm" style="margin-top:10px" data-go="mesas" data-pickgo="g:${g.id}">Asignar mesa</button>`:''}`}</div>
    </div>
    <div class="rsvp"><h3>Confirmación de asistencia</h3>
     <div class="seg" style="margin-top:10px">${[['C','Confirmó'],['P','Pendiente'],['R','No asiste']].map(([k,l])=>`<label class="opt opt${k}"><input type="radio" name="rsvp" value="${k}"${g.est===k?' checked':''}${tit&&tit.est==='R'&&k!=='R'?' disabled':''}><span>${l}</span></label>`).join('')}</div>
     <p class="mut small" style="margin-top:10px">${g.est==='P'?'Aún no responde.':'Respondió el '+esc(short(g.resp)||'—')+'.'}${comp.length?' Si no asiste, su acompañante tampoco.':''}</p>
     ${g.est==='P'&&cel?`<a class="btn" style="margin-top:12px" href="https://wa.me/${waNum(cel)}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${icon('i-wa')}Pedir confirmación por WhatsApp</a>`:''}
    </div>
   </article></div>`;
  const iq=$('#iq');iq.oninput=e=>{U.q=e.target.value;const p=e.target.selectionStart;renderInv();const n=$('#iq');n.focus();n.setSelectionRange(p,p);};
}

/* ---------- 5. planificación ---------- */
const BASEPROV=['lugar','banq','deco','dj','anim','foto','cere'];
function totals(){const c=S.prov.reduce((s,x)=>s+(+x.costo||0),0),p=S.prov.reduce((s,x)=>s+(+x.pag||0),0);return {c,p};}
function renderPlan(){
  const {c,p}=totals(),b=S.boda,dg=S.gifts.filter(x=>x.tipo==='Dinero');
  const titulars=S.guests.filter(g=>g.nom).sort((a,b)=>a.nom.localeCompare(b.nom));
  $('#v-plan').innerHTML=`
  <div class="pband"><svg viewBox="0 0 220 220" aria-hidden="true"><use href="#cake"/></svg><div><h1>Planificación</h1><p class="mut">Fecha, lugar, proveedores y regalos.</p>
   <div class="tot"><div><b id="tC">${fmt(c)}</b><span class="mut small">costo total</span></div><div><b id="tP">${fmt(p)}</b><span class="mut small">pagado</span></div><div><b id="tR">${fmt(c-p)}</b><span class="mut small">por pagar</span></div></div></div></div>
  <div class="tabs" role="tablist"><button role="tab" data-ptab="prov" aria-selected="${U.ptab==='prov'}">Evento y proveedores</button><button role="tab" data-ptab="reg" aria-selected="${U.ptab==='reg'}">Regalos <span class="num">(${S.gifts.length})</span></button></div>
  ${U.ptab==='prov'?`
  <div class="card"><h2>El matrimonio</h2><div class="ev">
   <div><label class="fl" for="bNa">Novia</label><input id="bNa" data-b="novia" value="${esc(b.novia)}"></div>
   <div><label class="fl" for="bNo">Novio</label><input id="bNo" data-b="novio" value="${esc(b.novio)}"></div>
   <div><label class="fl" for="bF">Fecha</label><input id="bF" type="date" data-b="fecha" value="${esc(b.fecha)}"></div>
   <div><label class="fl" for="bH">Hora</label><input id="bH" type="time" data-b="hora" value="${esc(b.hora)}"></div>
   <div style="grid-column:1/-1"><label class="fl" for="bL">Lugar y dirección</label><input id="bL" data-b="lugar" value="${esc(b.lugar)}"></div></div></div>
  <div class="card" style="margin-top:var(--gap)"><h2>Quién los casa</h2><div class="ev">
   <div><label class="fl" for="bOT">Tipo de ceremonia</label><select id="bOT" data-b="ofTipo">${['','Oficial del Registro Civil','Sacerdote','Pastor o pastora','Rabino','Celebrante','Familiar o amigo','Otro'].map(o=>`<option value="${o}"${(b.ofTipo||'')===o?' selected':''}>${o||'Elegir…'}</option>`).join('')}</select></div>
   <div><label class="fl" for="bO">Nombre</label><input id="bO" data-b="ofic" value="${esc(b.ofic)}" placeholder="Nombre de quien los casa"></div>
   <div><label class="fl" for="bOC">Celular</label><input id="bOC" data-b="ofCel" inputmode="tel" value="${esc(b.ofCel)}" placeholder="+56 9 1234 5678"></div>
   <div id="bOW" style="align-self:end">${b.ofCel?waA(b.ofCel):''}</div></div>
   <p class="mut small" style="margin-top:10px">El costo de la ceremonia está en la tarjeta “Ceremonia” de los proveedores.</p></div>
  <div class="provs">${S.prov.map((x,i)=>`<div class="card prov"><div class="top">${BASEPROV.includes(x.k)?`<h3>${esc(x.l)}</h3>`:`<input aria-label="Nombre del costo" data-p="${i}" data-f="l" value="${esc(x.l)}" placeholder="Ej.: Vestido, Luna de miel" style="font:600 1.15rem 'Cormorant Garamond',serif;flex:1;min-width:0">`}<span class="pill ${(x.prov||x.costo)?(x.pag>=x.costo&&x.costo?'C':'P'):'R'}" id="ps${i}">${(x.prov||x.costo)?(x.costo&&x.pag>=x.costo?'Pagado':'Reservado'):'Sin definir'}</span></div>
    <label class="fl" for="pv${i}">${x.k==='lugar'?'Nombre del lugar':'Proveedor, de dónde es'}</label><input id="pv${i}" data-p="${i}" data-f="prov" value="${esc(x.prov)}" placeholder="Ej.: nombre y comuna">
    <div class="two"><div><label class="fl" for="pc${i}">Costo</label><div class="money"><span>$</span><input id="pc${i}" data-p="${i}" data-f="costo" inputmode="numeric" value="${x.costo||''}"></div></div>
    <div><label class="fl" for="pa${i}">Abonado</label><div class="money"><span>$</span><input id="pa${i}" data-p="${i}" data-f="pag" inputmode="numeric" value="${x.pag||''}"></div></div></div>
    <div class="meter" style="margin-top:12px"><i id="pm${i}" style="width:${x.costo?Math.min(100,x.pag/x.costo*100):0}%;background:var(--p)"></i></div>${BASEPROV.includes(x.k)?'':`<button class="btn gh sm" style="margin-top:10px" data-pdel="${esc(x.k)}">Quitar este costo</button>`}</div>`).join('')}
   <div class="card prov" style="display:grid;place-items:center;text-align:center;gap:10px;border-style:dashed"><p class="mut small">¿Otro gasto? Vestido, traje, anillos, luna de miel, invitaciones… lo que quieran.</p><button class="btn" data-act="addprov">+ Agregar otro costo</button></div></div>`
  :`
  <div class="card"><h2>Registrar un regalo</h2><form id="gF" class="gform" novalidate>
   <div><label class="fl" for="gG">¿Quién?</label><select id="gG" name="g">${titulars.map(g=>`<option value="${g.id}">${esc(g.nom)}</option>`).join('')}</select></div>
   <div><span class="fl">Tipo</span><div class="seg"><label class="opt"><input type="radio" name="tipo" value="Dinero" checked><span>Dinero</span></label><label class="opt"><input type="radio" name="tipo" value="Objeto"><span>Objeto</span></label></div></div>
   <div><span class="fl">Estado</span><div class="seg"><label class="opt"><input type="radio" name="est" value="Entregado" checked><span>Ya lo dio</span></label><label class="opt"><input type="radio" name="est" value="Lo dará"><span>Lo dará</span></label></div></div>
   <div><label class="fl" for="gD">Monto o descripción</label><input id="gD" name="d" placeholder="Ej.: 50000 o Juego de sábanas"></div>
   <div style="padding-top:12px"><button class="btn" style="width:100%">Agregar regalo</button></div></form></div>
  <div class="tot card" style="margin-top:var(--gap)"><div><b>${fmt(dg.filter(x=>x.est==='Entregado').reduce((s,x)=>s+x.monto,0))}</b><span class="mut small">en dinero recibido</span></div><div><b>${fmt(dg.filter(x=>x.est!=='Entregado').reduce((s,x)=>s+x.monto,0))}</b><span class="mut small">en dinero por recibir</span></div><div><b>${S.gifts.filter(x=>x.tipo==='Objeto').length}</b><span class="mut small">regalos en objeto</span></div></div>
  <div class="gifts">${S.gifts.slice().reverse().map(x=>{const g=G(x.g)||{nom:'—'};return `<div class="card gift"><svg class="box" viewBox="0 0 44 44"><use href="#${x.tipo==='Dinero'?'coins':'giftbox'}"/></svg><div class="t"><b>${esc(g.nom)}</b><br><span class="mut small">${x.tipo==='Dinero'?fmt(x.monto):esc(x.desc)}</span></div>
   <button class="pill ${x.est==='Entregado'?'C':'P'}" style="border:0;cursor:pointer;min-height:36px" data-gtog="${x.id}">${x.est==='Entregado'?'Ya lo dio':'Lo dará'}</button><button class="btn gh sm" data-gdel="${x.id}">Quitar</button></div>`;}).join('')||'<p class="mut">Aún no hay regalos registrados.</p>'}</div>`}`;
  const gf=$('#gF');if(gf)gf.onsubmit=e=>{e.preventDefault();if(!gf.g.value){toast('Primero ingresa invitados.');return;}const tipo=gf.tipo.value,d=gf.d.value.trim(),m=+d.replace(/\D/g,'');
    if(tipo==='Dinero'&&!m){toast('Escribe el monto en números.');return;}if(tipo==='Objeto'&&!d){toast('Escribe qué regalo es.');return;}
    S.gifts.push({id:uid('r'),g:gf.g.value,tipo,est:gf.est.value,monto:tipo==='Dinero'?m:0,desc:tipo==='Objeto'?d:''});save();renderPlan();toast('Regalo registrado');};
}
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset.b){S.boda[el.dataset.b]=el.value;$('#bName').textContent=`${S.boda.novia} & ${S.boda.novio}`;if(el.dataset.b==='ofCel'){const w=$('#bOW');if(w)w.innerHTML=waNum(el.value).length>=8?waA(el.value):'';}save();}
  if(el.name==='rolp'){const g=G(U.gid);g.rol=el.value;save();renderInv();toast(nm(g)+': '+(ROL[g.rol]?ROL[g.rol].l:'sin distinción'));}
  if(el.dataset.p&&el.dataset.f==='l'){S.prov[+el.dataset.p].l=el.value;save();}
  else if(el.dataset.p){const i=+el.dataset.p,x=S.prov[i];x[el.dataset.f]=el.dataset.f==='prov'?el.value:+el.value.replace(/\D/g,'')||0;
    const {c,p}=totals();$('#tC').textContent=fmt(c);$('#tP').textContent=fmt(p);$('#tR').textContent=fmt(c-p);
    $('#pm'+i).style.width=(x.costo?Math.min(100,x.pag/x.costo*100):0)+'%';const ps=$('#ps'+i);ps.className='pill '+((x.prov||x.costo)?(x.costo&&x.pag>=x.costo?'C':'P'):'R');ps.textContent=(x.prov||x.costo)?(x.costo&&x.pag>=x.costo?'Pagado':'Reservado'):'Sin definir';save();}
  if(el.name==='flt'){U.flt=el.value;renderInv();}
  if(el.name==='rsvp'){const g=G(U.gid);g.est=el.value;g.resp=el.value==='P'?'':today();if(g.est==='R')g.mesa='';
    S.guests.filter(x=>x.de===g.id).forEach(c=>{if(g.est==='R'){c.est='R';c.mesa='';c.resp=today();}else if(c.est==='R'){c.est='P';c.resp='';}});
    save();renderInv();toast(nm(g)+': '+(g.est==='C'?'confirmó':g.est==='P'?'pendiente':'no asiste'));}
  if(el.dataset.cfg){S.cfg[el.dataset.cfg]=el.value;applyCfg();save();}
});

/* ---------- 6. ahorro ---------- */
function ahorroTot(){
  const A=S.ahorros||[],sum=f=>A.filter(f).reduce((s,x)=>s+(+x.monto||0),0);
  const t=sum(()=>1),na=sum(x=>x.quien==='Novia'),no=sum(x=>x.quien==='Novio'),{c,p}=totals(),falta=c-p;
  return {t,na,no,c,p,falta,pct:falta>0?Math.min(100,t/falta*100):(t?100:0)};
}
function renderAhorro(){
  const a=ahorroTot(),b=S.boda,L=(S.ahorros||[]).slice().sort((x,y)=>(y.fecha||'').localeCompare(x.fecha||'')||(y.ts||0)-(x.ts||0));
  $('#v-ahorro').innerHTML=`
  <div class="pband"><svg viewBox="0 0 44 44" aria-hidden="true"><use href="#coins"/></svg><div><h1>Ahorro</h1><p class="mut">Lo que van juntando para el matrimonio.</p>
   <div class="tot"><div><b>${fmt(a.t)}</b><span class="mut small">ahorrado en total</span></div><div><b style="color:var(--novia)">${fmt(a.na)}</b><span class="mut small">${esc(b.novia)}</span></div><div><b style="color:var(--novio)">${fmt(a.no)}</b><span class="mut small">${esc(b.novio)}</span></div></div></div></div>
  <div class="card"><h2>Frente a lo que falta pagar</h2>
   <div class="meter" style="margin-top:12px;height:14px"><i style="width:${a.pct}%;background:var(--ok)"></i></div>
   <p class="small" style="margin-top:8px">${a.falta>0?`Por pagar a proveedores: <b>${fmt(a.falta)}</b>. ${a.t>=a.falta?'<b style="color:var(--ok)">¡El ahorro ya alcanza para cubrirlo!</b>':`Faltan <b>${fmt(a.falta-a.t)}</b> por ahorrar (${Math.round(a.pct)}% cubierto).`}`:'Aún no hay montos por pagar en Planificación.'}</p></div>
  <div class="card" style="margin-top:var(--gap)"><h2>Agregar un ahorro</h2><form id="aF" class="gform" novalidate>
   <div><label class="fl" for="aM">Monto</label><div class="money"><span>$</span><input id="aM" name="m" inputmode="numeric" placeholder="100.000"></div></div>
   <div><span class="fl">¿Quién lo ahorró?</span><div class="seg"><label class="opt"><input type="radio" name="q" value="Novia" checked><span>${esc(b.novia)}</span></label><label class="opt"><input type="radio" name="q" value="Novio"><span>${esc(b.novio)}</span></label></div></div>
   <div><label class="fl" for="aO">¿De dónde vino?</label><input id="aO" name="o" placeholder="Ej.: sueldo de marzo, venta de la bicicleta"></div>
   <div><label class="fl" for="aD">Fecha</label><input id="aD" name="d" type="date" value="${today()}"></div>
   <div style="padding-top:12px"><button class="btn" style="width:100%">Agregar ahorro</button></div></form></div>
  <div class="gifts">${L.map(x=>`<div class="card gift"><svg class="box" viewBox="0 0 44 44"><use href="#coins"/></svg><div class="t"><b>${fmt(x.monto)}</b> <span class="pill" style="color:${col(x.quien)}"><i class="dot" style="background:${col(x.quien)}"></i>${esc(x.quien==='Novia'?b.novia:b.novio)}</span><br><span class="mut small">${esc(x.origen||'Sin detalle')} · ${esc(short(x.fecha))}</span></div><button class="btn gh sm" data-adel="${x.id}">Quitar</button></div>`).join('')||'<p class="mut">Aún no hay ahorros registrados.</p>'}</div>`;
  const f=$('#aF');f.querySelector('#aM').oninput=e=>{const n=e.target.value.replace(/\D/g,'');e.target.value=n?(+n).toLocaleString('es-CL'):'';};
  f.onsubmit=e=>{e.preventDefault();const m=+f.m.value.replace(/\D/g,'');if(!m){toast('Escribe el monto en números.');f.m.focus();return;}
    S.ahorros.push({id:uid('a'),monto:m,quien:f.q.value,origen:f.o.value.trim(),fecha:f.d.value||today(),ts:Date.now()});save();renderAhorro();toast('Ahorro agregado: '+fmt(m));};
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-adel]');if(!b)return;
  if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='¿Quitar?';setTimeout(()=>{if(b.isConnected){b.dataset.c='';b.textContent='Quitar';}},3000);return;}
  S.ahorros=S.ahorros.filter(x=>x.id!==b.dataset.adel);save();renderAhorro();toast('Ahorro quitado');});

/* ---------- ajustes ---------- */
function applyCfg(){const r=document.documentElement,c=S.cfg;r.dataset.fs=c.fs;r.dataset.pal=c.pal;r.dataset.mode=c.mode;r.dataset.motion=c.motion;r.dataset.dens=c.dens;}
function renderCfg(){
  const o=(k,v,l,extra)=>`<label class="opt"><input type="radio" name="cfg-${k}" data-cfg="${k}" value="${v}"${S.cfg[k]===v?' checked':''}><span>${extra||''}${l}</span></label>`;
  const pals=[['morado','Morado','#6b3fa0','#c9a8ef'],['rosa','Rosa empolvado','#a8466f','#f1b9cf'],['salvia','Salvia','#4b6f59','#b5d3bf'],['noche','Azul noche','#34478f','#b2bff2']];
  $('#v-ajustes').innerHTML=`<div class="vh"><div><h1>Ajustes de pantalla</h1><p class="mut">Cómo se ve la plataforma en este dispositivo.</p></div></div>
  <div class="cfg">
   ${canInstall()?`<div class="card" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center"><svg viewBox="0 0 512 512" style="width:72px;height:72px;flex:none"><use href="#logo"/></svg><div style="flex:1 1 220px"><h3>Instalar la app</h3><p class="mut small" style="margin-top:4px">Descárgala a tu celular o computador: queda con su ícono de anillos y se abre como una app.</p></div><button class="btn" data-act="install"><svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:currentColor"><use href="#i-dl"/></svg>Instalar</button></div>`:''}
   <div class="card"><h3>Datos compartidos</h3>${REMOTE()?`<p class="small" style="margin:6px 0 12px"><b style="color:var(--ok)">Conectado con Google Sheets.</b> Lo que guardas aquí lo ve tu pareja en unos segundos, desde el enlace de Apps Script o desde la app instalada.</p>
     <div class="seg">${GAS?'<button class="btn" data-act="sharelink">Copiar enlace de la app instalable</button>':''}<button class="btn gh" data-act="desconectar">Cerrar sesión en este dispositivo</button></div><p class="mut small" style="margin-top:10px">Al cerrar sesión, la app vuelve a pedir la clave. Los datos siguen en la nube.</p>`:''}</div>
   <div class="card"><h3>Tamaño de letra</h3><div class="seg" style="margin-top:10px">${o('fs','m','Normal')}${o('fs','l','Grande')}${o('fs','xl','Muy grande')}</div><p style="margin-top:12px">Así se lee un nombre: <b>Josefina Araya Pinto</b></p></div>
   <div class="card"><h3>Colores</h3><div class="sw" style="margin-top:10px">${pals.map(([v,l,a,b])=>o('pal',v,l,`<i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>`)).join('')}</div></div>
   <div class="card"><h3>Modo</h3><div class="seg" style="margin-top:10px">${o('mode','system','Según el sistema')}${o('mode','light','Claro')}${o('mode','dark','Oscuro')}</div></div>
   <div class="card"><h3>Animaciones</h3><div class="seg" style="margin-top:10px">${o('motion','on','Activadas')}${o('motion','off','Reducidas')}</div></div>
   <div class="card"><h3>Espaciado</h3><div class="seg" style="margin-top:10px">${o('dens','c','Cómodo')}${o('dens','k','Compacto')}</div></div>
   <div class="card"><h3>Datos</h3><p class="mut small" style="margin:6px 0 12px">${REMOTE()?'Afecta a la planilla compartida: también lo verá tu pareja.':'Afecta solo a este dispositivo.'} “Empezar en blanco” borra todos los invitados, mesas, proveedores y regalos.</p>
    <div class="seg"><button class="btn" data-act="blank">${U.reset==='blank'?'Toca otra vez para borrar todo':'Empezar en blanco'}</button></div></div>
  </div>`;
}

/* ---------- navegación ---------- */
const VIEWS={panel:renderPanel,ingreso:renderIngreso,mesas:renderMesas,invitados:renderInv,plan:renderPlan,ahorro:renderAhorro,ajustes:renderCfg};
function go(v,push){
  if(!VIEWS[v])v='panel';U.view=v;U.reset=false;
  document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!=='v-'+v);
  document.querySelectorAll('[data-go]').forEach(b=>{if(b.closest('.side,.tabbar,.sheet'))b.setAttribute('aria-current',b.dataset.go===v||(v==='plan'||v==='ajustes')&&b.hasAttribute('data-menu'));});
  $('[data-menu]').setAttribute('aria-current',v==='plan'||v==='ahorro'||v==='ajustes');
  $('#sheet').classList.remove('open');
  VIEWS[v]();
  const sec=$('#v-'+v);sec.style.animation='none';sec.offsetHeight;sec.style.animation='';
  if(push!==false&&location.hash!=='#'+v){try{history.replaceState(null,'','#'+v);}catch(_){}}
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>go(location.hash.slice(1),false));

document.addEventListener('click',e=>{
  const el=e.target.closest('button,[data-close]');if(!el)return;
  if(el.dataset.go){if(el.dataset.tblgo)U.tbl=el.dataset.tblgo;if(el.dataset.pickgo)U.sel=el.dataset.pickgo;go(el.dataset.go);return;}
  if(el.hasAttribute('data-menu')){$('#sheet').classList.add('open');return;}
  if(el.hasAttribute('data-close')){document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('open'));return;}
  if(el.dataset.gid){U.gid=el.dataset.gid;U.showp=true;go('invitados');return;}
  if(el.hasAttribute('data-back')){U.showp=false;renderInv();return;}
  if(el.dataset.pick){U.sel=U.sel===el.dataset.pick?null:el.dataset.pick;renderMesas();return;}
  if(el.dataset.tbl){if(U.sel)seatSel(el.dataset.tbl);else{U.tbl=el.dataset.tbl;renderMesas();}return;}
  if(el.dataset.unseat){G(el.dataset.unseat).mesa='';save();renderMesas();return;}
  if(el.dataset.cap){const t=TB(U.tbl);t.cap=Math.max(2,Math.min(24,t.cap+ +el.dataset.cap));save();renderMesas();return;}
  if(el.dataset.def){S.defCap=Math.max(2,Math.min(24,S.defCap+ +el.dataset.def));save();renderMesas();$('details.tdet').open=true;return;}
  if(el.dataset.ptab){U.ptab=el.dataset.ptab;renderPlan();return;}
  if(el.dataset.gtog){const x=S.gifts.find(r=>r.id===el.dataset.gtog);x.est=x.est==='Entregado'?'Lo dará':'Entregado';save();renderPlan();return;}
  if(el.dataset.gdel){S.gifts=S.gifts.filter(r=>r.id!==el.dataset.gdel);save();renderPlan();return;}
  const a=el.dataset.act;
  if(a==='install'){install();return;}
  if(a==='addprov'){S.prov.push({k:uid('c'),l:'',prov:'',costo:0,pag:0});save();renderPlan();const ins=document.querySelectorAll('[data-f="l"]');const n=ins[ins.length-1];if(n){n.scrollIntoView({block:'center'});n.focus();}return;}
  if(el.dataset.pdel){if(el.dataset.c!=='1'){el.dataset.c='1';el.textContent='Toca otra vez para quitar';return;}S.prov=S.prov.filter(x=>x.k!==el.dataset.pdel);save();renderPlan();toast('Costo quitado');return;}
  if(a==='desconectar'){desconectar();return;}
  if(a==='sharelink'){remote('info').then(r=>{const l='https://kristhofer-0105.github.io/control-matrimonio/#conectar='+encodeURIComponent(r.url);
    (navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(()=>toast('Enlace copiado. Envíalo a tu celular o a tu pareja.'),()=>{prompt('Copia este enlace:',l);});}).catch(()=>toast('No se pudo obtener el enlace'));return;}
  if(a==='auto')auto();
  if(a==='vaciar'){S.guests.forEach(g=>g.mesa='');U.sel=null;save();renderMesas();toast('Mesas vacías');}
  if(a==='cancel'){U.sel=null;renderMesas();}
  if(a==='addtbl'){const id=uid('t'),n='Mesa '+(S.tables.filter(t=>t.id!=='H').length+1);S.tables.push({id,n,cap:S.defCap});U.tbl=id;save();renderMesas();$('details.tdet').open=true;toast(n+' agregada');}
  if(a==='allcap'){S.tables.forEach(t=>t.cap=S.defCap);save();renderMesas();toast('Todas las mesas tienen '+S.defCap+' sillas');}
  if(a==='deltbl'){const t=TB(U.tbl);S.tables=S.tables.filter(x=>x!==t);U.tbl=(S.tables[0]||{}).id;save();renderMesas();toast(t.n+' eliminada');}
  if(a==='reset'||a==='blank'){if(U.reset!==a){U.reset=a;renderCfg();return;}const c=S.cfg;S=migrate(a==='blank'?blank():seed());S.cfg=c;S.defCap=S.meta.defCap;save();U.reset=false;U.gid=null;U.sel=null;names();renderCfg();toast(a==='blank'?'Listo: plataforma en blanco':'Datos de ejemplo restablecidos');}
});
document.querySelectorAll('.sheet').forEach(s=>s.addEventListener('click',e=>{if(e.target===s)s.classList.remove('open');}));

/* ---------- instalar la app ---------- */
let deferredInstall=null;
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isMobile=/android|iphone|ipad|ipod/i.test(navigator.userAgent);
/* El botón Instalar aparece solo si el navegador ofrece instalarla (Chrome/Edge/Android lo dejan de ofrecer
   cuando ya está instalada y lo vuelven a ofrecer si se desinstala) o en iPhone fuera de la app. */
const canInstall=()=>!GAS&&!isStandalone()&&(!!deferredInstall||isIOS);
function installUI(){const v=canInstall();document.querySelectorAll('.side [data-act=install],.sheet [data-act=install]').forEach(b=>b.hidden=!v);if(U.view==='ajustes'&&S)renderCfg();}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;installUI();});
window.addEventListener('appinstalled',()=>{deferredInstall=null;installUI();toast('Listo: la app quedó instalada');});
matchMedia('(display-mode: standalone)').addEventListener('change',installUI);
installUI();
async function install(){
  if(isStandalone()){toast('Ya estás usando la app instalada');return;}
  if(deferredInstall){deferredInstall.prompt();const r=await deferredInstall.userChoice;deferredInstall=null;installUI();if(r.outcome==='accepted')toast('Instalando la app…');return;}
  const steps=isIOS?['Abre este enlace en <b>Safari</b>.','Toca el botón <b>Compartir</b> (el cuadrado con una flecha hacia arriba).','Elige <b>Agregar a pantalla de inicio</b> y toca <b>Agregar</b>.']
    :isMobile?['Abre este enlace en <b>Chrome</b>.','Toca el menú <b>⋮</b> arriba a la derecha.','Elige <b>Instalar app</b> o <b>Agregar a la pantalla principal</b>.']
    :['Abre este enlace en <b>Chrome</b> o <b>Edge</b>.','Toca el ícono de instalar en la barra de direcciones, o el menú <b>⋮</b> → <b>Transmitir, guardar y compartir</b> → <b>Instalar</b>.','La app aparecerá en tu escritorio y en el menú Inicio.'];
  $('#instBody').innerHTML=`<ol style="margin:6px 0 0;padding-left:1.3em;display:grid;gap:8px">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>${GAS?'<p class="mut small" style="margin-top:12px">Desde el enlace de Google Apps Script queda como un acceso directo con los datos de tu planilla.</p>':''}`;
  $('#sheet').classList.remove('open');$('#instSheet').classList.add('open');
}
if(!GAS&&'serviceWorker' in navigator&&(location.protocol==='https:'||/^(localhost|127\.0\.0\.1)$/.test(location.hostname))){
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}

document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('open'));if(U.sel){U.sel=null;if(U.view==='mesas')renderMesas();}}});
document.addEventListener('dragstart',e=>{const p=e.target.closest&&e.target.closest('[data-pick]');if(p){U.sel=p.dataset.pick;e.dataTransfer.setData('text/plain',U.sel);e.dataTransfer.effectAllowed='move';}});
document.addEventListener('dragover',e=>{if(U.sel&&e.target.closest&&e.target.closest('[data-tbl]'))e.preventDefault();});
document.addEventListener('drop',e=>{const t=e.target.closest&&e.target.closest('[data-tbl]');if(t&&U.sel){e.preventDefault();seatSel(t.dataset.tbl);}});

function names(){
  $('#bName').textContent=`${S.boda.novia} & ${S.boda.novio}`;
  const st=document.querySelector('#sealTxt');if(st)st.textContent=(ini(S.boda.novia)[0]||'')+'&'+(ini(S.boda.novio)[0]||'');
}
let started=false;
function start(data){
  S=migrate(data&&data.v===2?data:blank());S.cfg=loadCfg();S.defCap=S.meta.defCap;
  applyCfg();names();
  if(!started){started=true;go(location.hash.slice(1)||'panel',false);}else softRender();
  if(!data)save();
}
/* pantalla de clave (protege los datos de la planilla) */
let lockMode='entrar';
const saveConn=()=>{try{localStorage.setItem(CONNKEY,JSON.stringify(CONN));}catch(_){}};
function lock(msg,mode){
  lockMode=mode||'entrar';const crear=lockMode==='crear';
  $('#lockT').textContent=crear?'Crea una clave de acceso para proteger los datos de tu planilla. Compártela solo con tu pareja.':'Escribe la clave de acceso para ver y editar los datos compartidos.';
  $('#lockB').textContent=crear?'Crear clave y entrar':'Entrar';
  $('#lockU').hidden=GAS||!!CONN.u&&!/^url/.test(lockMode);
  if(!GAS)$('#lockUrl').value=CONN.u||'';
  $('#lockMsg').textContent=msg||'';$('#lock').hidden=false;setTimeout(()=>($('#lockU').hidden?$('#lockK'):$('#lockUrl')).focus(),50);
}
const errTxt=err=>err&&err.error==='clave'?'Clave incorrecta.':err&&err.error==='corta'?'La clave debe tener al menos 4 caracteres.':err&&err.error==='servidor'?'Error en Apps Script: '+err.message:'No se pudo conectar. Revisa internet y que el enlace termine en /exec.';
$('#lockF').addEventListener('submit',async e=>{
  e.preventDefault();const k=$('#lockK').value.trim();
  if(!GAS&&!$('#lockU').hidden){const u=$('#lockUrl').value.trim();if(!/^https:\/\/script\.google(usercontent)?\.com\/.+/.test(u)){$('#lockMsg').textContent='Pega el enlace de la aplicación web de Apps Script (termina en /exec).';return;}CONN.u=u;}
  if(!k){$('#lockMsg').textContent='Escribe la clave.';return;}
  CONN.k=k;$('#lockMsg').textContent='Revisando…';
  try{
    const data=await remote(lockMode==='crear'?'crearClave':'cargar');
    saveConn();$('#lock').hidden=true;$('#lockK').value='';localStorage.removeItem(CACHEKEY);boot(data);toast('Conectado con Google Sheets');
  }catch(err){
    if(err&&err.error==='sin-clave'){CONN.k='';lock('Aún no hay clave en esta planilla: crea una ahora.','crear');$('#lockK').value=k;return;}
    CONN.k='';$('#lockMsg').textContent=errTxt(err);
  }
});
function desconectar(){CONN.k='';saveConn();localStorage.removeItem(CACHEKEY);location.reload();}
/* enlace para conectar la app instalada: …github.io/control-matrimonio/#conectar=<enlace /exec> */
if(!GAS&&/^#conectar=/.test(location.hash)){CONN={u:decodeURIComponent(location.hash.slice(10))};saveConn();try{history.replaceState(null,'','#panel');}catch(_){}}
async function boot(pre){
  if(!REMOTE()){
    if(GAS||CONN.u){applyCfg2();lock('',CONN.u&&!GAS?'entrar':'entrar');return;}
    let d=null;try{d=JSON.parse(localStorage.getItem(KEY));}catch(e){}
    start(d);syncOk();return;
  }
  setSync('Conectando con Google Sheets…','w');
  let c=null;try{c=JSON.parse(localStorage.getItem(CACHEKEY));}catch(e){}
  if(c&&c.S&&!started){base=c.base;start(c.S);}
  try{
    const data=pre!==undefined?pre:await remote('cargar');
    if(data){base=migrate(data);const pend=c&&c.S?diff(c.base,c.S):[];const m=applyOps(clone(base),pend);start(m);if(pend.length)save();}
    else{base=EMPTY();start(null);}
    syncOk();
  }catch(e){
    if(e&&e.error==='clave'){CONN.k='';saveConn();lock('La clave cambió. Escríbela de nuevo.');}
    else if(e&&e.error==='sin-clave'){CONN.k='';lock('','crear');}
    else{if(!started)start(c&&c.S||null);setSync('Sin conexión: mostrando la última copia guardada.','bad');}
  }
}
function applyCfg2(){const c=loadCfg(),r=document.documentElement;r.dataset.fs=c.fs;r.dataset.pal=c.pal;r.dataset.mode=c.mode;r.dataset.motion=c.motion;r.dataset.dens=c.dens;}
if(GAS){try{CONN.k=JSON.parse(localStorage.getItem(CONNKEY)||'{}').k||'';}catch(e){}}
boot();
}
