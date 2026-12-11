const SHG=(()=>{const r=g.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,'rgba(2,4,12,1)');r.addColorStop(.55,'rgba(2,4,12,.5)');r.addColorStop(1,'rgba(2,4,12,0)');return r})();
const FXS=GX.slot(1024,1032),fxc=(x,y,w,h)=>({u0:(FXS.x+x+.5)/2048,u1:(FXS.x+x+w-.5)/2048,v0:(FXS.y+y+.5)/2048,v1:(FXS.y+y+h-.5)/2048,w:w,h:h});
GX.load(FXS,'wg of archer/bg/fx.png');
const MGS=fxc(0,0,256,256),SGS=fxc(258,0,256,256),VB=fxc(0,258,700,164),VS=[fxc(0,424,700,164),fxc(0,590,700,164)],MPS=fxc(702,590,128,128),VGS=fxc(832,590,128,128),CLD=fxc(0,756,1024,120),MOO=fxc(0,878,96,96),SUN=fxc(98,878,72,72),MS=fxc(172,878,512,64),vkPF=[fxc(686,878,64,64),fxc(752,878,64,64)],guCT=fxc(400,976,512,48),BTS=[],FLS=[];
for(let i=0;i<8;i++)BTS.push(fxc(i*50,976,48,56));
for(let i=0;i<4;i++)FLS.push(fxc(914+i*18,976,16,28));
GL.a=fxc(818,878,64,64);GL.g=fxc(884,878,64,64);GL.f=fxc(950,878,64,64);
function shd(x,w,a){
if(ST.gq<2)return;
g.save();g.translate(x-w*.2,GY+1);g.scale(w,w*.2);g.globalAlpha=a;g.fillStyle=SHG;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore();
}
const CLP=[{y:.03,h:.3,w:2200,p:.015,s:7,a:.5,o:0},{y:.14,h:.26,w:1900,p:.03,s:12,a:.4,o:900}];
const RN=1;
const stq=()=>ST.gq<1?20:ST.gq<2?36:60;
let wkey='',WS={};
function wsRs(){
const k=GY+'|'+VH;
if(k==wkey)return;
wkey=k;
const sk=g.createLinearGradient(0,0,0,GY);
sk.addColorStop(0,'#080b20');sk.addColorStop(.25,'#141838');sk.addColorStop(.45,'#26264f');sk.addColorStop(.65,'#433b6e');sk.addColorStop(.82,'#6e5f93');sk.addColorStop(1,'#9d8bb0');
const fg=g.createLinearGradient(0,GY-130,0,GY);
fg.addColorStop(0,'rgba(150,134,194,0)');fg.addColorStop(1,'rgba(150,134,194,.4)');
const gh=g.createLinearGradient(0,GY,0,GY+70);
gh.addColorStop(0,'rgba(130,114,176,.3)');gh.addColorStop(1,'rgba(130,114,176,0)');
WS={sk,fg,gh};
}
const BKM={m0:[118,402],m1:[162,358],h0:[183,337],h1:[214,306],h2:[208,312],g0:[236,181],g1:[315,105],g2:[340,80],g3:[377,43],s0:[169,251],s1:[233,187],s2:[306,114],s3:[330,90],v0:[264,156],v1:[333,87],tr:[0,436],r0:[423,94],gg:[415,105],gf:[335,169],ng:[415,105],nf:[331,179],arG:[416,144],vkG:[416,144],vkC:[416,104]},BKI={};
function slB(n,f,w){
let s=BKI[n];
if(!s)s=BKI[n]=GX.ext('wg of archer/bg/'+n+'.png',2048,BKM[n][1]);
if(!s.ok)return;
const P=2048,o=cam*f,b=w?cam:0,k=VH/520,y=BKM[n][0]*k,h=BKM[n][1]*k;
for(let i=M.floor(o/P);i*P<o+VW;i++){const x=i*P-o+b;if(i&1)g.drawImage(s,x+P,y,-P,h);else g.drawImage(s,x,y,P,h)}
}
function mist(y,h,tw,sp,off,a){
if(ST.gq<2)return;
g.globalAlpha=a;
const x0=-((((off+T*sp)%tw)+tw)%tw);
for(let x=x0;x<VW;x+=tw)g.drawImage(MS,x,y,tw,h);
g.globalAlpha=1;
}
const RL=[
{n:14,q:14,sp:330,sv:150,ln:7,lv:8,al:.08,lw:.7,sl:.14,ey:.72,o:1000},
{n:16,q:15,sp:430,sv:200,ln:10,lv:11,al:.12,lw:.85,sl:.18,ey:.86,o:2000},
{n:18,q:17,sp:520,sv:260,ln:14,lv:16,al:.16,lw:1,sl:.22,ey:1,o:0}
];
function rain(){
if(!RN||ST.pt<2)return;
const w=VW+120;
for(const R of RL){
const n=R.n+ST.pt*R.q,ey=GY*R.ey;
g.strokeStyle='rgba(196,200,238,'+R.al+')';g.lineWidth=R.lw;g.beginPath();
for(let i=0;i<n;i++){
const sp=R.sp+hs(i+R.o+840)*R.sv,ln=R.ln+hs(i+R.o+850)*R.lv,x=((hs(i+R.o+800)*w+T*sp*R.sl)%w+w)%w-60,y=((hs(i+R.o+820)*ey+T*sp)%ey+ey)%ey;
g.moveTo(x,y);g.lineTo(x+ln*R.sl,y+ln);
}
g.stroke();
}
}
function skyCl(){
if(ST.gq<2)return;
for(const C of CLP){
const tw=C.w,x0=(((T*C.s-cam*C.p+C.o)%tw)+tw)%tw-tw;
g.globalAlpha=C.a;
for(let x=x0;x<VW;x+=tw)g.drawImage(CLD,x,GY*C.y,tw,GY*C.h);
}
g.globalAlpha=1;
}
function skyBt(){
const my=GY*.26,cy=VW+200;
for(let i=0;i<8;i++){
const pc=cy*(7+hs(i+990)*4),sp=28+hs(i+950)*18,x=((hs(i+940)*pc+T*sp-cam*.02)%pc+pc)%pc-100;
if(x>VW+60)continue;
const u=.7+hs(i+970)*.35,ph=T*(11+hs(i+980)*5)+i*2.3,y=my+32+hs(i+960)*GY*.09+M.sin(T*.9+i*1.7)*3+M.sin(ph)*.35*u;
g.drawImage(BTS[M.floor(ph/TAU%1*8)],x-12*u,y-19*u,24*u,28*u);
}
}
let arK='',arF=null,arN=null,arY=0,arW=0,arH=0,arS=null,dkS=null,dkG=null;
const arP=480;
function bgBd(){
const k=GY+'|'+VH;
if(k==arK)return;
arK=k;
const nY=M.round(GY*.58);
arY=nY;arH=GY-nY;arW=GY*.62-nY+12;
if(!arF){arF=GX.ext('wg of archer/bg/arF.png',arP,416);arN=GX.ext('wg of archer/bg/arN.png',arP,175)}
arS=g.createLinearGradient(0,0,0,GY);
arS.addColorStop(0,'#10132f');arS.addColorStop(.5,'#3c2d55');arS.addColorStop(1,'#b3623f');
dkS=g.createLinearGradient(0,0,0,GY);
dkS.addColorStop(0,'#03050a');dkS.addColorStop(1,'#0a0f18');
dkG=g.createLinearGradient(0,GY,0,VH);
dkG.addColorStop(0,'#0b1118');dkG.addColorStop(1,'#04070b');
}
function bgAr(){
bgBd();
g.fillStyle=arS;g.fillRect(0,0,VW,VH);
const fx=-((((cam*.1)%arP)+arP)%arP);
if(arF.ok)for(let t=fx;t<VW;t+=arP)g.drawImage(arF,t,0,arP+1,GY);
const nx=-((((cam*.3)%arP)+arP)%arP);
if(arN.ok)for(let t=nx;t<VW;t+=arP)g.drawImage(arN,t,arY,arP+1,arH);
for(let t=nx;t<VW+arP;t+=arP)for(let k=0;k<6;k+=2){
const x=t+80*k;
if(x<-60||x>VW+60)continue;
const y=arY+arW+30,fl=.8+.2*M.sin(T*9+k*1.7)*M.sin(T*5.3+k);
gl('a',x,y+8,64,.16*fl);
gl('f',x,y-4,24,.6*fl);
g.fillStyle='#ffb14a';g.beginPath();g.moveTo(x-2.6,y);g.quadraticCurveTo(x-3,y-6*fl,x,y-11*fl);g.quadraticCurveTo(x+3,y-6*fl,x+2.6,y);g.fill();
g.fillStyle='#fff0b0';g.beginPath();g.moveTo(x-1.2,y);g.quadraticCurveTo(x-1.4,y-3*fl,x,y-5.5*fl);g.quadraticCurveTo(x+1.4,y-3*fl,x+1.2,y);g.fill();
}
}
function bgDk(){
bgBd();
g.fillStyle=dkS;g.fillRect(0,0,VW,VH);
}
function grDk(){
bgBd();
g.fillStyle=dkG;g.fillRect(cam-40,GY,VW+80,VH-GY+40);
g.fillStyle='rgba(120,140,180,.18)';g.fillRect(cam-40,GY,VW+80,1);
}
function guCl(){
for(const C of[[.06,.12,1500,6,.55,0],[.2,.1,1200,10,.4,500]]){
const tw=C[2],x0=(((T*C[3]-cam*.01+C[5])%tw)+tw)%tw-tw;
g.globalAlpha=C[4];
for(let x=x0;x<VW;x+=tw)g.drawImage(guCT,x,GY*C[0],tw,GY*C[1]);
}
g.globalAlpha=1;
}
function guHz(a){
const q=g.createLinearGradient(0,GY*.6,0,GY);
q.addColorStop(0,'rgba(248,206,152,0)');q.addColorStop(1,'rgba(248,206,152,'+a+')');
g.fillStyle=q;g.fillRect(0,GY*.6,VW,GY*.4+1);
}
function bgGu(){
const sk=g.createLinearGradient(0,0,0,GY);
sk.addColorStop(0,'#2f5d95');sk.addColorStop(.3,'#5b8fc3');sk.addColorStop(.55,'#a9c4d6');sk.addColorStop(.75,'#f3d5a6');sk.addColorStop(.9,'#f6bf82');sk.addColorStop(1,'#f0a466');
g.fillStyle=sk;g.fillRect(0,0,VW,VH);
const mw=VW+200,mx=((VW*.7-cam*.02)%mw+mw)%mw-100,my=GY*.6;
g.drawImage(SGS,mx-GY*.9,my-GY*.9,GY*1.8,GY*1.8);
g.drawImage(SUN,mx-18,my-18,36,36);
guCl();
slB('g0',.04);
guHz(.45);
slB('g1',.08);
guHz(.3);
slB('g2',.18);
slB('g3',.32);
}
let fgS=0;
function skHz(c,a){
const q=g.createLinearGradient(0,GY*.55,0,GY);
q.addColorStop(0,'rgba('+c+',0)');q.addColorStop(1,'rgba('+c+','+a+')');
g.fillStyle=q;g.fillRect(0,GY*.55,VW,GY*.45+1);
}
function snFl(n,o,z,al,sp,ox){
g.fillStyle='rgba(255,255,255,'+al+')';
for(let i=0;i<n;i++){
const x=((hs(i+o+2000)*VW+M.sin(T*.7+i)*14+T*10*(.4+hs(i+o+2010)))%VW+VW)%VW+ox,y=((hs(i+o+2020)*VH+T*sp*(.6+hs(i+o+2030)*.8))%VH+VH)%VH,r=z*(.6+hs(i+o+2040)*.9);
g.fillRect(x,y,r,r);
}
}
function bgSn(){
const sk=g.createLinearGradient(0,0,0,GY),mw=VW+200,mx=((VW*.7-cam*.02)%mw+mw)%mw-100;
sk.addColorStop(0,'#1d2f66');sk.addColorStop(.3,'#3d4f95');sk.addColorStop(.55,'#8a79ad');sk.addColorStop(.75,'#e0a3b4');sk.addColorStop(.9,'#f3c0a4');sk.addColorStop(1,'#f8d7ae');
g.fillStyle=sk;g.fillRect(0,0,VW,VH);
g.fillStyle='#e8eeff';
for(let i=0;i<30;i++){
const x=((hs(i)*VW*1.4-cam*.02)%VW+VW)%VW,y=hs(i+99)*GY*.4;
g.globalAlpha=(.15+.5*M.abs(M.sin(T*(.5+hs(i+5))+i)))*(1-y/(GY*.45));g.fillRect(x,y,1.4,1.4);
}
g.globalAlpha=1;
g.globalAlpha=.55;g.drawImage(SGS,mx-GY*.8,GY*.14,GY*1.6,GY*1.2);g.globalAlpha=1;
slB('s0',.03);
skHz('246,200,180',.35);
slB('s1',.08);
skHz('246,200,180',.3);
slB('s2',.14);
slB('s3',.26);
snFl([16,52,100][ST.pt],0,1.6,.8,34,0);
}
function fgOb(){
if(ST.bg!=3&&ST.bg!=4)return;
const q=slA,c=g;
if(q)g=slO;
slB(ST.bg==3?'gf':'nf',1,1);
if(q)g=c;
}
function vkEm(n,o,ox){
g.save();g.globalCompositeOperation='lighter';
for(let i=0;i<n;i++){
const sp=14+hs(i+o+2500)*26,x=((hs(i+o+2510)*VW+M.sin(T*.8+i)*12+T*6)%VW+VW)%VW+ox,y=VH-((hs(i+o+2520)*VH+T*sp)%VH),a=(.25+.6*hs(i+o+2530))*(.6+.4*M.sin(T*4+i));
g.fillStyle='rgba(255,'+(120+M.floor(hs(i+o+2540)*90))+',50,'+a.toFixed(2)+')';g.fillRect(x,y,1.8,1.8);
}
g.restore();
}
function vkVl(){
const st=1100,sh=cam*.05,B=GY*.82,i0=M.floor(sh/st)-1,i1=M.ceil((sh+VW)/st)+1;
for(let i=i0;i<=i1;i++){
const xc=i*st+300+hs(i+1810)*300-sh,W=620+hs(i+1820)*160,H=GY*(.34+hs(i+1830)*.08),cw=W*.07,yt=B-H;
g.drawImage(VB,xc-W*.5,yt,W,H*1.025);
g.drawImage(VGS,xc-W*.3,yt-W*.22,W*.6,W*.44);
g.globalAlpha=.75+.25*M.sin(T*2+i);
g.drawImage(VS[i&1],xc-W*.5,yt,W,H*1.025);
g.globalAlpha=1;
for(let k=0;k<9;k++){
const t=(T*.045+k/9)%1,r=26+t*84,x=xc+cw*.4+t*W*.22+M.sin(T*.4+k*2)*8*t-r,y=yt-t*GY*.55-r,a=M.pow(M.sin(PI*t),.7);
g.globalAlpha=a*.85;g.drawImage(vkPF[0],x,y,r*2,r*2);
g.globalAlpha=a*(1-t)*.6;g.drawImage(vkPF[1],x,y+r*.3,r*2,r*2);
}
g.globalAlpha=1;
}
}
function bgVk(){
const sk=g.createLinearGradient(0,0,0,GY);
sk.addColorStop(0,'#0b0810');sk.addColorStop(.35,'#1f0e18');sk.addColorStop(.6,'#4a1a1c');sk.addColorStop(.8,'#8c3419');sk.addColorStop(.93,'#d2561f');sk.addColorStop(1,'#f08a2e');
g.fillStyle=sk;g.fillRect(0,0,VW,VH);
vkVl();
skHz('210,90,40',.3);
slB('v0',.1);
skHz('210,90,40',.18);
slB('v1',.22);
vkEm([14,36,70][ST.pt],0,0);
}
function grVk(){
slB('vkG',1,1);
g.globalAlpha=.7+.3*M.sin(T*2);
slB('vkC',1,1);
g.globalAlpha=1;
vkEm([6,16,28][ST.pt],600,cam);
}
function bg(){
if(ST.bg==1){bgAr();return}
if(ST.bg==2){bgDk();return}
if(ST.bg==3){bgGu();return}
if(ST.bg==4){bgSn();return}
if(ST.bg==5){bgVk();return}
wsRs();
g.fillStyle=WS.sk;g.fillRect(0,0,VW,VH);
g.fillStyle='#e4eaff';
for(let i=0,sn=stq();i<sn;i++){
const x=((hs(i)*VW*1.4-cam*.02)%VW+VW)%VW,y=hs(i+99)*GY*.58,z=hs(i+3)>.88?1.7:1;
g.globalAlpha=(.2+.55*M.abs(M.sin(T*(.5+hs(i+5))+i)))*(1-y/(GY*.7));g.fillRect(x,y,z,z);
}
g.globalAlpha=1;
const mw=VW+200,mx=((VW*.78-cam*.02)%mw+mw)%mw-100,my=GY*.26;
if(ST.gq>1)g.drawImage(MGS,mx-500,my-500,1000,1000);
g.drawImage(MOO,mx-24,my-24,48,48);
skyCl();skyBt();
slB('m0',.035);mist(GY*.56,GY*.16,880,3,0,.5);slB('m1',.08);slB('h0',.12);slB('h1',.28);slB('h2',.5);
g.fillStyle=WS.fg;g.fillRect(0,GY-130,VW,130);
rain();
}
function splash(){
if(!RN)return;
const n=12+ST.pt*14,w=VW+120,sd=.38,hits=[];
g.save();g.lineWidth=1;g.lineCap='round';
g.strokeStyle='rgba(196,200,238,.2)';g.beginPath();
for(let i=0;i<n;i++){
const sp=520+hs(i+840)*260,fl=60+hs(i+870)*70,ft=fl/sp,pd=ft+sd+hs(i+880)*.5,tt=T+hs(i+890)*pd*7,c=M.floor(tt/pd),p=tt-c*pd;
const lx=hs(i+c*3.7+900)*w-60+cam,ly=GY+5+hs(i+c*2.9+910)*(VH-GY-12);
if(p<ft){
const yh=ly-fl+p*sp,xh=lx-(ly-yh)*.22,ln=14+hs(i+850)*16;
g.moveTo(xh-ln*.22,yh-ln);g.lineTo(xh,yh);
}else if(p<ft+sd)hits.push([lx,ly,(p-ft)/sd,i,c]);
}
g.stroke();
for(const h of hits){
const x=h[0],y=h[1],a=h[2],i=h[3],c=h[4],f=1-a,t=a*sd;
g.strokeStyle='rgba(196,204,244,'+(.34*f).toFixed(3)+')';
g.beginPath();g.ellipse(x,y,2+a*10,.8+a*3,0,0,TAU);g.stroke();
g.fillStyle='rgba(214,220,250,'+(.55*f).toFixed(3)+')';
for(let k=0;k<3;k++){
const vx=(hs(i+c*1.3+k*5+920)-.5)*50,vy=60+hs(i+c*1.7+k*5+930)*50;
g.fillRect(x+vx*t-.6,y-(vy*t-210*t*t)-.6,1.3,1.3);
}
}
g.restore();
}
function ground(){
if(ST.bg==1){slB('arG',1,1);return}
if(ST.bg==2){grDk();return}
if(ST.bg==3){slB('gg',1,1);return}
if(ST.bg==4){slB('ng',1,1);g.save();g.lineWidth=1.2;g.lineCap='round';snFl([8,20,34][ST.pt],500,2.4,.9,60,cam);g.restore();return}
if(ST.bg==5){grVk();return}
g.fillStyle=gGr;g.fillRect(cam-40,GY,VW+80,VH-GY+40);
g.fillStyle=WS.gh;g.fillRect(cam-40,GY,VW+80,70);
const mw=VW+200,mx=((VW*.78-cam*.02)%mw+mw)%mw-100,ph=VH-GY;
g.drawImage(MPS,cam+mx-VW*.42,GY+ph*.28-ph*.62,VW*.84,ph*1.24);
g.fillStyle='rgba(176,202,240,.3)';g.fillRect(cam-40,GY,VW+80,1);
g.fillStyle='rgba(0,2,8,.3)';g.fillRect(cam-40,GY+1,VW+80,2);
slB('r0',1,1);
splash();slB('tr',1,1);
}
const FF=[];
for(let i=0;i<10;i++)FF.push({x:hs(i)*1000,y:hs(i+40),s:.6+hs(i+80),ph:hs(i+120)*TAU});
function fireflies(){
for(let fi=0,fn=FF.length*[.3,.6,1][ST.pt]|0;fi<fn;fi++){const f=FF[fi];
const x=(((f.x-cam*.8+M.sin(T*.5*f.s+f.ph)*30)%VW)+VW)%VW,y=GY-20-f.y*190+M.cos(T*.7*f.s+f.ph*1.3)*20;
const a=.25+.75*M.pow(M.sin(T*f.s*1.4+f.ph),2);
gl('g',x,y,8,a*.55);
g.fillStyle='rgba(230,250,220,'+a*.9+')';g.fillRect(x-.6,y-.6,1.2,1.2);
}
}

