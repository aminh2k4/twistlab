// All examples and recognition diagrams share the same sticker model as the solver.
const routes = [
 [
 ['Dấu cộng trắng','Bốn cạnh trắng ở đáy, từng màu bên thẳng với tâm.','Tìm một cạnh có trắng. Cách dễ nhất là gom bốn ô trắng quanh tâm vàng thành bông hoa. Xoay U để dành chỗ trống trước khi đưa một cánh lên. Nếu trắng hướng xuống đáy, xoay mặt bên 180° để đưa nó lên. Nếu trắng ở mặt phải của khe trước – phải, dùng F′ để đưa nó lên. Căn màu bên với tâm rồi xoay mặt đó nửa vòng. Lặp lại cho từng cánh. Các mẫu dưới cũng chỉ cách đặt trực tiếp một cạnh.','Một cạnh có hai màu. Quay nửa vòng chuyển nó từ đỉnh xuống đáy mà vẫn giữ màu trước trên cùng mặt. Cạnh trắng đã khớp ở mặt khác nằm ngoài đường xoay.'],
 ['Bốn góc trắng','Mặt trắng kín và hàng dưới ở cả bốn mặt bên đồng màu.','Tìm góc có trắng. Hai màu kia cho biết khe đích. Quay cả khối để khe nằm trước bên phải, rồi dùng U đưa góc tới ngay trên khe. Chọn mẫu theo hướng ô trắng. Lặp với bốn góc.','Khi mở một khe, một cạnh của dấu cộng cũng tạm rời chỗ. Tầng trên chuyển góc mới vào đường trở về. Đóng khe đưa cả cạnh và góc xuống đúng vị trí.'],
 ['Cạnh tầng giữa','Hai hàng dưới của bốn mặt bên khớp tâm.','Tìm trên đỉnh một cạnh không có vàng. Xoay U cho ô bên thẳng với tâm trước. Nhìn ô trên để chọn trái hoặc phải. Nếu không tìm thấy cạnh phù hợp, đẩy một cạnh sai ra rồi xét lại.','Tách tạm một góc trắng, ghép nó với cạnh cần lắp rồi đưa cả cặp trở lại. Đó cũng là ý tưởng giải hai tầng cùng lúc trong F2L.'],
 ['Dấu cộng vàng','Bốn cạnh vàng hướng lên. Chưa cần khớp màu bên.','Giữ vàng trên, bỏ qua các góc. Đếm cạnh vàng đang hướng lên. Có hai cạnh thì phân biệt đối diện với kề nhau. Xoay U để khớp hình. Nếu đã đủ bốn, chuyển bước.','F đưa các cạnh cần đổi hướng vào vùng tác động của R U R′ U′. F′ trả vùng đó lại. Qua cả chuỗi, hai tầng dưới trở về nguyên trạng, còn các cạnh trên đã đổi hướng.'],
 ['Mặt vàng','Cả chín ô trên đều vàng, hai tầng dưới còn nguyên.','Đếm riêng góc vàng hướng lên. Dùng U để khớp cả vị trí ô vàng trên đỉnh và vạch vàng bên hông. Chọn một trong bảy mẫu. Nếu chỉ muốn nhớ Sune, xem bài học cuối bước.','Công thức xoắn nhiều góc với tổng độ xoắn bằng một số nguyên vòng. Đó là lý do bạn không thể xoay riêng một góc bằng các nước hợp lệ. Các cạnh có thể đổi chỗ nhưng vẫn hướng vàng lên.'],
 ['Đúng vị trí góc','Hai góc hàng trên của mỗi mặt bên trùng tâm mặt đó.','Nhìn hai đầu hàng trên của từng mặt bên. Hai ô góc cùng màu tạo một đôi. Nếu có một đôi, dùng U đưa đôi sang trái. Nếu không có đôi, làm T một lần rồi tìm đôi mới. Khi có bốn đôi, căn U theo tâm.','T đổi hai góc bên phải và hai cạnh đối diện. Đổi riêng đúng hai góc trong khi giữ yên tất cả viên khác là bất khả thi trên 3×3. Ta chấp nhận cạnh đổi chỗ rồi sửa ở bước cuối.'],
 ['Đúng vị trí cạnh','Cả sáu mặt đồng màu với tâm.','Căn góc theo tâm trước. Có một mặt bên hoàn chỉnh thì quay cả khối để mặt đó ra sau. Nhìn màu cạnh trên ở phía trước và xác định nó cần đi sang trái hay phải. Không có mặt hoàn chỉnh thì dùng Ua một lần rồi xét lại, hoặc chọn H hay Z.','Ua đưa ba cạnh đi vòng quanh và giữ nguyên các góc. Lặp hai lần tương đương đi ngược một lần. Nếu phải đổi hai cặp cạnh, H và Z làm việc đó trong một chuỗi.']
 ],
 [
 ['Cross · Dấu cộng','Bốn cạnh đáy khớp tâm, sẵn sàng tìm cặp đầu.','Lần theo ô trắng trên từng cạnh. Dự đoán nơi chúng sẽ đến sau một nước. Hãy thử lập kế hoạch cho hai cạnh rồi tăng dần lên bốn. Giữ đáy trắng trong khi giải.','Bốn cạnh có quan hệ cố định quanh tâm trắng. Có thể ghép chúng lệch tâm cùng một góc rồi căn D một lần, hoặc dùng một nước để vừa đặt cạnh này vừa chuẩn bị cạnh khác.'],
 ['F2L · Ghép hai tầng','Đủ bốn cặp góc trắng và cạnh giữa.','Tìm góc trắng và cạnh có chung hai màu bên. Trong hình là trắng – xanh lá – cam và xanh lá – cam. Đưa khe đích về trước bên phải. Nếu một viên mắc ở khe khác, mở khe sai, gạt U để tách viên ra rồi đóng khe. Căn U theo mẫu và giải từng cặp.','Tầng U là khoảng trống để sắp cặp. Dùng một khe chưa giải để giấu tạm một viên, dịch viên kia bằng U rồi trả khe. Nếu cặp đã khớp, đưa cả hai vào cùng lúc. Trong lúc tay chèn cặp, mắt tìm cặp tiếp theo.'],
 ['OLL · Định hướng','Mặt trên vàng kín, hai tầng đầu còn nguyên.','Học hai lượt trước. Tạo dấu cộng vàng như bước 4 cơ bản, sau đó dùng một trong bảy mẫu có dấu cộng. Khi quen, nhận diện luôn một trong 57 mẫu bằng hình vàng trên đỉnh và các vạch bên. Xoay U để trùng hình.','Mục tiêu chỉ là hướng. Hai thế có cùng các ô vàng nhưng khác màu bên dùng được cùng chuỗi vì mỗi nước luôn chuyển các vị trí giống nhau, bất kể màu trên viên.'],
 ['PLL · Hoán vị','Tất cả viên khớp tâm sau khi căn U lần cuối.','Đầu tiên học cách đổi góc rồi đổi cạnh ở bước 6 và 7 cơ bản. Để giải một lượt, đối chiếu cụm màu, các đôi góc và hướng đổi chỗ với 21 mẫu. Có thể quay cả khối quanh trục đứng và căn U. Sau công thức, dùng U, U′ hoặc U2 nếu các hàng đã liền nhưng lệch tâm.','Chỉ vị trí các viên cần thay đổi. Có thể luân chuyển ba viên, đổi hai cặp hoặc kết hợp nhiều chu trình. Mỗi công thức khôi phục toàn bộ hai tầng dưới và hướng vàng sau khi kết thúc.']
 ]
];
const atlasCases=routes.map(r=>r.map(()=>[])),caseIndex={};
function addCase(level,step,title,alg,read,why,group='',finish=solved){
 const list=atlasCases[level][step],key=[level,step,list.length].join('-');
 const c={level,step,key,title,alg,read,why,group,start:apply(finish,inverse(alg)),finish};
 list.push(c);caseIndex[key]=c
}
const basic=(step,...args)=>addCase(0,step,...args);
basic(0,'Trắng ở trên, màu bên đã khớp','F2','Cạnh ngay trên tâm xanh lá có trắng hướng lên và xanh lá hướng ra trước.','F2 đưa cánh trắng xuống đối diện. Nếu màu bên chưa thẳng tâm, hãy căn U trước.');
basic(0,'Cánh hoa còn lệch tâm','U F2','Cạnh trắng – xanh lá ở trên bên phải, ô xanh lá nhìn sang phải.','U đưa cánh từ phải ra trước. F2 lúc này mới đặt cả hai màu đúng tâm.');
basic(0,'Cạnh giữa, trắng nhìn sang phải','F','Trắng ở bên phải của khe trước – phải. Ô xanh lá nhìn ra trước.','Cạnh chỉ cách vị trí đích một phần tư vòng. Nếu trắng nhìn sang trái ở khe trước – trái, làm F′.');
basic(0,'Cạnh ở trên, trắng quay ngang',"U L F' L'",'Trắng nhìn ra trước ở giữa hàng trên. Xanh lá lại nằm trên đỉnh.','U đưa cạnh sang trái. L hạ nó vào tầng giữa, F′ chèn xuống đáy, L′ trả cạnh trắng bên trái.');
basic(0,'Cạnh đáy bị lật',"D' L' D F'",'Cạnh đúng giữa hai tâm nhưng ô trắng hướng ra trước.','D′ tạm đưa cạnh sang bên. L′ nhấc nó lên giữa, D trả đáy và F′ đưa trắng xuống.');
basic(1,'Trắng nhìn sang phải',"R U R'",'Góc trên trước – phải có trắng ở mặt phải.','R chuyển góc cần lắp ra phía sau. U đưa góc trở lại phía trước bên phải. R′ đưa chính góc đó vào đáy.');
basic(1,'Trắng nhìn ra trước',"F' U' F",'Trắng ở góc phải trên của mặt trước.','Thay mặt mở khe bằng F′ để ô trắng được đưa xuống dưới khi F đóng lại.');
basic(1,'Trắng hướng lên',"R U2 R' U' R U R'",'Ô trắng ở góc trước – phải trên đỉnh.','Bốn nước đầu biến thế khó thành trắng nhìn sang phải. Dừng ở đó rồi nhận ra ba nước quen thuộc.');
basic(1,'Đúng khe nhưng bị xoắn',"F' U F R U R'",'Trắng ở góc dưới phía trước của mặt phải. Nếu góc kẹt sai khe, cũng đưa nó lên trước rồi tìm đúng khe.','F′ U F đẩy góc lên. Lúc này góc có trắng nhìn sang phải nên dùng R U R′. Với hướng xoắn khác, hãy căn lại trước khi chèn.');
basic(2,'Chèn sang phải',rightInsert,'Ô trên màu cam, trùng tâm phải. Ô trước trùng tâm xanh lá.','U đẩy cạnh tránh khe. R U′ R′ nhấc góc lên. U′ F′ U F đưa cả cặp vào lại.');
basic(2,'Chèn sang trái',leftInsert,'Ô trên màu đỏ, trùng tâm trái. Ô trước trùng tâm xanh lá.','Soi gương công thức phải qua trục dọc. R trở thành L′, còn U và F đều đổi chiều.');
basic(2,'Cạnh giữa bị lật',rightInsert+' U2 '+rightInsert,'Xanh lá và cam ở đúng khe nhưng quay ngược.','Chèn một cạnh thay thế để đẩy cạnh sai lên. Trong ví dụ này U2 căn lại màu trước khi chèn lần hai. Với khối khác, kiểm tra tâm để chọn U.');
basic(3,'Đường ngang',yellowCross,'Hai cạnh vàng ở hướng 9 giờ và 3 giờ. Nếu đang thẳng đứng, xoay U trước.','Theo dõi hai ô vàng đang nhìn ra trước và sau. Kết thúc chuỗi, cả bốn cạnh cùng hướng lên.');
basic(3,'Chữ L',inverse(yellowCross),'Hai cạnh vàng ở hướng 9 giờ và 12 giờ.','Đảo thứ tự và đổi chiều từng nước của mẫu đường ngang để giải chữ L trực tiếp. Cũng có thể dùng chuỗi đường ngang rồi căn lại mẫu mới.');
basic(3,'Chấm',yellowCross+" U2 "+inverse(yellowCross),'Không có cạnh vàng nào hướng lên. Bỏ qua màu ở bốn góc.','Làm sáu nước đầu để tạo chữ L, xoay U2 đưa hai cạnh về 9 giờ và 12 giờ rồi giải chữ L.');
basic(5,'Một đôi bên trái',tperm,'Hai góc mặt trái cùng màu. Hai góc bên phải cần đổi chỗ.','T-perm đổi hai góc phải và hai cạnh trái – phải. Sau chuỗi hãy căn U để các góc khớp tâm.');
basic(5,'Không có đôi',tperm+' U2 '+tperm,'Không mặt bên nào có hai ô góc hàng trên cùng màu.','Chuỗi T thứ nhất tạo một đôi. Trong mẫu này U2 đưa đôi sang trái. Chạy T lần nữa để ghép các góc.');
basic(5,'Đủ đôi, lệch tâm','U','Cả bốn mặt đã có đôi. Đôi màu xanh lá đang ở bên phải.','U chuyển hàng phải ra trước mà giữ nguyên các đôi. Nếu đôi xanh ở trái dùng U′, ở sau dùng U2.');
basic(6,'Ua · Cạnh trước sang phải',ua,'Mặt sau đã xong, cạnh trước có màu tâm phải.','Cạnh trước sang phải, cạnh phải sang trái và cạnh trái ra trước. Các góc và cạnh sau vẫn đúng.');
basic(6,'Ub · Cạnh trước sang trái',inverse(ua),'Mặt sau đã xong, cạnh trước có màu tâm trái.','Ub là chuỗi ngược của Ua. Bạn cũng có thể làm Ua hai lần cùng hướng cầm.');
basic(6,'H · Đổi hai cặp đối diện',atlasTables[2].find(a=>a[0]=='H')[1],'Không mặt nào xong. Mỗi cạnh cần sang mặt đối diện.','Cạnh trước đổi với cạnh sau. Cạnh phải đổi với cạnh trái. Bốn góc đều giữ nguyên.');
basic(6,'Z · Đổi hai cặp kề nhau',"U2 "+atlasTables[2].find(a=>a[0]=='Z')[1],'Hai cặp cạnh cần đổi sang mặt kề. Đối chiếu hình để chọn đúng phía.','U2 căn mẫu với công thức Z. Sau cả chuỗi, hai cặp đã trao đổi mà các góc trở lại đúng chỗ.');
const crossEx=(...a)=>addCase(1,0,...a);
crossEx('Chung một lần căn đáy',"F2 R2 D",'Hai cánh ở trên, hai cạnh đáy cùng lệch một phần tư vòng.','Dự đoán vị trí của cả bốn cạnh trước nước D. F2 và R2 ghép hai cánh còn thiếu theo cùng độ lệch. D căn cả bốn một lần.');
crossEx('Giải liền bốn cánh','F2 R2 B2 L2','Bốn cánh trắng trên đỉnh, mỗi màu bên đã thẳng tâm.','Bốn nửa vòng đưa bốn cánh xuống mà không làm bật cạnh đã ghép. Tập nhìn trước hai cánh rồi tăng lên cả bốn.');
crossEx('Tận dụng khe trống',"D R' D'",'Trắng ở phía trước của cạnh giữa bên phải. Ba cạnh đáy còn lại đã đúng.','D chuyển khe đích sang phải để R′ đặt cạnh vào. D′ trả toàn bộ dấu cộng về đúng tâm. Đây là cách đặt tạm, thao tác rồi hoàn tác phần đặt tạm.');



