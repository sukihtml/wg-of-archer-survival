let dqS=0,dqN=0,dqB=0,dqW=0,ldF=0;
const PF={t:0,n:0,c:0,b:0,l:performance.now(),el:null};
function pfApply(){
GX.tq(ST.hu);
if(ST.hu&&!PF.el){const e=document.createElement('div');e.style.cssText='position:fixed;top:2px;left:50%;transform:translateX(-50%);z-index:99990;padding:2px 8px;border-radius:6px;background:rgba(0,0,0,.6);color:#9f9;font:600 11px/1.3 monospace;pointer-events:none;white-space:nowrap';document.body.appendChild(e);PF.el=e}
if(PF.el)PF.el.style.display=ST.hu?'block':'none';
}
function ldMk(){
const e=document.createElement('div');e.id='ldr';
e.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:99995;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(8,12,22,.82);color:#fff;font:700 16px system-ui,sans-serif;pointer-events:none';
e.innerHTML='<style>@keyframes ldrs{to{transform:rotate(360deg)}}</style><i style="width:30px;height:30px;border:4px solid rgba(255,255,255,.25);border-top-color:#f3b63f;border-radius:50%;animation:ldrs .8s linear infinite"></i><span>Loading...</span>';
document.body.appendChild(e);return e;
}
function ldRun(){
const e=document.getElementById('ldr')||ldMk();
ldF=1;e.style.display='flex';
P.length=0;
if(LZ<2){LZ++;GX.na(LZ>1)}
if(dq>.6&&dd>.52){dq=M.max(.6,dq-.2);rs()}
setTimeout(()=>{ldF=0;e.style.display='none';dqW=0;dqN=0;dqS=0;dqB=0;last=performance.now();PF.t=0;PF.n=0;PF.c=0;PF.b=0;PF.l=performance.now()},1100);
}
function pfUp(fd,cpu){
const now=performance.now();
if(document.hidden||fd>250||paused||ldF){PF.t=0;PF.n=0;PF.c=0;return}
if(!PF.t)PF.t=now;
PF.n++;PF.c+=cpu;
const el=now-PF.t;
if(el<500)return;
const fps=PF.n*1000/el,tf=ST.fp==0?30:60,ti=1000/tf,cm=PF.c/PF.n,cp=M.min(100,cm/ti*100);
if(ST.hu&&PF.el){
const gm=GX.tqm(),fi=1000/fps;
const gs=gm>=0?'GPU '+M.min(100,gm/ti*100).toFixed(0)+'% ('+gm.toFixed(1)+'ms)':fps<tf*.93?'GPU ~'+M.max(0,M.min(100,(fi-cm)/fi*100)).toFixed(0)+'%':'GPU ok';
PF.el.style.color=fps>=tf*.9?'#9f9':fps>=tf*.6?'#fd6':'#f77';
PF.el.textContent='FPS '+fps.toFixed(0)+' | CPU '+cp.toFixed(0)+'% ('+cm.toFixed(1)+'ms) | '+gs+(LZ?' | R'+LZ:'');
}
if(ST.ld&&!inMenu&&!pvOn&&!olOn&&now-PF.l>8000&&fps<tf*.45){PF.b++;if(PF.b>=2){PF.b=0;PF.l=now;PF.t=0;PF.n=0;PF.c=0;ldRun();return}}else PF.b=0;
PF.t=0;PF.n=0;PF.c=0;
}
function dqUp(fd){
if(paused||document.hidden||fd>250)return;
if(dqW<90){dqW++;return}
dqS+=fd;dqN++;
if(dqN<40)return;
const av=dqS/dqN,tg=ST.fp==0?33.4:16.7;
dqS=0;dqN=0;
if(av>tg*1.25){dqB++;if(dqB>=2){dqB=0;dqW=0;if(dq>.6&&dd>.52){dq=M.max(.6,dq-.12);rs()}else if(LZ<2){LZ++;GX.na(LZ>1)}}}else dqB=0;
}
function frame(now){
requestAnimationFrame(frame);
if(ldF)return;
if(now-lfr<FPI[ST.fp])return;
const fd=now-lfr,m0=performance.now();
dqUp(fd);
lfr=now;
GX.tqb();
try{step(now);GX.flush()}catch(x){slRs();console.error(x);cv.width=cv.width;GX.reset()}
GX.tqe();
pfUp(fd,performance.now()-m0);
}
function step(now){
if(W!==innerWidth||H!==innerHeight)rs();
pzb.style.display=pvOn?'none':'';
DT=M.max(0,M.min(.033,(now-last)/1000))||0;last=now;if(paused||xzF)DT=0;T+=DT;
if(inMenu&&cmb.on)cmbReset();
const wd=cmb.on?DT*cmb.ts:DT;
if(!paused&&!xzF){
if(inMenu){upMn(DT);upP(DT)}else{if(cmb.on)cmbUp(DT);else{upd(DT);cmbPoll(DT)}upH(wd);spw(wd);upE(wd);upS(wd);upPr(wd);upA(wd);upP(wd);xzUp(wd)}
}
if(SPC)spUpd(DT);
const cc=p.dr?p.ch:0;
if(cc!==lc){fb.style.setProperty('--c',cc.toFixed(3));lc=cc}
const qv=1-p.kc/SKC;
if(qv!==lq){qb.style.setProperty('--v',qv.toFixed(3));qb.classList.toggle('rd',qv>=1);lq=qv}
const uv=p.ut>0?p.ut/UD:p.uc;
if(uv!==lu){ub.style.setProperty('--v',uv.toFixed(3));ub.classList.toggle('rd',uv>=1);lu=uv}
const wv=p.go>0?1:1-p.gc/GCD;
if(wv!==lw){vb.style.setProperty('--v',wv.toFixed(3));vb.classList.toggle('rd',wv>=1);lw=wv}
const dv=SPC?(p.k3>0?1-p.k3/SK3:1):(p.dn>0?p.dn/DD:p.dc);
if(dv!==lx){mdb.style.setProperty('--v',dv.toFixed(3));mdb.classList.toggle('rd',dv>=1);lx=dv}
cmbBtn();
if(lvw!==VW){if(lvw)cam=cmb.on?cmb.fx-VW*.5:p.x-VW*(inMenu&&mView!='h'&&W>H?.2:.5)+p.f*50;lvw=VW}
cam+=((cmb.on?cmb.fx-VW*.5:p.x-VW*(inMenu&&mView!='h'&&W>H?.2:.5)+p.f*50)-cam)*M.min(1,DT*3.2);
shake*=M.exp(-DT*14);
g.setTransform(dd*sc,0,0,dd*sc,0,0);
g.globalAlpha=1;g.globalCompositeOperation='source-over';
bg();fxDomBg();
g.save();g.translate(-cam+(M.random()-.5)*shake,(M.random()-.5)*shake);
fgS=1;ground();fgS=0;fxDomGr();
slOn();
const cl=ST.gq<2||LZ>1,cx0=cam-260,cx1=cam+VW+260;let ecN=0;
for(const s of S)if(!s.dead&&!(cl&&(s.x<cx0||s.x>cx1)))qDraw(s,drawS);
for(const e of E)if(!(cl&&(e.x<cx0||e.x>cx1))&&(LZ<2||ecN++<26))qDraw(e,drawEn);
slOff();
const hh=M.min(1,(GY-p.y)/200);
shd(p.x,30*(1-hh*.5),.42*(1-hh));shd(p.x,16*(1-hh*.5),.5*(1-hh));
slOn();
fxGr();
fxEv();
g.save();
if(p.dead){g.translate(p.x,p.y);g.rotate(-p.f*M.min(1.45,p.dead*4));g.translate(-p.x,-p.y)}
qDraw(p,dPl);
g.restore();
fgOb();if(p.hu>0)gl('r',p.x,p.y-30,34,p.hu*2.4);
drawA();drawPr();drawGw();drawPt();fxDomSl();cmbDraw();
slOff();
xzDraw();
if(ST.fl!=5)fxTop();
bars();
g.restore();
fireflies();fxDomTop();
if(!inMenu){hud();xzHud();if(cmb.on)cmbHud()}
if(paused){
shake=0;
g.fillStyle='rgba(8,10,16,.5)';g.fillRect(0,0,VW,VH);
g.textAlign='center';g.fillStyle='rgba(235,225,210,.95)';g.font='600 22px system-ui,sans-serif';
g.fillText('Jeda',VW/2,VH*.4);
g.font='13px system-ui,sans-serif';g.fillStyle='rgba(235,225,210,.6)';
g.fillText(coarse?'':'Tekan P atau tombol jeda untuk lanjut',VW/2,VH*.4+26);
}
if(!inMenu&&T-WV.ts<9&&!coarse){
g.globalAlpha=M.min(1,(9-T+WV.ts)/2)*.6;g.fillStyle='#dce4f5';g.font='13px system-ui,sans-serif';g.textAlign='center';
g.fillText('A D jalan   W lompat   J / klik'+' tahan: panah'+'   K / klik kanan: perisai'+(hasSk('q')?'   Q skill':'')+(hasSk('u')?'   E ultimate':'')+(hasSk('v')?'   R Gelombang Elektrik':'')+(hasSk('m')?'   T '+(SPC?spMn():'Domain'):'')+(hasSk('x')?'   X Combo Duo':''),VW/2,30);
g.globalAlpha=1;
}
}
const coarse=matchMedia('(pointer:coarse)').matches;
const dPl=()=>{if(SPC)spDraw();else{drawP(0);drawSf();drawP(1)}};
let last=performance.now(),lfr=0,lvw=0;
pfApply();
requestAnimationFrame(frame);