function fxGr(){
if(ST.pt<2)return;
const u=p.ut>0;
if(!u&&FXA.sa<=0)return;
const ec=AE[evl()].c;
g.save();g.translate(p.x,GY+2);g.scale(1,.22);g.globalCompositeOperation='lighter';g.lineCap='round';
if(u){
const ak=M.min(1,(UD-p.ut)*4)*M.min(1,p.ut*2.5);
g.rotate(T*1.2);
g.strokeStyle='rgba('+ec+','+.85*ak+')';g.lineWidth=5;
g.beginPath();g.arc(0,0,92,0,TAU);g.stroke();
g.lineWidth=3;g.setLineDash([16,12]);
g.beginPath();g.arc(0,0,66,0,TAU);g.stroke();
g.setLineDash([]);
g.strokeStyle='rgba(255,250,235,'+.6*ak+')';g.lineWidth=2.4;
g.beginPath();
for(let t=0;t<2;t++)for(let i=0;i<=3;i++){const a=(i%3)*TAU/3+t*PI/3-PI/2,x=M.cos(a)*88,y=M.sin(a)*88;if(i==0)g.moveTo(x,y);else g.lineTo(x,y)}
g.stroke();
}else{
const sk=FXA.sa/.5;
g.strokeStyle='rgba('+ec+','+M.min(1,sk*1.2)*.8+')';g.lineWidth=4;
g.beginPath();g.arc(0,0,30+(1-sk)*70,0,TAU);g.stroke();
g.lineWidth=2.4;
g.beginPath();g.arc(0,0,16+(1-sk)*42,0,TAU);g.stroke();
}
g.restore();
if(u&&!SPC&&evl()==4)fxSky();
if(u&&!SPC&&evl()==5)nSky();
}
function fxTop(){
const e=AE[evl()];
if(p.ut>0){
const ak=M.min(1,(UD-p.ut)*4)*M.min(1,p.ut*2.5);
gl(e.k,p.x,p.y-30,84+M.sin(T*12)*8,.55*ak);
if(ST.pt>1)for(let i=0;i<5;i++){const a=T*5+i*TAU/5;gl(e.k,p.x+M.cos(a)*40,p.y-30+M.sin(a)*40,11,.85*ak,2)}
}
if(FXA.sa>0)gl(e.k,p.x+p.f*26,p.y-45,56*(.5+FXA.sa),FXA.sa*1.8);
}