const atlasCorner=[0,2,6,8],atlasEdge=[1,3,5,7];
const atPoint=i=>names[solved[i]];
const atPiece=(s,id)=>pieces.find(a=>a.includes(id)).map(i=>identify(s)[i]);
const atPosition=a=>a.map(atPoint).join(' – ');
const atUp=(s,which)=>which.filter(i=>s[i]===0);
const atPlate=s=>[9,18,27,36].map((i,j)=>names[j+1]+' '+s.slice(i,i+3).map(n=>faces[n]).join('')).join(' · ');
function atTopo(s){
 let e=atUp(s,atlasEdge);
 return e.length==4?'Dấu cộng':!e.length?'Chấm':e[0]+e[1]==8?'Đường thẳng':'Chữ L'
}
function atCycles(a,set){
 const p=apply(ids,inverse(a)),seq=[],seen=new Set();
 for(const start of set){
  if(seen.has(start)||p[start]===start)continue;
  let path=[],i=start;
  do{path.push(atPosition(pieces.find(b=>b[0]===i).slice(1)));seen.add(i);i=p[i]}while(i!==start);
  seq.push(path.concat(path[0]).join(' → '))
 }
 return seq.join('. ')
}
function atPLL(a){
 const edge=atCycles(a,atlasEdge),corner=atCycles(a,atlasCorner);
 return (corner?'Góc đi theo vòng '+corner+'.':'Bốn góc đứng nguyên sau cả chuỗi.')+' '+(edge?'Cạnh đi theo vòng '+edge+'.':'Bốn cạnh đứng nguyên sau cả chuỗi.')
}
for(const [k,rows] of atlasTables.entries())for(const [label,a] of rows){
 const s=apply(solved,inverse(a));
 if(k===0){
  let c=atPiece(s,47),e=atPiece(s,14),cu=c.some(i=>i<9),eu=e.some(i=>i<9);
  const group=cu?(eu?'Cả hai ở trên':'Cạnh trong khe'):(eu?'Góc trong khe':'Cả hai trong khe');
  const where='Góc ở '+atPosition(c)+', trắng hướng '+atPoint(c[0])+'. Cạnh ở '+atPosition(e)+', xanh lá hướng '+atPoint(e[0])+'.';
  const last=tokens(a).slice(-3).join(' '),pre=tokens(a).slice(0,-3).join(' ');
  let why=pre?'Dừng ngay trước '+last+'. Khi đó ': 'Ở thế này ';
  const mid=apply(s,pre);
  why+='góc nằm ở '+atPosition(atPiece(mid,47))+', cạnh ở '+atPosition(atPiece(mid,14))+'. '+last+' đưa cặp về khe trước – phải và khôi phục dấu cộng. Nếu đã có cặp ở khe khác, kiểm tra lại sau khi làm trọn chuỗi.';
  addCase(1,1,'Trắng hướng '+atPoint(c[0])+' · xanh lá hướng '+atPoint(e[0]),a,where,why,group);
 }else if(k===1){
  const n=atUp(s,atlasCorner).length,group=atTopo(s);
  let name=a===sune?'Sune':a===inverse(sune)?'Anti-Sune':n+' góc vàng ngửa';
  const side=[9,18,27,36].map((start,j)=>{let count=s.slice(start,start+3).filter(v=>v==0).length;return count?names[j+1]+' '+count:''}).filter(Boolean).join(', ');
  if(group==='Dấu cộng')name=['Sune · Một góc trước trái','Anti-Sune · Một góc sau phải','Hai góc chéo nhau','Hai góc trước ngửa','Không góc ngửa · Một đôi bên trái','Hai góc sau ngửa','Không góc ngửa · Hai đôi đối diện'][atlasCases[0][4].length];
  const recognize='Có '+n+' góc vàng ngửa. Đếm vạch vàng trên hàng cao nhất mỗi mặt bên ('+side+'). Đặt mặt trước ở mép dưới hình.';
  const why='Chuỗi này đổi hướng '+(4-atUp(s,atlasEdge).length)+' cạnh và '+(4-n)+' góc để mặt trên kín vàng. '+(n==1?'Góc đã ngửa giúp phân biệt hai hướng xoắn của ba góc còn lại. ':'Dùng vị trí vạch vàng ở hông để phân biệt các mẫu có cùng hình trên đỉnh. ')+'Các màu bên trong ví dụ cũng khớp sau khi chạy. Trên khối khác có thể cần PLL.';
  addCase(1,2,name,a,recognize,why,group);
  if(group==='Dấu cộng')basic(4,name,a,recognize,why);
 }else{
  const group=['H','Z','Ua','Ub'].includes(label)?'Chỉ cạnh':['Aa','Ab','E'].includes(label)?'Chỉ góc':'Cạnh và góc';
  let where=[9,18,27,36].map((j,i)=>s[j]===s[j+2]?names[i+1]+(s[j]===s[j+1]?' (đủ hàng)':''):'').filter(Boolean);
  addCase(1,3,label+'-perm',a,(where.length?'Hai góc cùng màu ở mặt '+where.join(', ')+'.':'Không có đôi góc cùng màu.')+' So các dải màu bên với hình. Đọc từng mặt trực diện. '+atPlate(s)+'. Chữ chỉ màu tâm tương ứng.',atPLL(a),group);
 }
}
// Last layer recognition tables. Pre/post U rotations align the diagram and the final centers.
const atSetups=['',...upper],atSlots=[[47,14],[53,30],[51,32],[45,12]];
const atKey=(loc,pair)=>pair.map(i=>loc[i]).join(',');
const atOLLKey=loc=>loc.slice(0,9).sort((a,b)=>a-b).join(',');
const atPLLKey=loc=>loc.slice(0,9).join(',');
const atMaps=Array.from({length:6},()=>new Map());
function buildAtlasMaps(){
 if(atMaps[0].size)return;
 for(let k=0;k<3;k++){
  const empty={alg:'',key:null};
  for(const ex of [empty,...atlasCases[1][k+1]])for(const [side,alg] of around(ex.alg).entries()){
   if(k===1&&side)continue;
   for(const before of atSetups)for(const after of k===2?atSetups:['']){
    let a=[before,alg,after].filter(Boolean).join(' '),loc=apply(ids,a);
    const map=atMaps[k?k+3:side],id=k===2?atPLLKey(loc):k===1?atOLLKey(loc):atKey(loc,atSlots[side]);
    if(!map.has(id)||map.get(id).moves.length>tokens(a).length)map.set(id,{key:ex.key,moves:tokens(a),side,before,after})
   }
  }
 }
}
const cfLabels=['Cross · Dấu cộng trắng','F2L · Ghép cặp','OLL · Định hướng','PLL · Hoán vị'];
function cfSolve(state){
 buildAtlasMaps();
 let loc=identify(state),out=[];
 function take(stage,entry,part){
  if(!entry.moves.length)return;
  for(let m of entry.moves)loc=loc.map(i=>move[m][i]);
  out.push({...entry,stage,part,label:cfLabels[stage]});
 }
 const cross=[46,50,52,48];
 take(0,{moves:tokens(path(cross.map(i=>loc[i]),cross,crossMoves))},'Bốn cạnh trắng');
 let pending=atSlots.map((p,i)=>i);
 while(pending.length){
  const opts=pending.map(i=>{
   const pair=atSlots[i],entry=atMaps[i].get(atKey(loc,pair));
   if(entry)return {i,entry};
   // When a piece is trapped in another unfinished slot, lift it out before matching.
   let start=pair.map(j=>loc[j]),prep=[],triggers=downMoves.filter(o=>o.s.length>2);
   for(let t=0;t<2;t++){
    let index=start.findIndex((j,k)=>geo[j].p[1]!==1&&geo[j].p.join()!==geo[pair[k]].p.join());
    if(index<0)break;
    const o=triggers.find(o=>geo[o.map[start[index]]].p[1]===1&&atSlots.every((p,slot)=>pending.includes(slot)||p.every(j=>o.map[j]===j))&&start.every((x,k)=>k===index||geo[x].p[1]!=1||geo[o.map[x]].p[1]==1));
    if(!o)break;
    prep.push(...tokens(o.s));start=start.map(j=>o.map[j]);
   }
   const next=atMaps[i].get(start.join(','));
   if(next)return {i,entry:{...next,prep:prep.length,moves:prep.concat(next.moves)}};
   return null
  }).filter(Boolean).sort((a,b)=>a.entry.moves.length-b.entry.moves.length);
  if(!opts.length)throw Error('Chưa nhận diện được cặp F2L.');
  const {i,entry}=opts[0];pending=pending.filter(j=>j!==i);
  take(1,entry,[colorNames[i+1],colorNames[i===3?1:i+2]].join(' · '))
 }
 take(2,atMaps[4].get(atOLLKey(loc)),'Mặt vàng');
 take(3,atMaps[5].get(atPLLKey(loc)),'Tầng cuối');
 if(loc.some((x,i)=>x!==i))throw Error('Không xác minh được kết quả CFOP.');
 return out
}


