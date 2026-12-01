/* ---------- progress ---------- */
let done=new Set();
try{done=new Set(JSON.parse(localStorage.getItem('os21910')||'[]'))}catch(e){}
function save(){try{localStorage.setItem('os21910',JSON.stringify([...done]))}catch(e){}}
function mark(i){done.add(i);save();refresh();}
function refresh(){
  const n=done.size;$('#pbar').style.width=(n/9*100)+'%';$('#ptxt').textContent=n+' / 9 บท';
  $$('.lcard').forEach((c,i)=>c.classList.toggle('done',done.has(i)));
  const tr=$('#trophy');if(tr)tr.style.display=n===9?'flex':'none';
}

/* ---------- plan cards ---------- */
function heroScene(){
  return `<div class="blob"></div>${it('pc',64,2,22)}${it('cpu',20,4,2,0,1)}${it('cloud',22,74,2,1.1,1)}${it('folder',20,0,66,.6,1)}${it('tag:0:cYel',13,50,0,.3,1)}${it('tag:1:cLav',12,86,40,.9,1)}<span class="it" style="left:54%;top:26%;width:46%">${byte('100%')}</span>`;
}
$('#heroArt').innerHTML=heroScene();fillIc();
$('#lessons').innerHTML=LESSONS.map((l,i)=>`<button class="lcard" data-i="${i}"><span class="no">${i+1}</span><span class="tick">เรียนแล้ว ✓</span>
  <div class="pic">${icOf(l.em,96)}</div><div class="tx"><h3>${l.t}</h3><div class="min">${l.min} นาที</div></div></button>`).join('');
$$('.lcard').forEach(c=>c.onclick=()=>show(+c.dataset.i));
$$('.poll button').forEach(b=>b.onclick=()=>{$('#pollOut').textContent='BYTE: '+b.dataset.a});
$('#startBtn').onclick=()=>{let i=[...Array(9).keys()].find(k=>!done.has(k));show(i===undefined?0:i)};

/* ---------- lesson view ---------- */
let cur=0;
function show(i){
  cur=i;const l=LESSONS[i];
  $('#lesson').style.display='block';
  $('#lbody').innerHTML=`
   <div class="banner v${i%3}">
     <div class="bi">${icOf(l.em,84)}</div>
     <div class="bt"><span class="num">บทที่ ${i+1}</span><h2>${l.t}</h2><span class="min">${l.min} นาที</span></div>
     <div class="bx"><span class="it" style="left:0;top:8%;width:21%">${byte('100%')}</span><div class="sc">${SCENES[i]()}</div></div>
   </div>
   ${bubbleTip(l.tip)}
   <div class="kw"><b>คำศัพท์สำคัญ: ${KW[i][0]}</b> — ${KW[i][1]}</div>
      ${ei(l.body())}
   <div class="act" id="act"></div>
   <div id="sh"></div><div id="ws"></div><div id="cq"></div><div id="tp"></div>
   <div class="trophy" id="trophy">${byte(90)}<div>เก่งมาก! เรียนครบทั้ง 9 บทแล้ว<br><small>BYTE ภูมิใจในตัวคุณ</small></div></div>
   <div class="nav">
     <button class="btn ghost" ${i===0?'disabled':''} id="prev">◀ บทก่อนหน้า</button>
     <button class="btn alt" id="plan2">กลับไปแผนการเรียน</button>
     <button class="btn" ${i===8?'disabled':''} id="next">บทถัดไป ▶</button>
   </div>`;
  $('#prev').onclick=()=>show(i-1);$('#next').onclick=()=>show(i+1);
  $('#plan2').onclick=()=>$('#plan').scrollIntoView();
  if(l.init)l.init();fillIc();
  if(l.act.type==='sort')sortAct(l.act,i);else if(l.act.type==='quiz')quizAct(l.act,i);
  renderExtras(i);
  refresh();
  $('#lesson').scrollIntoView();
}