const DS=[],DD=7,SLP=[[2.6,.3,'230,40,60'],[1.2,.75,'255,96,108'],[.4,1,'255,250,244']];
let JC=1,JS=0,JK=1,JX=0,JY=0,JA=1;
const domK=()=>p.dn>0?M.min(1,(DD-p.dn)*2.2)*M.min(1,p.dn*1.6):0;
function domGo(){
p.dc=0;p.dn=DD;p.dsp=0;p.dht=0;p.dz=0;p.dr=0;p.ch=0;p.pc=0;p.cd=.5;p.rc=1;
DS.length=0;shake=12;FXA.fl=.6;FXA.fc='215,40,60';
ring(p.x,p.y-30,'215,60,80',100);ring(p.x,p.y-30,'255,255,255',60);ring(p.x,GY-4,'215,50,70',260);
sp(1,p.x,p.y-30,0,0,.6,200,'r');
}
function domSl(){
const b=M.random()<.2,r=M.random();
DS.push({x:rnd(cam-40,cam+VW+40),y:rnd(GY*.05,GY),an:r<.15?rnd(-.14,.14):(M.random()<.5?-1:1)*rnd(.35,1.25),ln:b?rnd(220,420):rnd(70,200),l:b?.42:.26,m:b?.42:.26,w:b?rnd(5,9):rnd(1.4,3)});
}
function domHit(){
const dm=M.max(1,gDm())*gUd(),ad=AE[evl()].d;
for(const e of E){
if(e.dd||e.x<cam-60||e.x>cam+VW+60)continue;
hurtE(e,9*ad*dm+e.mh*.004,M.random()<.5?1:-1);
if(DS.length<(ST.pt?130:40))DS.push({x:e.x+rnd(-14,14),y:e.y-rnd(8,56)*e.sz,an:rnd(-1.3,1.3)+(M.random()<.5?0:PI),ln:rnd(60,130)*M.max(1,e.sz*.6),l:.22,m:.22,w:rnd(2,4)});
}
}
function domFin(){
const dm=M.max(1,gDm())*gUd(),ad=AE[evl()].d;
for(const e of E){
if(e.dd||e.x<cam-80||e.x>cam+VW+80)continue;
hurtE(e,40*ad*dm+e.mh*.16,M.random()<.5?1:-1);
sp(1,e.x,e.y-30*e.sz,0,0,.3,90,'r');
}
for(let i=0;i<7;i++)DS.push({x:cam+VW*(.1+i*.13)+rnd(-30,30),y:rnd(GY*.2,GY*.85),an:(i&1?-1:1)*rnd(.5,1.1),ln:rnd(300,560),l:.55,m:.55,w:rnd(9,15)});
shake=16;FXA.fl=.8;FXA.fc='255,150,160';
ring(p.x,p.y-30,'255,90,110',200);ring(p.x,GY-4,'255,255,255',320);
}
function domTk(dt){
p.dn-=dt;
const te=DD-p.dn;
p.inv=M.max(p.inv,.2);
for(const e of E){if(!e.dd&&!e.boss){e.wu=0;e.cd=M.max(e.cd,.5)}}
if(te<.9)shake=M.max(shake,5*(1-te/.9));
if(te>.9&&p.dn>.9){
p.dsp-=dt;
while(p.dsp<=0){p.dsp+=.05;if(DS.length<(ST.pt?130:40)){domSl();domSl()}}
p.dht-=dt;
if(p.dht<=0){p.dht+=.1;domHit()}
shake=M.max(shake,2.2);
}
if(!p.dz&&p.dn<=.9){p.dz=1;domFin()}
if(M.random()<dt*30)sp(5,rnd(cam,cam+VW),GY-2,rnd(-10,10),rnd(-120,-40),rnd(.6,1.2),1.8,'255,90,100',0,.6);
if(p.dn<=0){p.dn=0;ring(p.x,GY-4,'255,255,255',300)}
}
function domUp(dt){
const B=inp('m');
if(p.dl<0)p.dl=WV.k;
if(p.dn<=0)p.dc=M.min(1,p.dc+dt/120+M.max(0,WV.k-p.dl)*.008);
if(B&&!SPC&&!p.dw&&p.dn<=0&&p.dc>=1&&p.ut<=0&&!p.go&&!p.dead)domGo();
p.dl=WV.k;p.dw=B;
if(p.dn>0)domTk(dt);
for(let i=DS.length-1;i>=0;i--){DS[i].l-=dt;if(DS[i].l<=0)DS.splice(i,1)}
}
function jq(X,Y,Z){
const x=X*JC-Z*JS,z=X*JS+Z*JC,y=Y*.99+z*.14,d=z*.99-Y*.14,f=900/(900+d);
return[x*f*JK+JX,JY-y*f*JK,d];
}
function jf(L,pts,c,em){
const q=[],R=[];let dz=0;
for(const P of pts){
const x=P[0]*JC-P[2]*JS,z=P[0]*JS+P[2]*JC,y=P[1]*.99+z*.14,d=z*.99-P[1]*.14,f=900/(900+d);
R.push([x,P[1],z]);q.push(x*f*JK+JX,JY-y*f*JK);dz+=d;
}
const a=R[0],b=R[1],c2=R[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c2[0]-a[0],vy=c2[1]-a[1],vz=c2[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,nl=M.hypot(nx,ny,nz)||1;
L.push({q,d:dz/pts.length,c,lm:em?1:.32+.68*M.abs((nx*-.4+ny*.62+nz*-.68)/nl)});
}
function jd(L,ed){
L.sort((a,b)=>b.d-a.d);
g.globalAlpha=JA;g.lineJoin='round';
for(const f of L){
const c=f.c,m=f.lm;
g.fillStyle='rgb('+(c[0]*m|0)+','+(c[1]*m|0)+','+(c[2]*m|0)+')';
g.beginPath();g.moveTo(f.q[0],f.q[1]);
for(let i=2;i<f.q.length;i+=2)g.lineTo(f.q[i],f.q[i+1]);
g.closePath();g.fill();
if(ed){g.strokeStyle=ed;g.lineWidth=.9;g.stroke()}
}
L.length=0;
}
function jbox(L,x0,x1,y0,y1,z0,z1,c){
jf(L,[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],c);
jf(L,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],c);
jf(L,[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],c);
jf(L,[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],c);
jf(L,[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],c);
}
function jroof(L,y,rw,rd,tw,td,rh,lf,c,ct){
const y1=y+rh,A=[-rw,y+lf,-rd],B=[rw,y+lf,-rd],C=[rw,y+lf,rd],D=[-rw,y+lf,rd],a=[-tw,y1,-td],b=[tw,y1,-td],c2=[tw,y1,td],d=[-tw,y1,td];
jf(L,[A,a,b,B,[0,y,-rd]],c);
jf(L,[B,b,c2,C,[rw,y,0]],c);
jf(L,[C,c2,d,D,[0,y,rd]],c);
jf(L,[D,d,a,A,[-rw,y,0]],c);
jf(L,[a,b,c2,d],ct);
}
function jtap(L,C,W,N,c){
const n=C.length,Lf=[],Rg=[];
for(let i=0;i<n;i++){const o=N[i],w=W[i];Lf.push([C[i][0]-o[0]*w,C[i][1]-o[1]*w,C[i][2]-o[2]*w]);Rg.push([C[i][0]+o[0]*w,C[i][1]+o[1]*w,C[i][2]+o[2]*w])}
const pts=[Lf[0],Rg[0]];
for(let i=1;i<n;i++)pts.push(Rg[i]);
for(let i=n-2;i>=1;i--)pts.push(Lf[i]);
jf(L,pts,c);
}
function fxShrine(k,e){
const yw=M.sin(T*.5)*.5+.12;
JC=M.cos(yw);JS=M.sin(yw);JA=k;
JK=GY*.76/400;JX=VW*.5;JY=GY-8+(1-e)*440*JK;
const L=[],RB=[],RF=[],bone=[226,214,190],st='rgba(255,84,100,.55)',rc=[56,20,34],rt=[88,32,50];
for(let i=0;i<12;i++){
const a=i/12*TAU+.26,ca=M.cos(a),sa=M.sin(a),bx=250*ca,bz=175*sa,hh=150+(i%3)*34,C=[],W=[],N=[];
for(let j=0;j<5;j++){const s=j/4,r=1-.4*s*s;C.push([bx*r,14+hh*s,bz*r]);W.push(j<4?9*(1-s)+.3:0);N.push([-sa,0,ca])}
jtap(bx*JS+bz*JC<0?RF:RB,C,W,N,bone);
}
jd(RB,st);
jbox(L,-260,260,0,14,-190,190,[92,78,86]);jd(L,st);
jbox(L,-210,210,14,26,-150,150,[112,96,104]);jd(L,st);
jbox(L,-120,120,26,96,-90,90,[116,42,58]);jd(L,st);
jf(L,[[-34,26,-91],[34,26,-91],[34,80,-91],[-34,80,-91]],[8,1,4],1);jd(L,null);
for(let i=0;i<6;i++){const x=-34+i*11.34;jf(L,[[x,80,-92],[x+11.34,80,-92],[x+5.67,64,-92]],[236,228,206],1);jf(L,[[x,26,-92],[x+11.34,26,-92],[x+5.67,42,-92]],[236,228,206],1)}
jf(L,[[-88,64,-91.5],[-58,64,-91.5],[-58,76,-91.5],[-88,76,-91.5]],[255,60,84],1);
jf(L,[[58,64,-91.5],[88,64,-91.5],[88,76,-91.5],[58,76,-91.5]],[255,60,84],1);
jd(L,'rgba(60,0,10,.6)');
jroof(L,96,205,160,76,56,58,18,rc,rt);jd(L,st);
jbox(L,-62,62,154,208,-46,46,[120,46,60]);
jf(L,[[-20,170,-47.5],[20,170,-47.5],[20,190,-47.5],[-20,190,-47.5]],[255,70,90],1);jd(L,st);
jroof(L,208,132,98,46,32,46,15,rc,rt);jd(L,st);
jbox(L,-34,34,254,296,-26,26,[124,48,62]);
jf(L,[[-10,266,-27.5],[10,266,-27.5],[10,284,-27.5],[-10,284,-27.5]],[255,70,90],1);jd(L,st);
jroof(L,296,84,62,20,16,44,13,rc,rt);jd(L,st);
for(const sg of[-1,1]){
const C=[],W=[],N=[];
for(let j=0;j<6;j++){const s=j/5,dx=sg*50,dy=96*1.9*M.pow(s,.9),dl=M.hypot(dx,dy);C.push([sg*(12+50*s),340+96*M.pow(s,1.9),0]);W.push(8*(1-s));N.push([-dy/dl,dx/dl,0])}
jtap(L,C,W,N,bone);
}
jtap(L,[[0,340,0],[0,370,0],[0,420,0]],[7,4,0],[[1,0,0],[1,0,0],[1,0,0]],[255,96,110]);
jd(L,st);
for(const T2 of[[96,205,160,18],[208,132,98,15],[296,84,62,13]])for(const sx of[-1,1])for(const sz of[-1,1]){const q=jq(sx*T2[1],T2[0]+T2[3]+4,sz*T2[2]);gl('r',q[0],q[1],(22+T2[3])*JK*1.4,k*.8)}
const q=jq(0,54,-93);gl('r',q[0],q[1],110*JK,k*(.5+.2*M.sin(T*5)));
jd(RF,st);
}
function fxDomBg(){
const k=domK();
if(k<=0)return;
const te=DD-p.dn,ri=M.min(1,te/.9),e=1-M.pow(1-ri,3);
g.save();
let gr=g.createLinearGradient(0,0,0,GY);
gr.addColorStop(0,'#12020a');gr.addColorStop(.55,'#52091b');gr.addColorStop(1,'#a62335');
g.globalAlpha=k*.92;g.fillStyle=gr;g.fillRect(0,0,VW,VH);
const mr=M.min(VW*.28,GY*.34),mx=VW*.5,my=GY*.4+(1-e)*50;
gl('r',mx,my,mr*2.8,k*.6);
gr=g.createRadialGradient(mx-mr*.25,my-mr*.25,mr*.1,mx,my,mr);
gr.addColorStop(0,'#ffd6c8');gr.addColorStop(.55,'#ea4a5c');gr.addColorStop(1,'#8c1428');
g.globalAlpha=k;g.fillStyle=gr;g.beginPath();g.arc(mx,my,mr,0,TAU);g.fill();
g.fillStyle='rgba(90,10,24,.28)';
g.beginPath();g.arc(mx-mr*.35,my+mr*.2,mr*.16,0,TAU);g.fill();
g.beginPath();g.arc(mx+mr*.3,my-mr*.3,mr*.1,0,TAU);g.fill();
g.beginPath();g.arc(mx+mr*.38,my+mr*.34,mr*.2,0,TAU);g.fill();
g.globalCompositeOperation='lighter';
for(let i=0;i<46;i++){
const x=hs(i+500)*VW,y=((hs(i+520)*GY-T*(14+hs(i+540)*34))%GY+GY)%GY;
g.globalAlpha=k*(.2+.5*hs(i+560))*(.6+.4*M.sin(T*3+i));g.fillStyle='#ff6a78';g.fillRect(x+M.sin(T+i)*6,y,1.6,1.6);
}
g.globalCompositeOperation='source-over';g.globalAlpha=1;
fxShrine(k,e);
g.restore();
}
function fxDomGr(){
const k=domK();
if(k<=0)return;
const te=DD-p.dn;
g.save();
const gr=g.createLinearGradient(0,GY,0,VH);
gr.addColorStop(0,'rgba(170,24,42,'+.62*k+')');gr.addColorStop(1,'rgba(36,2,10,'+.8*k+')');
g.fillStyle=gr;g.fillRect(cam-40,GY,VW+80,VH-GY+40);
g.globalAlpha=k*.8;
for(let i=M.floor(cam/120)-1;i<(cam+VW)/120+1;i++){
if(hs(i+700)<.35)continue;
const x=i*120+hs(i+710)*70,y=GY+10+hs(i+720)*(VH-GY-26),r=4+hs(i+730)*4;
g.fillStyle='#d8ccb2';g.beginPath();g.ellipse(x,y,r,r*.85,0,0,TAU);g.fill();
g.fillRect(x-r*.55,y+r*.55,r*1.1,r*.6);
g.fillStyle='#2a0810';
g.beginPath();g.ellipse(x-r*.38,y-r*.05,r*.26,r*.32,0,0,TAU);g.fill();
g.beginPath();g.ellipse(x+r*.38,y-r*.05,r*.26,r*.32,0,0,TAU);g.fill();
}
g.globalAlpha=1;
g.translate(p.x,GY+3);g.scale(1,.2);g.globalCompositeOperation='lighter';g.lineCap='round';
const R=60+M.min(1,te*1.2)*300;
g.rotate(T*.5);
g.strokeStyle='rgba(255,70,90,'+.8*k+')';g.lineWidth=5;
g.beginPath();g.arc(0,0,R,0,TAU);g.stroke();
g.lineWidth=2.4;g.setLineDash([22,14]);
g.beginPath();g.arc(0,0,R*.82,0,TAU);g.stroke();g.setLineDash([]);
g.rotate(-T*1.2);
g.strokeStyle='rgba(255,220,210,'+.6*k+')';g.lineWidth=2.4;
g.beginPath();
for(let i=0;i<=5;i++){const a=((i*2)%5)*TAU/5-PI/2,x=M.cos(a)*R*.78,y=M.sin(a)*R*.78;if(i==0)g.moveTo(x,y);else g.lineTo(x,y)}
g.stroke();
g.restore();
}
function fxDomSl(){
if(!DS.length)return;
g.save();g.globalCompositeOperation='lighter';
for(const s of DS){
const k=s.l/s.m,u=M.min(1,(1-k)*7),Ln=s.ln*(.2+.8*u),c=M.cos(s.an),n=M.sin(s.an),w=s.w*(k<.5?k*2:1),x0=s.x-c*Ln,y0=s.y-n*Ln,x1=s.x+c*Ln,y1=s.y+n*Ln;
for(const q of SLP){
const ox=-n*w*q[0],oy=c*w*q[0];
g.fillStyle='rgba('+q[2]+','+q[1]*k+')';
g.beginPath();g.moveTo(x0,y0);g.lineTo(s.x+ox,s.y+oy);g.lineTo(x1,y1);g.lineTo(s.x-ox,s.y-oy);g.closePath();g.fill();
}
}
g.restore();
}
function fxDomTop(){
const k=domK();
if(k<=0)return;
const te=DD-p.dn;
const vg=g.createRadialGradient(VW/2,VH/2,VH*.32,VW/2,VH/2,M.max(VW,VH)*.75);
vg.addColorStop(0,'rgba(120,0,16,0)');vg.addColorStop(1,'rgba(30,0,8,'+.75*k+')');
g.fillStyle=vg;g.fillRect(0,0,VW,VH);
g.fillStyle='rgba(210,20,45,'+.09*k+')';g.fillRect(0,0,VW,VH);
const bh=VH*.075*k;
g.fillStyle='rgba(2,0,2,'+.9*k+')';g.fillRect(0,0,VW,bh);g.fillRect(0,VH-bh,VW,bh);
if(te>.1&&te<2){
const a=M.min(1,(te-.1)*4)*M.min(1,(2-te)*2.5),fs=M.round(M.min(40,VW*.07));
g.save();g.globalAlpha=a;g.textAlign='center';
g.font='700 '+fs+'px system-ui,sans-serif';
g.shadowColor='rgba(255,40,70,1)';g.shadowBlur=ST.gq<2?0:24;g.fillStyle='#ffeceb';
g.fillText('WANGSAF GAMING',VW/2,VH*.28);
g.shadowBlur=0;g.font='600 13px system-ui,sans-serif';g.fillStyle='rgba(255,170,180,.9)';
g.fillText('Wangsaf Gaming Yt',VW/2,VH*.28-fs-4);
g.restore();
}
}
