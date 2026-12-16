const fwnBl=GX.make(192,64,x=>{
const out=[3,36,10,21,30,22,54,22,68,3,56,22,80,22,106,21,126,2,110,21,132,20,156,19,187,5,160,24,170,26,184,30,190,22,186,46,146,42,160,54,181,60,140,64,108,49,86,63,58,55,62,50,40,49,16,47,3,36];
const gr=x.createLinearGradient(3,0,190,0);
gr.addColorStop(0,'rgba(150,4,30,.82)');gr.addColorStop(.3,'rgba(232,36,12,.72)');gr.addColorStop(.6,'rgba(255,112,6,.6)');gr.addColorStop(.84,'rgba(255,184,36,.42)');gr.addColorStop(1,'rgba(255,224,110,0)');
x.lineJoin='round';x.lineCap='round';
swnPath(x,out);x.strokeStyle='rgba(255,70,10,.1)';x.lineWidth=9;x.stroke();x.strokeStyle='rgba(255,110,16,.16)';x.lineWidth=4;x.stroke();
x.fillStyle=gr;x.fill();
const g2=x.createLinearGradient(10,0,182,0);
g2.addColorStop(0,'rgba(255,90,16,.15)');g2.addColorStop(.45,'rgba(255,180,34,.85)');g2.addColorStop(.75,'rgba(255,236,140,.55)');g2.addColorStop(1,'rgba(255,240,180,0)');
swnPath(x,[8,36,30,26,62,29,88,30,104,13,100,30,124,30,148,27,174,14,154,32,180,36,152,38,142,40,158,54,126,46,96,42,66,48,40,42,8,36]);x.fillStyle=g2;x.fill();
for(const [a,b,c,d,w,al] of [[20,36,88,26,150,.9],[34,40,100,48,168,.55],[46,33,66,22,66,.5],[86,30,110,20,122,.55],[124,30,150,22,182,.6]]){
const lg=x.createLinearGradient(a,0,w,0);
lg.addColorStop(0,'rgba(255,255,225,'+al+')');lg.addColorStop(1,'rgba(255,200,60,0)');
x.strokeStyle=lg;x.lineWidth=2.6;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(c,d,w,d<36?b-22:b+14);x.stroke();
}
},2);
const fwnCo=GX.make(128,32,x=>{
const gr=x.createLinearGradient(0,0,126,0);
gr.addColorStop(0,'rgba(255,255,230,.95)');gr.addColorStop(.35,'rgba(255,216,80,.78)');gr.addColorStop(.75,'rgba(255,120,16,.42)');gr.addColorStop(1,'rgba(255,60,10,0)');
swnPath(x,[2,16,24,5,52,10,70,9,82,3,86,12,104,13,126,15,96,20,70,26,44,23,20,28,2,16]);x.fillStyle=gr;x.fill();
x.strokeStyle='rgba(255,255,240,.8)';x.lineWidth=2;x.lineCap='round';swnLn(x,6,16,70,15);
},2);
const fwnEm=GX.make(24,40,x=>{
const gr=x.createRadialGradient(12,28,1,12,24,16);
gr.addColorStop(0,'rgba(255,255,225,1)');gr.addColorStop(.35,'rgba(255,192,44,.95)');gr.addColorStop(.75,'rgba(240,66,12,.6)');gr.addColorStop(1,'rgba(150,0,30,0)');
swnPath(x,[12,1,14,12,19,18,24,28,18,35,12,40,6,35,0,28,6,20,11,13,12,1]);x.fillStyle=gr;x.fill();
},2);
function fwnFeather(x,y,a,len,wid,al,i,hot){
const f=M.sin(T*11+i*2.3),f2=M.sin(T*7.3+i*1.7);
g.save();g.translate(x,y);g.rotate(a+PI+f2*.03);
g.globalAlpha=al;g.drawImage(fwnBl,-len*.04,-wid*.6,len*(1+f*.05),wid*(1+f2*.1));
if(hot){
g.globalCompositeOperation='lighter';
g.globalAlpha=al*(.26+f*.1);g.drawImage(fwnBl,len*.06,-wid*(.82+f*.12),len*(1.08+f2*.08),wid*1.2);
g.globalAlpha=al*(.62+f2*.2);g.drawImage(fwnCo,0,-wid*.3,len*(.66+f*.06),wid*.46);
}
g.restore();
}
function fwnWing(far,q,fp,wf){
const lo=LZ||ST.pt<2,hot=!lo&&!far,al=far?.55:.95;
const s=M.min(1,q*.92+.12),amp=.09+.34*q;
const flap=M.sin(fp)*amp+wf*.2,l1=M.sin(fp-.7)*amp,l2=M.sin(fp-1.5)*amp;
const a1=.4+flap*.62-(1-s)*.2,a2=1.18+l1*.8+(1-s)*.12,a3=.62+l2*.95-(1-s)*1.05;
SWJ[0]=0;SWJ[1]=0;
SWJ[2]=-M.cos(a1)*15;SWJ[3]=-M.sin(a1)*15;
SWJ[4]=SWJ[2]-M.cos(a2)*17;SWJ[5]=SWJ[3]-M.sin(a2)*17;
SWJ[6]=SWJ[4]-M.cos(a3)*15;SWJ[7]=SWJ[5]-M.sin(a3)*15;
const n=lo?6:9;
for(let i=n-1;i>=0;i--){
const u=i/(n-1);
swnPt(2,1-u*.92);
const a=lr(-.72-u*.55,a3+.34-u*1.82,s)+M.sin(fp-1.3-u*1.7)*(.04+.12*q)*(u+.4);
const len=(50-18*u+(i&1?-4:0))*(.82+.18*s)+wf*5;
fwnFeather(SWJ.o,SWJ.p,a,len,len*.34,al,i,hot);
}
const m=lo?3:5;
for(let k=m-1;k>=0;k--){
swnPt(1,1-(k+.2)/m);
const a=lr(-.95,-.62-k*.17,s)+M.sin(fp-1.1-k*.4)*(.03+.09*q);
const len=32-k*(lo?3:1.8);
fwnFeather(SWJ.o,SWJ.p,a,len,len*.38,al*.95,k+11,hot&&!(k&1));
}
g.lineCap='round';g.lineJoin='round';
for(const [c,w,dy] of [['rgba(96,4,22,.34)',5,1.6],['rgba(255,96,10,.6)',3,0],['rgba(255,232,150,.7)',.9,-.6]]){
g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w;
g.beginPath();g.moveTo(SWJ[0],SWJ[1]+dy);g.quadraticCurveTo(SWJ[2],SWJ[3]+dy,SWJ[4],SWJ[5]+dy);g.lineTo(SWJ[6],SWJ[7]+dy);g.stroke();
}
if(hot){
g.globalCompositeOperation='lighter';
for(let i=1;i<4;i++){
const h=17+M.sin(T*12+i*2)*5,h2=h*.7;
g.globalAlpha=.7;g.drawImage(fwnEm,SWJ[i*2]-h*.3+M.sin(T*9+i)*1.5,SWJ[i*2+1]-h*.85,h*.6,h);
g.drawImage(fwnEm,(SWJ[i*2]+SWJ[i*2-2])/2-h2*.3,(SWJ[i*2+1]+SWJ[i*2-1])/2-h2*.85,h2*.6,h2);
}
g.globalCompositeOperation='source-over';
}
g.globalAlpha=1;
}
function fwnRing(cx,cy,front,al){
const n=LZ||ST.pt<2?4:8;
g.save();g.globalCompositeOperation='lighter';
for(let k=0;k<n;k++){
const a=T*1.5+k*TAU/n,s=M.sin(a);
if((s>0?1:0)!=front)continue;
const h=8+s*3.5+M.sin(T*9+k)*1.5,x=cx+M.cos(a)*34,y=cy-22+s*9-(k%3)*9+M.sin(T*2+k*2)*4;
g.globalAlpha=al*(.55+s*.35);g.drawImage(fwnEm,x-h*.3,y-h*.6,h*.6,h);
}
g.restore();
}
function fwnEv(){
const q=p.wa,wf=p.wf||0,fp=p.wp;
g.save();g.translate(-4,-17);
if(ST.pt){
gl('f',-24,-24,62+M.sin(T*3.1)*5+wf*26,.3+wf*.2,1);
gl('p',-8,-14,34+M.sin(T*5.3)*3,.16,1);
for(let k=0;k<(LZ||ST.pt<2?2:3);k++){
const a=-.55-k*.26+M.sin(T*3.2+k*1.4)*.14-(1-p.air)*.05,len=52-k*7+M.sin(T*4+k)*3;
fwnFeather(1,9+k,a,len,len*.26,.72,k+21,!LZ&&ST.pt>1&&k==0);
}
fwnRing(4,44,0,1);
}
g.save();g.translate(5,-3);g.rotate(.3);g.scale(.82,.82);
fwnWing(1,q,fp-.35,wf);
g.restore();
fwnWing(0,q,fp,wf);
g.restore();
}
function fwnFront(){
if(!ST.pt)return;
g.save();g.translate(p.x,GY);g.scale(1,.2);
gl('f',0,0,58+M.sin(T*8)*4,.34*(1-p.air*.7),1);
g.restore();
fwnRing(p.x,p.y,1,1);
}
function fwnFx(dt){
const q=p.wa,lo=LZ||ST.pt<2,cap=lo?150:240;
if(M.random()<dt*(10+q*18)&&P.length<cap)sp(5,p.x-p.f*rnd(-8,54),p.y-rnd(6,90),-p.f*rnd(0,22)+rnd(-10,10),rnd(-60,-18),rnd(.6,1.3),rnd(1.2,2.4),M.random()<.5?'255,196,64':'255,106,24',-24,.5);
if(M.random()<dt*(8+q*14)&&P.length<cap)sp(1,p.x-p.f*rnd(12,58),p.y-rnd(30,94),-p.f*rnd(4,26)+p.vx*.3,rnd(-34,-6),rnd(.3,.65),rnd(5,10),'f',-30,.8);
if(M.random()<dt*(2+q*5)&&P.length<cap){const l=rnd(1,1.8);P.push({t:8,x:p.x-p.f*rnd(12,52),y:p.y-rnd(34,86),vx:-p.f*rnd(6,28)+p.vx*.3,vy:rnd(-18,8),l,m:l,r:rnd(3,5.5),c:M.random()<.5?'255,150,36':'236,58,20',gv:rnd(12,26),dg:.8,an:rnd(0,TAU),sp:rnd(-4,4)})}
if(!lo&&M.random()<dt*4&&P.length<cap)sp(0,p.x-p.f*rnd(20,50),p.y-rnd(60,96),-p.f*rnd(4,14),rnd(-30,-14),rnd(.8,1.3),rnd(3,5),'90,48,56',-8,.3);
if(p.air<.3&&M.abs(p.vx)>60&&M.random()<dt*18&&P.length<cap)sp(1,p.x+rnd(-7,7),p.y-rnd(0,3),-p.f*rnd(8,30),rnd(-38,-10),rnd(.3,.6),rnd(4,7),'f',-20,1);
}
const fwnDp=drawP;
drawP=function(part){fwnDp(part);if(part==1&&wgT()==4)fwnFront()};
