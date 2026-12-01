/* หน้าคู่มือครู: ภาพรวม จุดประสงค์ ลำดับการสอน เวลา และเฉลยทั้งหมด */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ans=q=>q.t==='tf'?`${q.a?'ถูก':'ผิด'}`:q.t==='match'?q.pairs.map(p=>p[0]+' = '+p[1]).join(' · '):q.t==='group'?q.items.map(p=>p[0]+' = '+q.buckets[p[1]]).join(' · '):q.o[q.a];
function build(){
  const tot=LESSONS.reduce((a,l)=>a+l.min,0),nq=LESSONS.reduce((a,l)=>a+(l.quiz||[]).length,0);
  $('#content').innerHTML=`
  <p>รายวิชา 21910-2001 ระบบปฏิบัติการคอมพิวเตอร์ (ปวช.1) หัวข้อ หลักการทำงานของโปรแกรมระบบปฏิบัติการ รวมเนื้อหา ${tot} นาที (บวกเกริ่นนำ 5 นาที = ${tot+5} นาที) แบบทดสอบรวม ${nq} ข้อ</p>
  <h2>ลำดับการสอนและเวลา</h2>
  <table><tr><th>บท</th><th>หัวข้อ</th><th>นาที</th><th>แบบทดสอบ</th><th>ใบงาน (คะแนน)</th></tr>
  ${LESSONS.map((l,i)=>`<tr><td>${i+1}</td><td>${esc(l.t)}</td><td>${l.min}</td><td>${(l.quiz||[]).length} ข้อ</td><td>${l.ws?l.ws.score:'-'}</td></tr>`).join('')}</table>
  <p class="tnote">ใบงานและแบบทดสอบท้ายบทให้ทำนอกคาบ ยกเว้นแบบทดสอบรวมบทที่ 9 ที่ทำในคาบ</p>
  <h2>รายบท: จุดประสงค์ แนวสอน และเฉลย</h2>
  ${LESSONS.map((l,i)=>{const t=TEACHER[i];return `<details><summary>บทที่ ${i+1} ${esc(l.t)} (${l.min} นาที)</summary>
   <h4>จุดประสงค์</h4><ul>${l.goals.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>
   <p><b>คำถามก่อนเรียน:</b> ${esc(l.pre)}</p><p><b>คำถามอภิปราย:</b> ${esc(l.discuss)}</p>
   <p><b>แนวเกริ่นนำ:</b> ${esc(t.intro)}</p>
   <h4>ประเด็นที่ควรเน้น</h4><ul>${t.focus.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   <h4>แนวคำตอบ</h4><ul>${t.qa.map(x=>`<li><b>${esc(x[0])}</b><br>${esc(x[1])}</li>`).join('')}</ul>
   <h4>${esc(l.ws.title)} — แนวคำตอบ</h4><ul>${t.ws.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   <h4>เฉลยแบบทดสอบท้ายบท</h4><ol>${l.quiz.map(q=>`<li>${esc(q.q)}<br><b>${esc(ans(q))}</b> — ${esc(q.why)}</li>`).join('')}</ol>
   <h4>ข้อควรระวัง</h4><ul>${t.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${t.note?`<p class="tnote">${esc(t.note)}</p>`:''}</details>`}).join('')}
  <h2>เกณฑ์ให้คะแนน (ข้อเสนอ ครูปรับได้)</h2>
  <table><tr><th>รายการ</th><th>คะแนน</th></tr><tr><td>ใบงานบทที่ 1–8 (บทละ 10)</td><td>80</td></tr><tr><td>ใบงานบทที่ 9</td><td>5</td></tr><tr><td>แบบทดสอบรวมบทที่ 9 (ตรวจโดยครู ดูจากการสังเกต)</td><td>15</td></tr></table>
  <p class="tnote">คะแนนในเว็บเก็บในเครื่องของนักเรียนเท่านั้น ไม่ถูกส่งถึงครู จึงควรใช้ใบงานที่พิมพ์ส่งหรือการสังเกตในคาบเป็นหลักฐานการให้คะแนน</p>
  <p class="tnote">หน้านี้ไม่ใช่ระบบรักษาความปลอดภัย: เฉลยอยู่ในไฟล์ของเว็บและผู้ที่เปิดดูซอร์สโค้ดอาจเห็นได้ หากต้องการความปลอดภัยจริง ให้เก็บเฉลยเป็นไฟล์แยกในเครื่องครู</p>`;
}
(function(){const pin=window.TEACHER_PIN;
  if(pin){$('#gate').innerHTML='<p>ใส่รหัสเพื่อเปิดคู่มือครู</p><input id="pin" type="password" inputmode="numeric" style="padding:8px 14px;border-radius:14px;border:0;box-shadow:var(--well);font:inherit"> <button class="btn alt tb" id="go">เปิด</button>';
    $('#go').onclick=()=>{if($('#pin').value===String(pin)){$('#gate').innerHTML='';build()}else $('#gate').insertAdjacentHTML('beforeend','<p style="color:var(--bad)">รหัสไม่ถูกต้อง</p>')}}
  else build();})();
