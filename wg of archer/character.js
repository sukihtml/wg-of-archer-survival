function evFx(dt){
if(p.wf){p.wf*=M.exp(-dt*4);if(p.wf<.01)p.wf=0}
if(!ST.pt)return;
if(ST.pt<2)dt*=.4;
if(wgT()==1){
const q=p.wa;
if(M.random()<dt*(4+q*8)&&P.length<240){const l=rnd(1.4,2.4);P.push({t:8,x:p.x-p.f*rnd(8,40),y:p.y-rnd(40,92),vx:-p.f*rnd(6,36)+p.vx*.4,vy:rnd(-26,6),l,m:l,r:rnd(4.5,7.5),c:'255,238,180',gv:rnd(12,26),dg:.7,an:rnd(0,TAU),sp:rnd(-4,4)})}
if(M.random()<dt*(12+q*16))sp(1,p.x-p.f*rnd(6,50),p.y-rnd(30,100),rnd(-10,10),rnd(-20,-4),rnd(.5,.9),rnd(6,11),'p');
}
if(wgT()==3)swnFx(dt);
if(wgT()==4)fwnFx(dt);
if(wgT()==2){
const q=p.wa;
if(M.random()<dt*(8+q*12)&&P.length<240){const l=rnd(.9,1.6);P.push({t:10,x:p.x-p.f*rnd(6,34),y:p.y-rnd(36,88),vx:-p.f*rnd(4,24)+p.vx*.3,vy:rnd(-22,2),l,m:l,r:rnd(2.6,4.4),c:'190,225,255',gv:6,dg:.8,an:rnd(0,TAU),sp:rnd(-5,5)})}
if(M.random()<dt*(24+q*20))sp(1,p.x-p.f*rnd(6,56),p.y-rnd(30,100),rnd(-8,8),rnd(-18,-3),rnd(.5,.9),rnd(5,9),'s');
}
if(p.vt==6){ncEvFx(dt);return}
if(p.vt==5){
if(M.random()<dt*16&&P.length<240){const l=rnd(.8,1.5),a=rnd(0,TAU);P.push({t:10,x:p.x+M.cos(a)*rnd(10,22),y:p.y-rnd(8,70),vx:rnd(-6,6),vy:rnd(-26,-8),l,m:l,r:rnd(1.6,3),c:'205,232,255',gv:0,dg:.6,an:rnd(0,TAU),sp:rnd(-5,5)})}
if(M.random()<dt*12)sp(1,p.x+rnd(-14,14),p.y-rnd(4,80),rnd(-6,6),rnd(-20,-6),rnd(.5,.9),rnd(4,8),'s');
}
if(p.vt>0){
const e2=AE[p.vt],mv=M.min(1,M.abs(p.vx)/190);
if(M.random()<dt*(2+p.vt*2.2)&&P.length<200)sp(1,p.x-p.f*rnd(-6,14),p.y-rnd(44,70),rnd(-10,10)-p.f*8,rnd(-30,-12),rnd(.5,1),rnd(4,8),e2.k,-6,.6);
if(p.air<.3&&mv>.3&&M.random()<dt*(10+p.vt*5))sp(1,p.x+rnd(-6,6),p.y-rnd(0,3),-p.f*rnd(6,26),rnd(-34,-10),rnd(.3,.6),rnd(4,7),e2.k,30,1);
if((p.vt==1||p.vt==3||p.vt==5)&&M.random()<dt*(3+p.vt)&&P.length<220){const l=rnd(.6,1.1);P.push({t:10,x:p.x+rnd(-18,18),y:p.y-rnd(14,70),vx:rnd(-6,6),vy:rnd(-14,-2),l,m:l,r:rnd(2.4,4),c:e2.s,gv:0,dg:.5,an:rnd(0,TAU),sp:rnd(-6,6)})}
if(p.vt==2&&M.random()<dt*10&&P.length<200)sp(5,p.x+rnd(-10,10),p.y-rnd(10,60),rnd(-8,8),rnd(-50,-24),rnd(.5,.9),rnd(1,2),e2.s,-20,.3);
if(p.vt==4&&M.random()<dt*5&&P.length<200)sp(1,p.x+p.f*rnd(-4,16),p.y-rnd(66,80),rnd(-6,6),rnd(-16,-4),rnd(.6,1),rnd(3,5),'p');
}
if(p.dr&&p.ch>.25&&M.random()<dt*(10+p.ch*30)&&P.length<200)sp(1,p.x+p.f*rnd(14,28),p.y-rnd(26,42),rnd(-16,16)+p.f*rnd(0,20),rnd(-22,10),rnd(.2,.45),rnd(3,6),AE[p.vt].k);
if(!p.vt||M.random()>dt*(4+p.vt*4))return;
const e=AE[p.vt];
sp(5,p.x+rnd(-12,12),p.y-rnd(8,52),rnd(-8,8),rnd(-34,-14),rnd(.6,1.1),1.5,e.s,0,.4);
}
function evFl(hx,hh){
g.globalCompositeOperation='lighter';
for(let k=0;k<3;k++){
const w=M.sin(T*9+k*2)*1.6,h=7+k*2.2+M.sin(T*7+k)*1.8,x=hx-4-k*3.6;
g.fillStyle='rgba(255,'+(120+k*30)+',70,.55)';
g.beginPath();g.moveTo(x-2,hh-6+k*.4);g.quadraticCurveTo(x-2+w,hh-6-h*.6,x+w*1.4-1,hh-6-h);g.quadraticCurveTo(x+2+w*.4,hh-6-h*.4,x+2,hh-6+k*.4);g.closePath();g.fill();
}
g.globalCompositeOperation='source-over';
}
function evSh(){
for(let k=0;k<4;k++){
const a=T*2.2+k*TAU/4,x=M.cos(a)*17+2,y=-22+M.sin(a)*8-4*M.sin(T*3+k),z=M.sin(a)>0?1:.7;
gl('e',x,y,9*z,.6*z);
poly([x,y-4*z,x+1.8*z,y,x,y+4*z,x-1.8*z,y],'#e6dcff');
}
}
const WGC=M.cos(.62),WGS=M.sin(.62),WPC=M.cos(.2),WPS=M.sin(.2),WO=[0,0,0],WT=[0,0,0],WB=new Float32Array(14),WTP=new Float32Array(20),WU=[.1,.4,.72,1],WI=[0,1,2,3,2,1,0],WSG=[1,1,1,1,-1,-1,-1];
function wgPj(X,Y,Z){
const x=X*WGC-Z*WGS,z=X*WGS+Z*WGC,y=Y*WPC-z*WPS,d=z*WPC+Y*WPS,k=1/(1-d*.0045);
WO[0]=x*k;WO[1]=-y*k;WO[2]=d;
}
function wgF(rx,ry,rz,dx,dy,dz,tx,ty,tz,L,wd,fi,st,gw,rc){
for(let j=0;j<7;j++){
const u=WU[WI[j]],o=L*.1*u*u+WSG[j]*wd*M.sin(PI*M.min(1,u*.95+.08)),b=L*u;
wgPj(rx+dx*b+tx*o,ry+dy*b+ty*o-L*.08*u*u,rz+dz*b+tz*o);
WB[j*2]=WO[0];WB[j*2+1]=WO[1];
if(j==3){WT[0]=WO[0];WT[1]=WO[1];WT[2]=WO[2]}
}
g.beginPath();g.moveTo(WB[0],WB[1]);
for(let j=1;j<7;j++)g.lineTo(WB[j*2],WB[j*2+1]);
g.closePath();
if(fi){g.fillStyle=fi;g.fill()}
if(st){g.strokeStyle=st;g.lineWidth=.8;g.stroke()}
if(gw&&ST.pt>1){g.globalCompositeOperation='lighter';g.fillStyle=gw;g.fill();g.globalCompositeOperation='source-over'}
if(rc&&ST.pt>1){g.strokeStyle=rc;g.lineWidth=.7;g.beginPath();g.moveTo((WB[0]+WB[12])*.5,(WB[1]+WB[13])*.5);g.lineTo(WT[0],WT[1]);g.stroke()}
}
function wgLy(sg,fp,q,wf,nr,n,ls,md,gk){
const th0=1-q*.2+M.sin(fp)*(.12+.5*q)+wf*.25,span=.55+.75*q+wf*.12,Lm=(18+30*q)*(1+wf*.18)*ls,s0=.12+(md==1?span/(n*2+2):0);
for(let i=n-1;i>=0;i--){
const t=n>1?i/(n-1):0,thi=th0+.22*q*M.sin(fp-t*1.1-.4),sT=M.sin(thi),cT=M.cos(thi),s=s0+span*t*(md==1?.94:1),ss=M.sin(s),cs=M.cos(s);
const dx=-ss,dy=sT*cs,dz=sg*cT*cs,tx=-cs,ty=-sT*ss,tz=-sg*cT*ss;
const L=Lm*(1-.42*M.pow(t,1.3)),wd=L*.115+1.2;
const lit=M.abs(-sg*cT*.78+sT*.52),fc=M.abs(-sg*cT*.2+sT*WGC),br=.5+.3*lit+.35*fc;
const h=42+t*22+14*M.sin(T*2.6+t*5+nr*1.7),Lg=(nr?1:.84)*(48+30*M.min(1.1,br));
if(md==0){
wgF(0,0,sg*3.2,dx,dy,dz,tx,ty,tz,L,wd,'hsl('+h+',88%,'+Lg+'%)','rgba(255,244,200,'+(.45+.3*br)+')','hsla('+(h+22+wf*40)+',100%,62%,'+(.12+wf*.2)+')','rgba(255,255,236,.5)');
WTP[i*2]=WT[0];WTP[i*2+1]=WT[1];
}else if(md==1){
wgF(0,0,sg*3.2,dx,dy,dz,tx,ty,tz,L,wd*.9,'hsl('+(h+6)+',70%,'+(Lg+10)+'%)','rgba(255,248,215,.55)',null,null);
}else{
wgF(0,0,sg*3.2,dx,dy,dz,tx,ty,tz,L,wd,null,null,'hsla('+((T*170+t*80+gk*50)%360)+',100%,64%,'+(.15/gk)+')',null);
}
}
}
function wgWing(sg,fp,q,wf,nr){
const n=LZ?6:9;
g.save();g.translate(-4,-17);g.lineCap='round';g.lineJoin='round';
if(ST.pt>1)for(let k=2;k>=1;k--)wgLy(sg,fp-k*(.2+.2*q),q,wf,nr,n,1.02,2,k);
wgLy(sg,fp,q,wf,nr,n,1,0,1);
if(LZ<2)wgLy(sg,fp,q,wf,nr,LZ?5:7,.56,1,1);
wgPj(0,0,sg*3.2);
const rx=WO[0],ry=WO[1];
if(ST.pt>1){
g.globalCompositeOperation='lighter';
g.fillStyle='rgba(255,226,140,'+(.07+wf*.12)+')';
g.beginPath();g.moveTo(rx,ry);
for(let i=0;i<n;i++)g.lineTo(WTP[i*2],WTP[i*2+1]);
g.closePath();g.fill();
g.strokeStyle='rgba(255,236,170,'+(.1+wf*.15)+')';g.lineWidth=1.1;
g.beginPath();
for(let i=0;i<n;i+=2){g.moveTo(rx,ry);g.lineTo(rx+(WTP[i*2]-rx)*1.9,ry+(WTP[i*2+1]-ry)*1.9)}
g.stroke();
g.globalCompositeOperation='source-over';
}
const th=1-q*.2+M.sin(fp)*(.12+.5*q)+wf*.25,sT=M.sin(th),cT=M.cos(th),Lb=(18+30*q)*(1+wf*.18)*1.04;
let wx=0,wy=0,bx=0,by=0;
g.beginPath();
for(let k=0;k<=4;k++){
const u=k/4;
wgPj(-Lb*.1*M.sin(PI*u),sT*Lb*u-Lb*.05*u*u,sg*(3.2+cT*Lb*u));
if(k)g.lineTo(WO[0],WO[1]);else g.moveTo(WO[0],WO[1]);
if(k==2){wx=WO[0];wy=WO[1]}
if(k==4){bx=WO[0];by=WO[1]}
}
g.strokeStyle='#8a6a2c';g.lineWidth=3.6;g.stroke();
g.strokeStyle='#ffe9a8';g.lineWidth=1.7;g.stroke();
g.globalCompositeOperation='lighter';
g.strokeStyle='rgba(255,236,170,.25)';g.lineWidth=6;if(ST.pt>1)g.stroke();
if(q>.5&&ST.pt>1){
const sd=M.floor(T*24)*7.1+nr*13;
g.strokeStyle='rgba(255,252,225,.85)';g.lineWidth=.9;
g.beginPath();zig(rx,ry,bx,by,3.2,sd);g.stroke();
g.strokeStyle='rgba(255,236,170,.6)';g.lineWidth=.8;
g.beginPath();
for(let i=0;i<n-1;i+=2)zig(WTP[i*2],WTP[i*2+1],WTP[i*2+2],WTP[i*2+3],2.4,sd+i*5);
g.stroke();
}
g.strokeStyle='rgba(255,252,230,.8)';g.lineWidth=1;
const ar=T*2.4+nr,sl2=7+wf*8+M.sin(T*9+nr*2)*2;
g.beginPath();
g.moveTo(bx-M.cos(ar)*sl2,by-M.sin(ar)*sl2);g.lineTo(bx+M.cos(ar)*sl2,by+M.sin(ar)*sl2);
g.moveTo(bx-M.sin(ar)*sl2,by+M.cos(ar)*sl2);g.lineTo(bx+M.sin(ar)*sl2,by-M.cos(ar)*sl2);
if(ST.pt>1)g.stroke();
g.globalCompositeOperation='source-over';
for(let i=0;i<n;i+=2)gl('p',WTP[i*2],WTP[i*2+1],9+(i==0?9:0)+wf*10,.4+wf*.3);
gl('w',bx,by,16+wf*14,.55+.2*M.sin(T*6+nr));
gl('p',wx,wy,13,.4);
gl('a',rx,ry,18+wf*10,.3);
g.restore();
}
function evWg(sn){
const cx=-7,cy=-27,wf=p.wf||0,jN=ST.pt<2?14:28;
gl('p',cx,cy,70+M.sin(T*3)*6+wf*28,.18+wf*.22);
gl('a',cx,cy,44,.14);
g.save();g.translate(cx,cy);g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';
for(let r=0;r<[0,1,3][ST.pt];r++){
const R=24+r*5.5,al=T*(1.1+r*.55)*(r&1?-1:1),be=T*(.7+r*.4)+r*2.1,ca=M.cos(al),sa=M.sin(al),cb=M.cos(be),sb=M.sin(be);
g.strokeStyle='rgba('+(r==1?'255,255,240':'255,222,140')+','+(.5-r*.1)+')';g.lineWidth=1.5-r*.25;
g.beginPath();
for(let j=0;j<=jN;j++){
const a=j/jN*TAU,x=M.cos(a)*R,y0=M.sin(a)*R,y1=y0*ca,z0=y0*sa,x2=x*cb+z0*sb,z2=-x*sb+z0*cb;
wgPj(x2,y1,z2);
if(j)g.lineTo(WO[0],WO[1]);else g.moveTo(WO[0],WO[1]);
}
g.stroke();
const oa=T*(2+r),ox=M.cos(oa)*R,oy0=M.sin(oa)*R,oy1=oy0*ca,oz0=oy0*sa;
wgPj(ox*cb+oz0*sb,oy1,-ox*sb+oz0*cb);
g.fillStyle='rgba(255,250,225,.35)';g.beginPath();g.arc(WO[0],WO[1],3.6,0,TAU);g.fill();
g.fillStyle='rgba(255,255,245,.95)';g.beginPath();g.arc(WO[0],WO[1],1.6,0,TAU);g.fill();
}
g.restore();
}
function evWn(q,fp){
const wf=p.wf||0;
wgWing(-1,fp,q,wf,0);
wgWing(1,fp,q,wf,1);
}
function evCr(hx,hh){
g.lineJoin='round';g.lineCap='round';
g.strokeStyle='#b8923f';g.lineWidth=2.8;g.beginPath();
for(let k=0;k<=8;k++){const dx=(k-4)*1.8,x=hx+dx,y=hh-M.sqrt(74-dx*dx)+1.6;if(k)g.lineTo(x,y);else g.moveTo(x,y)}
g.stroke();
g.strokeStyle='#f6dd92';g.lineWidth=1.4;g.stroke();
for(let k=0;k<5;k++){
const dx=(k-2)*3.6,x=hx+dx,by=hh-M.sqrt(74-dx*dx)+1.8,h=k==2?8:k&1?4.4:5.6;
g.fillStyle=k==2?'#f6dd92':'#f0cf7a';g.strokeStyle='#b8923f';g.lineWidth=.6;
g.beginPath();g.moveTo(x-2,by);g.lineTo(x-.2,by-h);g.lineTo(x+2,by);g.closePath();g.fill();g.stroke();
g.fillStyle='rgba(255,252,225,.8)';g.beginPath();g.arc(x-.2,by-h,.9,0,TAU);g.fill();
}
ov(hx,hh-7,1.5,1.9,'#ff6a5e');
gl('f',hx,hh-7,7,.4+.15*M.sin(T*4));
}
function evHl(hx,hh){
g.globalCompositeOperation='lighter';
const pu=.8+.2*M.sin(T*3);
g.strokeStyle='rgba(255,236,170,'+.8*pu+')';g.lineWidth=1.6;
g.beginPath();g.ellipse(hx-1,hh-15,8,2.6,-.1,0,TAU);g.stroke();
g.strokeStyle='rgba(255,246,205,.35)';g.lineWidth=3.6;g.stroke();
g.strokeStyle='rgba(255,236,170,.4)';g.lineWidth=.7;
g.beginPath();g.ellipse(hx-1,hh-15,11.5,3.8,-.1,T*.8,T*.8+4.4);g.stroke();
for(let k=0;k<3;k++){const a=T*1.6+k*2.094;g.fillStyle='rgba(255,250,225,.9)';g.beginPath();g.arc(hx-1+M.cos(a)*8,hh-15+M.sin(a)*2.6,.9,0,TAU);g.fill()}
g.globalCompositeOperation='source-over';
gl('p',hx-1,hh-15,14,.35);
}
function fxEv(){
if(ST.pt<2)return;
const x=p.x,y=p.y-30;
if(p.vt>0)gl(AE[p.vt].k,x,y,44+p.vt*9+M.sin(T*3)*4,.08+p.vt*.04);
if(p.vt>0){
g.save();g.translate(x,GY+2);g.scale(1,.22);g.globalCompositeOperation='lighter';g.rotate(T*(.8+p.vt*.3));
g.strokeStyle='rgba('+AE[p.vt].c+',.35)';g.lineWidth=2;g.setLineDash([10,8]);
g.beginPath();g.arc(0,0,30+p.vt*7,0,TAU);g.stroke();g.setLineDash([]);
g.restore();
}
if(p.vt>=2){
g.save();g.translate(x,GY+2);g.scale(1,.22);g.globalCompositeOperation='lighter';g.rotate(-T*(1.1+p.vt*.2));
g.strokeStyle='rgba('+AE[p.vt].s+',.28)';g.lineWidth=1.2;g.setLineDash([3,6]);
g.beginPath();g.arc(0,0,20+p.vt*5,0,TAU);g.stroke();g.setLineDash([]);
g.restore();
}
}

