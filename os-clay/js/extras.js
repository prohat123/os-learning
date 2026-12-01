/* ใบงาน แบบทดสอบท้ายบท โหมดครู */
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const LSset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- โหมดครู ---------- */
let teacherOn=false;try{teacherOn=sessionStorage.getItem('os21910t')==='1'}catch(e){}
function setTeacher(on){
  teacherOn=on;try{sessionStorage.setItem('os21910t',on?'1':'0')}catch(e){}
  document.body.classList.toggle('teacher',on);
  const b=$('#tbtn');if(b){b.textContent=on?'โหมดครู: เปิด':'โหมดครู';b.setAttribute('aria-pressed',on)}
  if(typeof cur==='number'&&$('#lesson').style.display==='block')renderTeacher(cur);
}
function toggleTeacher(){
  if(teacherOn)return setTeacher(false);
  if(window.TEACHER_PIN){const p=prompt('ใส่รหัสโหมดครู');if(p!==String(window.TEACHER_PIN))return;}
  setTeacher(true);
}
function renderTeacher(i){
  const box=$('#tp');if(!box)return;
  if(!teacherOn){box.innerHTML='';return}
  const t=(window.TEACHER||[])[i];if(!t){box.innerHTML='';return}
  const L=LESSONS[i];
  const key=(L.quiz||[]).map((q,n)=>`<li>${answerText(q)}</li>`).join('');
  box.innerHTML=`<div class="tpanel"><h3>คู่มือครู — บทที่ ${i+1}</h3>
   <p><b>แนวเกริ่นนำ:</b> ${esc(t.intro)}</p>
   <h4>ประเด็นที่ควรเน้น</h4><ul>${t.focus.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   <h4>คำถามและแนวคำตอบ</h4><ul>${t.qa.map(x=>`<li><b>${esc(x[0])}</b><br>${esc(x[1])}</li>`).join('')}</ul>
   <h4>แนวคำตอบใบงาน</h4><ul>${t.ws.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   <h4>เคล็ดลับการคุมกิจกรรม</h4><ul>${t.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   <h4>เวลาแนะนำ (รวม ${t.time.reduce((a,b)=>a+b[1],0)} นาที)</h4><ul>${t.time.map(x=>`<li>${esc(x[0])}: ${x[1]} นาที</li>`).join('')}</ul>
   ${t.note?`<p class="tnote">${esc(t.note)}</p>`:''}
   <h4>เฉลยแบบทดสอบท้ายบท</h4><ol>${key}</ol>
   <p class="tnote">โหมดครูไม่ใช่ระบบรักษาความปลอดภัย ข้อมูลอยู่ในไฟล์ของเว็บและผู้ที่เปิดดูซอร์สโค้ดอาจเห็นได้</p></div>`;
}
function answerText(q){
  if(q.t==='tf')return `${esc(q.q)} → <b>${q.a?'ถูก':'ผิด'}</b> (${esc(q.why)})`;
  if(q.t==='match')return `${esc(q.q)} → ${q.pairs.map(p=>esc(p[0])+' = '+esc(p[1])).join(' · ')}`;
  if(q.t==='group')return `${esc(q.q)} → ${q.items.map(p=>esc(p[0])+' = '+esc(q.buckets[p[1]])).join(' · ')}`;
  return `${esc(q.q)} → <b>${esc(q.o[q.a])}</b> (${esc(q.why)})`;
}

