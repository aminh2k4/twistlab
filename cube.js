// Facelets are indexed in reading order, looking directly at each face.
const faces="UFRBLD", names=["trên","trước","phải","sau","trái","dưới"], colorNames=["vàng","xanh lá","cam","xanh dương","đỏ","trắng"];
const colors=['#ffda24','#13c783','#ff822f','#3581ff','#fc454d','#fcfdfb','#909da8'];
const axes=[[0,1,0],[0,0,1],[1,0,0],[0,0,-1],[-1,0,0],[0,-1,0]]
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const rot=(p,n,a)=>{let s=Math.sin(a),c=Math.cos(a),v=cross(n,p),d=dot(p,n);return p.map((x,i)=>x*c+v[i]*s+n[i]*d*(1-c))}
const ids=Array.from({length:54},(_,i)=>i), solved=ids.map(i=>Math.floor(i/9));
const geo=ids.map(i=>{let f=solved[i],x=i%3-1,y=1-Math.floor(i%9/3);return {p:[[x,1,-y],[x,y,1],[1,y,-x],[-x,y,-1],[-1,y,x],[x,-1,y]][f],n:axes[f]}})
const tokens=s=>s.trim()?s.trim().split(/\s+/):[],inv=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'",inverse=s=>tokens(s).reverse().map(inv).join(' ');
const angles=m=>-Math.PI/2*(m[1]=="'"?-1:m[1]=='2'?2:1),normal=m=>axes[faces.indexOf(m[0])];
const allMoves=[...faces].flatMap(f=>[f,f+"'",f+'2']),move={};
for(let m of allMoves){
 let axis=normal(m),r=v=>rot(v,axis,angles(m)).map(Math.round).join();
 move[m]=geo.map(({p,n},i)=>dot(p,axis)!=1?i:geo.findIndex(g=>g.p.join()==r(p)&&g.n.join()==r(n)))
}
function turn(state,m){let out=[];move[m].forEach((j,i)=>out[j]=state[i]);return out}
function apply(state,s){return tokens(s).reduce(turn,state)}
const pieces=[...new Set(geo.map(g=>g.p.join()))].map(key=>ids.filter(i=>geo[i].p.join()==key)).filter(a=>a.length>1);
for(let a of pieces){
 a.sort((i,j)=>[0,5,1,3,2,4].indexOf(solved[i])-[0,5,1,3,2,4].indexOf(solved[j]))
 if(a.length==3&&dot(cross(geo[a[0]].n,geo[a[1]].n),geo[a[2]].n)<0)[a[1],a[2]]=[a[2],a[1]]
}
const edges=pieces.filter(a=>a.length==2),corners=pieces.filter(a=>a.length==3);
const sig=(a,s)=>a.map(i=>s[i]).sort().join('');
function identify(state){
 const location=ids.slice(),errors=[],parities=[];
 for(let set of [edges,corners]){
  let orientation=0,parity=0,perm=[];
  for(let a of set){
   let index=set.findIndex(b=>sig(b,solved)==sig(a,state)),b=set[index],label=a.map(i=>colorNames[state[i]]).join(' – ');
   if(!b||perm.includes(index))throw Error('Viên '+label+(b?' xuất hiện hai lần.':' có tổ hợp màu không hợp lệ.')+' Kiểm tra mặt '+a.map(i=>names[solved[i]]).join(', ')+' và hướng chụp.');
   parity+=perm.filter(v=>v>index).length;perm.push(index);
   let k=a.findIndex(i=>state[i]==solved[b[0]]);
   for(let j=0;j<b.length;j++){
    let i=a[(j+k)%a.length];if(state[i]!=solved[b[j]])throw Error('Thứ tự màu ở góc '+label+' bị ngược. Kiểm tra hướng ảnh và các màu gần nhau.');
    location[b[j]]=i
   }
   orientation+=k
  }
  if(orientation%set[0].length)errors.push(set==edges?'Có cạnh bị lật':'Có góc bị xoắn')
  parities.push(parity%2)
 }
 if(parities[0]!=parities[1])errors.push('Vị trí các viên không khớp')
 if(errors.length)throw Error(errors.join('. ')+'. Kiểm tra màu và chiều của cả sáu mặt. Nếu đã nhập đúng, khối có thể bị lắp sai.');
 return location
}
const rightInsert="U R U' R' U' F' U F",leftInsert="U' L' U L U F U' F'",yellowCross="F R U R' U' F'",sune="R U R' U R U2 R'",tperm="R U R' U' R' F R2 U' R' U' R U R' F'",ua="R U' R U R U R U' R' U' R2";
const around=s=>[0,1,2,3].map(i=>s.replace(/[FRBL]/g,c=>"FRBL"[("FRBL".indexOf(c)+i)%4]));
const macros=ss=>[...new Set(ss)].map(s=>({s,map:tokens(s).reduce((a,m)=>a.map(i=>move[m][i]),ids)}));
const upper=['U',"U'",'U2'],group=(...ss)=>macros([...upper,...ss.flatMap(around)]);
const crossMoves=macros(allMoves),downMoves=group("R U R'","R U' R'","R U2 R'","R' U R","R' U' R","R' U2 R"),middleMoves=group(rightInsert,leftInsert);
const lastMoves=[group(yellowCross,inverse(yellowCross)),group(sune,inverse(sune)),group(tperm),macros([...around(ua),...around(inverse(ua))])];
// Track one uniquely identifying sticker per piece. Bidirectional BFS for exact targets.
function path(start,goal,options,unordered=false){
 const key=a=>String.fromCharCode(...(unordered?[...a].sort((a,b)=>a-b):a)),k=key(start),g=key(goal);
 if(k==g)return '';
 let A=new Map([[k,'']]),B=new Map([[g,'']]),q=[start],p=[goal];
 while(q.length&&p.length){
  let forward=q.length<=p.length,src=forward?A:B,dest=forward?B:A,next=[];
  for(let a of (forward?q:p)){
   let prefix=src.get(key(a));
   for(let o of options){
    let b=a.map(i=>o.map[i]),h=key(b);if(src.has(h))continue;
    let route=(prefix+' '+o.s).trim();if(dest.has(h))return forward?(route+' '+inverse(dest.get(h))).trim():(dest.get(h)+' '+inverse(route)).trim()
    src.set(h,route);next.push(b)
   }
  }
  if(forward)q=next;else p=next
 }
 throw Error('Không tìm được đường giải. Hãy kiểm tra lại các mặt.')
}
const stageNames=['Dấu cộng trắng','Bốn góc trắng','Các cạnh tầng giữa','Dấu cộng vàng','Mặt vàng','Vị trí góc vàng','Vị trí cạnh vàng'];
function solve(state){
 let loc=identify(state),out=[];
 function step(targets,options,stage,unordered=false,part=''){
  let alg=path(targets.map(i=>loc[i]),targets,options,unordered);
  if(!alg)return;
  let flat=[];
  for(let m of tokens(alg)){
   loc=loc.map(i=>move[m][i]);
   if(flat.length&&flat.at(-1)[0]==m[0]){
    let a=flat.pop(),n=([a,m].reduce((s,v)=>s+(!v[1]?1:v[1]=='2'?2:3),0))%4
    if(n)flat.push(m[0]+['','','2',"'"][n])
   }else flat.push(m)
  }
  out.push({stage,part,moves:flat});
 }
 const layer=(set,y)=>set.filter(a=>geo[a[0]].p[1]==y).map(a=>a[0]);
 const bottom=layer(edges,-1),low=layer(corners,-1),mid=layer(edges,0),top=layer(edges,1),high=layer(corners,1);
 for(let [stage,set,opts] of [[0,bottom,crossMoves],[1,low,downMoves],[2,mid,middleMoves]]){
  let locked=set.filter(i=>loc[i]==i);
  for(let i of set)if(!locked.includes(i)){
   locked.push(i);step(locked,opts,stage,false,pieces.find(a=>a[0]==i).map(j=>colorNames[solved[j]]).join(' · '))
  }
 }
 for(let [j,set] of [top,high,high,top].entries())step(set,lastMoves[j],j+3,j<2);
 if(loc.some((x,i)=>x!=i))throw Error('Chưa xác minh được lời giải. Kiểm tra lại sáu mặt.');
 return out
}
function scramble(n=20){let a=[];while(a.length<n){let m=allMoves[Math.floor(Math.random()*18)];if(m[0]!=a.at(-1)?.[0])a.push(m)}return a.join(' ')}
