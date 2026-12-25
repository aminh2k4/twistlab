const order=[1,2,3,4,0,5],upColor=f=>f==0?3:f==5?1:0;
let scanned,faceIndex,brush,scanMode,samples,preview;
function startScan(mode){
 scanned=ids.map(i=>i%9==4?solved[i]:6);faceIndex=0;brush=0;scanMode=mode;samples=Array(6).fill(null);scanPage();
 if(mode=='camera')camera();
 if(mode=='file')$('file').click()
}
function dotColor(n){return `<span class="swatch" style="background:${colors[n]}"></span>${colorNames[n]}`}
function guide(f){return `<div class="guide">Tâm <b>${dotColor(f)}</b> đối diện bạn. Giữ tâm <b>${dotColor(upColor(f))}</b> ở phía trên.</div>`}
function scanPage(){
 let f=order[faceIndex];
 renderPage(0,`<div class="between top"><h2>Nhập 6 mặt Rubik</h2><button class="textbtn" onclick="if(confirm('Bỏ các màu đang nhập?'))home()">Thoát</button></div>
 <div class="steps" id="steps"></div>
 <div class="grid"><div class="panel"><div class="between"><h3>Mặt ${names[f]} · ${faceIndex+1}/6</h3><button class="textbtn" onclick="rotateFace()">${icon('reset',17)}Xoay 90°</button></div>
 ${guide(f)}<div class="face" id="face"></div>
 <div class="actions center coloractions"><button class="btn primary" onclick="camera()">${icon('camera')}Chụp ảnh</button><button class="btn" onclick="$('file').click()">${icon('photo')}Tải ảnh</button></div></div>
 <div class="panel"><h3>Kiểm tra màu</h3><p>Chọn một màu rồi chạm vào các ô để sửa. Tâm mỗi mặt đã được cố định.</p><div class="palette" id="palette"></div>
 <div id="error" role="alert"></div><div class="actions sub"><button class="btn" onclick="chooseFace(faceIndex-1)" ${!faceIndex?'disabled':''}>Mặt trước đó</button><button id="advance" class="btn primary" onclick="advance()"></button></div>
 <small id="counts"></small><hr><small>Chỉ xoay cả khối khi chuyển mặt. Chụp thẳng, tránh ánh đèn phản chiếu. Ảnh được xử lý trên thiết bị.</small></div></div>`);
 renderFace()
}
function chooseFace(i){faceIndex=i;scanPage()}
function rotateFace(){
 let f=order[faceIndex],a=scanned.slice(f*9,f*9+9);
 scanned.splice(f*9,9,...[6,3,0,7,4,1,8,5,2].map(i=>a[i]));renderFace()
}
function paint(i){scanned[i]=brush;renderFace()}
function renderFace(){
 let f=order[faceIndex],counts=colors.map((_,i)=>scanned.filter(x=>x==i).length);
 $('steps').innerHTML=order.map((v,i)=>`<button class="${i==faceIndex?'selected':''}" onclick="chooseFace(${i})"><div class="tiny">${scanned.slice(v*9,v*9+9).map(c=>`<i style="background:${c==6?'#e1e6eb':colors[c]}"></i>`).join('')}</div><span>${['Trên','Trước','Phải','Sau','Trái','Dưới'][v]}</span></button>`).join('');
 $('face').innerHTML=scanned.slice(f*9,f*9+9).map((c,i)=>`<button aria-label="Ô ${i+1}, ${colorNames[c]||'chưa tô'}" style="background:${c==6?'#e5eaed':colors[c]}" ${i==4?'disabled':'onclick="paint('+(f*9+i)+')"'}>${i==4?icon('scan',26):c==6?'+':''}</button>`).join('');
 $('palette').innerHTML=colorNames.map((v,i)=>`<button class="${i==brush?'selected':''}" onclick="brush=${i};renderFace()"><span>${dotColor(i)}</span><small style="color:${counts[i]>9?'#c43112':'inherit'}">${counts[i]}/9</small></button>`).join('');
 $('advance').textContent=counts[6]?'Mặt tiếp theo':'Xem lời giải';$('counts').textContent='Đã nhập '+(54-counts[6])+' / 54 ô (gồm 6 tâm).';$('error').innerHTML=''
}
function advance(){
 function error(s){$('error').innerHTML='<div class="error">'+s+'</div>'}
 if(scanned.includes(6)){
 if(scanned.slice(order[faceIndex]*9,order[faceIndex]*9+9).includes(6))return error('Hãy nhập đủ 9 ô trên mặt này.');
 let k=faceIndex;do{k=(k+1)%6}while(!scanned.slice(order[k]*9,order[k]*9+9).includes(6));return chooseFace(k)
 }
 let off=colorNames.map((n,i)=>[n,scanned.filter(c=>i==c).length]).filter(a=>a[1]!=9);
 if(off.length)return error('Mỗi màu cần đúng 9 ô. Kiểm tra '+off.map(([n,c])=>n+' ('+c+' ô)').join(', ')+'.');
 try{solution(scanned.slice())}catch(e){error(e.message)}
}
async function camera(){
 const f=order[faceIndex];let stream,alive=true;function release(){alive=false;stream?.getTracks().forEach(t=>t.stop())}
 dialog('Chụp mặt '+names[f],`${guide(f)}<div class="crop"><video id="video" playsinline muted autoplay></video><div class="finder"></div></div>
 <p id="status">Căn các ô theo lưới. Giữ máy song song với mặt Rubik.</p><div class="actions"><button id="snap" class="btn primary" disabled>${icon('camera')}Chụp</button><button class="btn" onclick="$('capture').click()">Dùng máy ảnh</button><button class="textbtn" onclick="$('file').click()">Chọn ảnh</button></div>`,release);
 let video=$('video');
 try{
 stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false});
 if(!alive||!video.isConnected){release();return}
 video.srcObject=stream;await video.play();
 if(!alive||!video.isConnected){release();return}
 $('snap').disabled=false;$('snap').onclick=()=>{
 let w=video.videoWidth,h=video.videoHeight,s=Math.min(w,h),a=document.createElement('canvas');a.width=a.height=Math.min(s,1000);a.getContext('2d').drawImage(video,(w-s)/2,(h-s)/2,s,s,0,0,a.width,a.height);release();crop(a,true)
 }
 }catch(e){release();if(video.isConnected){video.parentElement.hidden=true;$('status').textContent='Không mở được camera trực tiếp. Hãy dùng máy ảnh của điện thoại hoặc chọn ảnh có sẵn.';$('snap').hidden=true}}
}
for(let id of ['file','capture'])$(id).onchange=async e=>{
 let file=e.target.files[0];if(!file)return;e.target.value='';
 let img=new Image(),url=URL.createObjectURL(file);img.src=url;
 try{await img.decode();if(!$('face'))return;
 let a=document.createElement('canvas'),scale=Math.min(1,1300/Math.max(img.width,img.height));a.width=Math.round(img.width*scale);a.height=Math.round(img.height*scale);a.getContext('2d').drawImage(img,0,0,a.width,a.height);if(modal.open)closeDialog();crop(a,false)
 }catch(e){closeDialog();dialog('Chưa đọc được ảnh','<p>Thử lại với ảnh JPEG hoặc PNG chụp rõ cả chín ô.</p>')}finally{URL.revokeObjectURL(url)}
};
function hsv(rgb){
 let [r,g,b]=rgb.map(x=>x/255),m=Math.max(r,g,b),a=m-Math.min(r,g,b);
 return [a?((m==r?(g-b)/a:m==g?2+(b-r)/a:4+(r-g)/a)*60+360)%360:0,m?a/m:0,m]
}
function guess(rgb){
 const [h,s,v]=hsv(rgb);
 if(s<.25||s<.36&&v>.82)return 5;
 let refs=[55,142,26,217,358];
 let best=1e9,pick=0;
 refs.forEach((ref,i)=>{
 let seen=samples[i],diff=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));
 if(seen&&seen[1]>.33&&diff(seen[0],ref)<(i==1||i==3?52:19))ref=seen[0];
 let score=diff(h,ref);
 if(score<best){pick=i;best=score}
 });return pick
}
function crop(source,live){
 let f=order[faceIndex],w=source.width,h=source.height,dim=Math.min(w,h)*(live?.84:.78)/2;
 let corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>[w/2+x*dim,h/2+y*dim]);
 dialog('Căn ảnh mặt '+names[f],`${guide(f)}<p class="muted">Kéo 4 chấm đến 4 góc ngoài của mặt Rubik. Kiểm tra để 9 vòng tròn nằm giữa 9 ô.</p><canvas class="cropCanvas" id="crop" width="${w}" height="${h}"></canvas>
 <div id="hint"></div><div class="actions sub"><button class="btn primary" id="read">Nhận màu</button><button class="btn" onclick="modal.close()">Hủy</button></div>`);
 let cv=$('crop'),ctx=cv.getContext('2d'),src=source.getContext('2d',{willReadFrequently:true}),grab=-1;
 function point(x,y){return [0,1].map(i=>(1-y)*((1-x)*corners[0][i]+x*corners[1][i])+y*((1-x)*corners[3][i]+x*corners[2][i]))}
 function draw(){
 ctx.drawImage(source,0,0);let r=w/cv.getBoundingClientRect().width;
 ctx.lineWidth=2*r;ctx.strokeStyle='#fff';ctx.shadowColor='#000';ctx.shadowBlur=3*r;
 for(let j=0;j<=3;j++){ctx.beginPath();ctx.moveTo(...point(0,j/3));ctx.lineTo(...point(1,j/3));ctx.moveTo(...point(j/3,0));ctx.lineTo(...point(j/3,1));ctx.stroke()}
 for(let j=0;j<9;j++){ctx.beginPath();ctx.arc(...point((j%3+.5)/3,(Math.floor(j/3)+.5)/3),5*r,0,7);ctx.stroke()}
 for(let p of corners){ctx.beginPath();ctx.arc(...p,9*r,0,7);ctx.fillStyle='#fa552b';ctx.fill();ctx.stroke()}
 ctx.shadowBlur=0
 }
 function pos(e){let rect=cv.getBoundingClientRect();return [(e.clientX-rect.left)*w/rect.width,(e.clientY-rect.top)*h/rect.height]}
 cv.onpointerdown=e=>{let [x,y]=pos(e),d=corners.map(([u,v])=>Math.hypot(u-x,v-y));grab=d.indexOf(Math.min(...d));cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(grab<0)return;let [x,y]=pos(e);corners[grab]=[Math.max(0,Math.min(w,x)),Math.max(0,Math.min(h,y))];draw()};cv.onlostpointercapture=()=>grab=-1;
 draw();
 $('read').onclick=()=>{
 let rgb=[];
 for(let j=0;j<9;j++){
 let channels=[[],[],[]];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){
 let [x,y]=point((j%3+.5+a*.052)/3,(Math.floor(j/3)+.5+b*.052)/3),data=src.getImageData(Math.floor(x),Math.floor(y),1,1).data;
 channels.forEach((c,k)=>c.push(data[k]))
 }
 rgb.push(channels.map(c=>c.sort((a,b)=>a-b)[24]))
 }
 const mismatch=guess(rgb[4])!=f;
 if(mismatch&&!confirm('Tâm ảnh có vẻ là '+colorNames[guess(rgb[4])]+', trong khi mặt này cần tâm '+colorNames[f]+'. Vẫn dùng ảnh và giữ tâm '+colorNames[f]+'?'))return;
 if(!mismatch)samples[f]=hsv(rgb[4]);
 let found=rgb.map(guess);found[4]=f;scanned.splice(f*9,9,...found);modal.close();renderFace();
 $('error').innerHTML='<div class="note">Đã đọc màu từ ảnh. Đối chiếu từng ô, nhất là đỏ và cam, trước khi tiếp tục.</div>'
 }
}
