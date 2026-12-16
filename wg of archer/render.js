function draw(){
g.setTransform(DPR,0,0,DPR,0,0);
g.fillStyle='#090d16';g.fillRect(0,0,VW,VH);
g.save();
const sx=shake>0?rnd(-shake,shake):0,sy=shake>0?rnd(-shake,shake):0;
g.translate(-cam+sx,sy);
bg();
if(inMenu){
shd(p.x,GY,22,1);
drawP(0);drawP(1);fxEv();
drawPtc();
g.restore();
return;
}
for(const c of S)shd(c.x,GY,15,1);
for(const e of E)shd(e.x,GY,24*e.sz,e.dd?M.max(0,1-e.dt):1);
if(SPC)spShd();else shd(p.x,GY,22,1);
for(const r of DS){
g.strokeStyle='rgba('+r.c+','+r.l*1.4+')';g.lineWidth=2;
g.beginPath();g.arc(r.x,r.y,(1-r.l/.4)*r.m,0,TAU);g.stroke();
}
for(const c of S)drawS(c);
for(const e of E)drawE(e);
if(SPC)spDraw();else{drawP(0);drawP(1);fxEv()}
if(p.go>0)drawGw();
drawA();
drawPr();
if(p.ut>0&&!SPC&&p.vt==4)fxSky();
if(p.ut>0&&!SPC&&(p.vt==5||p.vt==6))nSky();
drawPtc();
g.restore();
if(FXA.fl>0){
g.globalCompositeOperation='lighter';
g.fillStyle='rgba('+FXA.fc+','+FXA.fl*.32+')';g.fillRect(0,0,VW,VH);
g.globalCompositeOperation='source-over';
}
hud();
}