// Diagrams read from above. Front is below the 3x3 grid, back is above.
function atDiagram(c){
 const {start:s,level:l,step:k}=c,isOLL=l?k===2:k===3||k===4;
 const isPair=l&&k===1,first=!l&&k<3||l&&!k;
 if(first)return '<canvas class="atMini" width="208" height="208" data-case="'+c.key+'" aria-hidden="true"></canvas>';
 const marks=isPair?atPiece(s,47).concat(atPiece(s,14)):null;
 function cell(i,x,y,w=20,h=20){
  let v=s[i];
  if(marks&&!marks.includes(i)&&i!==4||isOLL&&v!==0||!l&&k===3&&geo[i].p.every(v=>v!==0))v=6;
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+(v==6?'#dce3e9':colors[v])+'" stroke="#203549" stroke-opacity=".19"/>';
 }
 let grid=ids.slice(0,9).map(i=>cell(i,18+i%3*22,18+Math.floor(i/3)*22)).join('');
 for(let j=0;j<3;j++){
  const p=18+j*22;
  grid+=cell(29-j,p,6,20,9)+cell(9+j,p,85,20,9)+cell(36+j,18-12,p,9,20)+cell(20-j,85,p,9,20);
  if(isPair)grid+=cell([14,17,47][j],26+j*17,102,15,13)+(j<2?cell([21,24][j],26+j*17,117,15,13):'')
 }

 return '<svg class="atMini" viewBox="0 0 100 '+(isPair?134:100)+'" aria-hidden="true">'+grid+'</svg>'
}
function atPaint(){
 for(const cv of app.querySelectorAll('canvas[data-case]')){
  const c=caseIndex[cv.dataset.case];cube(cv,atMask(c,c.start),[-.62,.52],null,true)
 }
}
const atTitle=l=>l?'Nâng cao · CFOP':'Cơ bản · Từng tầng';
const atLesson=[[0,1,2,4,5,6,7],[0,1,3,4]];
function atBanner(l){
 return `<div class="atBanner"><div><small>${l?'Luyện CFOP':'Học từng tầng'}</small><h2>${l?'4 bước giải nâng cao':'7 bước giải cơ bản'}</h2><p>${l?'Từ lập kế hoạch Cross đến nhận dạng 41 mẫu F2L, 57 OLL và 21 PLL.':'Từ bông hoa trắng đến ba cạnh cuối. Chọn bước bạn đang mắc để xem hình và tập xoay.'}</p></div>
 <div class="actions"><button class="btn primary" onclick="atlas(${l})">${icon('grid')}Xem từng bước</button><button class="btn" onclick="solution(sample,true,false,${!!l})">${icon('play')}Giải mẫu</button></div></div>`
}
function atSteps(l,k){
 return '<div class="atSteps">'+routes[l].map(([t],i)=>`<button onclick="atlas(${l},${i})" ${k===i?'aria-current="step"':''}><b>${i+1}</b>${t.split(' · ')[0]}</button>`).join('')+'</div>'
}
function atlas(l=0,k=0,group=''){
 const [name,goal,how,why]=routes[l][k],list=atlasCases[l][k],groups=[...new Set(list.map(c=>c.group))],chosen=list.filter(c=>!group||c.group===group);
 const note=l&&k===1?'Ô xám là phần bỏ qua. Dưới hình đỉnh là khe đích, hàng đầu cho thấy cạnh trước, góc trước và ô đáy. Hàng dưới cho thấy cạnh phải và góc phải.':'Nhìn từ trên xuống, mặt trước ở mép dưới. Các vạch quanh hình là hàng trên của bốn mặt bên. Bỏ qua ô xám.';
 renderPage(1,`<div class="between"><button class="textbtn" onclick="learn(${l+1})">‹ Học Rubik</button><button class="textbtn" onclick="atlas(${1-l})">${atTitle(1-l)} →</button></div>
 <h1 class="sub">${atTitle(l)}</h1>${atSteps(l,k)}
 <section class="atIntro"><div><small>Bước ${k+1} / ${routes[l].length}</small><h2>${name}</h2><p>${how}</p><b>${icon('check',18)} ${goal}</b></div>
 <div><h3>Vì sao làm như vậy?</h3><p>${why}</p><div class="actions"><button class="textbtn" onclick="lesson(${l+1},${atLesson[l][k]})">${icon('book',17)} Đọc bài học</button><button class="textbtn" onclick="atLogic()">Hiểu công thức →</button></div></div></section>
 <div class="between sub"><h2>Nhận diện ${list.length} trường hợp</h2><button class="btn" id="atRandom">${icon('cube',18)} Ngẫu nhiên</button></div>
 <p>${!l&&k<3||l&&!k?'Giữ vàng trên, xanh lá trước. Chọn hình gần nhất rồi kéo mô hình để xem cả phía sau và đáy.':note} ${l&&k>0?'Số thứ tự dùng riêng trong TwistLab.':''}</p>
 ${groups.length>1?`<div class="tabs">${['',...groups].map(g=>`<button class="${g===group?'active':''}" onclick="atFilter('${g}')">${g||'Tất cả'} · ${list.filter(c=>!g||c.group==g).length}</button>`).join('')}</div>`:''}
 <section class="atCards">${chosen.map(c=>`<button class="atCard" onclick="atCase('${c.key}')">${atDiagram(c)}<span><small>${String(1+list.indexOf(c)).padStart(2,'0')} · ${c.group||tokens(c.alg).length+' nước'}</small><strong>${c.title}</strong><code>${c.alg}</code></span></button>`).join('')}</section>
 <div class="between sub"><button class="btn" onclick="solution(sample,true,false,${!!l})">Giải mẫu từ đầu</button><button class="btn primary" onclick="${k+1<routes[l].length?'atlas('+l+','+(k+1)+')':l?'timer()':'atlas(1)'}">${k+1<routes[l].length?'Bước tiếp theo':l?'Luyện tốc độ':'Học CFOP'} →</button></div>`);
 atPaint();
 window.atFilter=g=>{const y=window.scrollY;atlas(l,k,g);window.scrollTo(0,y)};
 $('atRandom').onclick=()=>atCase(chosen[Math.floor(Math.random()*chosen.length)].key,true)
}
function atCase(key,quiz=false,returnFn=null){
 const c=caseIndex[key],{step:k,level:l,alg:a}=c,list=atlasCases[l][k],idx=list.indexOf(c);
 const [step,goal,,why]=routes[l][k];
 renderPage(1,`<div class="between"><button class="textbtn" id="atBack">‹ ${returnFn?'Về lời giải':step}</button><button class="textbtn" id="atNext">Mẫu tiếp →</button></div>
 <h2 class="sub">${c.title}</h2>
 <div class="grid atDetail"><div>${stageHTML()}${quiz?'':'<button id="atMask" class="textbtn full" style="margin-top:12px" onclick="player.mask()">Chỉ hiện các viên cần theo dõi</button>'}<div id="controls"></div><div id="instruction" class="panel"></div></div>
 <article class="panel reader"><div class="atRead">${atDiagram(c)}<div><small>Mẫu ${idx+1} / ${list.length} · Vàng trên, xanh lá trước</small><p>${c.read}</p></div></div>
 <div id="atReveal"><div class="atAlg">${a}</div><h3>Vì sao chuỗi này hiệu quả?</h3><p>${c.why}</p><p>${why}</p>
 <div class="note"><b>Dấu hiệu hoàn thành bước</b><br>${goal}</div>
 <p>Ví dụ cô lập thế cần học nên khối sẽ về đủ sáu màu. Khi tự giải, lặp bước này với những viên còn lại trước khi đi tiếp.</p></div>
 <button class="btn primary full" id="atTry">${icon('cube')}Tự xoay mẫu này</button>
 <button class="textbtn tlPair" id="atPhone">Tập mẫu này với điện thoại</button>
 <details><summary>Đọc ký hiệu và dựng ví dụ</summary><p>U trên, D dưới, R phải, L trái, F trước, B sau. Nhìn thẳng mặt cần xoay. Chữ đơn xoay theo chiều kim đồng hồ, dấu ′ đảo chiều, số 2 xoay 180°.</p>
 <p>Từ khối đã giải, đảo thứ tự và đổi chiều từng nước để dựng mẫu.</p><div class="algorithm">${inverse(a)}</div></details></article></div>`);
 atPaint();
 $('atBack').onclick=returnFn||(()=>atlas(l,k));
 $('atNext').onclick=()=>atCase(list[(idx+1)%list.length].key,quiz);
 $('atTry').onclick=()=>atPractice(c);
 $('atPhone').onclick=()=>roomMenu({pattern:key});
 const run=()=>{ $('atReveal').hidden=false;$('instruction').hidden=false;playback(c.start,[{moves:tokens(a),caseId:key}],true)};
 if(quiz){
  $('atReveal').hidden=true;$('instruction').hidden=true;
  draggable($('view'),()=>c.start);
  $('view').parentElement.querySelector('button').onclick=()=>atCase(key,true);
  $('controls').innerHTML='<button id="atShow" class="btn full sub">Xem công thức và lời giải</button>';
  $('atShow').onclick=()=>atCase(key)
 }else run();
}
function atPractice(c){
 const start=()=>{simSession={...simNew(c.start),pattern:c.key};simSave();simulator()};
 if(!simSession.moves.length&&!simSession.redo.length&&simSession.base.every((x,i)=>x===solved[i]))return start();
 dialog('Mở mẫu luyện tập?',`<p>Thế mới sẽ thay khối và lịch sử xoay trong mục Mô phỏng.</p><div class="actions"><button class="btn primary" id="atLoad">Mở mẫu</button><button class="btn" onclick="modal.close()">Hủy</button></div>`);
 $('atLoad').onclick=start
}
function atLogic(){
 dialog('Vì sao công thức hoạt động?',`<p><b>1. Mỗi nước là một phép đổi chỗ.</b> Một lần R đưa bốn cạnh và bốn góc quanh tâm phải đi một phần tư vòng. R′ đưa chúng về. Tâm cho biết đích của từng màu.</p>
 <p><b>2. Vì sao R U R′ khác U?</b> Sau R, nhóm viên trên đỉnh đã thay đổi. U tác động lên nhóm mới. R′ trả mặt phải nhưng một số viên đã rời đường về. Đây là cách đưa mục tiêu vào vùng thao tác rồi trả lại thế cầm.</p>
 <p><b>3. Vì sao thêm U′?</b> Trong R U R′ U′, những viên chỉ đi theo U và không bị R′ chạm tới sẽ được U′ trả lại. Các viên đi qua vùng giao của hai lớp có thể đổi chỗ hoặc đổi hướng. Thứ tự rất quan trọng.</p>
 <p><b>4. Làm sao tự kiểm chứng?</b> Thử chuỗi trên từ khối đã giải, rồi làm U R U′ R′. Đây là nghịch đảo, vì nước cuối luôn được hoàn tác đầu tiên. Nếu chỉ đảo chiều mà giữ thứ tự thì có thể không trở về.</p>
 <button class="btn primary" onclick="lesson(0,2)">Xem R U R′ U′ trên khối 3D</button>`)
}
function atMask(c,s){
 const l=c.level,k=c.step,loc=identify(s);
 const target=l?(k===0?[46,48,50,52]:k===1?[47,14]:[...atlasCorner,...atlasEdge]):[[46],[47],[c.key==='0-2-1'?12:14],atlasEdge,atlasCorner,atlasCorner,atlasEdge][k];
 const keep=new Set(pieces.filter(a=>target.includes(a[0])).flat().map(i=>loc[i]));
 return s.map((v,i)=>i%9===4||keep.has(i)?v:6)
}
function atLive(c,s){
 const k=c.step,l=c.level;
 if(l&&k===1||!l&&k<3){
  const spots=l?[47,14]:[k===0?46:k===1?47:c.key==='0-2-1'?12:14];
  return spots.map(i=>{const p=atPiece(s,i);return (p.length===3?'Góc':'Cạnh')+' '+pieces.find(a=>a.includes(i)).map(j=>colorNames[solved[j]]).join(' – ')+' đang ở '+atPosition(p)+'. Ô '+colorNames[solved[i]]+' hướng '+atPoint(p[0])+'.'}).join(' ')
 }
 if(l&&k===0)return 'Số cạnh dấu cộng đúng cả hai màu · '+[46,48,50,52].filter(i=>identify(s)[i]===i).length+' / 4';
 if(l?k===2:k<5)return 'Hướng vàng lên trên · '+atUp(s,atlasEdge).length+' cạnh và '+atUp(s,atlasCorner).length+' góc.';
 return 'Các dải màu ở hàng trên · '+atPlate(s)
}
if(typeof location!=='undefined'){
 const atRoute=()=>{if(location.hash==='#co-ban'||location.hash==='#nang-cao')atlas(+(location.hash==='#nang-cao'))};
 window.addEventListener('hashchange',atRoute);window.addEventListener('DOMContentLoaded',atRoute)
}

