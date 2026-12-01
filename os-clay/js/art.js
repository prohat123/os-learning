const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- 3D clay illustration kit (SVG) ---------- */
const G={cBlue:['#A9C6FA','#5B8DEF','#3F6FD6'],cSky:['#E6F4FF','#A8D8FF','#78BCEE'],cLav:['#E6DDFC','#B9A5F5','#9783E0'],cPur:['#BDAEF2','#8E79D6','#6F5BBB'],cYel:['#FFF5D3','#FFE29A','#F0C45E'],cCream:['#FFFFFF','#FFF8E9','#EBDDBB'],cWhite:['#FFFFFF','#F3F7FF','#D3DFF5'],cInk:['#51669A','#263653','#18233A']};
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
${Object.entries(G).map(([k,v])=>`<radialGradient id="${k}" cx=".3" cy=".22" r=".95"><stop offset="0" stop-color="${v[0]}"/><stop offset=".55" stop-color="${v[1]}"/><stop offset="1" stop-color="${v[2]}"/></radialGradient>`).join('')}
<filter id="blur"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="clay" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
 <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="bl"/>
 <feOffset in="bl" dx="4" dy="5" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="hiA"/>
 <feFlood flood-color="#fff" flood-opacity=".8"/><feComposite in2="hiA" operator="in" result="hi"/>
 <feOffset in="bl" dx="-4" dy="-5" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="loA"/>
 <feFlood flood-color="#1B2A6B" flood-opacity=".28"/><feComposite in2="loA" operator="in" result="lo"/>
 <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="hi"/><feMergeNode in="lo"/></feMerge></filter>
