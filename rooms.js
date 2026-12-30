// Rooms are isolated from the user's local simulator, lessons and timer history.
const tlModes={guide:'Có hướng dẫn',hint:'Có gợi ý',free:'Tự giải',lesson:'Học theo bài'};
const tlRnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>v%10).join('');
const tlExample=key=>{const [i,k]=key.split('-');return courses[i]?.[2]?.[k]};
const tlSolved=s=>s.every((v,i)=>s[solved[i]*9+4]===v);
const tlStep=(s,m)=>simApply(s,simMoves[m]);
// Existing rooms accept one digit per course and lesson. Special slots select
// CFOP or recover the exact atlas pattern from the synchronized cube.
const tlPattern=(id,base)=>Object.values(caseIndex).find(c=>c.level===Number(id[0])-1&&c.start.join('')===base);
const tlCourse=g=>{if(!['1-8','2-8'].includes(g.lesson))return tlExample(g.lesson);const c=tlPattern(g.lesson,g.base);return c?[c.title,null,c.read,c.alg,c.why]:tlExample(g.lesson)};
function tlGame(mode,lesson='0-0',initial){
 if(mode==='cfop'){mode='guide';lesson='2-9'}
 if(lesson?.startsWith('pattern:')){
  const c=caseIndex[lesson.slice(8)];
  if(c&&mode==='lesson'){initial=c.start;lesson=(c.level+1)+'-8'}
 }
 let base=initial;
 if(mode==='lesson'&&['1-8','2-8'].includes(lesson)&&initial){
  base=initial
 }else if(mode==='lesson'){
  const ex=tlExample(lesson);
  base=apply(solved,ex[9]??inverse(ex[3]))
 }else if(!initial||tlSolved(initial))base=apply(solved,scramble());
 const id=tlRnd(16);
 return {id,mode,base:base.join(''),lesson:mode==='lesson'||(mode==='guide'&&lesson==='2-9')?lesson:'-',progress:{id,path:'-',elapsed:0,total:0,mix:false}}
}
function tlRead(g){
 const state=[...g.base].map(Number),l=g.progress.path==='-'?[]:tokens(g.progress.path);
 if(!tlModes[g.mode]||g.id!==g.progress.id||l.length>4000||l.some(m=>!Object.hasOwn(simMoves,m)))throw Error('Invalid session');
 return {base:state,moves:l,state:l.reduce(tlStep,state)}
}
function tlPlan(g,base){
 if(g.mode==='lesson'){const ex=tlCourse(g);return tokens(ex[3]).map(m=>({m,label:ex[0]}))}
 if(g.mode!=='guide')return [];
 return (g.lesson==="2-9"?cfSolve(base):solve(base)).flatMap(group=>group.moves.map(m=>({m,label:group.label||stageNames[group.stage],part:group.part})))
}
// Replay a path including corrections. Half-turns also accept two identical quarter turns.
function tlMatch(plan,list){
 let index=0,partial='',wrong=[];
 for(const m of list){
  if(wrong.length){if(inv(wrong.at(-1))===m)wrong.pop();else wrong.push(m);continue}
  let expect=plan[index]?.m;
  if(partial){
   if(m===partial){index++;partial=''}
   else if(m===inv(partial))partial='';
   else wrong.push(m)
  }else if(m===expect)index++;
  else if(expect?.[1]==='2'&&m.length<=2&&m[0]===expect[0])partial=m;
  else wrong.push(m)
 }
 return {index,partial,wrong,need:wrong.length?inv(wrong.at(-1)):partial||plan[index]?.m}
}
function tlAnalysis(g,plan){
 const r=tlRead(g),p=tlMatch(plan,r.moves);
 const done=g.mode==='lesson'?p.index===plan.length&&!p.wrong.length:tlSolved(r.state);
 return {...r,...p,done}
}
function tlQR(url){
 const code=new TwistQR(0,0);code.addData(url);code.make();
 const n=code.getModuleCount(),d=n+8;let path='';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x))path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
 return '<svg class="tlQR" viewBox="0 0 '+d+' '+d+'" role="img" aria-label="Mã QR vào phòng" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path fill="#10232a" d="'+path+'"/></svg>'
}
function tlSelect(mode,lesson='0-0'){
 return `<label>Chế độ luyện tập<select id="tlMode">${Object.entries({...tlModes,cfop:"Có hướng dẫn · CFOP"}).map(([k,t])=>`<option value="${k}" ${k===mode?'selected':''}>${t}</option>`).join('')}</select></label>
 <label id="tlLessonLabel" ${mode!=='lesson'?'hidden':''}>Bài học<select id="tlLesson">${lesson?.startsWith('pattern:')?`<option selected value="${lesson}">Mẫu · ${caseIndex[lesson.slice(8)].title}</option>`:''}${courses.map(([,level,items],i)=>`<optgroup label="${level}">${items.map(([name],k)=>`<option value="${i}-${k}" ${lesson===i+'-'+k?'selected':''}>${name}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <small id="tlModeText"></small>`
}
function tlBind(){
 const change=()=>{
  const m=$('tlMode').value;
  $('tlLessonLabel').hidden=m!=='lesson';
  $('tlModeText').textContent={cfop:'Theo bốn chặng Cross, F2L, OLL và PLL trên máy tính.',guide:'Máy tính chỉ từng nước và báo nếu bạn xoay sai.',hint:'Tự giải theo mục tiêu. Chỉ xem nước gợi ý khi cần.',free:'Tự giải, đo thời gian và đếm số nước.',lesson:'Điện thoại nhận đúng khối mẫu. Làm theo công thức của bài trên máy tính.'}[m]
 };$('tlMode').onchange=change;change()
}
function roomMenu(opts={}){
 const saved=simCanonical(simSession.moves.reduce(tlStep,simSession.base.slice()));
 const base=opts.initial||saved,example=opts.pattern?'pattern:'+opts.pattern:opts.lesson||simSession.lessonRef?.join('-');
 const active=opts.initial||(!tlSolved(saved)&&!opts.lesson&&!opts.pattern);
 dialog('Liên kết thiết bị',`<div class="tlForm">
 <p>Tạo phòng trên máy tính. Dùng camera điện thoại quét mã QR hoặc nhập mã gồm 6 chữ số.</p>
 ${tlSelect(opts.lesson||opts.pattern?'lesson':opts.cf?'cfop':'guide',example)}
 ${active?'<label class="tlCheck"><input type="checkbox" id="tlCurrent" checked>Dùng khối đang xem khi bắt đầu giải</label>':''}
 <button class="btn primary full" id="tlCreate">Tạo phòng luyện tập</button>
 <button class="textbtn full" onclick="joinMenu()">Tôi có mã phòng</button>
 <small>Phòng dùng Firebase ẩn danh, tối đa 2 giờ. Đóng phòng để xóa dữ liệu lượt tập. Giữ tab máy tính mở.</small></div>`);
 tlBind();
 $('tlCreate').onclick=()=>tlStart('host',null,tlGame($('tlMode').value,$('tlLesson').value,$('tlCurrent')?.checked?base:null))
}
function joinMenu(code=''){
 dialog('Vào phòng luyện tập',`<form class="tlForm" id="tlJoin"><p>Nhập mã phòng trên máy tính, sau đó đối chiếu mã xác nhận giữa hai thiết bị.</p>
 <label>Mã phòng<input id="tlPin" type="text" inputmode="numeric" autocomplete="off" maxlength="6" pattern="[0-9]{6}" required placeholder="000000" value="${/^\d{6}$/.test(code)?code:''}"></label>
 <button class="btn primary full" type="submit">Kết nối điện thoại</button>
 <small>Khối đang tập riêng trên thiết bị vẫn được giữ nguyên. Chỉ trạng thái lượt tập trong phòng được đồng bộ qua Firebase.</small></form>`);
 $('tlJoin').onsubmit=e=>{e.preventDefault();const pin=$('tlPin').value;if(/^\d{6}$/.test(pin))tlStart('phone',pin)};
 if(!code)$('tlPin').focus()
}
// Public web configuration for this Firebase project. Database rules enforce host and controller permissions.
let tlSdkPromise;
async function tlSdk(){
 if(!tlSdkPromise)tlSdkPromise=(async()=>{
  const url='https://www.gstatic.com/firebasejs/12.6.0/firebase-';
  const [core,A,D]=await Promise.all(['app','auth','database'].map(n=>import(url+n+'.js')));
  const config={apiKey:'AIzaSyAyquufoJVn1We_GyyaLzana4ob2ia_Vkk',projectId:'twistlab-rooms',appId:'1:360580593519:web:9fcbf30ed1bfdf46339a9a',databaseURL:'https://twistlab-rooms-default-rtdb.asia-southeast1.firebasedatabase.app',authDomain:'twistlab-rooms.firebaseapp.com'};
  const appInstance=core.getApps().length?core.getApp():core.initializeApp(config);
  const auth=A.initializeAuth(appInstance,{persistence:A.browserSessionPersistence});
  await auth.authStateReady();
  const user=auth.currentUser||(await A.signInAnonymously(auth)).user;
  const db=D.getDatabase(appInstance);
  return {D,uid:user.uid,db}
 })().catch(e=>{tlSdkPromise=null;throw e});
 return tlSdkPromise
}
function tlClosed(message){
 renderPage(3,`<div class="panel tlWaiting"><h2>Liên kết thiết bị</h2><p role="status">${message}</p><div class="actions">
 <button class="btn primary" onclick="roomMenu()">Tạo phòng mới</button><button class="btn" onclick="joinMenu()">Nhập mã phòng</button><button class="textbtn" onclick="simulator()">Về mô phỏng</button></div></div>`)
}
function tlShow(s,fn){s.drawing=true;try{fn()}finally{s.drawing=false}}
async function tlStart(role,pin,initial){
 renderPage(3,`<div class="panel tlWaiting"><h2>${role==='host'?'Tạo phòng luyện tập':'Kết nối điện thoại'}</h2><p id="tlWait" role="status">Đang kết nối Firebase…</p><button class="btn" onclick="simulator()">Hủy</button></div>`);
 const s={role,host:role==='host',code:pin,closed:false,subscriptions:[],drawing:false,game:null};
 window.twLink=s;
 s.stop=()=>{
  if(s.closed)return;
  s.closed=true;window.twLink=null;
  for(const unsub of s.subscriptions)unsub();
  clearTimeout(s.timeout);clearTimeout(s.expiry);clearInterval(s.clock);cancelAnimationFrame(s.preview);
  if(s.host&&s.created)s.D.remove(s.root).catch(()=>{});
  if(!s.host&&s.request){
   if(s.paired)s.D.remove(s.at('online')).catch(()=>{});
   s.D.remove(s.request).catch(()=>{})
  }
 };
 s.end=msg=>{if(!s.closed)tlClosed(msg)};
 s.fail=err=>{
  if(s.closed)return;
  const code=String(err?.code||err?.message||'').toLowerCase();
  s.end(code.includes('permission')?(s.host?'Phòng đã hết hạn hoặc không thể tạo phòng. Hãy thử lại.':'Mã phòng không đúng, phòng đã đóng hoặc đã có điện thoại khác. Hãy kiểm tra trên máy tính.'):code.includes('auth/')?'Chưa đăng nhập ẩn danh được. Hãy thử lại sau.':'Chưa kết nối được. Kiểm tra Internet rồi thử lại.')
 };
 s.leave=()=>{if(!s.closed)tlClosed(s.host?'Đã đóng phòng.':'Bạn đã rời phòng.')};
 s.timeout=setTimeout(()=>s.end('Kết nối quá lâu. Kiểm tra Internet và thử lại.'),25000);
 try{
  const {D,db,uid}=await tlSdk();if(s.closed)return;
  Object.assign(s,{D,db,uid});
  s.listen=(ref,fn)=>s.subscriptions.push(D.onValue(ref,snap=>{if(!s.closed)fn(snap.val())},s.fail));
  s.path=code=>{s.code=code;s.root=D.ref(db,'rooms/'+code);s.at=k=>D.child(s.root,k)};
  s.listen(D.ref(db,'.info/connected'),v=>{
   s.connected=!!v;
   if(s.host)tlHostStatus(s);
   else if(s.paired){tlPhoneStatus(s);if(v)tlPresence(s)}
  });
  if(s.host){
   const offset=await new Promise(resolve=>D.onValue(D.ref(db,'.info/serverTimeOffset'),v=>resolve(v.val()||0),{onlyOnce:true}));
   let expires=Date.now()+offset+7200000;
   for(let retry=0;retry<3;retry++){
    if(s.closed)return;
    s.path(tlRnd(6));
    try{await D.set(s.root,{owner:uid,expires,game:initial});break}catch(e){if(retry===2||!String(e).includes('PERMISSION_DENIED'))throw e}
   }
   if(s.closed){D.remove(s.root).catch(()=>{});return}
   s.created=true;await D.onDisconnect(s.root).remove();if(s.closed)return;
   clearTimeout(s.timeout);s.expiry=setTimeout(()=>s.end('Phòng đã hết 2 giờ. Hãy tạo phòng mới.'),7200000);
   tlHostScreen(s);s.listen(s.root,data=>tlHostData(s,data))
  }else{
   s.path(pin);s.request=s.at('requests/'+uid);
   const previous=(await D.get(s.request)).val();
   if(s.closed)return;
   const verify=tlRnd(4);
   if(previous!=='yes')await D.set(s.request,verify);
   if(s.closed){D.remove(s.request).catch(()=>{});return}
   clearTimeout(s.timeout);
   $('tlWait').innerHTML='Kiểm tra mã xác nhận trên máy tính, rồi chọn <b>Cho phép</b>.<strong class="tlNumber">'+verify+'</strong>Đang chờ máy tính…';
   s.listen(s.request,reply=>{
    if(!reply||reply==='no')return s.end(reply==='no'?'Máy tính đã từ chối yêu cầu.':'Phòng đã đóng hoặc máy tính đã ngắt kết nối.');
    if(reply!=='yes'||s.paired)return;
    s.paired=true;
    tlPresence(s);
    s.listen(s.at('game'),game=>{
     if(!game)return s.end('Phòng đã đóng.');
     if(game.id!==s.game?.id)tlPhoneGame(s,game)
    })
   })
  }
 }catch(e){s.fail(e)}
}
async function tlPresence(s){
 try{
  await s.D.onDisconnect(s.at('online')).remove();
  if(!s.closed)await s.D.set(s.at('online'),true)
 }catch(e){s.fail(e)}
}
function tlPhoneStatus(s){
 if($('tlMobileStatus'))$('tlMobileStatus').textContent=!s.connected?'Mất mạng · đang kết nối lại':s.pending?'Đang đồng bộ…':'Đã liên kết với máy tính'
}
function tlTime(ms){return (ms/1000).toFixed(1).replace('.',',')+' giây'}
function tlPhoneGame(s,g){
 const r=tlRead(g);s.game=g;s.plan=tlPlan(g,r.base);
 s.session=simNew(r.base);s.session.moves=r.moves;
 let started=g.progress.total?performance.now()-g.progress.elapsed:null;
 s.pending=0;
 function feedback(){
  const a=tlAnalysis(g,s.plan),box=$('tlPhoneFeedback');
  box.className='tlSignal';
  if(a.done){box.textContent='Hoàn thành · '+g.progress.total+' nước · '+tlTime(g.progress.elapsed);return}
  if(s.plan.length&&a.wrong.length){
   box.className+=' tlWarn';box.textContent='Lệch công thức · Nhấn Hoàn tác hoặc xoay '+a.need;return
  }
  box.textContent=s.plan.length?(a.partial?'Thêm một lần '+a.partial+' để đủ 180°':'Đúng '+a.index+' / '+s.plan.length+' nước · Nhìn bước tiếp trên máy tính'):tlModes[g.mode]+' · Xoay trên điện thoại'
 }
 function send(mix){
  if(s.closed||s.game!==g)return;
  const p=g.progress;
  if(!mix){
   if(started===null)started=performance.now();
   p.total++;p.elapsed=Math.max(0,Math.round(performance.now()-started));p.path=s.session.moves.join(' ')||'-';
   feedback()
  }else p.mix=true;
  s.pending++;tlPhoneStatus(s);
  s.D.set(s.at('game/progress'),{...p}).then(()=>{if(!s.closed&&s.game===g){s.pending--;tlPhoneStatus(s)}}).catch(e=>{if(s.game===g)s.fail(e)})
 }
 s.send=()=>send(false);s.mix=()=>send(true);
 tlShow(s,()=>simulator(s));tlPhoneStatus(s);feedback()
}

function tlHostScreen(s){
 const url=location.origin+location.pathname+'#phong='+s.code;
 app.innerHTML=`<section class="tlRoom"><div class="between tlTitle"><div><h2>Phòng ${s.code}</h2><span id="tlHostStatus" class="muted"></span></div>
 <div class="actions"><button class="btn" id="tlPairAgain">Mã QR</button><button class="textbtn" id="tlEnd">Đóng phòng</button></div></div>
 <div class="tlInvite panel" id="tlInvite">
 <div>${tlQR(url)}</div><div><h3>Quét mã bằng điện thoại</h3>
 <p>Mở camera để quét mã QR hoặc mở TwistLab trên điện thoại, chọn <b>Nhập mã phòng</b> và điền 6 chữ số.</p>
 <div class="between"><strong class="tlNumber">${s.code}</strong><button id="tlCopy" class="textbtn">Sao chép liên kết</button></div>
 <small>Giữ tab này mở khi tập. Phòng đóng sau tối đa 2 giờ.</small></div></div>
 <div id="tlRequests" role="status"></div>
 <div class="tlTwo"><div><div class="stage"><div class="shadow"></div><canvas class="interactive" width="800" height="800" aria-label="Trạng thái trên điện thoại" id="tlMirror"></canvas>${drag}<button class="iconbtn" aria-label="Góc chuẩn" id="tlResetView">${icon('reset')}</button></div>
 <div class="between tlStats"><span id="tlTotal"></span><b id="tlTime"></b></div></div>
 <div class="stack"><div class="panel" id="tlTeacher" aria-live="polite"></div>
 <div class="actions"><button class="btn" id="tlModeButton">Đổi chế độ</button><button class="btn" id="tlReplay">Tập lại</button><button class="btn primary" id="tlShuffle">Xáo mới</button></div></div></div></section>`;
 $('tlEnd').onclick=()=>s.leave();
 $('tlCopy').onclick=async()=>{try{await navigator.clipboard.writeText(url);if($('tlCopy'))$('tlCopy').textContent='Đã sao chép'}catch{dialog('Liên kết vào phòng','<p style="overflow-wrap:anywhere">'+url+'</p>')}};
 $('tlPairAgain').onclick=()=>{
  if(!s.data?.guest){$('tlInvite').hidden=!$('tlInvite').hidden;return}
  dialog('Đổi điện thoại?',`<p>Điện thoại đang ghép sẽ rời phòng. Thiết bị mới có thể tiếp tục lượt này.</p><button class="btn primary" id="tlUnpair">Ngắt ghép</button>`);
  $('tlUnpair').onclick=()=>{modal.close();s.D.update(s.root,{guest:null,requests:null,online:null}).catch(s.fail)}
 };
 s.setGame=game=>{if(!s.closed)s.D.set(s.at('game'),game).catch(s.fail)};
 $('tlReplay').onclick=()=>s.setGame(tlGame(s.game.mode,s.game.lesson,[...s.game.base].map(Number)));
 $('tlShuffle').onclick=()=>s.setGame(tlGame(s.game.mode==='lesson'?'guide':s.game.mode,s.game.lesson==='2-9'?'2-9':'-'));
 $('tlModeButton').onclick=()=>{
  dialog('Chọn cách tập',`<div class="tlForm">${tlSelect(s.game.lesson==='2-9'?'cfop':s.game.mode,['1-8','2-8'].includes(s.game.lesson)?'pattern:'+tlPattern(s.game.lesson,s.game.base).key:s.game.lesson)}
   <small>Lượt mới bắt đầu từ khối hiện tại. Nếu chọn bài học, hai thiết bị sẽ nhận khối ví dụ của bài.</small>
   <button class="btn primary" id="tlApplyMode">Bắt đầu lượt mới</button></div>`);tlBind();
  $('tlApplyMode').onclick=()=>{
   const game=tlGame($('tlMode').value,$('tlLesson').value,simCanonical(s.state));
   modal.close();s.setGame(game)
  }
 };
 s.mirror=draggable($('tlMirror'),()=>s.state||solved);
 $('tlResetView').onclick=()=>s.mirror.reset();
 s.clock=setInterval(()=>{if(s.since&&$('tlTime')&&s.data?.online&&s.connected)$('tlTime').textContent=tlTime(performance.now()-s.since)},200);
 tlHostStatus(s)
}
function tlHostStatus(s){
 if(!$('tlHostStatus'))return;
 $('tlHostStatus').textContent=!s.connected?'Máy tính đang kết nối lại…':s.data?.online?'Đã kết nối điện thoại':s.data?.guest?'Đang chờ điện thoại kết nối lại':'Đang chờ điện thoại';
 $('tlPairAgain').textContent=s.data?.guest?'Đổi điện thoại':$('tlInvite').hidden?'Mã QR':'Ẩn mã QR'
}
function tlHostData(s,data){
 if(!data||data.owner!==s.uid)return s.end('Phòng đã đóng. Tạo lại phòng để tiếp tục.');
 const previous=s.data;s.data=data;
 if(!previous||previous.guest!==data.guest)$('tlInvite').hidden=!!data.guest;
 tlHostStatus(s);
 const requests=$('tlRequests');requests.innerHTML='';
 if(!data.guest){
  const pending=Object.entries(data.requests||{}).filter(([,n])=>/^\d{4}$/.test(n)).slice(0,5);
  for(const [uid,n] of pending){
   const node=document.createElement('div');node.className='tlRequest';
   node.innerHTML=`<div><b>Điện thoại có mã ${n}</b><br><small>Chỉ cho phép khi trùng mã trên điện thoại.</small></div><div class="actions"><button class="btn primary">Cho phép</button><button class="btn">Từ chối</button></div>`;
   const [yes,no]=node.querySelectorAll('button');
   yes.onclick=()=>{
    const patch={guest:uid};
    for(const key of Object.keys(data.requests||{}))patch['requests/'+key]=key===uid?'yes':'no';
    s.D.update(s.root,patch).catch(s.fail)
   };
   no.onclick=()=>s.D.set(s.at('requests/'+uid),'no').catch(s.fail);
   requests.append(node)
  }
 }
 const game=data.game;
 if(game.progress.mix){
  if(!s.mixing){s.mixing=true;s.setGame(tlGame(game.mode==='lesson'?'guide':game.mode,game.lesson==='2-9'?'2-9':'-'))}
  return
 }
 s.mixing=false;
 if(s.game===null||s.game.id!==game.id){
  s.plan=tlPlan(game,[...game.base].map(Number));s.reveal=false;s.game=null
 }
 if(s.game&&JSON.stringify(s.game)===JSON.stringify(game))return;
 s.game=game;
 try{
  const a=tlAnalysis(game,s.plan);
  s.state=a.state;s.reveal=false;
  cancelAnimationFrame(s.preview);s.mirror.draw(null);
  const p=game.progress;
  s.since=a.done||!p.total?0:performance.now()-p.elapsed;
  $('tlTotal').textContent=p.total+' nước đã xoay';
  $('tlTime').textContent=tlTime(p.elapsed);
  $('tlShuffle').hidden=game.mode==='lesson';
  tlTeach(s,a)
 }catch{$('tlTeacher').textContent='Trạng thái không hợp lệ. Chọn Tập lại để bắt đầu lại.'}
}
function tlExplain(m){
 if(!slices[m[0]])return explain(m);
 return 'Xoay lớp giữa theo chiều '+slices[m[0]]+m.slice(1)
}
function tlTeach(s,a){
 const g=s.game,plan=s.plan,box=$('tlTeacher'),p=g.progress;
 if(a.done){
  box.innerHTML=`<span class="tag">Hoàn thành</span><h2 class="sub">${g.mode==='lesson'?'Bạn đã làm đúng công thức!':'Đã giải xong Rubik!'}</h2><p>${p.total} nước xoay trong ${tlTime(p.elapsed)}. Tính từ nước đầu, gồm cả thao tác sửa.</p>`;return
 }
 let label=tlModes[g.mode],m=a.need,detail='',extra='',progress='',sub='';
 if(plan.length){
  const step=plan[a.index],miss=a.wrong.length;
  progress=`<small>${a.index} / ${plan.length} nước</small>`;
  sub=step?.label||'Kiểm tra công thức';
  if(miss){
   label='Cần sửa';detail=`<div class="error">Bạn vừa lệch công thức. Nhấn <b>Hoàn tác</b> trên điện thoại hoặc xoay <b>${m}</b> để quay lại.</div>`
  }else if(a.partial)detail='<p>Còn một phần tư vòng để hoàn tất '+step.m+'.</p>';
  else if(step?.part)detail='<p>Viên cần ghép · '+step.part+'</p>';
  const lo=Math.max(0,a.index-2);
  extra='<div class="tlMoves">'+plan.slice(lo,lo+9).map((v,k)=>`<span class="${lo+k===a.index?'now':lo+k<a.index?'past':''}">${v.m}</span>`).join('')+'</div>';
  if(g.mode==='lesson'){
   const ex=tlCourse(g);
   extra+='<details><summary>Giải thích bài học</summary><p>'+ex[2]+'</p><p>'+ex[4]+'</p></details>'
  }
 }else if(g.mode==='hint'){
  const relative=a.state.map(v=>axes.findIndex((_,i)=>a.state[9*i+4]===v));
  const group=solve(relative)[0];
  sub=stageNames[group.stage].replace('trắng',colorNames[a.state[49]]).replace('vàng',colorNames[a.state[4]]);
  m=s.reveal?group.moves[0]:null;
  if(!s.reveal)detail='<p>Thử tự tìm nước tiếp theo. Nếu bí, mở gợi ý cho một nước.</p><button class="btn" id="tlHint">Gợi ý một nước</button>'
 }else {m=null;sub='Tự giải sáu mặt';detail='<p>Thời gian bắt đầu từ lần xoay đầu tiên. Máy tính theo dõi khối và tự báo khi bạn hoàn thành.</p>'}
 box.innerHTML=`<div class="between"><span class="tag">${label}</span>${progress}</div><h3 class="sub">${sub}</h3>${detail}
 ${m?`<div class="tlMove"><b>${m}</b><span>${tlExplain(m)}</span></div><button class="textbtn" id="tlPreview">${icon('demo',18)}Xem thử nước này</button>`:''}${extra}`;
 if($('tlHint'))$('tlHint').onclick=()=>{s.reveal=true;tlTeach(s,a)};
 if($('tlPreview'))$('tlPreview').onclick=()=>{
  cancelAnimationFrame(s.preview);const start=performance.now();
  function run(t){
   if(s.closed)return;
   const v=Math.max(0,(t-start)/830);
   if(v>1.65){s.mirror.draw(null);return}
   s.mirror.draw({m,t:Math.min(1,v),axis:normal(slices[m[0]]||m),layer:slices[m[0]]?0:1});
   s.preview=requestAnimationFrame(run)
  }
  s.preview=requestAnimationFrame(run)
 }
}
function tlRoute(){
 const code=location.hash.match(/^#phong=(\d{6})$/);
 if(code&&!window.twLink)joinMenu(code[1])
}
if(typeof location!=='undefined'){window.addEventListener('hashchange',tlRoute);tlRoute()}

