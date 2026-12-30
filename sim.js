// Middle slices turn as L, D and F respectively. Keep the move table for the solver unchanged.
const slices={M:'L',E:'D',S:'F'},simMoves={...move},whole={};
for(const [letter,face] of Object.entries(slices)){
 const axis=normal(face);
 for(const suffix of ['',"'","2"]){
  const m=letter+suffix,rotate=v=>rot(v,axis,angles(m)).map(Math.round).join();
  const permutation=geo.map(({p,n})=>geo.findIndex(g=>g.p.join()==rotate(p)&&g.n.join()==rotate(n)));
  simMoves[m]=permutation.map((j,i)=>dot(geo[i].p,axis)===0?j:i);
  if(!suffix)whole[letter]=permutation
 }
}
function simApply(state,permutation){
 const next=[];permutation.forEach((j,i)=>next[j]=state[i]);return next
}
function simCanonical(state){
 // Only reorient a copy for the guided solver, which expects yellow on top and green in front.
 const seen=new Set(),queue=[state];
 for(const s of queue){
  const centers=axes.map((_,i)=>s[i*9+4]).join('');
  if(centers==='012345')return s;
  if(seen.has(centers))continue;
  seen.add(centers);
  for(const map of Object.values(whole))queue.push(simApply(s,map))
 }
 throw Error('Vị trí tâm không hợp lệ.')
}
function simGuide(){
 dialog('Cách xoay Rubik ảo',`
 <p><b>Xoay lớp.</b> Kéo một hàng ngang hoặc cột dọc trên mặt khối. Thả tay để xoay 90°. Kéo ngắn rồi thả để hủy.</p>
 <p><b>Đổi góc nhìn.</b> Kéo vùng trống, kéo bằng nút chuột phải hoặc bật “Góc nhìn” rồi kéo bất kỳ đâu. Tên các mặt vẫn giữ nguyên khi bạn nhìn từ phía khác.</p>
 <p><b>Bàn phím.</b> U trên, D dưới, F trước, B sau, R phải, L trái. Nhìn thẳng vào mặt cần xoay, bấm R để xoay theo chiều kim đồng hồ, Shift + R để xoay ngược. Các lớp giữa M, E, S xoay lần lượt cùng chiều L, D, F.</p>
 <p><b>Xem tổng quan.</b> Chạm vào một trong sáu mặt để nhìn trực diện mặt đó. Dùng Hoàn tác để quay lại một nước.</p>
 <button class="btn primary full" onclick="modal.close()">Đã hiểu</button>`)
}
function simProject(v,view){
 const [x,y,z]=rot(rot(v,axes[0],view[0]),axes[2],view[1]);
 return [x*13/(13-z),-y*13/(13-z)]
}
function simInside(point,quad){
 const tests=quad.map(([x,y],i)=>{const [a,b]=quad[(i+1)%4];return (a-x)*(point[1]-y)-(b-y)*(point[0]-x)});
 return tests.every(v=>v>=0)||tests.every(v=>v<=0)
}
function simDirection(index,view,dx,dy){
 // Each sticker has two possible swipe directions. Compare projected tangents, including perspective.
 const {p,n}=geo[index],center=p.map((v,i)=>v+.5*n[i]);
 let best=null;
 for(let [i,axis] of axes.entries()){
  if(dot(axis,n))continue;
  const layer=dot(axis,p);
  if(layer<0)continue;
  const letter=layer?faces[i]:({L:'M',D:'E',F:'S'})[faces[i]];
  if(!letter)continue;
  const a=simProject(rot(center,axis,.01),view),b=simProject(rot(center,axis,-.01),view);
  const x=b[0]-a[0],y=b[1]-a[1],len=Math.hypot(x,y);
  if(len<1e-6)continue;
  const signed=(dx*x+dy*y)/len;
  if(!best||Math.abs(signed)>best.score)best={m:letter+(signed<0?"'":''),score:Math.abs(signed),ux:Math.sign(signed)*x/len,uy:Math.sign(signed)*y/len}
 }
 return best
}
function simNew(base=solved,lessonRef=null){
 return {base:base.slice(),moves:[],redo:[],lessonRef}
}
function simLoad(){
 try{
  let s=JSON.parse(localStorage.getItem('twistlab.sim.v1'));
  if(!s||s.base.length!==54||!s.base.every(x=>Number.isInteger(x)&&x>=0&&x<6))return simNew();
  identify(s.base);
  if(![s.moves,s.redo].every(list=>Array.isArray(list)&&list.every(m=>typeof m=='string'&&Object.hasOwn(simMoves,m))))return simNew();
  if(s.lessonRef&&!courses[s.lessonRef[0]]?.[2]?.[s.lessonRef[1]])s.lessonRef=null;
  return s
 }catch{return simNew()}
}
let simSession=simLoad();
function simSave(){try{localStorage.setItem('twistlab.sim.v1',JSON.stringify(simSession))}catch{}}
function practiceExample(i,k){
 const example=courses[i][2][k];
 const start=apply(solved,example[9]??inverse(example[3]));
 function loadExample(){simSession=simNew(start,[i,k]);simSave();simulator()}
 if(simSession.moves.length||simSession.redo.length||simSession.base.some((c,i)=>c!==solved[i])){
  dialog('Mở ví dụ của bài học?',`<p>Khối đang tập và lịch sử xoay sẽ được thay bằng thế Rubik của bài này.</p><div class="actions"><button class="btn primary" id="simLoadEx">Mở ví dụ</button><button class="btn" onclick="modal.close()">Hủy</button></div>`);
  $('simLoadEx').onclick=loadExample
 }else loadExample()
}
function simulator(link=null){
 const val=link?link.session:simSession,ref=val.lessonRef,pattern=Object.hasOwn(caseIndex,val.pattern)?caseIndex[val.pattern]:null,example=pattern?[pattern.title,null,null,pattern.alg]:ref?courses[ref[0]][2][ref[1]]:null;
 const original=[-.62,.47],frontViews=[[0,Math.PI/2],[0,0],[-Math.PI/2,0],[Math.PI,0],[Math.PI/2,0],[0,-Math.PI/2]];
 let state=val.moves.reduce((s,m)=>simApply(s,simMoves[m]),val.base.slice()),view=original.slice();
 let overview=false,orbit=false,hits=[],gesture=null,raf=0,running=false,queue=[],disposed=false;
 const orderKeys='RLUDFB';
 const shuffleIcon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3.5-1.2 5-3.5M14 9c1-2 3-3 5-3h2m-3-3 3 3-3 3"/></svg>';
 renderPage(3,`<section class="sim">
 ${link?'<div class="between tlMobile"><span id="tlMobileStatus"></span><button class="textbtn" id="tlLeave">Rời phòng</button></div>':''}
 <div class="between simHead"><h2>${link?'Phòng '+link.code:'Mô phỏng 3×3'}</h2><div class="row">
 ${link?'':'<button class="btn tlLink" onclick="roomMenu()">Liên kết thiết bị</button>'}
 <button class="btn" id="simReset">${icon('reset',18)}Đặt lại</button><button class="btn primary" id="simMix">${shuffleIcon}Xáo trộn</button></div></div>
 ${link?'<div id="tlPhoneFeedback" role="status"></div>':''}
 ${example?`<div class="note between"><span><b>${example[0]}</b><br><span class="algorithm">${example[3]}</span></span><button class="textbtn" id="simReturn">Về bài học</button></div>`:''}
 <div class="simLayout">
 <div class="simLeft">
 <div class="simScene stage">
 <div class="between simTools"><button id="simOverview" class="simPill" aria-pressed="false"></button>
 <div class="row"><button id="simOrbit" class="simPill" aria-pressed="false">${icon('hand',18)}Góc nhìn</button>
 <button class="simPill" id="simView" aria-label="Đặt lại góc nhìn" title="Đặt lại góc nhìn">${icon('reset',18)}</button></div></div>
 <div class="simZone" id="simZone"><div class="shadow"></div><canvas id="simCube" width="804" height="804" aria-label="Rubik tương tác, kéo trên ô để xoay lớp"></canvas></div>
 <div class="simNet" id="simNet" hidden></div>
 <div id="simHint" class="simHint"></div>
 </div>
 <div class="between simFoot"><button id="simUndo">${icon('reset',17)}Hoàn tác</button><span class="tag" id="simCount"></span><button id="simRedo">Làm lại${icon('reset',17)}</button></div>
 </div>
 <div class="panel simBoard">
 <div class="between"><h3>Bàn phím xoay</h3><button class="textbtn" id="simGuide">${icon('help',17)}Cách chơi</button></div>
 <div class="simPad">${[...orderKeys].map(f=>`<span>${['Trên','Trước','Phải','Sau','Trái','Dưới'][faces.indexOf(f)]}</span>`).join('')}
 ${['',"'",'2'].map(suffix=>[...orderKeys].map(f=>`<button data-move="${f+suffix}" title="${explain(f+suffix)}">${f+suffix}</button>`).join('')).join('')}</div>
 <div class="simInfo" id="simInfo" aria-live="polite"></div>
 <div class="between simLabel"><b>Lịch sử xoay</b><small id="simStatus"></small></div>
 <div id="simHistory"></div>
 <button class="btn full" id="simSolve">${icon('demo')}Xem lời giải</button>
 </div></div></section>`);
 if(link){$('tlLeave').onclick=()=>link.leave();$('simReset').hidden=true;$('simSolve').hidden=true;$('simMix').hidden=link.game.mode==='lesson'}
 if(pattern)$('simReturn').onclick=()=>atCase(pattern.key);
 if(ref)$('simReturn').onclick=()=>lesson(...ref);
 const canvas=$('simCube'),ctx=canvas.getContext('2d'),pad=[...app.querySelectorAll('[data-move]')];
 function draw(m,t){
  hits=[];
  const slice=m&&slices[m[0]];
  cube(canvas,state,view,m?{m,t,axis:slice?normal(slice):normal(m),layer:slice?0:1}:null,false,hits);
  if(m)return;
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 32px -apple-system, sans-serif';
  for(const {index,center,pts} of hits){
   if(index%9!==4)continue;
   const area=Math.abs(pts.reduce((a,[x,y],i)=>a+x*pts[(i+1)%4][1]-y*pts[(i+1)%4][0],0))/2;
   if(area<4100)continue;
   const [x,y]=center;
   ctx.fillStyle='rgba(255,255,255,.84)';ctx.beginPath();ctx.arc(x,y,23,0,2*Math.PI);ctx.fill();
   ctx.fillStyle='#162535';ctx.fillText(faces[solved[index]],x,y+1)
  }
  ctx.restore()
 }
 function drawNet(){
  const pos=['2/1','2/2','3/2','4/2','1/2','2/3'];
  $('simNet').innerHTML=axes.map((_,f)=>`<button aria-label="Nhìn mặt ${names[f]} (${faces[f]})" style="grid-column:${pos[f][0]};grid-row:${pos[f][2]}" data-face="${f}">${state.slice(9*f,9*f+9).map((v,i)=>`<span style="background:${colors[v]}">${i==4?'<b>'+faces[f]+'</b>':''}</span>`).join('')}</button>`).join('')
 }
 function render(){
  const last=val.moves.at(-1),isSolved=state.every((x,i)=>x===state[solved[i]*9+4]);
  $('simCount').textContent=val.moves.length+' nước';
  $('simUndo').disabled=!val.moves.length;
  $('simRedo').disabled=!val.redo.length;
  $('simSolve').disabled=isSolved||running;
  $('simStatus').textContent=isSolved?(last?'Đã giải xong!':'Đã giải'):'Đang tập';
  $('simHistory').innerHTML=last?val.moves.slice(-40).map(m=>`<span>${m}</span>`).join(''):'Chưa có nước xoay.';
  $('simHistory').scrollLeft=$('simHistory').scrollWidth;
  $('simInfo').innerHTML=last?`<b>${last}</b> · ${slices[last[0]]?'Xoay lớp giữa theo chiều '+slices[last[0]]+last.slice(1):explain(last)}`:'<b>R</b> xoay mặt phải, <b>Shift + R</b> xoay ngược. <b>R2</b> xoay nửa vòng.';
  for(const b of pad)b.classList.toggle('simLast',b.dataset.move===last);
  if(pattern){
   const info=tlMatch(tokens(pattern.alg).map(m=>({m})),val.moves);
   $('simInfo').innerHTML=isSolved?'<b>Đã giải xong mẫu!</b>':info.wrong.length?'Bạn đã xoay khác mẫu. Hoàn tác hoặc xoay <b>'+info.need+'</b> để quay lại.':'<b>'+info.index+' / '+tokens(pattern.alg).length+' nước</b> · Tiếp theo '+info.need+' · '+explain(info.need)
  }
  if(overview)drawNet();else draw()
 }
 function layout(){
  $('simZone').hidden=overview;$('simNet').hidden=!overview;
  $('simOrbit').hidden=overview;$('simView').hidden=overview;
  $('simOrbit').setAttribute('aria-pressed',String(orbit));
  $('simOverview').setAttribute('aria-pressed',String(overview));
  $('simOverview').innerHTML=overview?icon('cube',18)+'Trở về 3D':icon('grid',17)+'Xem tổng quan';
  $('simHint').textContent=overview?'Chạm một mặt để nhìn trực diện':orbit?'Kéo để nhìn quanh · Tắt Góc nhìn để xoay lớp':'Kéo ô để xoay lớp · Kéo nền để đổi góc';
  if(!running)render();else if(overview)drawNet()
 }
 function pump(){
  if(disposed||running||gesture||!queue.length)return;
  const {action,m:input,start=0}=queue.shift();
  const m=action==='undo'?invSafe(val.moves.at(-1)):action==='redo'?val.redo.at(-1):input;
  if(!m){pump();return}
  running=true;$('simSolve').disabled=true;
  const target=action==='cancel'?0:1,begin=performance.now();
  const duration=overview||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:Math.max(55,Math.abs(target-start)*(m[1]==='2'?320:220)*(queue.length?0.65:1));
  function tick(now){
   if(disposed)return;
   const u=duration?Math.min(1,Math.max(0,(now-begin)/duration)):1;
   if(u<1){
    if(!overview)draw(m,start+(target-start)*(u*u*(3-2*u)));
    raf=requestAnimationFrame(tick);return
   }
   if(target){
    state=simApply(state,simMoves[m]);
    if(action==='undo')val.redo.push(val.moves.pop());
    else {if(action==='redo')val.redo.pop();else val.redo=[];val.moves.push(m)}
    if(link)link.send(val,state);else simSave()
   }
   running=false;render();pump()
  }
  raf=requestAnimationFrame(tick)
 }
 function invSafe(m){return m&&inv(m)}
 function enqueue(m,action='turn',start=0){
  if(queue.length>=64)return;
  queue.push({m,action,start});pump()
 }
 function point(e){
  const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]
 }
 const zone=$('simZone');
 zone.oncontextmenu=e=>e.preventDefault();
 zone.onpointerdown=e=>{
  if(gesture||running||!e.isPrimary||![0,2].includes(e.button))return;
  e.preventDefault();
  const at=point(e),cell=!orbit&&e.button===0&&hits.slice().reverse().find(h=>simInside(at,h.pts));
  gesture={id:e.pointerId,startX:e.clientX,startY:e.clientY,cell,view:view.slice(),t:0};
  zone.setPointerCapture(e.pointerId)
 };
 zone.onpointermove=e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.startX,dy=e.clientY-g.startY;
  if(!g.cell){
   view=[g.view[0]+dx*.011,Math.min(Math.PI/2,Math.max(-Math.PI/2,g.view[1]+dy*.011))];draw();return
  }
  if(!g.dir&&Math.hypot(dx,dy)>=7)g.dir=simDirection(g.cell.index,view,dx,dy);
  if(g.dir){
   const {ux,uy,m}=g.dir;
   const d=dx*ux+dy*uy;
   g.t=Math.min(.97,Math.max(0,d/(canvas.getBoundingClientRect().width*.35)));
   if(d<0){g.dir=null;draw()}else draw(m,g.t)
  }
 };
 function release(e){
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  gesture=null;
  if(g.dir)enqueue(g.dir.m,e.type==='pointerup'&&g.t>=.15?'turn':'cancel',g.t);
  else pump()
 }
 zone.onpointerup=zone.onpointercancel=zone.onlostpointercapture=release;
 $('simOverview').onclick=()=>{if(!gesture){overview=!overview;layout()}};
 $('simNet').onclick=e=>{const tile=e.target.closest('[data-face]');if(!tile)return;view=frontViews[Number(tile.dataset.face)].slice();overview=false;orbit=false;layout()};
 $('simOrbit').onclick=()=>{if(!gesture){orbit=!orbit;layout()}};
 $('simView').onclick=()=>{if(!gesture){view=original.slice();orbit=false;layout()}};
 $('simGuide').onclick=simGuide;
 $('simUndo').onclick=()=>enqueue(null,'undo');
 $('simRedo').onclick=()=>enqueue(null,'redo');
 for(const b of pad)b.onclick=()=>enqueue(b.dataset.move);
 function fresh(mix){
  if(running||gesture)return;
  if(link){
   dialog('Xáo khối mới?',`<p>Hai thiết bị sẽ cùng bắt đầu lượt mới.</p><button class="btn primary" id="tlNewMix">Xáo và đồng bộ</button>`);
   $('tlNewMix').onclick=()=>{modal.close();link.mix()};return
  }
  const replace=()=>{
   if(modal.open)modal.close();
   simSession=simNew(mix?apply(solved,scramble()):solved);simSave();simulator()
  };
  if(!val.moves.length&&!val.redo.length&&!val.lessonRef&&val.base.every((x,i)=>x===solved[i]))return replace();
  dialog(mix?'Xáo khối mới?':'Đặt lại Rubik?',`<p>Thao tác này sẽ thay khối đang tập và xóa lịch sử xoay của lượt này.</p><div class="actions"><button class="btn primary" id="simConfirm">${mix?'Xáo trộn':'Đặt lại'}</button><button class="btn" onclick="modal.close()">Hủy</button></div>`);
  $('simConfirm').onclick=replace
 }
 $('simMix').onclick=()=>fresh(true);$('simReset').onclick=()=>fresh(false);
 $('simSolve').onclick=()=>{if(!running&&!gesture)solution(simCanonical(state),false,true)};
 function key(e){
  if(modal.open||e.altKey||e.ctrlKey||e.metaKey||e.target?.matches?.('input, textarea, [contenteditable]'))return;
  const f=/^Key[URFDLBMES]$/.test(e.code)?e.code[3]:e.key.toUpperCase();
  if(!/^[URFDLBMES]$/.test(f))return;
  e.preventDefault();if(!e.repeat)enqueue(f+(e.shiftKey?"'":''))
 }
 document.addEventListener('keydown',key);
 cleanup=()=>{disposed=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',key)};
 layout()
}
if(typeof location!=='undefined'&&location.hash==='#mo-phong')simulator()