function shP(x0,x1,a,b){
const q=g.createLinearGradient(x0,0,x1,0);
q.addColorStop(0,'rgba(6,8,16,'+a+')');q.addColorStop(.5,'rgba(6,8,16,0)');q.addColorStop(1,'rgba(255,255,255,'+b+')');
g.fillStyle=q;g.fill();
}
function shR(x,y,r){
const q=g.createRadialGradient(x+r*.35,y-r*.4,r*.1,x,y,r*1.15);
q.addColorStop(0,'rgba(255,255,255,.2)');q.addColorStop(.5,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(6,8,16,.42)');
g.fillStyle=q;g.fill();
}
function shL(){
g.save();g.translate(0,-1.1);g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=1.5;g.stroke();g.restore();
}
function s25(P,w0,w1){
const lx=.55*p.f,ly=-.83;
g.save();g.lineCap='butt';
for(let i=0;i+3<P.length;i+=2){
const dx=P[i+2]-P[i],dy=P[i+3]-P[i+1],dl=M.hypot(dx,dy)||1;
let nx=-dy/dl,ny=dx/dl;
if(nx*lx+ny*ly<0){nx=-nx;ny=-ny}
const w=i?w1:w0;
const sg=(o,lw,c,lt)=>{
const q=new Path2D();
q.moveTo(P[i]+nx*o,P[i+1]+ny*o);q.lineTo(P[i+2]+nx*o,P[i+3]+ny*o);
g.globalCompositeOperation=lt?'lighter':'source-over';
g.lineWidth=lw;g.strokeStyle=c;g.stroke(q);
};
sg(-.25*w,w*.5,'rgba(8,20,60,.34)',0);
sg(.3*w,w*.2,'rgba(228,242,255,.5)',0);
sg(-.45*w,w*.11,'rgba(110,185,255,.55)',1);
}
g.restore();
}
function b25(x0,x1,y0,y1){
const lx=p.f>0,w=x1-x0,h=y1-y0;
g.save();g.clip();
const v=g.createLinearGradient(0,y0,0,y1);
v.addColorStop(0,'rgba(255,255,255,.1)');v.addColorStop(1,'rgba(6,8,16,.25)');
g.fillStyle=v;g.fillRect(x0,y0,w,h);
g.fillStyle='rgba(8,20,60,.3)';
g.fillRect(lx?x0:x1-w*.42,y0,w*.42,h);
g.fillStyle='rgba(228,242,255,.4)';
g.fillRect(lx?x1-1.5:x0,y0,1.5,h);
g.globalCompositeOperation='lighter';
g.fillStyle='rgba(110,185,255,.5)';
g.fillRect(lx?x0:x1-.9,y0,.9,h);
g.restore();
}
function c25(cx,cl){
g.save();g.clip();
const q=new Path2D(),s=M.sin(T*2.1)*.8;
for(let k=0;k<3;k++){const t=(k+1)/4;q.moveTo(-3+t*6,-17);q.quadraticCurveTo(lr(-5,cx,t)+s,-2,lr(cx+1,4,t)+s*1.4,10+cl)}
g.lineWidth=1.3;g.strokeStyle='rgba(6,16,50,.3)';g.stroke(q);
g.translate(1.1,0);g.strokeStyle='rgba(150,200,255,.15)';g.stroke(q);
g.restore();
}
function h25(cx,cy,r){
const lx=.55*p.f,ly=-.83;
g.save();g.clip();
const q=new Path2D();
q.rect(cx-r-2,cy-r-2,r*2+4,r*2+4);q.arc(cx+lx*r*.42,cy+ly*r*.42,r,0,TAU);
g.fillStyle='rgba(8,20,60,.34)';g.fill(q,'evenodd');
g.restore();
g.save();g.globalCompositeOperation='lighter';
const a=M.atan2(-ly,-lx),q2=new Path2D();
q2.arc(cx,cy,r-.5,a-.7,a+.7);
g.strokeStyle='rgba(110,185,255,.6)';g.lineWidth=.9;g.stroke(q2);
g.restore();
}
function n3Q(R,tx,tz,a){
const ct=M.cos(tx),st=M.sin(tx),cz=M.cos(tz),sz=M.sin(tz),x=M.cos(a)*R,z=M.sin(a)*R,z1=z*ct,y1=z*st;
n3p(0,x*cz-y1*sz,x*sz+y1*cz,z1);
return NV[2];
}
function ev5R(hf,cx,cy){
if(slA||!ST.pt)return;
const R=[21,15.5],TX=[1.15,.35],TZ=[.22*M.sin(T*.5),-.6+.2*M.cos(T*.4)],SP=[T*.9,-T*1.3],C=['150,205,255','190,225,255'];
g.save();g.translate(cx,cy);g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';
for(let r=0;r<ST.pt;r++){
const dr=r?-1:1,nt=r?8:12;
g.strokeStyle='rgb('+C[r]+')';
n3R(R[r],TX[r],TZ[r],SP[r],(r?.3:.32)+.08*M.sin(T*3+r),hf,r?1.2:1.6);
for(let i=0;i<nt;i++){
const d=n3Q(R[r],TX[r],TZ[r],SP[r]+i*TAU/nt);
if((d>=0)!=!!hf)continue;
const k=d/R[r]*.5+.5,x=NV[3],y=NV[4],q=(r?1:1.3)*(.5+k);
g.globalAlpha=.35+.55*k;
if(i%3){g.fillStyle='rgb(235,246,255)';g.beginPath();g.arc(x,y,q*.75,0,TAU);g.fill()}
else{g.fillStyle='rgb('+C[r]+')';g.beginPath();g.moveTo(x,y-q*2.2);g.lineTo(x+q*1.1,y);g.lineTo(x,y+q*2.2);g.lineTo(x-q*1.1,y);g.closePath();g.fill()}
}
const nc=r?2:3;
for(let c=0;c<(ST.pt<2?0:nc);c++){
const hd=dr*T*3.1+c*TAU/nc;
let px=0,py=0,pd=0;
for(let j=0;j<=10;j++){
const d=n3Q(R[r],TX[r],TZ[r],hd-dr*j*.1),x=NV[3],y=NV[4];
if(j){
if((d+pd)*.5>=0==!!hf){
const f=1-j/10;
g.globalAlpha=.85*f;g.strokeStyle='rgb(235,246,255)';g.lineWidth=(r?1.4:2)*f*(.6+.4*(d/R[r]*.5+.5));
g.beginPath();g.moveTo(px,py);g.lineTo(x,y);g.stroke();
}
}else if(d>=0==!!hf){
g.globalAlpha=.9;g.drawImage(GL.s,x-8,y-8,16,16);
}
px=x;py=y;pd=d;
}
}
}
g.globalAlpha=1;
g.restore();
}
function evMk(hx,hh){
const v=p.vt;
g.save();
g.beginPath();g.ellipse(hx+3.6,hh+.6,4.6,5.2,0,0,TAU);g.clip();
g.fillStyle=PV.arm2[v];
g.beginPath();g.moveTo(hx-2,hh+3.1);g.quadraticCurveTo(hx+3,hh+1.1,hx+9,hh+1.6);g.lineTo(hx+9,hh+7);g.lineTo(hx-2,hh+7);g.closePath();g.fill();
g.strokeStyle=PV.rm[v];g.lineWidth=.8;g.lineCap='round';
g.beginPath();g.moveTo(hx-2,hh+3.1);g.quadraticCurveTo(hx+3,hh+1.1,hx+9,hh+1.6);g.stroke();
g.lineWidth=.6;g.beginPath();
for(let k=0;k<3;k++){const x=hx+1.2+k*2.2;g.moveTo(x,hh+2.8+k*.15);g.lineTo(x-.6,hh+6)}
g.stroke();
g.lineWidth=.9;
g.beginPath();g.moveTo(hx+.6,hh-2.6);g.lineTo(hx+4,hh-2.2);g.lineTo(hx+8.4,hh-3.2);g.stroke();
if(v>=2){
g.fillStyle='#f4efe0';
poly([hx+2.6,hh+1.9,hx+3.8,hh+1.8,hx+3.2,hh+3.8]);
poly([hx+5.4,hh+1.7,hx+6.6,hh+1.7,hx+6,hh+3.6]);
}
g.restore();
}
function evHn(hx,hh,v){
const fl=v==2,e=AE[v],L=fl?11:12;
g.lineJoin='round';g.lineCap='round';
for(let s=0;s<2;s++){
const o=s?1:-1,bx=hx-3+s*6.2,by=hh-7.4,cx=bx+o*(fl?7:5.5),cy=by-L*.55,tx=bx+(fl?o*4:-5-(s?0:1.5)),ty=by-L-(fl?3:2);
g.beginPath();g.moveTo(bx-2.6,by);g.quadraticCurveTo(cx-1.4,cy,tx,ty);g.quadraticCurveTo(cx+2,cy+1,bx+2.6,by);g.closePath();
g.fillStyle=s?PV.pd[v]:PV.arm2[v];g.fill();
g.strokeStyle=PV.tr[v];g.lineWidth=.6;g.stroke();
g.strokeStyle='rgba(6,8,16,.35)';g.lineWidth=.7;
for(let k=1;k<4;k++){
const t=k*.2+.12,u=1-t,px=u*u*bx+2*u*t*cx+t*t*tx,py=u*u*by+2*u*t*cy+t*t*ty,dx=2*u*(cx-bx)+2*t*(tx-cx),dy=2*u*(cy-by)+2*t*(ty-cy),dl=M.hypot(dx,dy)||1,w=2-t*1.4;
g.beginPath();g.moveTo(px-dy/dl*w,py+dx/dl*w);g.lineTo(px+dy/dl*w,py-dx/dl*w);g.stroke();
}
gl(e.k,tx,ty,6,.35+.12*M.sin(T*4+s*2));
}
}
function evHd(hx,hh,tx,ty){
const v=p.vt,cx=hx+3.6,cy=hh+.6;
g.lineCap='round';g.lineJoin='round';
g.strokeStyle=v?PV.pd[v]:'#5a4030';g.lineWidth=1.9;
g.beginPath();g.ellipse(cx,cy,5.4,6,0,-2.8,-.15);g.stroke();
g.strokeStyle=PV.bk[v];g.lineWidth=.45;g.setLineDash([1.2,1.4]);
g.beginPath();g.ellipse(cx,cy,5.4,6,0,-2.8,-.15);g.stroke();g.setLineDash([]);
const gx=cx+M.cos(-1.25)*5.4,gy=cy+M.sin(-1.25)*6;
ov(gx,gy,1.5+v*.1,1.8+v*.1,PV.bk[v]);
ov(gx-.4,gy-.5,.5,.6,'rgba(255,255,255,.85)');
gl(AE[v].k,gx,gy,6,.3+.1*M.sin(T*3));
}
function evGv(ex,ey,hx,hy,c,r,v){
const dx=hx-ex,dy=hy-ey,dl=M.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,nx=-uy,ny=ux,an=M.atan2(uy,ux);
g.lineCap='round';
g.strokeStyle=v?PV.pd[v]:'#5a4030';g.lineWidth=5.7;
g.beginPath();g.moveTo(hx-ux*4.4,hy-uy*4.4);g.lineTo(hx-ux*2.2,hy-uy*2.2);g.stroke();
g.strokeStyle=PV.rm[v];g.lineWidth=.6;
g.beginPath();g.moveTo(hx-ux*2.2+nx*2.8,hy-uy*2.2+ny*2.8);g.lineTo(hx-ux*2.2-nx*2.8,hy-uy*2.2-ny*2.8);g.stroke();
ov(hx+nx*r*.8+ux*.2,hy+ny*r*.8+uy*.2,r*.55,r*.38,c,an+.6);
g.fillStyle=c;g.beginPath();g.arc(hx,hy,r,0,TAU);g.fill();
for(let k=-1;k<=1;k++)ov(hx+ux*r*.75-nx*k*r*.55,hy+uy*r*.75-ny*k*r*.55,r*.5,r*.38,c,an);
g.fillStyle='rgba(6,8,16,.18)';
for(let k=-1;k<=1;k++){g.beginPath();g.ellipse(hx+ux*r*1.15-nx*k*r*.55,hy+uy*r*1.15-ny*k*r*.55,r*.12,r*.34,an,0,TAU);g.fill()}
ov(hx-nx*r*.35-ux*.3,hy-ny*r*.35-uy*.3,r*.3,r*.22,'rgba(255,255,255,.22)',an);
}
function evBt(kx,ky,fx,fy,v){
const mx=lr(kx,fx,.45),my=lr(ky,fy,.45),dx=fx-kx,dy=fy-ky,dl=M.hypot(dx,dy)||1,nx=-dy/dl,ny=dx/dl;
g.lineCap='round';g.lineJoin='round';
g.strokeStyle=PV.arm2[v];g.lineWidth=5.2;
g.beginPath();g.moveTo(mx,my);g.lineTo(fx,fy);g.stroke();
g.strokeStyle='rgba(6,8,16,.2)';g.stroke();
ov(fx+3.2,fy+.1,2.9,2.4,PV.arm2[v]);
g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=.8;
g.beginPath();g.arc(fx+3.2,fy+.1,2,-2.6,-.6);g.stroke();
g.strokeStyle=PV.pd[v];g.lineWidth=1;
g.beginPath();g.moveTo(mx-nx*2.7,my-ny*2.7);g.lineTo(mx+nx*2.7,my+ny*2.7);g.stroke();
g.strokeStyle='rgba(6,8,16,.6)';g.lineWidth=1.1;
g.beginPath();g.moveTo(fx-2,fy+2.1);g.lineTo(fx+6.2,fy+2.1);g.stroke();
if(v>=2)poly([fx-2.4,fy-1,fx-6-v*.5,fy-3-v*.4,fx-3.6,fy+.4],PV.pd[v]);
}
function evBw(tx,bl,bc,v){
const N=16,A=[],B=[],C=[],bw=PV.bow[v],ed='rgba(6,8,16,.55)';
const at=t=>{
const u=1-t,x=tx*(u*u+t*t)+2*bc*t*u,y=bl*(2*t-1),dx=2*(2*t-1)*(tx-bc),dy=2*bl,dl=M.hypot(dx,dy)||1;
return[x,y,dy/dl,-dx/dl,(1+v*.1+(2.2+v*.15)*M.pow(M.sin(PI*t),.8))*.5];
};
for(let i=0;i<=N;i++){const q=at(i/N);A.push([q[0]-q[2]*q[4],q[1]-q[3]*q[4]]);B.push([q[0]+q[2]*q[4],q[1]+q[3]*q[4]]);C.push([q[0]+q[2]*q[4]*.45,q[1]+q[3]*q[4]*.45])}
const pe=(t,len,col,lw)=>{const q=at(t),w=q[4]+len;g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(q[0]-q[2]*w,q[1]-q[3]*w);g.lineTo(q[0]+q[2]*w,q[1]+q[3]*w);g.stroke()};
g.lineCap='round';g.lineJoin='round';
if(v>=2){
for(let s=-1;s<=1;s+=2){
g.strokeStyle=ed;g.lineWidth=3.6;
g.beginPath();g.moveTo(tx,s*bl);g.quadraticCurveTo(tx+1,s*(bl+2.6),tx+4.5,s*(bl+3.6));g.stroke();
g.strokeStyle=bw;g.lineWidth=2.2;g.stroke();
}
}
g.beginPath();g.moveTo(A[0][0],A[0][1]);
for(let i=1;i<=N;i++)g.lineTo(A[i][0],A[i][1]);
for(let i=N;i>=0;i--)g.lineTo(B[i][0],B[i][1]);
g.closePath();g.fillStyle=bw;g.fill();g.strokeStyle=ed;g.lineWidth=.7;g.stroke();
g.strokeStyle='rgba(6,8,16,.3)';g.lineWidth=.9;g.beginPath();g.moveTo(A[0][0],A[0][1]);
for(let i=1;i<=N;i++)g.lineTo(A[i][0],A[i][1]);
g.stroke();
g.strokeStyle='rgba(255,255,255,.32)';g.lineWidth=.6;g.beginPath();g.moveTo(C[1][0],C[1][1]);
for(let i=2;i<N;i++)g.lineTo(C[i][0],C[i][1]);
g.stroke();
if(v==0){
for(const t of[.14,.86])pe(t,.3,'#3d2a1e',1.6);
for(const t of[.28,.38,.62,.72])pe(t,-.3,'rgba(60,40,24,.45)',.5);
}else{
for(const t of[.18,.82])pe(t,.5,PV.bk[v],1.5);
}
if(v>=3){
g.save();g.globalCompositeOperation='lighter';
g.globalAlpha=.7+.3*M.sin(T*4);g.strokeStyle=PV.tr[v];g.lineWidth=1.2;
g.beginPath();g.moveTo(C[2][0],C[2][1]);
for(let i=3;i<N-1;i++)g.lineTo(C[i][0],C[i][1]);
g.stroke();
g.restore();
}
for(let s=-1;s<=1;s+=2){
const kx=v>=2?tx+4.5:tx,ky=v>=2?s*(bl+3.6):s*bl;
if(v==4){
for(let k=0;k<3;k++){
const q=at(s<0?.1+k*.12:.9-k*.12),bx=q[0]+q[2]*q[4],by=q[1]+q[3]*q[4],ln=3.8-k*.6;
poly([bx,by-s*1.2,bx+q[2]*ln,by+q[3]*ln+s*2.8,bx,by+s*3.4],PV.bk[v],ed,.45);
}
}
if(v==3)poly([kx-1.2,ky,kx+.6,ky+s*5.5,kx+2.2,ky],PV.pd[v],ed,.5);
if(v==5){
poly([kx-1.4,ky,kx,ky+s*6.5,kx+1.4,ky,kx,ky-s],'#e4f3ff',ed,.5);
poly([kx+1.2,ky,kx+3.4,ky+s*3.6,kx+2.8,ky-s*.6],'#bfe0fa',ed,.4);
}
if(v>=1){g.fillStyle=PV.bk[v];g.strokeStyle=ed;g.lineWidth=.5;g.beginPath();g.arc(kx,ky,1.2+v*.12,0,TAU);g.fill();g.stroke()}
if(v==2)gl('f',kx,ky,7,.4+.15*M.sin(T*5+s));
if(v==3)gl('e',kx,ky,7,.35);
if(v==5)gl('s',kx,ky+s*3,8,.4);
}
const gx=at(.5)[0];
g.fillStyle=v?PV.arm2[v]:'#3a2a1e';g.strokeStyle=ed;g.lineWidth=.6;
g.beginPath();g.rect(gx-2.4,-4.8,4.8,9.6);g.fill();g.stroke();
g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=.5;
g.beginPath();
for(let k=-2;k<=2;k++){g.moveTo(gx-2.4,k*1.8-.6);g.lineTo(gx+2.4,k*1.8+.6)}
g.stroke();
if(v>0){g.strokeStyle=PV.bk[v];g.lineWidth=1;g.beginPath();g.moveTo(gx-2.6,-4.8);g.lineTo(gx+2.6,-4.8);g.moveTo(gx-2.6,4.8);g.lineTo(gx+2.6,4.8);g.stroke()}
if(v>=2){
ov(gx,0,3+v*.3,4.2+v*.35,PV.rm[v]);
ov(gx,0,1.2+v*.2,2.2+v*.25,PV.bk[v]);
}
}
function drawP(part){
if(p.vt==6){ncDraw(part);return}
const sn=M.min(1,M.abs(p.vx)/190),ph=p.wk,id=M.sin(T*1.9),ce=p.ch,da=p.da,sh=p.sh;
const sx=(1+p.sq*.55)*(1+p.vt*.03),sy=(1-p.sq*.55+p.air*M.min(.1,M.abs(p.vy)/6000))*(1+p.vt*.03);
const hy=-26-(1-M.abs(M.sin(ph)))*2.4*sn*(1-p.air)+id*.45;
const ln=p.vt==5?0:sn*.05-.02-p.rc*.1+(p.dr?.04+ce*.04:0)-p.vy*p.air*.00011+M.sin(ph)*.025*sn+id*.01*(1-sn);
const fa=M.max(0,M.min(1,(150-p.vy)/500));
const wx=M.sin(ph)*.5*sn+M.sin(T*.8)*.4*(1-sn)*(1-p.air),lg=M.max(-1,M.min(1,(p.vx-p.cv)*p.f/260));
const sw=M.sin(ph)*4*sn,shy=-19+id*.3,jt=M.sin(T*55)*.35*M.max(0,(ce-.85)/.15);
const FX=lr(lr(lr(11-sw*.4,21,da),14,sh),25,p.ga)-p.rc*2.5;
const FY=lr(lr(lr(-9-M.abs(M.cos(ph))*.8*sn,-20,da),-16,sh),-23,p.ga)+jt;
const BX=lr(lr(-1-sw,18-ce*13,da*(1-sh)),22,p.ga),BY=lr(lr(-8,-21,da*(1-sh)),-24,p.ga);
const fp=o=>{
const q=ph+o,a=o?1:0;
const x=M.sin(q)*12*sn+(a?-3:3)*(1-sn),y=-M.max(0,M.cos(q))*5.5*sn;
const ax=a?-3-2*fa:4+3*fa,ay=a?-1-4*fa:-3-8*fa;
return[lr(x,ax,p.air),lr(y,ay,p.air)-2.3];
};
const leg=(o,hx,c1,c2)=>{
const f=fp(o);
const k=limb(hx,hy,f[0],f[1],p.vt==5?0:.6+M.max(0,-2.3-f[1])*.3,c1,c2,1);
g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1.5;g.beginPath();g.moveTo(hx+1.3,hy);g.lineTo(k[0]+1.3,k[1]);g.lineTo(f[0]+1.3,f[1]-.5);g.stroke();
if(p.vt==5)s25([hx,hy,k[0],k[1],f[0],f[1]],6.2,4.8);
evBt(k[0],k[1],f[0],f[1],p.vt);
};
g.save();g.translate(p.x,p.y);g.scale(p.f*sx,sy);
if(part==0){
leg(PI,-1.5,'#141b27','#241a14');
g.save();g.translate(wx,hy);g.rotate(ln);
if(p.vt==4)evWg(sn);
if(wgT()==1&&p.wa>.01)evWn(p.wa,p.wp);
if(wgT()==2)ev5W();
if(wgT()==3)swnEv();
if(wgT()==4)fwnEv();
if(p.vt==5)ev5R(0,-1,13);
const cs=sn*5+p.air*3+id*.6,cw=M.sin(T*2.3)*1.3+M.sin(T*5.1+1)*.5*sn,cl=p.vt*2.6,cx=-5.2-p.vt*.8-cs+cw-lg*5;
g.fillStyle=PV.cape[p.vt];g.beginPath();g.moveTo(-3,-20);
g.quadraticCurveTo(-5.8-cs*.6,-8,cx,12+cl);
if(p.vt>=2){for(let k=1;k<=4;k++){const t=k/4;g.lineTo(lr(cx,3,t),12+cl+(k&1?-3:1.6)+M.sin(T*3+k)*.8)}}
else g.quadraticCurveTo(-2+cw*.5,14.5+cl,3,11.5+cl);
g.lineTo(4.5,-17);g.closePath();g.fill();shP(cx-4,4.5,.4,.06);if(p.vt==5)c25(cx,cl);
g.strokeStyle=PV.tr[p.vt];g.lineWidth=.9+p.vt*.25;g.stroke();
g.save();g.translate(-5.5,-13);g.rotate(-.38);
g.fillStyle='#5a4030';g.fillRect(-2.6,-9,5.2,17);
g.fillStyle='#3d2a1e';g.fillRect(-2.6,-9,5.2,2);
g.strokeStyle='#4f8f86';g.lineWidth=1.3;
for(let k=0;k<3;k++){g.beginPath();g.moveTo(-1.5+k*1.5,-9);g.lineTo(-2+k*1.8,-14.5);g.stroke()}
g.restore();
const r=ik(-1,shy,BX,BY,11,11,1);
const ex=lr(r[0],-7,da*(1-sh)),ey=lr(r[1],-20,da*(1-sh));
const hx=lr(r[2],BX,da*(1-sh)),hyy=lr(r[3],BY,da*(1-sh));
g.lineCap='round';g.lineJoin='round';g.strokeStyle=PV.arm2[p.vt];g.lineWidth=4.6;
g.beginPath();g.moveTo(-1,shy);g.lineTo(ex,ey);g.lineTo(hx,hyy);g.stroke();
g.strokeStyle='rgba(6,8,16,.22)';g.stroke();shL();
if(p.vt==5)s25([-1,shy,ex,ey,hx,hyy],4.6,4.6);
evGv(ex,ey,hx,hyy,'#a8825f',2.2,p.vt);
g.fillStyle=PV.tun[p.vt];g.beginPath();g.moveTo(-5.5,1);g.lineTo(5.5,1);
g.quadraticCurveTo(7,-9,6,-18);g.lineTo(-.5,-21.5);g.lineTo(-6,-18);
g.quadraticCurveTo(-6.5,-9,-5.5,1);g.closePath();g.fill();shP(-6.5,7,.36,.16);if(p.vt==5)b25(-6.5,7,-21.5,1);
g.strokeStyle='#4a3524';g.lineWidth=1.8;g.beginPath();g.moveTo(-4,-19);g.lineTo(5.2,-3);g.stroke();
if(p.vt>=1){
g.globalAlpha=.7;
poly([-5.6,-18,5.8,-18,5.2,-9,0,-5,-5.2,-9],PV.pd[p.vt],PV.tr[p.vt],.8);
g.globalAlpha=1;
}
if(p.vt>=2){
poly([-5.6,1,5.6,1,5+p.vt*.5,4+p.vt*1.1,1.5,3+p.vt*1.1,-1.5,5+p.vt*1.2,-5-p.vt*.5,4+p.vt*1.1],PV.tun[p.vt],PV.tr[p.vt],.8);
}
g.fillStyle='#4a3524';g.fillRect(-6,-3,12,2.6);
g.fillStyle=PV.bk[p.vt];g.fillRect(1.5,-3.2,2.6,3);
g.restore();
}else{
leg(0,1.5,'#18202d','#2c2018');
g.save();g.translate(wx,hy);g.rotate(ln);
const hx=1.3+sn*.6+M.sin(ph-.9)*.5*sn,hyy=-29+id*.3-M.abs(M.sin(ph-.8))*.9*sn*(1-p.air);
g.fillStyle=PV.hood[p.vt];
g.beginPath();g.arc(hx,hyy,8.6,0,TAU);g.fill();shR(hx,hyy,8.6);if(p.vt==5)h25(hx,hyy,8.6);
g.beginPath();g.moveTo(hx-5,hyy-6);
g.quadraticCurveTo(hx-11-sn*3-p.vt*1.2,hyy-3,-9-sn*4-p.vt*2.4+M.sin(T*2.3)*1.2-lg*3,-21-p.air*2+p.vt*1.2);
g.lineTo(hx-3,hyy+6);g.closePath();g.fill();
g.fillStyle='rgba(6,8,16,.2)';g.fill();
if(p.vt==1||p.vt==3){
g.beginPath();g.moveTo(hx-5.6,hyy-5);g.quadraticCurveTo(hx-3,hyy-10-p.vt*2,hx-8-p.vt*1.6,hyy-14-p.vt*3.4);g.quadraticCurveTo(hx+2,hyy-10,hx+6,hyy-6.4);g.closePath();g.fill();
}
if(p.vt==2||p.vt==3)evHn(hx,hyy,p.vt);
g.fillStyle='#0b0f17';g.beginPath();g.ellipse(hx+3.6,hyy+.6,4.6,5.2,0,0,TAU);g.fill();
evMk(hx,hyy);
const ey=hyy-.6-(p.vy<-100&&p.air>.5?1:0),eh=p.bl<0?.3:1.7;
g.fillStyle=PV.ey[p.vt];
g.beginPath();g.ellipse(hx+6.4,ey,1.15,eh,0,0,TAU);g.fill();
g.beginPath();g.ellipse(hx+2.8,ey,1.15,eh,0,0,TAU);g.fill();
gl(AE[p.vt].k,hx+4.6,ey,7,.3);
g.strokeStyle=PV.rm[p.vt];g.lineWidth=1;
g.beginPath();g.arc(hx,hyy,8.6,-2.6,-.4);g.stroke();
evHd(hx,hyy,-9-sn*4-p.vt*2.4+M.sin(T*2.3)*1.2-lg*3,-21-p.air*2+p.vt*1.2);
if(p.vt==2&&ST.pt)evFl(hx,hyy);
if(p.vt==3&&ST.pt)evSh();
if(p.vt==4){evCr(hx,hyy);if(ST.pt)evHl(hx,hyy)}
if(p.vt==5)ev5H(hx,hyy);
const r=ik(1.5,shy,FX,FY,11,11,1);
g.lineCap='round';g.lineJoin='round';g.strokeStyle=PV.arm[p.vt];g.lineWidth=4.8;
g.beginPath();g.moveTo(1.5,shy);g.lineTo(r[0],r[1]);g.lineTo(r[2],r[3]);g.stroke();shL();
if(p.vt==5)s25([1.5,shy,r[0],r[1],r[2],r[3]],4.8,4.8);
const HX=r[2],HY=r[3];
if(p.vt>0){
ov(1.5,shy-.5,5.4+p.vt*.45,3.8+p.vt*.3,PV.pd[p.vt],.2);
g.strokeStyle=PV.tr[p.vt];g.lineWidth=.8;
g.beginPath();g.ellipse(1.5,shy-.5,5.4+p.vt*.45,3.8+p.vt*.3,.2,3.4,5.8);g.stroke();
for(let k=0;k<p.vt-1;k++)poly([-1.6+k*3.4,shy-2.6,-.2+k*3.4,shy-7.4-k*1.2,1.4+k*3.4,shy-2.6],PV.pd[p.vt]);
}
if(sh<.98&&p.ga<.98){
g.save();g.globalAlpha=(1-sh)*(1-p.ga);g.translate(HX,HY);g.rotate(lr(.95,0,da));g.translate(-3,0);
const tx=-1-ce*3.5,nl=lr(tx+M.sin(T*70)*p.rc*2.5,BX-HX+3,da),ny=lr(0,BY-HY,da),bl=17+p.vt*1.6,bc=8.5+p.vt*.9;
evBw(tx,bl,bc,p.vt);
g.strokeStyle='rgba(235,225,200,.75)';g.lineWidth=.8;
g.beginPath();g.moveTo(tx,-bl);g.lineTo(nl,ny);g.lineTo(tx,bl);g.stroke();
if(p.dr){
const ae=AE[evl()],v=evl(),sc=['#b8a07a','#cfd8e4','#c9764a','#b8a8e8','#e8c868','#cfe6ff'][v];
g.lineCap='round';g.lineJoin='round';
g.strokeStyle='rgba(6,8,16,.5)';g.lineWidth=2.4;
g.beginPath();g.moveTo(nl,ny);g.lineTo(6,ny);g.stroke();
g.strokeStyle=sc;g.lineWidth=1.5;
g.beginPath();g.moveTo(nl,ny);g.lineTo(6,ny);g.stroke();
if(v>0){g.strokeStyle='rgba('+ae.c+','+(.5+ce*.4)+')';g.lineWidth=.6+v*.12;g.beginPath();g.moveTo(nl+2,ny+.3);g.lineTo(6,ny+.3);g.stroke()}
g.fillStyle=ae.f;g.strokeStyle='rgba(6,8,16,.55)';g.lineWidth=.4;
g.beginPath();g.rect(3.6,ny-1.3-v*.2,2.2,2.6+v*.4);g.fill();g.stroke();
g.beginPath();g.moveTo(12+v*1.2,ny);g.lineTo(6.5,ny-2.6-v*.6);g.lineTo(3.6,ny-1.1-v*.3);g.lineTo(6,ny);g.lineTo(3.6,ny+1.1+v*.3);g.lineTo(6.5,ny+2.6+v*.6);g.closePath();
g.fillStyle=ae.h;g.fill();
g.save();g.clip();g.fillStyle='rgba(6,8,16,.2)';g.fillRect(0,ny,24,8);g.restore();
g.strokeStyle='rgba(6,8,16,.6)';g.lineWidth=.5;g.stroke();
for(let s=-1;s<=1;s+=2){
g.save();g.translate(0,ny);g.scale(1,s);
g.fillStyle=ae.f;
g.beginPath();g.moveTo(nl+4.6,-.4);g.lineTo(nl+3,-3.2);g.lineTo(nl-2.2,-3.2);g.lineTo(nl-.6,-.4);g.closePath();g.fill();
g.fillStyle=ae.g;
g.beginPath();g.moveTo(nl+3.6,-.6);g.lineTo(nl+2.6,-1.8);g.lineTo(nl-.8,-1.8);g.lineTo(nl+.2,-.6);g.closePath();g.fill();
g.strokeStyle='rgba(6,8,16,.5)';g.lineWidth=.4;
g.beginPath();g.moveTo(nl+4.6,-.4);g.lineTo(nl+3,-3.2);g.lineTo(nl-2.2,-3.2);g.lineTo(nl-.6,-.4);g.closePath();g.stroke();
g.restore();
}
ov(nl-.8,ny,1,1.3,sc);
gl(ae.k,9,ny,6+ce*12,ce*.8+.1+(ce>=1?M.sin(T*18)*.12:0));
}
g.restore();
}
evGv(r[0],r[1],HX,HY,'#b88f6b',2.4,p.vt);
if(sh>.02){
g.save();g.translate(HX+3,HY-1);g.scale(sh,sh);
const gr=g.createRadialGradient(-2,-4,2,0,0,17);
gr.addColorStop(0,'#4a6578');gr.addColorStop(1,'#243543');
g.fillStyle=gr;g.strokeStyle='#8fa6b3';g.lineWidth=1.8;
g.beginPath();g.ellipse(0,0,11,16,0,0,TAU);g.fill();g.stroke();
g.strokeStyle='rgba(200,225,240,.18)';g.lineWidth=1;
g.beginPath();g.ellipse(0,0,7,11.5,0,0,TAU);g.stroke();
g.strokeStyle='#d9a45f';g.lineWidth=1.2;
g.beginPath();g.moveTo(0,-12);g.lineTo(0,-6.5);g.moveTo(0,6.5);g.lineTo(0,12);g.stroke();
g.fillStyle='#9fb6c2';g.beginPath();g.ellipse(1,0,3,3.8,0,0,TAU);g.fill();
g.restore();
gl('c',HX+3,HY,24+p.sf*16,(.1+.05*M.sin(T*3))*sh+p.sf*.6);
g.globalCompositeOperation='lighter';
g.strokeStyle='rgb(150,195,225)';g.lineWidth=1.3;
g.globalAlpha=M.min(1,(.1+.04*M.sin(T*3))*sh+p.sf*.4);
g.beginPath();g.arc(-2,-14,36+p.sf*6,-.9,.9);g.stroke();
g.globalAlpha=1;g.globalCompositeOperation='source-over';
}
g.restore();
}
if(part==1&&p.vt==5){g.save();g.translate(wx,hy);g.rotate(ln);ev5R(1,-1,13);g.restore()}
g.restore();
if(part==0){
const nx=1.5,ny=-21;
const ux=nx*M.cos(ln)-ny*M.sin(ln),uy=nx*M.sin(ln)+ny*M.cos(ln)+hy;
upSf(DT,p.x+p.f*sx*ux,p.y+sy*uy);
}
}


const N3={yc:M.cos(.55),ys:M.sin(.55),pc:M.cos(.24),ps:M.sin(.24),f:1,tx:0,ty:0},NV=new Float64Array(40);
const n3c=v=>v>255?255:v<0?0:v|0;
const n3d=(x,y,z)=>(x*N3.ys+z*N3.yc)*N3.pc+y*N3.ps;
function n3p(i,x,y,z){
const X=x*N3.yc-z*N3.ys,Z=x*N3.ys+z*N3.yc,Y=y*N3.pc-Z*N3.ps,D=Z*N3.pc+y*N3.ps,k=1/(1-D*.0045),o=i*5;
NV[o]=X;NV[o+1]=Y;NV[o+2]=D;NV[o+3]=X*k;NV[o+4]=-Y*k;
}
function n3t(i,j,k,cx,cy,cz,c,al,ed){
const a=i*5,b=j*5,e=k*5;
const ux=NV[b]-NV[a],uy=NV[b+1]-NV[a+1],uz=NV[b+2]-NV[a+2],vx=NV[e]-NV[a],vy=NV[e+1]-NV[a+1],vz=NV[e+2]-NV[a+2];
let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
if(nx*((NV[a]+NV[b]+NV[e])/3-cx)+ny*((NV[a+1]+NV[b+1]+NV[e+1])/3-cy)+nz*((NV[a+2]+NV[b+2]+NV[e+2])/3-cz)<0){nx=-nx;ny=-ny;nz=-nz}
if(nz<=0)return;
const nl=M.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
const df=M.max(0,-.42*N3.f*nx+.72*ny+.55*nz),sp=M.pow(df,8)*.55,rm=M.pow(1-nz,2)*.4,li=.5+.5*df+rm*.3;
g.fillStyle='rgba('+n3c(c[0]*li*.92+(255-c[0])*sp)+','+n3c(c[1]*(.2+.8*li)+(255-c[1])*sp)+','+n3c(c[2]*(.4+.6*li)+(255-c[2])*sp)+','+al+')';
g.beginPath();g.moveTo(NV[a+3],NV[a+4]);g.lineTo(NV[b+3],NV[b+4]);g.lineTo(NV[e+3],NV[e+4]);g.closePath();g.fill();
if(ed){g.strokeStyle='rgba(235,245,255,.38)';g.lineWidth=.5;g.stroke()}
}
function n3B(ax,ay,az,bx,by,bz,ux,uy,uz,w,th,t,c,al,ed){
const dx=bx-ax,dy=by-ay,dz=bz-az,dl=M.hypot(dx,dy,dz)||1,nx=dx/dl,ny=dy/dl,nz=dz/dl,pu=ux*nx+uy*ny+uz*nz;
ux-=nx*pu;uy-=ny*pu;uz-=nz*pu;
const ul=M.hypot(ux,uy,uz)||1;ux/=ul;uy/=ul;uz/=ul;
const vx=ny*uz-nz*uy,vy=nz*ux-nx*uz,vz=nx*uy-ny*ux,mx=ax+dx*t,my=ay+dy*t,mz=az+dz*t;
n3p(0,ax,ay,az);n3p(1,mx+ux*w,my+uy*w,mz+uz*w);n3p(2,mx+vx*th,my+vy*th,mz+vz*th);n3p(3,mx-ux*w,my-uy*w,mz-uz*w);n3p(4,mx-vx*th,my-vy*th,mz-vz*th);n3p(5,bx,by,bz);n3p(6,mx,my,mz);
const cx=NV[30],cy=NV[31],cz=NV[32];
N3.tx=NV[28];N3.ty=NV[29];
for(let k=0;k<4;k++){const j=1+k,l=1+(k+1)%4;n3t(0,j,l,cx,cy,cz,c,al,ed);n3t(5,l,j,cx,cy,cz,c,al,ed)}
}
function n3R(R,tx,tz,sp,al,hf,wd){
const N=44,ct=M.cos(tx),st=M.sin(tx),cz=M.cos(tz),sz=M.sin(tz);
let px=0,py=0,pd=0;
for(let j=0;j<=N;j++){
const a=sp+j/N*TAU,x=M.cos(a)*R,z=M.sin(a)*R,z1=z*ct,y1=z*st,x2=x*cz-y1*sz,y2=x*sz+y1*cz;
n3p(0,x2,y2,z1);
const sx=NV[3],sy=NV[4],d=NV[2];
if(j){
const dm=(d+pd)*.5,k=dm/R*.5+.5;
if((dm>=0)==!!hf){g.globalAlpha=M.max(0,al*(.25+.75*k));g.lineWidth=wd*(.55+.55*k);g.beginPath();g.moveTo(px,py);g.lineTo(sx,sy);g.stroke()}
}
px=sx;py=sy;pd=d;
}
}
function n5F(b,dk){
n3p(0,b.rx,b.ry,b.rz);n3p(1,b.tx,b.ty,b.tz);
const mx=(b.rx+b.tx)*.5,my=(b.ry+b.ty)*.5,mz=(b.rz+b.tz)*.5;
n3p(2,mx+b.ux*b.w,my+b.uy*b.w,mz+b.uz*b.w);n3p(3,mx-b.ux*b.w,my-b.uy*b.w,mz-b.uz*b.w);
const x0=NV[3],y0=NV[4],x1=NV[8],y1=NV[9],lx=(NV[13]-NV[18])*.5,ly=(NV[14]-NV[19])*.5,ax=x1-x0,ay=y1-y0,e=b.rd?.97:.78,v=b.rd?1.15:.85,c=b.c1,d=b.c2;
b.sx=x1;b.sy=y1;
const gr=ST.pt>1?g.createLinearGradient(x0,y0,x1,y1):null;
if(gr){gr.addColorStop(0,'rgb('+n3c(c[0]*dk)+','+n3c(c[1]*dk)+','+n3c(c[2]*dk)+')');
gr.addColorStop(1,'rgb('+n3c(d[0]*dk)+','+n3c(d[1]*dk)+','+n3c(d[2]*dk)+')')}
g.beginPath();g.moveTo(x0,y0);
g.bezierCurveTo(x0+ax*.28+lx*1.25,y0+ay*.28+ly*1.25,x0+ax*e+lx*v,y0+ay*e+ly*v,x1,y1);
g.bezierCurveTo(x0+ax*e-lx*v,y0+ay*e-ly*v,x0+ax*.28-lx*1.25,y0+ay*.28-ly*1.25,x0,y0);
g.closePath();g.fillStyle=gr||'rgb('+n3c(d[0]*dk)+','+n3c(d[1]*dk)+','+n3c(d[2]*dk)+')';g.fill();
g.strokeStyle='rgba(24,56,128,.55)';g.lineWidth=.55;g.stroke();
const rl=b.rd?.62:.95;
g.strokeStyle='rgba(246,251,255,.7)';g.lineWidth=.6;
g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+ax*rl,y0+ay*rl);g.stroke();
if(b.ly<1){
g.strokeStyle='rgba(235,245,255,.26)';g.lineWidth=.5;g.beginPath();
for(const s of[-.5,.5]){g.moveTo(x0+ax*.2+lx*s*.6,y0+ay*.2+ly*s*.6);g.lineTo(x0+ax*.88+lx*s*.38,y0+ay*.88+ly*s*.38)}
g.stroke();
}
}
function ev5Bl(L,sg,q,wf,wp){
const Lm=(22+34*q)*(1+wf*.16),Lb=Lm*.82,fb=.6-.5*q,A=.08+.34*q+wf*.06;
const fr=s=>fb+A*M.sin(wp-.65*s);
const rt=(x,y,z,f)=>{const c=M.cos(f),n=M.sin(f);return[x,y*c+z*n,sg*(3.2+(-y*n+z*c))]};
const W0=[-.08*Lb,.56*Lb,.36*Lb],H0=[-.34*Lb,.88*Lb,.74*Lb];
const S=rt(0,0,0,fr(0)),W=rt(W0[0],W0[1],W0[2],fr(.5)),H=rt(H0[0],H0[1],H0[2],fr(1));
const nm=v=>{const l=M.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]};
const bs=a=>{a=nm(a);const t0=[-.72,-.58,.22],k=a[0]*t0[0]+a[1]*t0[1]+a[2]*t0[2];return[a,nm([t0[0]-a[0]*k,t0[1]-a[1]*k,t0[2]-a[2]*k])]};
const B1=bs(W0),B2=bs([H0[0]-W0[0],H0[1]-W0[1],H0[2]-W0[2]]);
const ps=(ly,s,Lf,w,rd,ph,c1,c2)=>{
const sc=s<.5,u=sc?s/.5:(s-.5)/.5,B=sc?B1:B2,P0=sc?S:W,P1=sc?W:H,f=fr(s),c=M.cos(f),n=M.sin(f),co=M.cos(ph+.06*M.sin(wp+s*6+ly*1.3)),si=M.sin(ph+.06*M.sin(wp+s*6+ly*1.3)),a=B[0],t=B[1];
const dx=t[0]*co+a[0]*si,dy=t[1]*co+a[1]*si,dz=t[2]*co+a[2]*si;
const ex=dx,ey=dy*c+dz*n,ez=sg*(-dy*n+dz*c);
let ux=a[0],uy=a[1]*c+a[2]*n,uz=sg*(-a[1]*n+a[2]*c);
const pu=ux*ex+uy*ey+uz*ez;ux-=ex*pu;uy-=ey*pu;uz-=ez*pu;
const ul=M.hypot(ux,uy,uz)||1;
const rx=lr(P0[0],P1[0],u),ry=lr(P0[1],P1[1],u),rz=lr(P0[2],P1[2],u);
L.push({rx,ry,rz,tx:rx+ex*Lf,ty:ry+ey*Lf,tz:rz+ez*Lf,ux:ux/ul,uy:uy/ul,uz:uz/ul,w,rd,c1,c2,ly,s});
};
const FL=[];
for(let i=0;i<7;i++)FL.push([.56+.44*i/6,Lm*(.6+.4*M.sin(PI*(i+.9)/7.9)),.1+.62*i/6]);
for(let j=0;j<7;j++)FL.push([.06+.44*j/6,Lm*(.5+.24*j/6),-.3+.3*j/6]);
for(const f of FL){
const sc=f[0]<.5,c1=sc?[58,104,200]:[70,122,218],c2=sc?[192,222,255]:[226,241,255];
ps(0,f[0],f[1],f[1]*(sc?.115:.095)+.7,0,f[2],c1,c2);
ps(1,f[0],f[1]*.44,f[1]*.44*.38+.7,1,f[2],[96,148,232],[212,233,255]);
}
for(let i=0;i<6;i++)for(const o of[0,7]){
const a=FL[o+i],b=FL[o+i+1];
ps(2,(a[0]+b[0])*.5,Lm*.27,Lm*.27*.34+.6,1,(a[2]+b[2])*.5,[128,174,240],[230,243,255]);
}
for(let k=0;k<8;k++){
const s=.04+.92*k/7;
ps(3,s,Lm*.15,Lm*.15*.32+.5,1,s<.5?0:.4,[160,198,246],[240,248,255]);
}
ps(4,.52,Lm*.2,Lm*.2*.28+.5,0,1,[198,224,255],[255,255,255]);
ps(4,.56,Lm*.16,Lm*.16*.28+.5,0,1.18,[198,224,255],[255,255,255]);
return[S,W,H];
}
const WC5=new Map();
function ev5G(sg,q,wf,wp){
const k=(M.round(wp*96/TAU)%96+96)%96,a=M.round(q*20),b=M.round(wf*10),id=sg+','+k+','+a+','+b;
let o=WC5.get(id);
if(!o){
const L=[],J=ev5Bl(L,sg,a/20,b/10,k*TAU/96);
L.sort((x,y)=>x.ly-y.ly||x.s-y.s);
o={L,J,F:L.filter(x=>x.ly==0).sort((x,y)=>x.s-y.s)};
if(WC5.size>=400)WC5.clear();
WC5.set(id,o);
}
return o;
}
function ev5W(){
const q=p.wa,wf=p.wf||0;
N3.f=p.f;
g.save();g.translate(-4,-17);
gl('s',2,-6,52+M.sin(T*2.4)*4+wf*26,.14+wf*.2);
for(const sg of[-1,1]){
const {L,J,F}=ev5G(sg,q,wf,p.wp),dk=sg<0?.8:1;
for(const b of L)n5F(b,dk);
for(let i=0;i<3;i++)n3p(i,J[i][0],J[i][1],J[i][2]);
const sx=NV[3],sy=NV[4],wx=NV[8],wy=NV[9],hx=NV[13],hy=NV[14];
g.lineCap='round';g.lineJoin='round';
g.beginPath();g.moveTo(sx,sy);g.lineTo(wx,wy);g.lineTo(hx,hy);
g.strokeStyle='rgba(22,50,112,'+dk+')';g.lineWidth=3.4;g.stroke();
g.strokeStyle='rgb('+n3c(215*dk)+','+n3c(236*dk)+','+n3c(255*dk)+')';g.lineWidth=1.6;g.stroke();
g.globalCompositeOperation='lighter';
g.strokeStyle='rgba(170,215,255,.22)';g.lineWidth=6;g.beginPath();g.moveTo(sx,sy);g.lineTo(wx,wy);g.lineTo(hx,hy);if(ST.pt>1)g.stroke();
g.fillStyle='rgba(190,225,255,'+(.07+wf*.1)+')';
g.beginPath();g.moveTo(sx,sy);
for(const b of F)g.lineTo(b.sx,b.sy);
g.closePath();if(ST.pt>1)g.fill();
for(const b of F)if(b.s>.5)gl('s',b.sx,b.sy,9+wf*8,.5+wf*.3+.4*M.max(0,M.sin(T*3.2-b.s*8)));
const sl=6+wf*7+M.sin(T*8+sg*2)*1.6;
g.strokeStyle='rgba(235,247,255,.85)';g.lineWidth=.9;
g.beginPath();g.moveTo(wx-sl,wy);g.lineTo(wx+sl,wy);g.moveTo(wx,wy-sl);g.lineTo(wx,wy+sl);if(ST.pt>1)g.stroke();
gl('w',wx,wy,12+wf*8,.45);
g.globalCompositeOperation='source-over';
}
g.restore();
}
function ev5H(hx,hh){
const pu=.85+.15*M.sin(T*3),cx=hx-1,cy=hh-1;
g.save();g.lineJoin='round';g.lineCap='round';
g.globalCompositeOperation='lighter';
g.lineWidth=1.1;
if(ST.pt){
for(let k=0;k<13;k++){
const a=-PI*1.04+PI*1.08*k/12,r1=k%2?19:22.5;
g.strokeStyle='rgba(205,232,255,'+.5*pu*(k%2?.6:1)+')';
g.beginPath();g.moveTo(cx+M.cos(a)*15.5,cy+M.sin(a)*14.3);g.lineTo(cx+M.cos(a)*r1,cy+M.sin(a)*r1*.92);g.stroke();
}
g.strokeStyle='rgba(215,238,255,'+.7*pu+')';g.lineWidth=1.3;
g.beginPath();g.arc(cx,cy,14.2,-PI*1.08,.08);g.stroke();
g.strokeStyle='rgba(150,200,255,.35)';g.lineWidth=3.4;g.stroke();
for(let k=0;k<2;k++){
const a=-PI*(.04+.96*((T*.25+k*.5)%1));
g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(cx+M.cos(a)*14.2,cy+M.sin(a)*14.2,1.2,0,TAU);g.fill();
}
gl('s',cx,cy+16,28+M.sin(T*2.4)*3,.2*pu);
}
g.globalCompositeOperation='source-over';
g.translate(hx-1,hh-8.2);
const yb=x=>8.2-M.sqrt(74-x*x)-.5,SP=[[-7,4.2],[-3.6,7.2],[0,11.4],[3.6,7.2],[7,4.2]];
const gr=g.createLinearGradient(0,-12,0,3);
gr.addColorStop(0,'#ffffff');gr.addColorStop(.5,'#cfe6ff');gr.addColorStop(1,'#6ea6ee');
g.beginPath();g.moveTo(-8.8,yb(-7.6)+.8);
for(const s of SP){const b=yb(s[0]);g.lineTo(s[0]-1.8,b-.6);g.lineTo(s[0],b-s[1]);g.lineTo(s[0]+1.8,b-.6)}
g.lineTo(8.8,yb(7.6)+.8);g.closePath();
g.fillStyle=gr;g.fill();g.strokeStyle='#3a6fb8';g.lineWidth=.7;g.stroke();
g.beginPath();
for(let x=-7.8;x<=7.9;x+=1.3){const y=yb(x)+.7;if(x<-7.7)g.moveTo(x,y);else g.lineTo(x,y)}
g.strokeStyle='#e8f4ff';g.lineWidth=1.6;g.stroke();
g.fillStyle='#ffffff';g.beginPath();g.arc(0,yb(0)-1.8,1.3,0,TAU);g.fill();
gl('s',0,yb(0)-1.8,9,.5*pu);
g.restore();
}