</defs></svg>`);
const F=g=>`fill="url(#${g})" filter="url(#clay)"`;
const SH=(rx=38)=>`<ellipse cx="60" cy="111" rx="${rx}" ry="6" fill="#5B8DEF" opacity=".3" filter="url(#blur)"/>`;
const ICONS={
 pc:()=>`${SH(40)}<rect x="52" y="80" width="16" height="20" rx="6" ${F('cSky')}/><rect x="34" y="96" width="52" height="11" rx="5.5" ${F('cLav')}/><rect x="10" y="12" width="100" height="74" rx="20" ${F('cBlue')}/><rect x="21" y="23" width="78" height="52" rx="12" ${F('cInk')}/><text x="60" y="57" text-anchor="middle" font-family="monospace" font-size="22" font-weight="700" fill="#A8D8FF">0101</text>`,
 cpu:()=>`${SH(34)}${[0,1,2,3,4].map(k=>`<rect x="${27+k*14}" y="9" width="7" height="14" rx="3" fill="#F0C45E"/><rect x="${27+k*14}" y="93" width="7" height="14" rx="3" fill="#F0C45E"/><rect x="9" y="${27+k*14}" width="14" height="7" rx="3" fill="#F0C45E"/><rect x="97" y="${27+k*14}" width="14" height="7" rx="3" fill="#F0C45E"/>`).join('')}<rect x="20" y="20" width="80" height="80" rx="18" ${F('cBlue')}/><rect x="36" y="36" width="48" height="48" rx="12" ${F('cSky')}/><text x="60" y="66" text-anchor="middle" font-family="Prompt,sans-serif" font-size="17" font-weight="700" fill="#263653">CPU</text>`,
 ram:()=>`${SH(46)}<rect x="6" y="28" width="108" height="62" rx="14" ${F('cLav')}/>${[0,1,2,3].map(k=>`<rect x="${17+k*24}" y="38" width="19" height="28" rx="6" ${F('cCream')}/>`).join('')}<rect x="14" y="76" width="92" height="8" rx="4" fill="#F0C45E"/><text x="60" y="106" text-anchor="middle" font-size="0"> </text>`,
 disk:()=>`${SH(42)}<rect x="12" y="26" width="96" height="68" rx="20" ${F('cWhite')}/><circle cx="42" cy="54" r="15" ${F('cLav')}/><circle cx="42" cy="54" r="5" fill="#fff"/><rect x="66" y="48" width="30" height="8" rx="4" ${F('cSky')}/><circle cx="92" cy="78" r="5" ${F('cYel')}/>`,
 folder:()=>`${SH(46)}<rect x="8" y="22" width="104" height="76" rx="16" ${F('cLav')}/><rect x="8" y="14" width="46" height="26" rx="12" ${F('cLav')}/><rect x="8" y="42" width="104" height="58" rx="16" ${F('cYel')}/>`,
 file:()=>`${SH(34)}<rect x="24" y="8" width="72" height="98" rx="16" ${F('cWhite')}/><rect x="37" y="30" width="46" height="8" rx="4" ${F('cSky')}/><rect x="37" y="48" width="46" height="8" rx="4" ${F('cSky')}/><rect x="37" y="66" width="30" height="8" rx="4" ${F('cLav')}/>`,
 cloud:()=>`${SH(44)}<g fill="#BFE1FF" filter="url(#clay)"><circle cx="38" cy="72" r="22"/><circle cx="64" cy="52" r="28"/><circle cx="90" cy="72" r="22"/><rect x="38" y="68" width="54" height="26" rx="13"/></g><path d="M60 84V60M50 69l10-10 10 10" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 shield:()=>`${SH(34)}<path d="M60 6L102 21V56C102 84 84 101 60 112C36 101 18 84 18 56V21Z" ${F('cBlue')}/><path d="M41 58l14 14 26-28" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 zip:()=>`${SH(42)}<rect x="12" y="24" width="96" height="76" rx="18" ${F('cLav')}/><rect x="51" y="24" width="18" height="46" rx="4" ${F('cYel')}/>${[0,1,2].map(k=>`<rect x="51" y="${30+k*13}" width="18" height="5" fill="#F0C45E"/>`).join('')}<circle cx="60" cy="82" r="10" ${F('cCream')}/>`,
 gear:()=>`${SH(34)}<g fill="#FFE29A" filter="url(#clay)"><circle cx="60" cy="58" r="34"/>${[0,1,2,3,4,5,6,7].map(k=>`<rect x="51" y="9" width="18" height="24" rx="7" transform="rotate(${k*45} 60 58)"/>`).join('')}</g><circle cx="60" cy="58" r="13" fill="#F5F8FF"/>`,
 mouse:()=>`${SH(28)}<rect x="32" y="8" width="56" height="98" rx="28" ${F('cWhite')}/><path d="M60 10V48M34 48H86" stroke="#B9A5F5" stroke-width="3" fill="none"/><rect x="54" y="22" width="12" height="18" rx="6" ${F('cLav')}/>`,
 keyboard:()=>`${SH(46)}<rect x="6" y="32" width="108" height="64" rx="18" ${F('cWhite')}/>${[0,1,2,3,4].map(k=>`<rect x="${16+k*19}" y="42" width="14" height="12" rx="4" fill="#A8D8FF"/>`).join('')}${[0,1,2,3].map(k=>`<rect x="${24+k*19}" y="60" width="14" height="12" rx="4" fill="#B9A5F5"/>`).join('')}<rect x="32" y="78" width="56" height="9" rx="4.5" fill="#A8D8FF"/>`,
 window:()=>`${SH(44)}<rect x="8" y="14" width="104" height="90" rx="18" ${F('cWhite')}/><rect x="8" y="14" width="104" height="28" rx="14" ${F('cBlue')}/><circle cx="24" cy="28" r="5" fill="#FFE29A"/><circle cx="38" cy="28" r="5" fill="#fff"/><circle cx="52" cy="28" r="5" fill="#A8D8FF"/><rect x="22" y="54" width="76" height="8" rx="4" fill="#A8D8FF"/><rect x="22" y="70" width="52" height="8" rx="4" fill="#B9A5F5"/><rect x="22" y="86" width="64" height="8" rx="4" fill="#A8D8FF"/>`,
 terminal:()=>`${SH(44)}<rect x="8" y="14" width="104" height="90" rx="18" ${F('cInk')}/><text x="26" y="68" font-family="monospace" font-size="30" font-weight="700" fill="#A8D8FF">&gt;_</text>`,
 phone:()=>`${SH(28)}<rect x="30" y="5" width="60" height="106" rx="18" ${F('cBlue')}/><rect x="37" y="19" width="46" height="78" rx="10" ${F('cCream')}/><circle cx="50" cy="36" r="6" fill="#B9A5F5"/><circle cx="70" cy="36" r="6" fill="#FFE29A"/><circle cx="50" cy="58" r="6" fill="#A8D8FF"/><circle cx="70" cy="58" r="6" fill="#B9A5F5"/><rect x="48" y="9" width="24" height="4" rx="2" fill="#263653"/>`,
 browser:()=>`${SH(44)}<rect x="8" y="14" width="104" height="90" rx="18" ${F('cWhite')}/><rect x="8" y="14" width="104" height="26" rx="13" ${F('cSky')}/><circle cx="60" cy="72" r="24" ${F('cBlue')}/><path d="M36 72H84M60 48C48 62 48 82 60 96C72 82 72 62 60 48" stroke="#fff" stroke-width="3" fill="none"/>`,
 sheet:()=>`${SH(36)}<rect x="14" y="8" width="92" height="100" rx="16" ${F('cWhite')}/><rect x="24" y="20" width="72" height="14" rx="5" fill="#B9A5F5"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${24+c*25}" y="${42+r*20}" width="21" height="15" rx="4" fill="${(r+c)%2?'#A8D8FF':'#EAF3FF'}"/>`).join('')).join('')}`,
 slide:()=>`${SH(40)}<rect x="52" y="84" width="16" height="18" rx="6" ${F('cSky')}/><rect x="34" y="98" width="52" height="9" rx="4.5" ${F('cLav')}/><rect x="8" y="14" width="104" height="74" rx="18" ${F('cWhite')}/><rect x="26" y="52" width="16" height="24" rx="5" fill="#A8D8FF"/><rect x="48" y="38" width="16" height="38" rx="5" fill="#5B8DEF"/><rect x="70" y="28" width="16" height="48" rx="5" fill="#B9A5F5"/>`,
 game:()=>`${SH(46)}<rect x="6" y="32" width="108" height="62" rx="31" ${F('cLav')}/><rect x="26" y="56" width="30" height="10" rx="5" fill="#FFF8E9"/><rect x="36" y="46" width="10" height="30" rx="5" fill="#FFF8E9"/><circle cx="82" cy="52" r="7" fill="#FFE29A"/><circle cx="96" cy="66" r="7" fill="#A8D8FF"/>`,
 chat:()=>`${SH(40)}<path d="M26 92L30 70" stroke="none"/><rect x="8" y="14" width="104" height="70" rx="28" ${F('cBlue')}/><path d="M30 80L24 104L52 82Z" fill="#4272D6"/><circle cx="38" cy="49" r="6" fill="#fff"/><circle cx="60" cy="49" r="6" fill="#fff"/><circle cx="82" cy="49" r="6" fill="#fff"/>`,
 play:()=>`${SH(44)}<rect x="8" y="20" width="104" height="76" rx="24" ${F('cLav')}/><path d="M50 40L82 58L50 76Z" fill="#FFF8E9" stroke="#FFF8E9" stroke-width="8" stroke-linejoin="round"/>`,
 bulb:()=>`${SH(26)}<circle cx="60" cy="46" r="36" ${F('cYel')}/><rect x="44" y="80" width="32" height="22" rx="9" ${F('cSky')}/>`,
 trophy:()=>`${SH(34)}<circle cx="26" cy="38" r="13" fill="none" stroke="#F0C45E" stroke-width="8"/><circle cx="94" cy="38" r="13" fill="none" stroke="#F0C45E" stroke-width="8"/><rect x="32" y="10" width="56" height="58" rx="24" ${F('cYel')}/><rect x="51" y="64" width="18" height="22" rx="6" ${F('cYel')}/><rect x="32" y="84" width="56" height="18" rx="9" ${F('cLav')}/>`,
 star:()=>`${SH(30)}<path d="M60 8l15 31 34 4-25 23 7 34-31-17-31 17 7-34-25-23 34-4z" ${F('cYel')} stroke="#FFE29A" stroke-width="10" stroke-linejoin="round"/>`,
 user:()=>`${SH(30)}<circle cx="60" cy="36" r="24" ${F('cYel')}/><rect x="26" y="66" width="68" height="40" rx="22" ${F('cLav')}/>`
};
function byte(w=200){
 return `<svg viewBox="0 0 200 250" width="${w}" role="img" aria-label="BYTE หุ่นยนต์ผู้ช่วยสอน">
 <ellipse cx="100" cy="239" rx="56" ry="8" fill="#5B8DEF" opacity=".3" filter="url(#blur)"/>
 <rect x="66" y="196" width="28" height="38" rx="14" ${F('cBlue')}/><rect x="106" y="196" width="28" height="38" rx="14" ${F('cBlue')}/>
 <rect x="30" y="148" width="40" height="26" rx="13" transform="rotate(-24 50 161)" ${F('cWhite')}/><rect x="130" y="148" width="40" height="26" rx="13" transform="rotate(24 150 161)" ${F('cWhite')}/>
 <rect x="56" y="136" width="88" height="76" rx="36" ${F('cWhite')}/><rect x="77" y="154" width="46" height="34" rx="14" ${F('cSky')}/><circle cx="100" cy="171" r="8" ${F('cYel')}/>
 <rect x="94" y="12" width="12" height="32" rx="6" ${F('cLav')}/><circle cx="100" cy="14" r="12" ${F('cYel')}/>
 <rect x="16" y="74" width="24" height="40" rx="11" ${F('cBlue')}/><rect x="160" y="74" width="24" height="40" rx="11" ${F('cBlue')}/>
 <rect x="28" y="36" width="144" height="114" rx="50" ${F('cWhite')}/>
 <rect x="46" y="54" width="108" height="78" rx="34" ${F('cInk')}/>
 <rect x="68" y="76" width="22" height="32" rx="11" fill="#A8D8FF"/><rect x="110" y="76" width="22" height="32" rx="11" fill="#A8D8FF"/>
 <circle cx="76" cy="86" r="4.5" fill="#fff"/><circle cx="118" cy="86" r="4.5" fill="#fff"/>
 <path d="M89 116q11 9 22 0" stroke="#A8D8FF" stroke-width="5" fill="none" stroke-linecap="round"/>
 <ellipse cx="64" cy="114" rx="8" ry="4.5" fill="#B9A5F5" opacity=".85"/><ellipse cx="136" cy="114" rx="8" ry="4.5" fill="#B9A5F5" opacity=".85"/>
 </svg>`;
}
const robot=(w)=>byte(w);
function ic(spec,size=64){
 let [n,t,g]=String(spec).split(':');
 if(n==='byte')return byte(size);
 let body;
 if(n==='tag'){const len=(t||'').length;body=`${SH(36)}<rect x="12" y="10" width="96" height="96" rx="30" ${F(g||'cLav')}/><text x="60" y="${len>3?66:70}" text-anchor="middle" font-family="Prompt,Sarabun,sans-serif" font-weight="700" font-size="${len>4?20:len>2?28:44}" fill="${(g==='cYel'||g==='cCream'||g==='cWhite'||g==='cSky')?'#263653':'#fff'}">${t}</text>`;}
 else body=(ICONS[n]||ICONS.bulb)();
 return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">${body}</svg>`;
}
const EMO={'🔢':'tag:01:cLav','🔤':'tag:MOV:cYel','🌈':'tag:Hi:cSky','🐍':'tag:Py:cBlue','⚙️':'gear','☕':'tag:Java:cLav','💬':'chat','🎮':'game','📺':'play','🏦':'phone','🛠️':'gear','🪟':'window','📄':'file','🍎':'tag:Mac:cWhite','🐧':'tag:Linux:cYel','🤖':'phone','📱':'phone','🛡️':'shield','🗜️':'zip','🧹':'disk','💽':'cloud','📊':'window','🔍':'disk','📝':'file','📈':'sheet','📽️':'slide','🌐':'browser','🖌️':'tag:Ps:cLav','🧍':'tag:1:cSky','👥':'tag:N:cLav','1️⃣':'tag:1:cYel','🔀':'tag:xN:cBlue','📦':'folder','⏲️':'gear','🚨':'tag:!:cYel','⌨️':'terminal','🖱️':'mouse','🧠':'cpu','💾':'disk','🗂️':'tag:SW:cYel','🧭':'tag:OS:cLav','🧰':'shield','🎨':'slide','🏆':'trophy','🧩':'ram','📁':'folder','🖨️':'mouse','🔄':'gear','⚡':'cpu','🖥️':'pc','🧑':'user'};
const icOf=(e,s)=>ic(EMO[e]||'bulb',s);
const si=k=>`<i class="si">${ic(k,40)}</i>`;
const ei=h=>h.replace(/<div class="em">([^<]+)<\/div>/g,(m,e)=>`<div class="ico">${icOf(e.trim(),62)}</div>`);
const trio=(a,b,c)=>`<div class="trio">${ic(a,72)}${ic(b,72)}${ic(c,64)}</div>`;
function fillIc(root=document){$$('[data-ic]',root).forEach(el=>{el.insertAdjacentHTML('afterbegin',ic(el.dataset.ic,+el.dataset.s||40));el.removeAttribute('data-ic')})}
const it=(spec,s,x,y,d,fl)=>`<span class="it${fl?' fl':''}" style="left:${x}%;top:${y}%;width:${s}%;${d?`animation-delay:${d}s`:''}">${ic(spec,'100%')}</span>`;

