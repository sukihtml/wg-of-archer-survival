let NC_SPR=null;
const ncOrn=swnBall('rgba(240,252,255,.95)','rgba(120,200,255,.62)','rgba(40,96,190,.8)');
function ncStar(cx,cy,r,rot,col,lw){
g.save();g.translate(cx,cy);g.rotate(rot);
g.strokeStyle=col;g.lineWidth=lw||1;g.lineCap='round';
g.beginPath();
for(let k=0;k<3;k++){
const a=k*PI/3,ca=M.cos(a)*r,sa=M.sin(a)*r;
g.moveTo(-ca,-sa);g.lineTo(ca,sa);
}
g.stroke();
if(r>=5){
const b=r*.52,s=r*.24;
g.beginPath();
for(let k=0;k<6;k++){
const a=k*PI/3,ca=M.cos(a),sa=M.sin(a),nx=-sa,ny=ca;
g.moveTo(ca*b+nx*s,sa*b+ny*s);g.lineTo(ca*(b+s),sa*(b+s));g.lineTo(ca*b-nx*s,sa*b-ny*s);
}
g.stroke();
}
g.restore();
}
function ncEvFx(dt){
if(!ST.pt)return;
const low=ST.pt<2||LZ,cap=low?130:230,sc=low?.4:1;
const mv=M.min(1,M.abs(p.vx)/190);
if(M.random()<dt*12*sc&&P.length<cap)sp(1,p.x-p.f*rnd(-10,40),p.y-rnd(20,96),-p.f*rnd(4,26)+p.vx*.3,rnd(4,28),rnd(.8,1.6),rnd(2.4,5),'n',7,.6);
if(M.random()<dt*7*sc&&P.length<cap){
const l=rnd(.8,1.4);
P.push({t:10,x:p.x-p.f*rnd(-12,30),y:p.y-rnd(14,86),vx:-p.f*rnd(4,22),vy:rnd(-10,16),l,m:l,r:rnd(2,3.8),c:'215,240,255',gv:14,dg:.8,an:rnd(0,TAU),sp:rnd(-5,5)});
}
if(!low&&M.random()<dt*6&&P.length<cap)sp(1,p.x+rnd(-16,16),p.y-rnd(8,76),rnd(-6,6),rnd(-18,-4),rnd(.5,.95),rnd(4,7),'s');
if(p.air<.3&&mv>.3&&M.random()<dt*16*sc&&P.length<cap)sp(1,p.x+rnd(-7,7),p.y-rnd(0,3),-p.f*rnd(8,30),rnd(-34,-10),rnd(.35,.7),rnd(3,5.5),'n',34,1);
if(p.dr&&p.ch>.25&&M.random()<dt*(8+p.ch*22)*sc&&P.length<cap)sp(1,p.x+p.f*rnd(16,30),p.y-rnd(30,48),rnd(-14,14),rnd(-18,12),rnd(.3,.55),rnd(2.4,4),'n');
}
function ncCollar(hx,hy){
for(let k=0;k<7;k++){
const x=hx-6+k*2.2,y=hy+6.2+M.sin(PI*k/6)*2.6;
ov(x,y,2.5,2.3,'#f4fbff');
}
g.drawImage(swnHol,hx-3,hy+3.5,14,10.5);
}
function ncBoot(kx,ky,fx,fy){
const mx=lr(kx,fx,.42),my=lr(ky,fy,.42),dx=fx-kx,dy=fy-ky,dl=M.hypot(dx,dy)||1,nx=-dy/dl,ny=dx/dl;
g.lineCap='round';g.lineJoin='round';
g.strokeStyle='#1d3b6e';g.lineWidth=5.3;
g.beginPath();g.moveTo(mx,my);g.lineTo(fx,fy);g.stroke();
g.strokeStyle='rgba(180,230,255,.55)';g.lineWidth=2.6;
g.beginPath();g.moveTo(mx+nx*.9,my+ny*.9);g.lineTo(fx+nx*.9,fy+ny*.9);g.stroke();
ov(fx+3.2,fy+.1,3,2.4,'#264d8c');
g.strokeStyle='rgba(235,248,255,.65)';g.lineWidth=.8;
g.beginPath();g.arc(fx+3.2,fy+.1,2.1,-2.6,-.5);g.stroke();
g.strokeStyle='#f4fbff';g.lineWidth=2.2;
g.beginPath();g.moveTo(mx-nx*2.9,my-ny*2.9);g.lineTo(mx+nx*2.9,my+ny*2.9);g.stroke();
g.strokeStyle='rgba(28,68,128,.55)';g.lineWidth=.6;g.stroke();
g.strokeStyle='#bfe6ff';g.lineWidth=1.2;
g.beginPath();g.moveTo(fx-2,fy+2.1);g.lineTo(fx+6.3,fy+2.1);g.stroke();
poly([fx-2.4,fy-.8,fx-6.4,fy-3.2,fx-3.6,fy+.5],'rgba(185,232,255,.78)','rgba(32,82,148,.55)',.5);
}
function ncBow(tx,bl,bc,ce,dr,nl,ny){
const low=ST.pt<2||LZ;
g.lineCap='round';g.lineJoin='round';
for(let q=-1;q<=1;q+=2){
g.save();g.scale(1,q);
g.save();g.translate(bc-2,4);g.rotate(1.9);g.globalAlpha*=.9;g.drawImage(swnCv,-3,-10,bl+2,17);g.restore();
g.strokeStyle='rgba(22,66,128,.75)';g.lineWidth=4.6;
g.beginPath();g.moveTo(bc-1,0);g.quadraticCurveTo(bc,bl*.72,tx,bl);g.quadraticCurveTo(tx-1,bl+4,tx+4,bl+4.5);g.stroke();
g.strokeStyle='rgba(165,222,255,.88)';g.lineWidth=3;g.stroke();
g.strokeStyle='#ffffff';g.lineWidth=.9;g.setLineDash([3,3.4]);g.stroke();g.setLineDash([]);
g.drawImage(swnFk,tx,bl,9,9);
g.restore();
}
swnBall2(ncOrn,tx+4,bl+4,4,M.sin(T*3)*.25+ce*.2,8);
g.drawImage(swnHol,bc-10,-7,18,13.5);
g.strokeStyle='rgba(230,248,255,.9)';g.lineWidth=.9;
g.beginPath();g.moveTo(tx,-bl);g.lineTo(nl,ny);g.lineTo(tx,bl);g.stroke();
if(ST.pt>0){
gl('s',bc,0,10+ce*9,.3+ce*.45);
if(!low)gl('s',tx+2,-bl,9,.45+.2*M.sin(T*4));
if(dr){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.45+ce*.45;g.translate(12,ny);g.rotate(T*2.6);const r=5+ce*5;g.drawImage(swnFk,-r,-r,r*2,r*2);g.restore()}
}
}
function ncSky(){
if(ST.pt<1)return;
const ak=M.min(1,(UD-p.ut)*4)*M.min(1,p.ut*2.5),cy=GY*.3,R=M.max(170,M.min(280,VW*.3));
g.save();g.translate(p.x,cy);g.scale(1,.34);g.globalCompositeOperation='lighter';g.lineCap='round';
g.rotate(T*.5);
g.strokeStyle='rgba(195,236,255,'+.8*ak+')';g.lineWidth=4.2;
g.beginPath();g.arc(0,0,R,0,TAU);g.stroke();
g.lineWidth=2;
g.beginPath();g.arc(0,0,R*.78,0,TAU);g.stroke();
g.rotate(-T*1.1);
g.strokeStyle='rgba(240,250,255,'+.72*ak+')';g.lineWidth=2.4;
g.beginPath();
for(let k=0;k<3;k++){
const a=k*PI/3,ca=M.cos(a)*R*.9,sa=M.sin(a)*R*.9;
g.moveTo(-ca,-sa);g.lineTo(ca,sa);
}
for(let k=0;k<6;k++){
const a=k*PI/3,ca=M.cos(a),sa=M.sin(a),nx=-sa,ny=ca,b=R*.52,s=R*.22;
g.moveTo(ca*b+nx*s,sa*b+ny*s);g.lineTo(ca*(b+s),sa*(b+s));g.lineTo(ca*b-nx*s,sa*b-ny*s);
}
g.stroke();
g.restore();
gl('s',p.x,cy,R*.72,.34*ak);
}
function ncDraw(part){
if(part==0&&p.vt==6&&p.ut>0&&!SPC)ncSky();
const sn=M.min(1,M.abs(p.vx)/190),ph=p.wk,id=M.sin(T*1.9),ce=p.ch,da=p.da,sh=p.sh;
const sx=(1+p.sq*.55)*1.12,sy=(1-p.sq*.55+p.air*M.min(.1,M.abs(p.vy)/6000))*1.12;
const hy=-26-(1-M.abs(M.sin(ph)))*2.4*sn*(1-p.air)+id*.45;
const ln=sn*.04-.02-p.rc*.09+(p.dr?.04+ce*.04:0)-p.vy*p.air*.0001+M.sin(ph)*.02*sn+id*.01*(1-sn);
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
const k=limb(hx,hy,f[0],f[1],.55+M.max(0,-2.3-f[1])*.3,c1,c2,1);
g.strokeStyle='rgba(210,240,255,.28)';g.lineWidth=1.5;
g.beginPath();g.moveTo(hx+1.3,hy);g.lineTo(k[0]+1.3,k[1]);g.lineTo(f[0]+1.3,f[1]-.5);g.stroke();
ncBoot(k[0],k[1],f[0],f[1]);
};
g.save();g.translate(p.x,p.y);g.scale(p.f*sx,sy);
if(part==0){
if(ST.pt>0){
gl('s',0,-28,56+M.sin(T*2.8)*4,.14);
if(ST.pt>1){
g.save();g.translate(0,2);g.scale(1,.22);g.globalCompositeOperation='lighter';g.rotate(T*1.1);
g.strokeStyle='rgba(185,232,255,.38)';g.lineWidth=1.8;g.setLineDash([9,7]);
g.beginPath();g.arc(0,0,42,0,TAU);g.stroke();g.setLineDash([]);
g.restore();
}
}
leg(PI,-1.5,'#132038','#1e3256');
g.save();g.translate(wx,hy);g.rotate(ln);
if(wgT()==1&&p.wa>.01)evWn(p.wa,p.wp);
if(wgT()==2)ev5W();
if(wgT()==3)swnEv();
if(wgT()==4)fwnEv();
const cs=sn*5.5+p.air*3.2+id*.6,cw=M.sin(T*2.3)*1.4+M.sin(T*5.1+1)*.5*sn,cl=14,cx=-9.8-cs+cw-lg*5.2;
g.fillStyle='#1e3d73';
g.beginPath();g.moveTo(-3,-20);
g.quadraticCurveTo(-7-cs*.6,-7,cx,12+cl);
for(let k=1;k<=4;k++){const t=k/4;g.lineTo(lr(cx,3.2,t),12+cl+(k&1?-3.4:1.8)+M.sin(T*3+k)*.8)}
g.lineTo(4.5,-17);g.closePath();g.fill();
g.strokeStyle='rgba(195,236,255,.78)';g.lineWidth=1.3;g.stroke();
g.save();
g.globalAlpha=.46;
g.fillStyle='#d8f2ff';
g.beginPath();g.moveTo(-2.4,-20);
g.quadraticCurveTo(-8.4-cs*.65,-6,cx-2.6,13.5+cl);
for(let k=1;k<=4;k++){const t=k/4;g.lineTo(lr(cx-2.6,3.8,t),13.5+cl+(k&1?-3.8:2)+M.sin(T*3.2+k+.6)*.9)}
g.lineTo(4.8,-17);g.closePath();g.fill();
g.strokeStyle='#ffffff';g.lineWidth=.9;g.stroke();
g.restore();
g.save();g.translate(-5.5,-13);g.rotate(-.38);
for(let k=1;k<=4;k++){const t=k/4;ov(lr(cx,3.2,t),11+cl+(k&1?-3:1.6)+M.sin(T*3+k)*.8,3.4,2.2,'#f4fbff')}
g.drawImage(swnFk,cx+2,cl-4,9,9);g.drawImage(swnFk,cx+7,cl+3,6,6);
g.fillStyle='#244478';g.fillRect(-2.6,-9,5.2,17);
g.strokeStyle='rgba(190,232,255,.65)';g.lineWidth=.6;g.strokeRect(-2.6,-9,5.2,17);
g.fillStyle='#f2f9ff';g.fillRect(-2.8,-9.5,5.6,2.3);
g.strokeStyle='#8ed2ff';g.lineWidth=1.3;
for(let k=0;k<3;k++){g.beginPath();g.moveTo(-1.5+k*1.5,-9);g.lineTo(-2+k*1.8,-14.8);g.stroke()}
g.restore();
const r=ik(-1,shy,BX,BY,11,11,1);
const ex=lr(r[0],-7,da*(1-sh)),ey=lr(r[1],-20,da*(1-sh));
const hx=lr(r[2],BX,da*(1-sh)),hyy=lr(r[3],BY,da*(1-sh));
g.lineCap='round';g.lineJoin='round';g.strokeStyle='#224275';g.lineWidth=4.6;
g.beginPath();g.moveTo(-1,shy);g.lineTo(ex,ey);g.lineTo(hx,hyy);g.stroke();
g.strokeStyle='rgba(180,230,255,.45)';g.lineWidth=2.2;
g.beginPath();g.moveTo(ex,ey);g.lineTo(hx,hyy);g.stroke();
evGv(ex,ey,hx,hyy,'#d8ecff',2.2,5);
g.fillStyle='#2a5494';
g.beginPath();g.moveTo(-5.5,1);g.lineTo(5.5,1);
g.quadraticCurveTo(7,-9,6,-18);g.lineTo(-.5,-21.5);g.lineTo(-6,-18);
g.quadraticCurveTo(-6.5,-9,-5.5,1);g.closePath();g.fill();
g.save();g.globalAlpha=.56;
poly([-5.6,-18,5.8,-18,5.2,-9,0,-4.8,-5.2,-9],'#bfe6ff','rgba(255,255,255,.8)',.75);
g.restore();
g.strokeStyle='#eaf6ff';g.lineWidth=1.7;g.beginPath();g.moveTo(-4,-19);g.lineTo(5.2,-3);g.stroke();
poly([-5.8,1,5.8,1,7.6,9.5,2,8,-1.5,10.5,-7.6,9.5],'#254b87','rgba(210,242,255,.85)',.9);
g.strokeStyle='#f4fbff';g.lineWidth=2.2;
g.beginPath();g.moveTo(-7.6,9.5);g.lineTo(-1.5,10.5);g.lineTo(2,8);g.lineTo(7.6,9.5);g.stroke();
g.fillStyle='#1d3b6e';g.fillRect(-6,-3,12,2.6);
g.fillStyle='#e8f7ff';g.fillRect(1.5,-3.3,2.8,3.2);
g.restore();
}else{
leg(0,1.5,'#192a47','#263f6b');
g.save();g.translate(wx,hy);g.rotate(ln);
const hx=1.3+sn*.6+M.sin(ph-.9)*.5*sn,hyy=-29+id*.3-M.abs(M.sin(ph-.8))*.9*sn*(1-p.air);
g.fillStyle='#244780';
g.beginPath();g.arc(hx,hyy,8.6,0,TAU);g.fill();
g.save();g.globalAlpha=.38;g.fillStyle='#d8f2ff';
g.beginPath();g.arc(hx-.4,hyy-.4,8.6,0,TAU);g.fill();g.restore();
g.fillStyle='#244780';
g.beginPath();g.moveTo(hx-5,hyy-6);
g.quadraticCurveTo(hx-12-sn*3,hyy-1,-13-sn*4+M.sin(T*2.3)*1.3-lg*3,-14-p.air*2);
g.lineTo(hx-3,hyy+6);g.closePath();g.fill();
g.save();g.globalAlpha=.46;g.fillStyle='#bfe6ff';
g.beginPath();g.moveTo(hx-5,hyy-5.5);
g.quadraticCurveTo(hx-13-sn*3,hyy+.5,-15-sn*4+M.sin(T*2.6+1)*1.5-lg*3,-11.5-p.air*2);
g.lineTo(hx-3.5,hyy+5.5);g.closePath();g.fill();g.restore();
g.fillStyle='#0d1524';g.beginPath();g.ellipse(hx+3.6,hyy+.6,4.6,5.2,0,0,TAU);g.fill();
g.save();
g.beginPath();g.ellipse(hx+3.6,hyy+.6,4.6,5.2,0,0,TAU);g.clip();
g.globalAlpha=.84;g.fillStyle='#e6f5ff';
g.beginPath();g.moveTo(hx-2,hyy+2.8);g.quadraticCurveTo(hx+3.2,hyy+1,hx+9,hyy+1.4);g.lineTo(hx+9,hyy+7);g.lineTo(hx-2,hyy+7);g.closePath();g.fill();
g.strokeStyle='#6bb8f0';g.lineWidth=.8;g.stroke();
g.globalAlpha=1;
g.restore();
const ey=hyy-.6-(p.vy<-100&&p.air>.5?1:0),eh=p.bl<0?.3:1.75;
g.fillStyle='#ffffff';
g.beginPath();g.ellipse(hx+6.4,ey,1.2,eh,0,0,TAU);g.fill();
g.beginPath();g.ellipse(hx+2.8,ey,1.2,eh,0,0,TAU);g.fill();
g.strokeStyle='#6ec8ff';g.lineWidth=.55;
g.beginPath();g.ellipse(hx+6.4,ey,1.2,eh,0,0,TAU);g.stroke();
g.beginPath();g.ellipse(hx+2.8,ey,1.2,eh,0,0,TAU);g.stroke();
if(ST.pt>0)gl('s',hx+4.6,ey,8,.36);
g.strokeStyle='#f2f9ff';g.lineWidth=1.8;
g.beginPath();g.arc(hx,hyy,8.6,-2.55,-.35);g.stroke();
g.save();g.translate(hx+.6,hyy-7.6);g.rotate(-.06);
if(ST.pt>0)gl('s',0,-6,19,.34+.1*M.sin(T*3));
const cr=g.createLinearGradient(0,-13,0,2);
cr.addColorStop(0,'rgba(255,255,255,.96)');cr.addColorStop(.55,'rgba(150,216,255,.72)');cr.addColorStop(1,'rgba(70,140,230,.9)');
g.beginPath();g.moveTo(-8.5,1);g.lineTo(-10,-8.5);g.lineTo(-5.4,-4.6);g.lineTo(-4,-11);g.lineTo(-1.6,-6);g.lineTo(0,-14.5);g.lineTo(1.6,-6);g.lineTo(4,-11);g.lineTo(5.4,-4.6);g.lineTo(10,-8.5);g.lineTo(8.5,1);g.quadraticCurveTo(0,3.6,-8.5,1);g.closePath();
g.fillStyle=cr;g.fill();g.strokeStyle='#f4fbff';g.lineWidth=.9;g.stroke();
g.strokeStyle='#2f6fc0';g.lineWidth=1;g.beginPath();g.moveTo(-8,-1.2);g.quadraticCurveTo(0,1.2,8,-1.2);g.stroke();
for(const [x,y] of [[-10,-9],[-4,-11.6],[4,-11.6],[10,-9]])ov(x,y,1.3,1.3,'#ffffff');
ov(-4.6,.4,1.2,1.2,'#e8f8ff');ov(4.6,.4,1.2,1.2,'#e8f8ff');ov(0,.2,2,2.2,'#2f86e8');ov(-.6,-.5,.7,.7,'#ffffff');
g.drawImage(swnFk,-3,-17,6,6);
g.restore();
ncCollar(hx,hyy);
const r=ik(1.5,shy,FX,FY,11,11,1);
g.lineCap='round';g.lineJoin='round';g.strokeStyle='#2c599c';g.lineWidth=4.8;
g.beginPath();g.moveTo(1.5,shy);g.lineTo(r[0],r[1]);g.lineTo(r[2],r[3]);g.stroke();
g.strokeStyle='rgba(215,244,255,.45)';g.lineWidth=2;
g.beginPath();g.moveTo(r[0],r[1]);g.lineTo(r[2],r[3]);g.stroke();
const HX=r[2],HY=r[3];
g.save();g.globalAlpha=.74;
ov(1.5,shy-.5,7.4,5.2,'#bfe6ff',.2);
g.strokeStyle='#ffffff';g.lineWidth=.9;
g.beginPath();g.ellipse(1.5,shy-.5,7.4,5.2,.2,3.4,5.8);g.stroke();
g.save();g.translate(2,shy-1);g.rotate(-.5);g.drawImage(swnCv,-4,-9,19,10);g.restore();
g.restore();
if(sh<.98&&p.ga<.98){
g.save();g.globalAlpha=(1-sh)*(1-p.ga);g.translate(HX,HY);g.rotate(lr(.95,0,da));g.translate(-3,0);
const tx=-1-ce*3.5,nl=lr(tx+M.sin(T*70)*p.rc*2.5,BX-HX+3,da),ny=lr(0,BY-HY,da),bl=24.5,bc=12.5;
ncBow(tx,bl,bc,ce,p.dr,nl,ny);
if(p.dr){
g.save();g.translate(0,ny);
g.strokeStyle='rgba(24,68,132,.55)';g.lineWidth=2.6;
g.beginPath();g.moveTo(nl,0);g.lineTo(6,0);g.stroke();
g.strokeStyle='rgba(175,230,255,.86)';g.lineWidth=1.8;
g.beginPath();g.moveTo(nl,0);g.lineTo(6,0);g.stroke();
g.strokeStyle='#ffffff';g.lineWidth=.75;
g.beginPath();g.moveTo(nl+2,-.35);g.lineTo(6,-.35);g.stroke();
poly([14.5,0,6.8,-3.6,3.5,-1.5,6.2,0,3.5,1.5,6.8,3.6],'rgba(235,250,255,.92)','rgba(24,68,132,.6)',.5);
for(let s=-1;s<=1;s+=2){
g.save();g.scale(1,s);
poly([nl+4.8,-.4,nl+3.2,-3.6,nl-2.4,-3.6,nl-.6,-.4],'rgba(165,225,255,.82)','rgba(24,68,132,.5)',.45);
g.restore();
}
if(ST.pt>0)gl('s',10,0,7+ce*13,ce*.85+.15);
g.restore();
}
g.restore();
}
evGv(r[0],r[1],HX,HY,'#e4f4ff',2.4,5);
if(sh>.02){
g.save();g.translate(HX+3,HY-1);g.scale(sh,sh);
g.fillStyle='rgba(175,228,255,.78)';g.strokeStyle='#ffffff';g.lineWidth=1.6;
g.beginPath();g.ellipse(0,0,11.5,16.5,0,0,TAU);g.fill();g.stroke();
ncStar(0,0,7.5,T*1.4,'#ffffff',1.1);
g.restore();
if(ST.pt>0)gl('s',HX+3,HY,26+p.sf*16,(.16+.05*M.sin(T*3))*sh+p.sf*.6);
}
g.restore();
}
g.restore();
if(part==0){
const nx=1.5,ny=-21;
const ux=nx*M.cos(ln)-ny*M.sin(ln),uy=nx*M.sin(ln)+ny*M.cos(ln)+hy;
upSf(DT,p.x+p.f*sx*ux,p.y+sy*uy);
}
}
function ncArrowBody(ae,ph){
g.lineCap='round';g.lineJoin='round';
for(const q of [-1,1]){g.save();g.translate(-24,0);g.scale(-1,q);g.drawImage(swnCv,-3,-1,16,8);g.restore()}
g.strokeStyle='rgba(20,58,118,.7)';g.lineWidth=3.4;
g.beginPath();g.moveTo(-30,0);g.lineTo(2,0);g.stroke();
g.strokeStyle='#eef9ff';g.lineWidth=2.4;g.stroke();
g.strokeStyle='#4fa8ee';g.lineWidth=.9;
g.beginPath();
for(let x=-28;x<0;x+=4){g.moveTo(x,-1);g.lineTo(x+2,1)}
g.stroke();
g.drawImage(swnFk,-34,-6,12,12);
const P0=[];
for(let k=0;k<10;k++){const a=k*PI/5,r=k&1?3:k==0?10:6.6;P0.push(6+M.cos(a)*r,M.sin(a)*r)}
poly(P0,'rgba(205,238,255,.9)','rgba(32,92,170,.85)',.7);
poly([4,0,7,-2,15,0,7,2],'#ffffff',null,0);
}
function ncArrowSpr(){
if(!NC_SPR){
GX.flush();
NC_SPR=GX.make(96,40,x=>{
const o=g;g=x;x.scale(2,2);x.translate(36,10);
ncArrowBody(AE[6],.8);
g=o;
});
}
return NC_SPR;
}
function ncFx(x,y,d,a,c,m){
const an=d>0?a:PI-a,u=.6+c*.6+(m>1?.3:0),low=ST.pt<2||LZ,cap=low?120:240;
if(ST.pt>0&&P.length<cap){
const n1=low?3:6,n2=low?2:4+M.floor(c*3);
for(let i=0;i<n1;i++)P.push({t:6,x,y,vx:0,vy:0,l:.3,m:.3,r:4.5+c*2.8,c:'195,236,255',gv:0,dg:0,an:an+(i-(n1-1)*.5)*.13,ln:rnd(95,200)*u});
for(let i=0;i<n2;i++){
const l=rnd(.6,1.15);
P.push({t:10,x,y,vx:d*rnd(60,210),vy:rnd(-110,40),l,m:l,r:rnd(3.2,5.6),c:'220,245,255',gv:45,dg:1.3,an:rnd(0,TAU),sp:rnd(-9,9)});
}
}
ring(x,y,'185,232,255',(38+c*38)*u);
if(!low)ring(x,y,'255,255,255',(22+c*22)*u);
sp(1,x,y,0,0,.28,(84+c*60)*u,'s');
shake=M.max(shake,2+c*2.8);
}
function ncTrP(a,dt){
if(!ST.pt)return;
const low=ST.pt<2||LZ,cap=low?120:230;
if(a.ul&&M.random()>(low?.12:.28))return;
if(P.length>=cap)return;
const hp=a.hp=(a.hp||0)+dt*22,nx=-M.sin(a.an),ny=M.cos(a.an),o=M.sin(hp)*(4+a.c*6);
sp(1,a.x+nx*o,a.y+ny*o,0,0,.24,7+a.c*5,'s');
if(!a.ul&&M.random()<(low?.12:.28)){
const l=rnd(.5,.95);
P.push({t:10,x:a.x,y:a.y,vx:rnd(-24,24),vy:rnd(-24,24),l,m:l,r:rnd(2.4,4),c:'220,245,255',gv:24,dg:1,an:rnd(0,TAU),sp:rnd(-8,8)});
}
}
function ncTr(a){
const t=a.tr,n=t.length,sd=ST.pt<2?2:1;
if(n<3)return;
const w=1+a.c*.85;
g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';
g.globalAlpha=.18;g.strokeStyle='rgb(175,228,255)';g.lineWidth=8.5*w;
g.beginPath();g.moveTo(t[0].x,t[0].y);
for(let i=1;i<n;i++)g.lineTo(t[i].x,t[i].y);
g.lineTo(a.x,a.y);if(ST.pt>1)g.stroke();
g.strokeStyle='rgb(230,248,255)';
for(let i=1;i<=n;i+=sd){
const pa=t[M.max(0,i-2)],pb=i<n?t[i]:a,pc=t[M.max(0,i-sd)],k=i/n,dx=pb.x-pa.x,dy=pb.y-pa.y,dl=M.hypot(dx,dy)||1,nx=-dy/dl,ny=dx/dl;
const h0=(i-1)*.75+T*22,h1=i*.75+T*22,o0=M.sin(h0)*(1+(k-1/n)*5)*w,o1=M.sin(h1)*(1+k*5)*w;
g.globalAlpha=.28+.58*k;g.lineWidth=(.6+k*1.8)*w;
g.beginPath();g.moveTo(pc.x+nx*o0,pc.y+ny*o0);g.lineTo(pb.x+nx*o1,pb.y+ny*o1);g.stroke();
}
if(!a.ul&&ST.pt>1){
g.globalAlpha=.75;
ncStar(a.x,a.y,9+a.c*6,T*10,'#ffffff',1.1);
}
g.restore();
if(!a.ul&&ST.pt>1){
gl('w',a.x,a.y,15+a.c*9,.7,2);
gl('s',a.x,a.y,30+a.c*18,.5,2);
}
}
function ncLand(a){
ring(a.x,GY,'185,232,255',a.ul?28:46);
sp(1,a.x,GY-6,0,0,.28,a.ul?42:76,'s');
if(!a.ul&&ST.pt>0&&P.length<230){
P.push({t:7,x:a.x,y:GY,vx:0,vy:0,l:.42,m:.42,r:28,c:'185,232,255',gv:0,dg:0,ln:GY+10});
}
}
function ncHit(x,y,a){
const u=a.ul?.5:1,r=a.c,c='185,232,255',low=ST.pt<2||LZ,cap=low?120:240;
ring(x,y,c,(54+r*46)*u);
if(!low)ring(x,y,'255,255,255',(30+r*26)*u);
sp(1,x,y,0,0,.28,(96+r*54)*u,'s');
if(ST.pt>0&&P.length<cap){
const n=a.ul?2:(low?4:8);
for(let i=0;i<n;i++)P.push({t:6,x,y,vx:0,vy:0,l:.28,m:.28,r:4.4,c,gv:0,dg:0,an:rnd(0,TAU),ln:rnd(38,98)*(.6+u*.6)});
if(!a.ul){
if(!low)P.push({t:7,x,y:GY,vx:0,vy:0,l:.46,m:.46,r:38,c,gv:0,dg:0,ln:GY+10});
const sn=low?2:5;
for(let i=0;i<sn;i++){
const l=rnd(.6,1.1);
P.push({t:10,x,y,vx:rnd(-170,170),vy:rnd(-210,-40),l,m:l,r:rnd(3.4,5.6),c:'220,245,255',gv:130,dg:1.1,an:rnd(0,TAU),sp:rnd(-9,9)});
}
}
}
if(!a.ul)shake=M.max(shake,2.2+r*1.8);
}
function ncUFx(){
const c='185,232,255',low=ST.pt<2||LZ;
if(ST.pt>0&&P.length<230){
const nP=low?5:10,nR=low?10:20,nS=low?6:16;
for(let i=0;i<nP;i++){const l=rnd(.8,1.3);P.push({t:7,x:cam+VW*(i+.5)/nP+rnd(-26,26),y:GY,vx:0,vy:0,l,m:l,r:rnd(44,86),c,gv:0,dg:0,ln:GY+30})}
for(let i=0;i<nR;i++)P.push({t:6,x:p.x,y:p.y-30,vx:0,vy:0,l:.55,m:.55,r:5.2,c,gv:0,dg:0,an:i/nR*TAU,ln:rnd(150,360)});
for(let i=0;i<nS;i++){const b=rnd(0,TAU),v=rnd(120,340),l=rnd(.9,1.5);P.push({t:10,x:p.x,y:p.y-30,vx:M.cos(b)*v,vy:M.sin(b)*v-80,l,m:l,r:rnd(4,7.2),c:'225,246,255',gv:110,dg:1.2,an:rnd(0,TAU),sp:rnd(-8,8)})}
}
ring(p.x,GY-4,'255,255,255',390);ring(p.x,GY-4,c,280);ring(p.x,p.y-30,c,145);
sp(1,p.x,p.y-30,0,0,.65,220,'s');
FXA.fl=.75;FXA.fc=c;shake=15;
}
function ncUSt(dt){
if(!ST.pt)return;
const low=ST.pt<2||LZ,cap=low?130:235;
if(M.random()<dt*(low?4:8)){
const x=rnd(cam,cam+VW);
if(P.length<cap)P.push({t:7,x,y:GY,vx:0,vy:0,l:.46,m:.46,r:rnd(24,48),c:'185,232,255',gv:0,dg:0,ln:GY+20});
ring(x,GY-3,'185,232,255',66);
sp(1,x,GY-4,0,0,.28,86,'s');dust(x,GY,3,85);
shake=M.max(shake,2);
}
if(M.random()<dt*(low?6:14)&&P.length<cap){
const l=rnd(.75,1.25);
P.push({t:10,x:rnd(cam,cam+VW),y:-20,vx:rnd(-28,28),vy:rnd(290,480),l,m:l,r:rnd(3.6,6.4),c:'225,246,255',gv:0,dg:0,an:rnd(0,TAU),sp:rnd(-7,7)});
}
}
