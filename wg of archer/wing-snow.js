function swnPath(x,pts){
x.beginPath();x.moveTo(pts[0],pts[1]);
for(let i=2;i<pts.length;i+=4)x.quadraticCurveTo(pts[i],pts[i+1],pts[i+2],pts[i+3]);
x.closePath();
}
function swnLn(x,a,b,c,d){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}
function swnPl(x,a,f){
x.beginPath();x.moveTo(a[0],a[1]);
for(let i=2;i<a.length;i+=2)x.lineTo(a[i],a[i+1]);
x.closePath();x.fillStyle=f;x.fill();
}
const swnBl=GX.make(192,56,x=>{
const out=[3,28,20,13,58,10,62,14,66,17,86,6,100,9,101,15,108,14,128,10,138,13,139,18,146,17,168,18,190,34,156,48,108,51,46,48,3,37];
const gr=x.createLinearGradient(3,0,190,0);
gr.addColorStop(0,'rgba(88,128,224,.62)');gr.addColorStop(.42,'rgba(142,206,255,.34)');gr.addColorStop(.78,'rgba(205,240,255,.5)');gr.addColorStop(1,'rgba(255,255,255,.9)');
swnPath(x,out);x.fillStyle=gr;x.fill();
swnPl(x,[16,31,66,15,104,34],'rgba(255,255,255,.2)');
swnPl(x,[62,34,132,13,166,33],'rgba(96,150,255,.22)');
swnPl(x,[96,35,188,34,130,48],'rgba(255,255,255,.24)');
swnPl(x,[30,38,92,36,78,47],'rgba(190,170,255,.24)');
x.lineCap='round';
x.strokeStyle='rgba(235,250,255,.55)';x.lineWidth=1;
for(let i=0;i<9;i++){
const bx=18+i*17,by=35,ex=bx+15,ey=19+M.abs(i-4)*1.1;
swnLn(x,bx,by,ex,ey);
swnLn(x,bx+6,by-6.4,bx+13,by-7);
swnLn(x,bx+10,by-10.6,bx+10,by-16);
swnLn(x,bx+4,by+1,bx+12,by+9);
}
x.strokeStyle='rgba(255,255,255,.36)';x.lineWidth=5;
x.beginPath();x.moveTo(8,38);x.quadraticCurveTo(100,51,184,36);x.stroke();
x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=1.8;
x.beginPath();x.moveTo(6,33);x.quadraticCurveTo(100,37,184,34);x.stroke();
x.beginPath();x.moveTo(14,44);x.quadraticCurveTo(90,52,168,42);x.stroke();
swnPath(x,out);x.strokeStyle='rgba(218,243,255,.92)';x.lineWidth=1.5;x.stroke();
},2);
const swnCv=GX.make(96,48,x=>{
const out=[3,22,26,2,62,9,82,13,93,30,72,44,40,42,14,40,3,28];
const gr=x.createLinearGradient(0,6,70,46);
gr.addColorStop(0,'rgba(120,165,240,.66)');gr.addColorStop(.55,'rgba(185,228,255,.46)');gr.addColorStop(1,'rgba(255,255,255,.82)');
swnPath(x,out);x.fillStyle=gr;x.fill();
swnPl(x,[10,24,50,10,66,28],'rgba(255,255,255,.28)');
swnPl(x,[34,28,88,27,58,41],'rgba(130,170,255,.26)');
x.lineCap='round';x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1;
for(let i=0;i<5;i++){swnLn(x,14+i*14,27,23+i*14,17);swnLn(x,14+i*14,27,21+i*14,35)}
x.lineWidth=1.8;swnLn(x,6,26,88,28);
swnPath(x,out);x.strokeStyle='rgba(232,248,255,.95)';x.lineWidth=1.8;x.stroke();
},2);
function swnFlake(x,c,r){
x.lineCap='round';
for(let pass=0;pass<2;pass++){
x.strokeStyle=pass?'rgba(255,255,255,.98)':'rgba(150,205,255,.42)';x.lineWidth=(pass?.085:.22)*r;
for(let k=0;k<6;k++){
const a=k*PI/3,cx=M.cos(a),cy=M.sin(a);
swnLn(x,c,c,c+cx*r,c+cy*r);
for(const [d,l] of [[.45,.34],[.72,.22]])for(const s of [-1,1]){
const bx=c+cx*r*d,by=c+cy*r*d,b=a+s*PI/4;
swnLn(x,bx,by,bx+M.cos(b)*r*l,by+M.sin(b)*r*l);
}
}
}
x.fillStyle='#fff';x.beginPath();x.arc(c,c,r*.14,0,TAU);x.fill();
}
const swnFk=GX.make(64,64,x=>swnFlake(x,32,29),2);
GL.n=GX.make(32,32,x=>swnFlake(x,16,14),2);
function swnBall(c1,c2,c3){
return GX.make(40,48,x=>{
x.fillStyle='#d9b45a';x.fillRect(15,5,10,8);
x.fillStyle='#fff0b8';x.fillRect(17,5,3,8);
x.strokeStyle='#e9cc7a';x.lineWidth=1.6;x.beginPath();x.arc(20,4,3,0,TAU);x.stroke();
const gr=x.createRadialGradient(14,23,1,20,29,17);
gr.addColorStop(0,c1);gr.addColorStop(.45,c2);gr.addColorStop(1,c3);
x.fillStyle=gr;x.beginPath();x.arc(20,29,17,0,TAU);x.fill();
x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=1.6;x.lineJoin='round';
x.beginPath();x.moveTo(5,30);
for(let i=1;i<=8;i++)x.lineTo(5+i*3.75,30+(i&1?-4:1));
x.stroke();
x.lineWidth=2.4;x.lineCap='round';x.beginPath();x.arc(20,29,13,PI*1.05,PI*1.4);x.stroke();
x.lineWidth=1.2;x.beginPath();x.arc(20,29,15,.15*PI,.45*PI);x.stroke();
},2);
}
const swnRed=swnBall('rgba(255,225,230,.98)','rgba(226,52,82,.84)','rgba(130,14,44,.92)');
const swnGrn=swnBall('rgba(225,255,240,.98)','rgba(40,170,124,.82)','rgba(8,84,66,.92)');
const swnHol=GX.make(64,48,x=>{
for(const [a,len] of [[PI*1.08,29],[PI*1.62,23],[PI*.72,21]]){
x.save();x.translate(34,26);x.rotate(a);
const gr=x.createLinearGradient(0,-8,len,8);
gr.addColorStop(0,'#0f4a38');gr.addColorStop(.6,'#2a9468');gr.addColorStop(1,'#bff0da');
swnPath(x,[0,0,len*.16,-4,len*.22,-10,len*.34,-5,len*.5,-11,len*.62,-5,len*.78,-8,len*.82,-3,len,0,len*.82,3,len*.78,8,len*.62,5,len*.5,11,len*.34,5,len*.22,10,len*.16,4,0,0]);
x.fillStyle=gr;x.fill();x.strokeStyle='rgba(220,255,240,.8)';x.lineWidth=.9;x.stroke();
swnLn(x,2,0,len-4,0);
x.restore();
}
for(const [bx,by] of [[31,23],[40,26],[33,32]]){
x.fillStyle='#c81f3c';x.beginPath();x.arc(bx,by,5.6,0,TAU);x.fill();
x.fillStyle='#ff6a7c';x.beginPath();x.arc(bx-1,by-1,3.2,0,TAU);x.fill();
x.fillStyle='#fff';x.beginPath();x.arc(bx-2,by-2,1.3,0,TAU);x.fill();
}
},2);
const SWJ=new Float32Array(8);
function swnBlade(s,x,y,a,len,wid,al,gp){
g.save();g.translate(x,y);g.rotate(a+PI);
g.globalAlpha=al;g.drawImage(s,-len*.04,-wid*.6,len,wid);
if(gp>=0){
const u=((T*.55-gp)%1.9+1.9)%1.9;
if(u<1){g.globalCompositeOperation='lighter';g.globalAlpha=al*M.sin(u*PI)*.7;g.drawImage(GL.w,u*len-8,-wid*.45,16,wid*.75)}
}
g.restore();
}
function swnPt(i,u){
const x0=SWJ[i*2],y0=SWJ[i*2+1];
SWJ.o=x0+(SWJ[i*2+2]-x0)*u;SWJ.p=y0+(SWJ[i*2+3]-y0)*u;
}
function swnBall2(s,x,y,len,th,sz){
g.save();g.translate(x,y);g.rotate(th);
g.strokeStyle='rgba(245,218,140,.9)';g.lineWidth=.6;swnLn(g,0,0,0,len);
g.drawImage(s,-sz*.5,len-1,sz,sz*1.2);
g.restore();
}
function swnWing(far,q,fp,wf){
const hi=ST.pt>1,lo=LZ||!ST.pt,al=far?.56:.96;
const s=M.min(1,q*.92+.12),amp=.09+.34*q;
const flap=M.sin(fp)*amp+wf*.2,l1=M.sin(fp-.7)*amp,l2=M.sin(fp-1.5)*amp;
const a1=.34+flap*.62-(1-s)*.2,a2=1.14+l1*.8+(1-s)*.12,a3=.6+l2*.95-(1-s)*1.05;
SWJ[0]=0;SWJ[1]=0;
SWJ[2]=-M.cos(a1)*15;SWJ[3]=-M.sin(a1)*15;
SWJ[4]=SWJ[2]-M.cos(a2)*17;SWJ[5]=SWJ[3]-M.sin(a2)*17;
SWJ[6]=SWJ[4]-M.cos(a3)*15;SWJ[7]=SWJ[5]-M.sin(a3)*15;
const n=lo?6:9;
for(let i=n-1;i>=0;i--){
const u=i/(n-1);
swnPt(2,1-u*.92);
const a=lr(-.72-u*.55,a3+.34-u*1.82,s)+M.sin(fp-1.3-u*1.7)*(.04+.12*q)*(u+.4);
const len=(47-17*u+(i&1?-3:0))*(.82+.18*s)+wf*4,x=SWJ.o,y=SWJ.p;
swnBlade(swnBl,x,y,a,len,len*.3,al,hi&&!far?i*.09:-1);
if(hi&&!far&&!(i&1)){
const tw=.5+.5*M.sin(T*4.2+i*1.9),r=1.6+tw*2.6+wf*2;
g.save();g.translate(x-M.cos(a)*len*.94,y-M.sin(a)*len*.94);g.rotate(T*.8+i);
g.globalCompositeOperation='lighter';g.globalAlpha=.25+tw*.7;g.drawImage(swnFk,-r,-r,r*2,r*2);g.restore();
}
}
const m=lo?3:5;
for(let k=m-1;k>=0;k--){
swnPt(1,1-(k+.2)/m);
const a=lr(-.95,-.62-k*.17,s)+M.sin(fp-1.1-k*.4)*(.03+.09*q);
const len=31-k*(lo?3:1.8);
swnBlade(swnBl,SWJ.o,SWJ.p,a,len,len*.34,al*.94,hi&&!far?.8+k*.08:-1);
}
for(let k=2;k>=0;k--){
swnPt(0,.95-k*.34);
swnBlade(swnBl,SWJ.o,SWJ.p,-1.06-k*.12+l1*.2,21-k*2.4,8.4-k*.6,al*.9,-1);
}
const c=lo?5:10;
for(let k=c-1;k>=0;k--){
const t=k/c*2.75,sg=M.min(2,t|0);
swnPt(sg,t-sg);
const a=lr(-.9,sg==2?a3-.75:-.72,s)+M.sin(fp-.9-k*.3)*.05;
swnBlade(swnCv,SWJ.o,SWJ.p+1.4,a,18-k*.6,9.4-k*.3,al,-1);
}
g.globalAlpha=al;g.lineCap='round';g.lineJoin='round';
g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(SWJ[2]*1.1,SWJ[3]+3,SWJ[2],SWJ[3]);g.quadraticCurveTo(SWJ[4]+5,SWJ[5]+5,SWJ[4],SWJ[5]);g.quadraticCurveTo((SWJ[4]+SWJ[6])*.5,(SWJ[5]+SWJ[7])*.5-4,SWJ[6],SWJ[7]);
g.strokeStyle='rgba(92,138,230,.7)';g.lineWidth=4.4;g.stroke();
g.strokeStyle='rgba(198,234,255,.95)';g.lineWidth=2.2;g.stroke();
g.strokeStyle='#fff';g.lineWidth=.7;g.stroke();
for(const [j,h,o] of [[2,9,.5],[1,5,.25],[3,6,-.2]]){
const x=SWJ[j*2],y=SWJ[j*2+1],d=a3+o;
const ex=x-M.cos(d)*h,ey=y-M.sin(d)*h,nx=M.sin(d)*1.9,ny=-M.cos(d)*1.9;
poly([x+nx,y+ny,ex,ey,x-nx,y-ny],'rgba(214,242,255,.8)','rgba(255,255,255,.95)',.6);
}
if(!lo){
g.fillStyle='#f6fbff';g.beginPath();
for(let k=0;k<11;k++){
const t=.5+k*.23,sg=M.min(2,t|0),u=t-sg;
swnPt(sg,u);
const r=1.2+((k*7)%5)*.32,x=SWJ.o,y=SWJ.p-1.6-M.sin(u*PI)*1.6;
g.moveTo(x+r,y);g.arc(x,y,r,0,TAU);
}
g.fill();
for(let k=0;k<4;k++){
swnPt(k<2?1:2,k&1?.68:.24);
const x=SWJ.o,y=SWJ.p+2,h=4.5+(k%3)*2.2;
poly([x-1.1,y,x+1.1,y,x+M.sin(T*1.7+k)*.3,y+h],'rgba(205,238,255,.78)');
}
}
g.globalAlpha=1;
if(!far){
const sw=p.vx*p.f/520-flap*.3;
if(!lo){
swnBall2(swnRed,SWJ[2],SWJ[3]+1,11,sw+M.sin(T*2.3)*.14,8);
swnBall2(swnGrn,SWJ[4]+1,SWJ[5]+2,18,sw*1.2+M.sin(T*1.8+1.6)*.17,6.6);
}
g.drawImage(swnHol,SWJ[2]-9,SWJ[3]-8,18,13.5);
if(ST.pt){
g.save();g.translate(SWJ[4],SWJ[5]);g.rotate(T*.9);
const r=4.6+M.sin(T*3)*.6+wf*3;
g.drawImage(swnFk,-r,-r,r*2,r*2);g.restore();
gl('s',SWJ[4],SWJ[5],13+wf*9,.55,1);
}
}
}
function swnRing(cx,gy,front,al){
if(al<=.02)return;
if(!front){
g.save();g.translate(cx,gy);g.scale(1,.23);g.globalCompositeOperation='lighter';
g.strokeStyle='rgba(180,228,255,'+al*.55+')';g.lineWidth=2.2;
g.beginPath();g.arc(0,0,40,0,TAU);g.stroke();
g.lineWidth=.9;g.beginPath();g.arc(0,0,33,0,TAU);g.stroke();
g.rotate(T*.55);g.globalAlpha=al*.55;g.drawImage(swnFk,-38,-38,76,76);
g.restore();
}
const c=ST.pt>1?9:5;
for(let k=0;k<c;k++){
const a=T*.55+k*TAU/c,z=M.sin(a);
if((z>0)!=!!front)continue;
const x=cx+M.cos(a)*38,y=gy+z*8.6,h=4+((k*5)%4)*1.6+M.sin(T*3+k)*1.2;
g.globalAlpha=al;
poly([x-1.9,y,x-.4,y-h,x+.3,y-h-1.5,x+2,y],'rgba(188,230,255,.72)','rgba(255,255,255,.9)',.5);
g.globalAlpha=1;
}
}
function swnDot(x,y,r,al,rot){
if(al<=.03)return;
g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=M.min(1,al);
g.drawImage(swnFk,-r,-r,r*2,r*2);g.restore();
}
function swnSky(cx,gy,dir,front){
const hi=ST.pt>1,c=hi?18:8;
for(let k=front?1:0;k<c;k+=2){
const rx=(((k*47.3+M.sin(T*1.3+k)*7-p.x)%150)+150)%150-75;
const h=(k*31.7+T*(13+(k%4)*6))%112,e=M.min(1,h/18,(112-h)/22,(75-M.abs(rx))/18);
swnDot(cx+rx*dir,gy-108+h,1.1+(k%5)*.55,e*(front?.8:.55),T*(k&2?1:-1)+k);
}
const o=hi?10:6;
for(let k=0;k<o;k++){
const a=T*1.7+k*TAU/o,z=M.sin(a);
if((z>0)!=!!front)continue;
const h=(T*13+k*11.7)%66,R=23+M.sin(k*2.3+T)*6-h*.08,e=M.min(1,h/10,(66-h)/14);
const x=cx+M.cos(a)*R*dir,y=gy-3-h+z*5.5;
swnDot(x,y,1.3+(z+1)*.8,e*(.5+z*.3),T*2+k);
if(hi){
const a2=a-.3;
g.globalCompositeOperation='lighter';g.strokeStyle='rgba(175,225,255,'+e*.45+')';g.lineWidth=.8;
swnLn(g,x,y,cx+M.cos(a2)*R*dir,gy-1.6-h+M.sin(a2)*5.5);
g.globalCompositeOperation='source-over';
}
}
}
function swnAurora(){
g.globalCompositeOperation='lighter';
const c=ST.pt>1?3:1;
for(let k=0;k<c;k++){
g.fillStyle=['rgba(96,255,206,.2)','rgba(130,160,255,.22)','rgba(214,150,255,.17)'][k];
g.beginPath();
for(let j=0;j<=20;j++){
const i=j<=10?j:20-j,u=i/10;
const x=-6-u*(64+k*7),y=-18+k*13+M.sin(T*2.2-u*4.6+k*1.9)*9*u+u*u*11-(j<=10?1:-1)*M.sin(u*PI)*(5.5-k);
if(j)g.lineTo(x,y);else g.moveTo(x,y);
}
g.closePath();g.fill();
}
g.globalCompositeOperation='source-over';
}
function swnEv(){
const q=p.wa,wf=p.wf||0,fp=p.wp;
g.save();g.translate(-4,-17);
if(ST.pt){
gl('s',-24,-24,50+M.sin(T*2.3)*4+wf*24,.2+wf*.2,1);
swnAurora();
swnRing(4,44,0,1-p.air);
swnSky(4,44,1,0);
}
g.save();g.translate(5,-3);g.rotate(.3);g.scale(.82,.82);
swnWing(1,q,fp-.35,wf);
g.restore();
swnWing(0,q,fp,wf);
g.restore();
}
function swnFront(){
if(!ST.pt)return;
g.save();
swnRing(p.x,p.y,1,1-p.air);
swnSky(p.x,p.y,p.f,1);
g.restore();
}
function swnFx(dt){
const q=p.wa;
if(M.random()<dt*(9+q*16))sp(1,p.x-p.f*rnd(12,60),p.y-rnd(26,98),-p.f*rnd(4,30)+p.vx*.3,rnd(4,28),rnd(.8,1.6),rnd(2.4,5),'n',7,.6);
if(M.random()<dt*(4+q*8))sp(1,p.x-p.f*rnd(8,56),p.y-rnd(34,92),rnd(-10,10),rnd(-18,-3),rnd(.4,.8),rnd(4,7),'s');
if(M.random()<dt*(3+q*6)&&P.length<200){const l=rnd(.8,1.4);P.push({t:10,x:p.x-p.f*rnd(14,52),y:p.y-rnd(30,90),vx:-p.f*rnd(4,22),vy:rnd(-6,18),l,m:l,r:rnd(2,3.8),c:'215,240,255',gv:14,dg:.8,an:rnd(0,TAU),sp:rnd(-5,5)})}
if(p.air<.3&&M.abs(p.vx)>60&&M.random()<dt*20)sp(1,p.x+rnd(-7,7),p.y-rnd(0,3),-p.f*rnd(8,30),rnd(-34,-10),rnd(.35,.7),rnd(3,5.5),'n',34,1);
}
const swnDp=drawP;
drawP=function(part){swnDp(part);if(part==1&&wgT()==3)swnFront()};