/* scenes for each lesson banner (illustrations explain the topic) */
function hub(){
 /* วาดทุกอย่างใน SVG เดียว: ปลายเส้นคำนวณจากตำแหน่งไอคอนโดยตรง จึงตรงกันทุกขนาดจอ */
 const N=(spec,x,y,w)=>ic(spec,w).replace('<svg ',`<svg x="${x}" y="${y}" `);
 const OS={s:'tag:OS:cBlue',x:35,y:16,w:30};
 const T=[{s:'cpu',x:5,y:0,w:24},{s:'ram',x:71,y:0,w:24},{s:'disk',x:5,y:38,w:24},{s:'mouse',x:72,y:39,w:22}];
 const cx=o=>o.x+o.w/2,cy=o=>o.y+o.w/2;
 const lines=T.map(o=>`<line x1="${cx(OS)}" y1="${cy(OS)}" x2="${cx(o)}" y2="${cy(o)}"><animate attributeName="stroke-dashoffset" from="0" to="-10" dur="1.2s" repeatCount="indefinite"/></line>`).join('');
 return `<svg viewBox="0 0 100 62" style="position:absolute;inset:0;width:100%;height:100%" role="img" aria-label="OS อยู่ตรงกลางเชื่อมต่อ CPU, RAM, Storage และเมาส์"><g stroke="#8FCBFA" stroke-width="1.6" stroke-dasharray="2 3" stroke-linecap="round">${lines}</g>${T.map(o=>N(o.s,o.x,o.y,o.w)).join('')}${N(OS.s,OS.x,OS.y,OS.w)}</svg>`;
}
const SCENES=[
 ()=>it('pc',50,25,18)+it('tag:0:cYel',20,2,4,0,1)+it('tag:1:cLav',20,78,0,.8,1)+it('tag:1:cSky',17,82,60,.4,1)+it('tag:0:cLav',17,0,62,1.2,1),
 ()=>it('pc',46,26,20)+it('cpu',24,0,6,0,1)+it('window',28,74,48,.7,1),
 ()=>it('gear',34,6,16,0,1)+it('window',42,46,28,.6,1),
 ()=>`<div style="position:relative;width:100%;aspect-ratio:100/62">${hub()}</div>`,
 ()=>it('terminal',40,6,24)+it('window',40,54,24,.5,1),
 ()=>it('pc',38,2,26)+it('phone',27,42,18,.5,1)+it('tag:OS:cLav',24,74,40,.9,1),
 ()=>it('shield',32,4,26,0,1)+it('zip',30,36,36,.6)+it('cloud',32,66,10,.3,1),
 ()=>it('file',24,0,30)+it('sheet',26,26,8,.4,1)+it('slide',30,50,34)+it('browser',24,76,10,.8,1),
 ()=>it('trophy',34,32,18,0,1)+it('star',18,6,10,.4,1)+it('star',15,80,50,.9,1)
];
const KW=[['ภาษาเครื่อง','ภาษาเดียวที่คอมพิวเตอร์เข้าใจโดยตรง คือเลขฐานสอง 0 และ 1'],['Software','ชุดคำสั่งที่สั่งให้ฮาร์ดแวร์ทำงาน จับต้องไม่ได้'],['System / Application','ซอฟต์แวร์ระบบดูแลเครื่อง ส่วนซอฟต์แวร์ประยุกต์ทำงานให้ผู้ใช้'],['Operating System (OS)','ซอฟต์แวร์ระบบที่เป็นตัวกลางระหว่างผู้ใช้ โปรแกรม และฮาร์ดแวร์'],['Multitasking','การทำหลายงานพร้อมกันในเครื่องเดียว'],['Open source','ซอร์สโค้ดเปิดให้ใช้และแก้ไขได้ เช่น Linux'],['Utility','โปรแกรมช่วยดูแลรักษาและเพิ่มประสิทธิภาพเครื่อง'],['Application','โปรแกรมที่ผู้ใช้เปิดใช้เพื่อทำงานหรือความบันเทิง'],['ทบทวน','ภาษา → ซอฟต์แวร์ → OS → Utility และ Application']];
const mini=(em,h,p,c)=>`<div class="mini" ${c?`style="background:${c}"`:''}><div class="em">${em}</div><h4>${h}</h4><p>${p}</p></div>`;
const mission=t=>`<div class="mission">${byte(64)}<div><span class="tag">ภารกิจ</span><h3>${t}</h3></div></div>`;
function bubbleTip(txt){return `<div class="tip">${byte(64)}<div><b>BYTE บอกว่า:</b> ${txt}</div></div>`}
function pcArt(w=260){return `<div style="width:${w}px;max-width:100%;margin:0 auto;position:relative;padding:6px 0">${ic('pc','100%')}</div>`}
function cpuRam(){
 const ar=`<svg class="ar" viewBox="0 0 90 24"><path d="M4 12h66" stroke="#FFE29A" stroke-width="7" stroke-linecap="round" stroke-dasharray="3 12"><animate attributeName="stroke-dashoffset" from="0" to="-30" dur="1s" repeatCount="indefinite"/></path><path d="M68 3l17 9-17 9z" fill="#F0C45E"/></svg>`;
 return `<div class="flowfig"><div>${ic('cpu',104)}CPU คิดคำนวณ</div>${ar}<div>${byte(84)}OS จัดคิวให้</div>${ar}<div>${ic('ram',104)}RAM โต๊ะทำงานชั่วคราว</div></div>`;
}

/* ---------- lesson data ---------- */