/* ---------- ใบงาน ---------- */
function renderWs(i){
  const w=LESSONS[i].ws,box=$('#ws');if(!w||!box)return;
  const saved=LS('os21910ws',{});const mine=saved[i]||{};
  box.innerHTML=`<div class="ws"><span class="tag">ใบงาน</span><h3>${esc(w.title)}</h3>
   <p class="wsm">คะแนน ${w.score} · ${esc(w.time)}</p>
   ${w.safety?`<div class="safe"><b>ความปลอดภัย</b><ul>${w.safety.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`:''}
   <ol>${w.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
   <div class="wf">${w.fields.map((f,n)=>`<label>${esc(f[0])}<textarea rows="2" data-n="${n}" placeholder="${esc(f[1]||'')}">${esc(mine[n]||'')}</textarea></label>`).join('')}</div>
   <p class="wsm">คำตอบบันทึกในเครื่องนี้อัตโนมัติ ไม่ถูกส่งไปที่ใด ใช้ปุ่มพิมพ์เพื่อส่งครูเป็นกระดาษหรือ PDF</p>
   <button class="btn ghost" id="wprint">พิมพ์ใบงาน</button></div>`;
  $$('#ws textarea').forEach(t=>t.oninput=()=>{const s=LS('os21910ws',{});(s[i]=s[i]||{})[t.dataset.n]=t.value;LSset('os21910ws',s)});
  $('#wprint').onclick=()=>{document.body.classList.add('pws');window.print();setTimeout(()=>document.body.classList.remove('pws'),500)};
}

/* ---------- แบบทดสอบ ---------- */
const TN={mcq:'ปรนัย',case:'วิเคราะห์สถานการณ์',tf:'ถูกหรือผิด',match:'จับคู่',group:'จัดกลุ่ม'};
function renderQuiz(root,items,opt){
  opt=opt||{};let results=new Array(items.length).fill(null);
  root.innerHTML=items.map((q,n)=>`<div class="q qz" data-n="${n}"><p><span class="qt">${TN[q.t]}</span> ${n+1}. ${esc(q.q)}</p><div class="qb"></div><div class="why"></div></div>`).join('')+`<div class="qsum" id="${opt.id||'qsum'}" aria-live="polite"></div>`;
  items.forEach((q,n)=>{
    const box=$(`.qz[data-n="${n}"]`,root),body=$('.qb',box),why=$('.why',box);
    const finish=ok=>{results[n]=ok;box.classList.add(ok?'okc':'badc');why.style.display='block';why.innerHTML=(ok?'ถูกต้อง ':'ยังไม่ถูก ')+esc(q.why)+(q.t==='mcq'||q.t==='case'?(ok?'':`<br>คำตอบที่ถูกคือ <b>${esc(q.o[q.a])}</b>`):'');summary()};
    if(q.t==='mcq'||q.t==='case'){
      const ord=shuffle(q.o.map((t,k)=>k));
      body.innerHTML=ord.map(k=>`<button class="opt" data-k="${k}">${esc(q.o[k])}</button>`).join('');
      $$('.opt',body).forEach(b=>b.onclick=()=>{if(results[n]!==null)return;const ok=+b.dataset.k===q.a;b.classList.add(ok?'right':'wrong');if(!ok)$$('.opt',body).find(x=>+x.dataset.k===q.a).classList.add('right');finish(ok)});
    }else if(q.t==='tf'){
      body.innerHTML=`<button class="opt" data-v="1">ถูก</button><button class="opt" data-v="0">ผิด</button>`;
      $$('.opt',body).forEach(b=>b.onclick=()=>{if(results[n]!==null)return;const ok=(b.dataset.v==='1')===q.a;b.classList.add(ok?'right':'wrong');if(!ok)$$('.opt',body).find(x=>(x.dataset.v==='1')===q.a).classList.add('right');finish(ok)});
    }else{
      const rows=q.t==='match'?q.pairs.map(p=>[p[0],p[1]]):q.items.map(p=>[p[0],q.buckets[p[1]]]);
      const choices=q.t==='match'?shuffle(q.pairs.map(p=>p[1])):q.buckets;
      body.innerHTML=rows.map((r,k)=>`<div class="mrow"><span>${esc(r[0])}</span><select data-k="${k}" aria-label="${esc(r[0])}"><option value="">เลือก...</option>${choices.map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>`).join('')+`<button class="btn ghost chk">ตรวจคำตอบ</button>`;
      $('.chk',body).onclick=()=>{if(results[n]!==null)return;const sel=$$('select',body);if(sel.some(s=>!s.value)){why.style.display='block';why.textContent='เลือกคำตอบให้ครบทุกข้อก่อนตรวจ';return}
        let all=true;sel.forEach((s,k)=>{const ok=s.value===rows[k][1];all=all&&ok;s.classList.add(ok?'right':'wrong');if(!ok)s.insertAdjacentHTML('afterend',`<em class="fix">ที่ถูกคือ ${esc(rows[k][1])}</em>`);s.disabled=true});
        $('.chk',body).remove();finish(all)};
    }
  });
  function summary(){
    if(results.some(r=>r===null))return;
    const sc=results.filter(Boolean).length,wrongN=results.map((r,k)=>r?null:k+1).filter(Boolean);
    const s=$('.qsum',root);
    s.innerHTML=`<div class="score">ได้ ${sc} / ${items.length} คะแนน</div>`+(wrongN.length?`<p>ข้อที่ควรทบทวน: ${wrongN.join(', ')}</p>`:`<p>ถูกครบทุกข้อ เก่งมาก</p>`)+
      `<button class="btn alt" id="${(opt.id||'q')}redo">ทำใหม่ทั้งชุด</button> ${wrongN.length?`<button class="btn ghost" id="${(opt.id||'q')}rev">ทบทวนเฉพาะข้อที่ผิด</button>`:''}`;
    $(`#${opt.id||'q'}redo`).onclick=()=>renderQuiz(root,items,opt);
    const rv=$(`#${opt.id||'q'}rev`);if(rv)rv.onclick=()=>renderQuiz(root,wrongN.map(k=>items[k-1]),Object.assign({},opt,{review:true,onDone:null}));
    if(!opt.review&&opt.key!==undefined){const all=LS('os21910q',{});all[opt.key]=Math.max(all[opt.key]?.score||0,sc);all[opt.key]={score:Math.max(all[opt.key]?.score||0,sc),total:items.length};LSset('os21910q',all)}
    if(!opt.review&&opt.onDone)opt.onDone(sc);
  }
}
function renderChapterQuiz(i){
  const L=LESSONS[i],box=$('#cq');if(!L.quiz||!box)return;
  if(L.act&&L.act.type==='final'){box.innerHTML='';return}
  box.innerHTML=`<div class="cq"><span class="tag">แบบทดสอบท้ายบท</span><h3>ทดสอบความเข้าใจ (${L.quiz.length} ข้อ)</h3><div id="cqb"></div></div>`;
  renderQuiz($('#cqb'),L.quiz,{key:i,id:'cq'+i});
}
function renderFinal(i){
  const L=LESSONS[i],root=$('#act');
  root.innerHTML=`${mission(L.act.title)}<p>ทำในคาบ เลือกคำตอบที่ถูกที่สุด เมื่อเสร็จจะเห็นเฉลยทีละข้อและข้อที่ควรทบทวน</p><div id="fq"></div>`;
  renderQuiz($('#fq'),L.quiz,{key:i,id:'fq',onDone:()=>mark(i)});
  $('#cq').innerHTML='';
}
const SHOTS={3:[['images/l4-taskmgr.png','Task Manager แท็บประสิทธิภาพ (Performance)']],4:[['images/l5-cmd-vs-explorer.png','Command Prompt เทียบกับ File Explorer']],5:[['images/l6-about.png','หน้า Settings > About']],6:[['images/l7-zip.png','การบีบอัดโฟลเดอร์เป็น zip'],['images/l7-security.png','Windows Security']],7:[['images/l8-office.png','หน้าต่างโปรแกรม Word Excel PowerPoint']]};
function renderShots(i){
  const box=$('#sh');if(!box)return;const a=SHOTS[i];if(!a){box.innerHTML='';return}
  box.innerHTML=`<div class="shots"><h3>ภาพหน้าจอประกอบ</h3><div class="shg">${a.map(([f,t])=>`<figure><img src="${f}" alt="${esc(t)}" loading="lazy" onerror="this.parentNode.classList.add('mock');this.remove()"><div class="mk">ภาพจำลอง<br><small>${esc(t)}<br>(ครูใส่ภาพจริงชื่อ ${esc(f.split('/')[1])} ในโฟลเดอร์ images เพื่อแทนที่)</small></div><figcaption>${esc(t)}</figcaption></figure>`).join('')}</div></div>`;
}
function renderExtras(i){
  renderShots(i);
  const L=LESSONS[i];
  if(L.act&&L.act.type==='final')renderFinal(i);
  renderWs(i);renderChapterQuiz(i);renderTeacher(i);
}
function mountTeacherUI(){
  if($('#tbtn'))return;
  const w=$('.top .wrap');
  w.insertAdjacentHTML('beforeend',`<button class="btn ghost tb" id="tbtn" aria-pressed="false">โหมดครู</button><a class="tb tlink" href="teacher.html" id="tlink">คู่มือครู</a>`);
  $('#tbtn').onclick=toggleTeacher;setTeacher(teacherOn);
}
