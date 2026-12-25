// Camera space is right handed. Each polygon stays attached to its own cubie.
function cube(canvas,state,view=[-.60,.48],anim=null,mini=false,hits=null){
 const W=canvas.width,H=canvas.height,s=W*(mini?.155:.163),c=canvas.getContext('2d');
 const [yaw,pitch]=view,axis=anim&&(anim.axis||normal(anim.m)),angle=anim&&angles(anim.m)*anim.t;
 const camera=q=>rot(rot(q,axes[0],yaw),axes[2],pitch);
 const map=q=>[W/2+s*q[0]*13/(13-q[2]),H*.47-s*q[1]*13/(13-q[2])];
 const sum=(a,b,k=1)=>a.map((x,i)=>x+k*b[i]);
 c.clearRect(0,0,W,H);
 function poly(pts,r){
  c.beginPath();
  for(let i=0;i<4;i++){
   let a=pts[i],b=pts[(i+1)%4],d=pts[(i+3)%4],mix=t=>a.map((v,j)=>v*(1-r)+t[j]*r)
   c[i?'lineTo':'moveTo'](...mix(d));c.quadraticCurveTo(...a,...mix(b))
  }c.closePath()
 }
 function tint(hex,t){
  return 'rgb('+[1,3,5].map(i=>{let x=parseInt(hex.slice(i,i+2),16);return Math.round(t>0?x+(255-x)*t:x*(1+t))}).join(',')+')'
 }
 let blocks=[];
 for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
  let p=[x,y,z],spin=axis&&dot(p,axis)==(anim.layer??1),transform=v=>camera(spin?rot(v,axis,angle):v),center=transform(p),sides=[];
  for(let [f,n] of axes.entries()){
   let N=transform(n),mid=sum(center,N,.5);
   if(dot(N,mid)>=13*N[2])continue;
   let u=transform(Math.abs(n[0])?axes[1]:axes[2]),v=cross(u,N);
   let quad=(k,h)=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>map(sum(sum(sum(mid,u,k*a),v,k*b),N,h)));
   let index=dot(p,n)==1?geo.findIndex(g=>g.n==n&&g.p.join()==p.join()):-1;
   sides.push({N,quad,index,z:mid[2]})
  }
  blocks.push({z:center[2],sides,center})
 }
 for(let block of blocks.sort((a,b)=>a.z-b.z)){
  for(let {N,quad,index} of block.sides.sort((a,b)=>a.z-b.z)){
   let pts=quad(.498,0);
   poly(pts,.115);c.fillStyle='#18202c';c.fill();c.lineWidth=W*.002;c.strokeStyle='#111722';c.stroke();
   if(index<0)continue;
   if(hits)hits.push({index,pts,center:map(sum(block.center,N,.5))});
   const col=colors[state[index]]||colors[6],t=N[1]*.126-N[0]*.091-.028;
   let q=quad(mini?.435:.439,.011),yy=q.map(p=>p[1]),low=Math.min(...yy),high=Math.max(...yy);
   const grad=c.createLinearGradient(0,low,0,high+.01);
   grad.addColorStop(0,tint(col,t+.10));grad.addColorStop(.58,tint(col,t));grad.addColorStop(1,tint(col,t-.038));
   poly(q,.144);c.fillStyle=grad;c.fill();
   let bevel=c.createLinearGradient(0,low,0,high+.01);bevel.addColorStop(0,'#ffffff80');bevel.addColorStop(.45,'#ffffff10');bevel.addColorStop(1,'#00000030');c.strokeStyle=bevel;c.lineWidth=W*.0037;c.stroke()
  }
 }
}
function draggable(canvas,state,initial=[-.60,.48]){
 let view=initial.slice(),last,anim=null;
 function draw(a=anim){anim=a;cube(canvas,state(),view,a)}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=[e.clientX,e.clientY]};
 canvas.onpointermove=e=>{if(last&&canvas.hasPointerCapture(e.pointerId)){view[0]+=(e.clientX-last[0])*.011;view[1]=Math.max(-1.56,Math.min(1.56,view[1]+(e.clientY-last[1])*.011));last=[e.clientX,e.clientY];draw()}}
 canvas.onlostpointercapture=()=>last=null;
 canvas.ondblclick=()=>{view=initial.slice();draw()};
 draw();return {draw,reset(){view=initial.slice();draw()},focus(m){view=({U:[-.35,1.14],D:[-.35,-1.14],F:[-.23,.24],R:[-1.28,.25],L:[1.28,.25],B:[-2.92,.25]})[m[0]];draw()}}
}
