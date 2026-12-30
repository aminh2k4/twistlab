const $=id=>document.getElementById(id),app=$('app'),modal=$('modal');
const paths={
 camera:'M3 7h4l2-3h6l2 3h4q1 0 1 2v10q0 1-2 1H4q-2 0-2-2V9q0-2 1-2Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 scan:'M3 8V5q0-2 2-2h3M16 3h3q2 0 2 2v3M3 16v3q0 2 2 2h3M16 21h3q2 0 2-2v-3M3 12h18',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M9 2h6M12 6V2M18 8l2-2M12 14l3-4',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3M12 17h.01',
 photo:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l6-6 5 5 3-3 4 4M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 play:'M7 4l13 8-13 8Z',demo:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M10 8l6 4-6 4Z',pause:'M8 5v14M16 5v14',
 hand:'M7 12V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7q0 7-6 7h-1q-4 0-6-4l-4-6q0-3 3-2l2 2Z',
 reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',check:'M4 12l5 5L20 6',x:'M5 5l14 14M19 5 5 19',cube:'M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10',
};
const icon=(id,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${paths[id]}"/></svg>`;
let cleanup=()=>{},closeDialog=()=>{},progress=[],historyTimes=[];
function save(){try{localStorage.twistProgress=JSON.stringify(progress);localStorage.twistRecords=JSON.stringify(historyTimes)}catch{}}
try{progress=JSON.parse(localStorage.twistProgress||'[]');historyTimes=JSON.parse(localStorage.twistRecords||'[]')}catch{}
function renderPage(active,html){
 if(window.twLink&&!window.twLink.drawing)window.twLink.stop();
 cleanup();cleanup=()=>{};if(modal.open)modal.close();
 $('nav').innerHTML=[0,3,1,2].map(i=>`<button class="${i==active?'active':''}" onclick="${['home','learn','timer','simulator'][i]}()">${icon(['scan','book','timer','cube'][i])}${['Giải Rubik','Học Rubik','Luyện tốc độ','Mô phỏng'][i]}</button>`).join('');
 app.innerHTML=html;window.scrollTo(0,0)
}
$('help').innerHTML=icon('help')+'<span>Hướng dẫn</span>';$('help').ariaLabel='Hướng dẫn';
function dialog(title,body,close=()=>{}){
 closeDialog=close;
 modal.innerHTML=`<div class="between"><h3>${title}</h3><button aria-label="Đóng" class="iconbtn" onclick="modal.close()">${icon('x')}</button></div>${body}`;
 if(!modal.open)modal.showModal()
}
modal.onclose=()=>{closeDialog();closeDialog=()=>{}};
function help(){if($('simCube'))return simGuide();dialog('Hướng dẫn sử dụng',`<p><b>Chưa có Rubik?</b> Mở mục Mô phỏng để xáo và giải khối ảo bằng chuột, cảm ứng hoặc phím.</p><p><b>1. Chọn cách nhập.</b> Chụp thẳng từng mặt, tải từng ảnh hoặc tô màu 54 ô. Dùng khối 3×3 tiêu chuẩn, với tâm vàng ở trên và tâm xanh lá ở trước khi bắt đầu.</p>
<p><b>2. Giữ đúng hướng.</b> Khi đổi mặt, xoay cả khối theo màu tâm được chỉ dẫn. Đừng vặn một tầng riêng. Căn ảnh vào lưới rồi kiểm tra lại màu từng ô.</p>
<p><b>3. Làm theo mô hình.</b> Mỗi chữ là một mặt. Chiều xoay được tính khi nhìn thẳng mặt đó. Kéo mô hình để xem phía sau, chạm hai lần để trở về góc ban đầu.</p>
<p>Ảnh được xử lý ngay trên thiết bị. Tiến độ học và thời gian luyện tập được lưu trong trình duyệt này nếu trình duyệt cho phép.</p>
<div class="actions"><button class="btn primary" onclick="lesson(0,1)">Học ký hiệu</button><button class="btn" onclick="demo()">Thử giải mẫu</button></div>`)}
const drag=`<span class="drag">${icon('hand',17)} Kéo để xoay khối</span>`;
const sample=apply(solved,"U2 R B2 L F' U F2 D R' U2 L2 B' U R2 F D2");
function home(){
 renderPage(0,`<section class="hero">
 <div class="copy"><h1>Giải Rubik 3×3</h1>
 <p>Chụp 6 mặt khối Rubik của bạn để xem hướng dẫn từng bước bằng mô hình 3D.</p>
 <div class="actions"><button class="btn primary" onclick="startScan('camera')">${icon('camera',23)}Chụp ảnh</button><button class="btn" onclick="startScan('file')">${icon('photo',22)}Tải ảnh lên</button></div>
 <div class="links"><button onclick="startScan('manual')">${icon('grid',18)}Nhập màu thủ công</button><i></i><button onclick="demo()">${icon('demo')}Thử giải mẫu</button></div></div>
 <div class="visual"><div class="model"><div class="mark"><i></i><i></i><i></i><i></i></div><canvas class="interactive" aria-label="Khối Rubik xáo trộn" width="900" height="900" id="hero"></canvas>${drag}</div></div></section>
 <div class="tlBar"><b>${icon('cube')} Tập với hai thiết bị</b><div><button onclick="roomMenu()">Tạo phòng luyện tập</button><button onclick="joinMenu()">Nhập mã phòng</button></div></div><div class="between heading"><h2>Lộ trình học</h2><button class="textbtn" onclick="learn()">Xem tất cả bài học</button></div>
 <section class="cards">${courses.map(([title,level,items],i)=>{
 let count=items.filter((_,k)=>progress.includes(i+'-'+k)).length;
 return `<button class="card" onclick="learn(${i})"><div class="art" style="--bg:${['#ffe6ce','#d9f1ff','#e9e2ff'][i]}"><canvas width="480" height="480" id="art${i}"></canvas>${decoration(i)}</div>
 <div class="cardcopy"><div class="between"><span class="tag" style="background:${['#fff0e1','#e5f4ff','#f0e9ff'][i]};color:${['#a04416','#1966a1','#6b42ac'][i]}">${level}</span><small>${count?count+' / ':''}${items.length} bài học</small></div><h3>${title}</h3>${count?`<div class="line"><span style="width:${count/items.length*100}%"></span></div>`:''}</div></button>`
 }).join('')}</section>`);
 draggable($('hero'),()=>sample,[-.64,.46]);
 cube($('art0'),solved.map((v,i)=>v==0&&i%2==0&&i!=4?6:v==0?5:v==1?3:v==2?4:6),[-.58,.55],null,true);
 cube($('art1'),apply(solved,inverse(rightInsert)),[-.75,.45],null,true);
 cube($('art2'),apply(solved,tperm),[-.67,.48],{m:'U',t:.3},true)
}
function decoration(i){
 let art=['M87 49h22m-11-11v22M264 114h15m-7-8v16M262 35h8m-4-4v8','M91 82Q61 120 146 126M259 38q64 4 4 48M89 54h12m-6-6v12','M77 69h29M55 86h43M74 103h26M258 52h37M270 69h40M273 86h23'][i]
 return `<svg class="deco" viewBox="0 0 360 162" fill="none" stroke="${['#ee8645','#549bc9','#9978da'][i]}" stroke-width="3" stroke-linecap="round"><path d="${art}"/></svg>`
}
function demo(){solution(sample,true)}
function back(fn,text){return `<button class="back" onclick="${fn}">${text}</button>`}
function stageHTML(){return `<div class="stage"><div class="shadow"></div><canvas class="interactive" id="view" width="820" height="820" aria-label="Mô hình từng bước"></canvas>${drag}<button class="iconbtn" aria-label="Đặt lại góc nhìn" onclick="player.reset()">${icon('reset')}</button></div>`}
let player;
function explain(m){return 'Xoay mặt '+names[faces.indexOf(m[0])]+' '+(m[1]=='2'?'180° (nửa vòng)':(m[1]=="'"?'90° ngược':'90° cùng')+' chiều kim đồng hồ')}
function playback(initial,groups,lessonMode=false){
 let moves=[],steps=[],states=[initial];for(let group of groups)for(let m of group.moves){steps.push(group);moves.push(m);states.push(turn(states.at(-1),m))}
 let i=0,frame=0,timerId,playing=false,duration=720,serial=0,focused=false;
 let masked=false;
 let model=draggable($('view'),()=>masked?atMask(caseIndex[groups[0].caseId],states[i]):states[i]);
 const stop=()=>{serial++;cancelAnimationFrame(frame);clearTimeout(timerId);playing=false;model.draw(null)};
 function render(){
 let end=i==moves.length,m=moves[i],s=steps[i],from=steps.indexOf(s);
 if(focused&&m)model.focus(m);
 $('controls').innerHTML=`<div class="actions controls"><button class="btn" onclick="player.jump(${i-1})" ${i?'':'disabled'}>Lùi</button><button class="btn primary" onclick="player.auto()">${icon(playing?'pause':end?'reset':'play',18)}${playing?'Dừng':end?'Xem lại':'Tự chạy'}</button><button class="btn" onclick="player.next()" ${end?'disabled':''}>Tiếp</button></div>
 <div class="between sub"><button class="textbtn" onclick="player.jump(0)">Từ đầu</button><button class="textbtn" onclick="player.speed()">${duration==720?'Tốc độ 1×':duration==360?'Tốc độ 2×':'Tốc độ 0,5×'}</button></div>`
 $('instruction').innerHTML=`<div class="between"><span class="tag">${end?'Hoàn thành':lessonMode?'Minh họa':s.label||stageNames[s.stage]}</span><small>${i} / ${moves.length} nước</small></div>
 <div class="line"><span style="width:${100*i/moves.length}%"></span></div>
 ${end?`<h3 class="sub">${lessonMode?'Đã chạy hết ví dụ':'Đã giải xong cả 6 mặt!'}</h3><p>Bạn có thể xem lại từ đầu hoặc chọn một đoạn bên dưới.</p>`:`<h3 class="sub">${m} · ${explain(m)}</h3>
 <p>${s.part?(s.label?'Mục tiêu · ':'Viên cần đưa về chỗ · ')+s.part+'. ':''}Nhìn thẳng vào mặt ${names[faces.indexOf(m[0])]} để xác định chiều xoay.</p>
 <div class="moves">${s.moves.map((m,j)=>`<button class="${from+j==i?'current':from+j<i?'done':''}" onclick="player.jump(${from+j})">${m}</button>`).join('')}</div>
 <button class="textbtn" onclick="player.focus()">${icon('cube',18)}${focused?'Giữ góc nhìn ban đầu':'Nhìn vào mặt cần xoay'}</button>`}`
 if(s?.caseId)$('instruction').innerHTML+='<div class="note">'+atLive(caseIndex[s.caseId],states[i])+'</div>';
 if(s?.key){
 const c=caseIndex[s.key],note=[s.prep?'Tách cặp bị kẹt trong '+s.prep+' nước đầu.':'',s.before?'Căn '+s.before+' trước mẫu.':'',s.side?'Công thức đã đổi hướng cho mặt '+names[1+s.side]+' làm mặt trước. Giữ nguyên khối và theo các chữ trên màn hình.':'',s.after?'Căn '+s.after+' ở cuối.':''].join(' ');
 $('instruction').innerHTML+=`<div class="note"><button class="textbtn" onclick="atExplainStep('${c.key}',${i})">${c.title} · Xem mẫu gốc →</button><br>${note} ${routes[1][s.stage][3]}</div>`
 }
 if($('chapters'))$('chapters').innerHTML=groups.map(g=>`<button class="lesson" onclick="player.jump(${steps.indexOf(g)})"><span class="badge">${steps.lastIndexOf(g)<i?icon('check'):steps.indexOf(g)+1}</span><span>${g.label||stageNames[g.stage]}<small>${g.part?g.part+' · ':''}${g.moves.length} nước</small></span>${g===s?'<span class="tag end">Đang xem</span>':''}</button>`).join('')
 }
 function animate(){
  if(i>=moves.length)return;
  let now=performance.now(),ticket=++serial;
  function run(t){if(ticket!=serial)return;let f=Math.min(1,Math.max(0,(t-now)/duration));model.draw({m:moves[i],t:f*f*(3-2*f)});
   if(f<1){frame=requestAnimationFrame(run);return}
   i++;model.draw(null);if(i>=moves.length)playing=false;render();if(playing)timerId=setTimeout(animate,duration*.65)}
  frame=requestAnimationFrame(run)
 }
 player={mask(){masked=!masked;$('atMask').textContent=masked?'Hiện đủ màu':'Chỉ hiện các viên cần theo dõi';model.draw()},jump(n){stop();i=Math.max(0,Math.min(n,moves.length));model.draw(null);render()},auto(){let old=playing;stop();if(!old){if(i>=moves.length){i=0;model.draw(null)}playing=true;render();animate()}else render()},next(){stop();render();animate()},reset(){focused=false;model.reset();render()},focus(){focused=!focused;if(!focused)model.reset();render()},speed(){duration=duration==720?360:duration==360?1440:720;render()}};
 cleanup=stop;render()
}
function solution(state,test=false,fromSim=false,cf=false,offset=0){
 let groups=cf?cfSolve(state):solve(state);
 if(!groups.length){dialog('Khối đã giải xong','<p>Cả sáu mặt đều cùng màu với tâm tương ứng. Không cần thêm nước xoay.</p>');return}
 renderPage(fromSim?3:0,`${fromSim?back('simulator()','Về mô phỏng'):back(test?'home()':'scanPage()',test?'Về trang giải':'Sửa màu đã nhập')}<h2>${test?'Lời giải mẫu':'Lời giải của bạn'}</h2>
 <p>Giữ tâm vàng ở trên, tâm xanh lá ở trước suốt quá trình. Chỉ xoay lớp được chỉ định.</p>
 <div class="tabs"><button class="${cf?'':'active'}" id="atEasy">Cơ bản · 7 bước</button><button class="${cf?'active':''}" id="atFast">Nâng cao · CFOP</button><button id="atPath">Học từng bước</button></div>
 <button id="pairSolution" class="textbtn tlPair">Liên kết điện thoại với lời giải này</button><div class="grid"><div>${stageHTML()}<div id="controls"></div></div><div class="stack"><div class="panel" id="instruction"></div><details><summary>Các chặng giải</summary><div id="chapters" class="list sub"></div></details><button class="textbtn" onclick="atlas(+${cf})">Tìm hiểu phương pháp này</button></div></div>`);
 $('atEasy').onclick=()=>solution(state,test,fromSim,false);
 $('atFast').onclick=()=>solution(state,test,fromSim,true);
 $('atPath').onclick=()=>atlas(+cf);
 $('pairSolution').onclick=()=>roomMenu({initial:state,cf});
 window.atExplainStep=(key,n)=>atCase(key,false,()=>solution(state,test,fromSim,cf,n));
 playback(state,groups);if(offset)player.jump(offset)
}
function learn(i=0){
 let [title,level,items]=courses[i];
 renderPage(1,`<h1 class="top">Học Rubik</h1><div class="tabs">${courses.map(([t,l],j)=>`<button class="${i==j?'active':''}" onclick="learn(${j})">${l}</button>`).join('')}</div>
 ${i?atBanner(i-1):'<div class="actions"><button class="btn primary" onclick="atlas(0)">7 bước cơ bản</button><button class="btn" onclick="atlas(1)">4 bước CFOP</button><button class="textbtn" onclick="atLogic()">Vì sao có công thức?</button></div>'}
 <div class="between sub"><h2>${title}</h2><small>${items.filter((a,k)=>progress.includes(i+'-'+k)).length} / ${items.length} bài</small></div>
 <section class="list">${items.map(([t,d],k)=>`<button class="lesson" onclick="lesson(${i},${k})"><span class="badge">${progress.includes(i+'-'+k)?icon('check'):k+1}</span><span>${t}<small>${d}</small></span><span class="end">${icon('demo',23)}</span></button>`).join('')}</section>
 <p class="muted">Tham khảo thêm · <a href="https://jperm.net/3x3" target="_blank" rel="noopener">J Perm cơ bản</a> · <a href="https://jperm.net/3x3/cfop" target="_blank" rel="noopener">CFOP</a> · <a href="https://www.worldcubeassociation.org/regulations/#A4d1" target="_blank" rel="noopener">Quy định WCA</a></p>`)
}
function lesson(i,k){
 let [t,d,body,alg,exercise,question,correct,wrong,why,setup]=courses[i][2][k],key=i+'-'+k;
 renderPage(1,`${back('learn('+i+')','Tất cả bài '+courses[i][1].toLowerCase())}<h2>${t}</h2><p>${d}</p>
 ${i?`<button class="textbtn atJump" onclick="atlas(${i-1},${(i===1?[0,1,2,2,3,4,5,6]:[0,1,1,2,3,0])[k]})">Xem các trường hợp và công thức →</button>`:'<button class="textbtn atJump" onclick="atLogic()">Hiểu bản chất từng nước →</button>'}
 <div class="grid"><div>${stageHTML()}<div id="controls"></div><div id="instruction" class="panel"></div></div><article class="panel reader"><h3>Cách nghĩ</h3><p>${body}</p><div class="note"><b>Thực hành</b><br>${exercise}</div>
 <button class="btn full" onclick="practiceExample(${i},${k})">${icon('cube')}Tập trên Rubik ảo</button><button class="textbtn tlPair" onclick="roomMenu({lesson:'${i}-${k}'})">Tập bài này với điện thoại</button><br><details><summary>Tạo trạng thái giống ví dụ</summary><p>Từ khối đã giải, giữ vàng trên, xanh lá trước. Xoay theo chuỗi sau.</p><div class="algorithm">${setup??inverse(alg)}</div></details>
 <h3>Tự kiểm tra</h3><p>${question}</p><div class="list" id="answers"></div><div id="result" aria-live="polite"></div></article></div>`);
 let choices=[correct,wrong];if(Math.random()<.5)choices.reverse();
 $('answers').innerHTML=choices.map((a,j)=>`<button class="lesson" onclick="answer(${a==correct})">${a}</button>`).join('');
 window.answer=ok=>{
 if(ok&&!progress.includes(key)){progress.push(key);save()}
 let next=k+1<courses[i][2].length?'lesson('+i+','+(k+1)+')':i<2?'learn('+(i+1)+')':'timer()';
 $('result').innerHTML=ok?`<div class="note"><b>Chính xác!</b> ${why}</div><button class="btn primary" onclick="${next}">${next=='timer()'?'Luyện tốc độ':'Học tiếp'}</button>`:'<div class="error">Chưa đúng. '+why+' Hãy chọn lại.</div>'
 };
 playback(apply(solved,setup??inverse(alg)),[{moves:tokens(alg)}],true)
}
let clockAction,newMix;
function timer(){
 let phase=0,started,frame,penalty='',mix=scramble();
 renderPage(2,`<div class="between top"><h1>Luyện tốc độ</h1><button class="textbtn" onclick="learn(2)">Học CFOP</button></div><div class="grid"><div class="panel center">
 <div class="between"><b>Chuỗi xáo tập luyện</b><button class="textbtn" id="shuffle" onclick="newMix()">${icon('reset',17)}Xáo mới</button></div><p class="algorithm" id="mix"></p><small>Từ khối đã giải, cầm vàng trên, xanh lá trước.</small><hr>
 <div id="phase">Sẵn sàng</div><div class="timer" id="clock">0.00</div><button class="btn primary full big" id="start" onclick="clockAction()">Bắt đầu quan sát</button>
 <p class="muted">Chạm nút hoặc nhấn phím cách. Quan sát dưới 15 giây. Từ 15 giây cộng 2 giây, từ 17 giây tính DNF (không hoàn thành).</p>
 <button class="textbtn" id="cancel" hidden>Hủy lượt</button></div>
 <div class="panel"><h3>Kết quả trên thiết bị</h3><div id="records"></div></div></div>`);
 const num=x=>x==null?'DNF':(x/1000).toFixed(2);
 function records(){
 let last=historyTimes.slice(0,5).map(r=>r.t??Infinity).sort((a,b)=>a-b),valid=historyTimes.filter(r=>r.t!=null).map(r=>r.t);
 $('records').innerHTML=`<div class="between sub"><div class="stat">Tốt nhất<b>${valid.length?num(Math.min(...valid)):'—'}</b></div><div class="stat">Ao5<b>${last.length==5?(isFinite(last[3])?num((last[1]+last[2]+last[3])/3):'DNF'):'—'}</b></div></div><small>Ao5 lấy trung bình 5 lượt mới nhất sau khi bỏ lượt tốt nhất và tệ nhất.</small><hr><div class="list">${historyTimes.slice(0,12).map((r,i)=>`<details><summary>Lượt ${historyTimes.length-i} · ${num(r.t)} ${r.penalty=='+2'?'(đã cộng 2 giây)':''}</summary><p>${r.mix}</p><button class="textbtn" onclick="deleteTime(${i})">Xóa lượt này</button></details>`).join('')||'<p>Hoàn thành lượt đầu để lưu kết quả.</p>'}</div>`
 }
 window.deleteTime=i=>{if(!phase&&confirm('Xóa lượt đã chọn?')){historyTimes.splice(i,1);save();records()}};
 function update(){let t=performance.now()-started;$('clock').textContent=phase==1?(t>=17000?'DNF':t>=15000?'+2':num(15000-t)):num(t);frame=requestAnimationFrame(update)}
 function reset(){phase=0;cancelAnimationFrame(frame);$('start').textContent='Bắt đầu quan sát';$('shuffle').disabled=false;$('cancel').hidden=true}
 newMix=()=>{mix=scramble();$('mix').textContent=mix};
 clockAction=()=>{
 let now=performance.now();
 if(!phase){phase=1;started=now;$('cancel').hidden=false;$('shuffle').disabled=true;$('phase').textContent='Quan sát · lên kế hoạch dấu cộng';$('start').textContent='Bắt đầu giải';update()}
 else if(phase==1){let t=now-started;penalty=t>=17000?'DNF':t>=15000?'+2':'';started=now;phase=2;$('phase').textContent='Đang giải '+penalty;$('start').textContent='Dừng đồng hồ'}
 else{let t=penalty=='DNF'?null:Math.floor((now-started)/10)*10+(penalty?2000:0);reset();historyTimes.unshift({mix,t,penalty});save();$('clock').textContent=num(t);$('phase').textContent='Đã lưu '+(penalty=='+2'?'· đã cộng 2 giây':penalty);records();newMix()}
 };
 $('cancel').onclick=()=>{reset();$('phase').textContent='Đã hủy lượt';$('clock').textContent='0.00'};
 function key(e){if(!modal.open&&e.code=='Space'){e.preventDefault();if(!e.repeat)clockAction()}}
 document.addEventListener('keydown',key);cleanup=()=>{cancelAnimationFrame(frame);document.removeEventListener('keydown',key)};
 $('mix').textContent=mix;records()
}
home();