/* ---------- sort activity ---------- */
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function sortAct(a,idx){
  const root=$('#act');
  root.innerHTML=`${mission(a.title)}<p>${a.hint}</p><div class="pool" id="pool"></div><div class="fb" id="fb" aria-live="polite"></div><div class="bk" id="bk"></div><div style="margin-top:14px"><button class="btn ghost" id="reset" style="padding:8px 22px;font-size:16px">เริ่มใหม่</button></div>`;
  let sel=null,placed=0,wrong=0;
  const pool=$('#pool'),fb=$('#fb'),bk=$('#bk');
  const names=Object.fromEntries(a.buckets);
  a.buckets.forEach(([id,n])=>{const d=document.createElement('div');d.className='bucket';d.dataset.id=id;d.innerHTML=`<h4>${n}</h4>`;bk.appendChild(d);
   d.onclick=()=>sel&&attempt(sel,id);
   d.ondragover=e=>{e.preventDefault();d.classList.add('over')};d.ondragleave=()=>d.classList.remove('over');
   d.ondrop=e=>{e.preventDefault();d.classList.remove('over');const t=document.querySelector('.tok[data-k="'+e.dataTransfer.getData('text')+'"]');if(t)attempt(t,id)};});
  shuffle(a.items).forEach(([t,b])=>{const k=a.items.findIndex(x=>x[0]===t);const c=document.createElement('button');c.className='tok';c.draggable=true;c.dataset.k=k;c.dataset.b=b;c.textContent=t;
   c.onclick=()=>{if(sel)sel.classList.remove('sel');sel=sel===c?null:c;if(sel)c.classList.add('sel');};
   c.ondragstart=e=>e.dataTransfer.setData('text',k);pool.appendChild(c);});
  function attempt(c,id){
    const bucket=$('.bucket[data-id="'+id+'"]',bk);
    if(c.dataset.b===id){const s=document.createElement('span');s.className='got';s.textContent=c.textContent;bucket.appendChild(s);c.remove();sel=null;placed++;fb.textContent='ถูกต้อง!';fb.className='fb good';
      if(placed===a.items.length){const sc=Math.max(0,a.items.length-wrong);fb.textContent=`เสร็จแล้ว! วางผิด ${wrong} ครั้ง — บทนี้ผ่านแล้ว`;mark(idx);}}
    else{wrong++;fb.textContent='ยังไม่ใช่ ลองกล่องอื่นดู';fb.className='fb warn';bucket.classList.add('shake');setTimeout(()=>bucket.classList.remove('shake'),400);}
  }
  $('#reset').onclick=()=>sortAct(a,idx);
}

/* ---------- quiz activity ---------- */
function quizAct(a,idx){
  const root=$('#act');let answered=0,right=0;
  root.innerHTML=`${mission(a.title)}`+a.qs.map((q,qi)=>`<div class="q" data-q="${qi}"><p>${qi+1}. ${q[0]}</p>${q[1].map((o,oi)=>`<button class="opt" data-o="${oi}">${o}</button>`).join('')}<div class="why">${q[3]}</div></div>`).join('')+`<div class="score" id="score" aria-live="polite"></div><button class="btn ghost" id="reset" style="padding:8px 22px;font-size:16px;margin-top:10px">ทำใหม่</button>`;
  $$('.q',root).forEach(box=>{const q=a.qs[+box.dataset.q];let ok=false;
    $$('.opt',box).forEach(b=>b.onclick=()=>{if(ok)return;const o=+b.dataset.o;
      if(o===q[2]){ok=true;b.classList.add('right');$('.why',box).style.display='block';answered++;if(!box.dataset.miss)right++;
        if(answered===a.qs.length){$('#score').textContent=`ได้ ${right} / ${a.qs.length} คะแนน (ตอบถูกในครั้งแรก)`;mark(idx);}}
      else{b.classList.add('wrong');box.dataset.miss=1;}});});
  $('#reset').onclick=()=>quizAct(a,idx);
}
refresh();
mountTeacherUI();
