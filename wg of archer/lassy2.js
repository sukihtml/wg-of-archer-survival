let V2=0,SR=0;
try{V2=+localStorage.getItem('wg_v2')||0;SR=+localStorage.getItem('wg_sr')||0}catch(x){}
KM.y=['KeyY'];
const CH2=[
{b:'#d98a3a',l:'#f8c070',d:'#7d4a24',n:'#35243f',i:'#6fe3ff',ih:'#e8fbff',s:'#f6fbff',ss:'#b9d4e6'},
{b:'#c4506a',l:'#f59aae',d:'#6a2438',n:'#2e1626',i:'#ff9a3c',ih:'#fff1c2',s:'#fff6f2',ss:'#e8c7c9'}
];
const V2T={get d(){return AE[p.vt].d},get pr(){return AE[p.vt].pr},k:'s',c:'110,226,255'};
const V2B={get d(){return AE[p.vt].d},get pr(){return AE[p.vt].pr},k:'f',c:'255,150,60'};
const ae2=t=>V2?(t?V2T:V2B):AE[p.vt];
const l2c=[['110,226,255','215,248,255'],['255,140,48','255,232,160']];
const l2s=l2c.map(([c,h])=>({
gl:GX.make(64,64,x=>{const q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.18,'rgba('+h+',.8)');q.addColorStop(.5,'rgba('+c+',.3)');q.addColorStop(1,'rgba('+c+',0)');x.fillStyle=q;x.fillRect(0,0,64,64)},2),
rg:GX.make(128,128,x=>{const q=x.createRadialGradient(64,64,30,64,64,64);q.addColorStop(0,'rgba('+c+',0)');q.addColorStop(.6,'rgba('+h+',.85)');q.addColorStop(.78,'rgba('+c+',.4)');q.addColorStop(1,'rgba('+c+',0)');x.fillStyle=q;x.fillRect(0,0,128,128)},2),
cr:GX.make(128,64,x=>{const q=x.createLinearGradient(0,0,128,0);q.addColorStop(0,'rgba('+c+',0)');q.addColorStop(.55,'rgba('+c+',.55)');q.addColorStop(.9,'rgba('+h+',.95)');q.addColorStop(1,'rgba(255,255,255,.9)');x.fillStyle=q;x.beginPath();x.moveTo(2,60);x.quadraticCurveTo(40,-6,126,6);x.quadraticCurveTo(54,22,2,60);x.fill()},2),
bm:GX.make(128,24,x=>{let q=x.createLinearGradient(0,0,128,0);q.addColorStop(0,'rgba('+c+',0)');q.addColorStop(.7,'rgba('+c+',.6)');q.addColorStop(1,'rgba('+h+',.95)');x.fillStyle=q;x.beginPath();x.moveTo(0,12);x.quadraticCurveTo(70,0,128,12);x.quadraticCurveTo(70,24,0,12);x.fill();q=x.createLinearGradient(0,0,128,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(255,255,255,.95)');x.fillStyle=q;x.beginPath();x.moveTo(30,12);x.quadraticCurveTo(80,8,128,12);x.quadraticCurveTo(80,16,30,12);x.fill()},2)
}));
const L2={
q:[],py:0,on:-1,t:'',yb:null,u:null,fan:null,tl:null,
rg:()=>SR?1.9:.85,
add(o){if(L2.q.length<(ST.pt>1?44:ST.pt?26:12))L2.q.push(o)},
ears(SH,PG,hx,hy,cb,cl,cd,OL){
SH([[hx-9,-51+hy],[hx-11,-66+hy],[hx-2,-56+hy]],cb,OL);
SH([[hx+2,-56+hy],[hx+9,-67+hy],[hx+10,-50+hy]],cb,OL);
PG([[hx-8,-55+hy],[hx-10,-63+hy],[hx-4,-56+hy]],cl);
PG([[hx+4,-56+hy],[hx+8,-64+hy],[hx+8,-54+hy]],cl);
PG([[hx-10,-62+hy],[hx-11,-66+hy],[hx-8,-63+hy]],cd);
PG([[hx+7,-63+hy],[hx+9,-67+hy],[hx+9,-62+hy]],cd);
},
fans(TB,TL){
if(L2.fan)return;
const A=[-.62,-.2,.2,.62],S=[.95,1.12,1.12,.95],b=TB[0];
L2.fan=A.map((a,i)=>TB.map(q=>{const dx=(q[0]-b[0])*S[i],dy=(q[1]-b[1])*S[i],c=M.cos(a),s=M.sin(a);return[b[0]+dx*c-dy*s,b[1]+dx*s+dy*c]}));
L2.tl=L2.fan.map(f=>f.map((q,i)=>i?M.hypot(q[0]-f[i-1][0],q[1]-f[i-1][1]):0));
},
step(d,chain,LT,oo,TB){
L2.fans(TB);
if(!d.tq||M.abs(d.tq.x0-d.x)>260){d.tq=L2.fan.map(f=>f.map(q=>({x:d.x+q[0],y:d.y+q[1],ox:d.x+q[0],oy:d.y+q[1]})));d.tq.x0=d.x}
const tp=LT(-2,-29+oo.b);
for(let i=0;i<4;i++)chain(d.tq[i],d.x+d.d*tp[0],d.y+oo.oy+tp[1],L2.tl[i],L2.fan[i].map((q,j)=>{const r=LT(q[0],q[1]+oo.b);return[d.x+d.d*r[0],d.y+oo.oy+r[1]+M.sin(d.fr*.07-j*.8+i*1.3)*j*.45]}),.12,.02,.9);
},
tails(f,cv,LB,cb,cl,cd,cs){
if(!f.tq)return;
const R=[1,2,2.8,3.4,3.4,2.8,2,.8],C=[cb,cb,cb,cb,cl,cs,cs],D=[cd,cd,cd,cd,cb,cl,cl];
for(const i of [3,0,1,2])LB(f.tq[i].map(cv),R,i==0||i==3?D:C);
},
pos(id){const o=dxS.O[id];return dxS.act==id?[p.x,p.y]:[o.x,o.y]},
sw(){const q=L2.pos('T');L2.add({k:'ring',c:0,x:q[0],y:q[1]-30,s:SR?90:50,l:.3,m:.3});L2.add({k:'glow',c:0,x:q[0],y:q[1]-30,s:40,l:.2,m:.2})},
upd(dt){
if(!L2.yb){L2.yb=document.getElementById('y');L2.u=L2.yb&&L2.yb.querySelector('.u');if(L2.u)L2.u.style.cssText='background:none;width:auto;height:auto;font:700 10px system-ui,sans-serif;color:#e6f6ff;opacity:1;letter-spacing:.3px'}
const on=SPC&&V2?1:0;
if(L2.yb&&L2.on!==on){L2.yb.classList.toggle('lc',!on);L2.on=on}
if(on&&L2.u){const t=SR?'JAUH':'DEKAT';if(L2.t!==t){L2.u.textContent=t;L2.t=t}}
const k=on&&inp('y')?1:0;
if(k&&!L2.py){SR^=1;try{localStorage.setItem('wg_sr',SR)}catch(e){}L2.sw()}
L2.py=k;
for(let i=L2.q.length-1;i>=0;i--)if((L2.q[i].l-=dt)<=0)L2.q.splice(i,1);
if(inMenu||p.dead||!ST.pt||P.length>(ST.pt>1?230:130))return;
for(const id of ['T','B']){
const i=id=='B'?1:0,q=L2.pos(id),ut=(dxS.act==id?p.ut:dxS.O[id].ut)>0;
if(M.random()<dt*(ut?22:8))sp(3,q[0]+rnd(-14,14),q[1]-rnd(0,62),rnd(-14,14),rnd(-60,-22),rnd(.5,1),1.6,l2c[i][0],-50,1);
if(M.random()<dt*(ut?10:3))sp(1,q[0]+rnd(-10,10),q[1]-rnd(6,50),rnd(-8,8),rnd(-30,-10),rnd(.4,.7),rnd(8,14),i?'f':'s');
}
},
back(){
if(!ST.pt||inMenu)return;
g.save();g.globalCompositeOperation='lighter';
for(const id of ['T','B']){
const i=id=='B'?1:0,q=L2.pos(id),s=l2s[i],ut=(dxS.act==id?p.ut:dxS.O[id].ut)>0,pu=.5+.5*M.sin(T*3+i*2),r=(ut?66:40)+pu*5;
g.globalAlpha=(ut?.55:.28)*(.75+.25*pu);g.drawImage(s.gl,q[0]-r,q[1]-34-r,r*2,r*2);
g.globalAlpha=ut?.55:.3;g.drawImage(s.rg,q[0]-34,q[1]-6,68,13);
if(ut){g.save();g.translate(q[0],q[1]);g.rotate(-PI/2);g.globalAlpha=.4+.2*pu;g.drawImage(s.bm,0,-14,210,28);g.restore()}
}
g.restore();
},
draw(){
if(!L2.q.length)return;
g.save();g.globalCompositeOperation='lighter';
for(const o of L2.q){
const u=1-o.l/o.m,a=1-u,s=l2s[o.c];
if(o.k=='ring'){const r=o.s*(.15+.85*M.pow(u,.55)),h=o.gr?r*.28:r;g.globalAlpha=a*.9;g.drawImage(s.rg,o.x-r,o.y-h,r*2,h*2)}
else if(o.k=='glow'){const r=o.s*(1+u*.6);g.globalAlpha=a;g.drawImage(s.gl,o.x-r,o.y-r,r*2,r*2);g.drawImage(s.gl,o.x-r*.6,o.y-r*.6,r*1.2,r*1.2)}
else if(o.k=='slash'){g.save();g.translate(o.x,o.y);g.scale(o.d,o.f);g.rotate(o.a);g.scale(o.s*(.7+u*.5),o.s);g.globalAlpha=a;g.drawImage(s.cr,-8,-32,128,64);g.drawImage(s.cr,-8,-32,128,64);g.restore()}
else if(o.k=='beam'){const dx=o.x1-o.x,dy=o.y1-o.y,w=o.w*(1-u*.5);g.save();g.translate(o.x,o.y);g.rotate(M.atan2(dy,dx));g.globalAlpha=a;g.drawImage(s.bm,0,-w/2,M.hypot(dx,dy),w);g.drawImage(s.bm,0,-w/4,M.hypot(dx,dy),w/2);g.restore()}
else if(o.k=='col'){const w=o.w*(1-u*.4);g.save();g.translate(o.x,GY);g.rotate(-PI/2);g.globalAlpha=a*(o.pl?.55+.45*M.sin(T*28):1)*.85;g.drawImage(s.bm,0,-w/2,o.h,w);g.restore()}
}
g.restore();
},
sp(x,y,n,v,c,gv){for(let i=0,k=spQ(n);i<k;i++){const b=rnd(0,TAU),w=rnd(.3,1)*v;sp(3,x,y,M.cos(b)*w,M.sin(b)*w-v*.2,rnd(.25,.55),1.8,c,gv||400,2)}},
atk(t,d,cb){
const c=V2T.c;
if(SR){
L2.add({k:'beam',c:0,x:t[0]-d*170,y:t[1],x1:t[0]+d*34,y1:t[1],w:28,l:.22,m:.22});
L2.add({k:'slash',c:0,x:t[0]-d*44,y:t[1],a:0,d,f:1,s:1.7,l:.22,m:.22});
L2.add({k:'glow',c:0,x:t[0],y:t[1],s:38,l:.16,m:.16});
L2.add({k:'ring',c:0,x:t[0]+d*10,y:t[1],s:50,l:.24,m:.24});
for(let i=0,k=spQ(9);i<k;i++)sp(3,t[0],t[1],d*rnd(200,560),rnd(-100,100),rnd(.15,.32),1.8,c,200,2);
}else{
L2.add({k:'slash',c:0,x:t[0]-d*66,y:t[1]+(cb?12:-12),a:cb?.5:-.5,d,f:cb?1:-1,s:1.2,l:.18,m:.18});
L2.add({k:'glow',c:0,x:t[0],y:t[1],s:26,l:.12,m:.12});
L2.add({k:'ring',c:0,x:t[0],y:t[1],s:30,l:.18,m:.18});
L2.sp(t[0],t[1],6,260,c);
}
},
dash(x,y,d){
L2.add({k:'beam',c:0,x:x-d*30,y:y-34,x1:x+d*260,y1:y-34,w:40,l:.3,m:.3});
L2.add({k:'ring',c:0,x:x,y:y-4,s:60,l:.3,m:.3,gr:1});
L2.add({k:'glow',c:0,x:x,y:y-34,s:48,l:.2,m:.2});
L2.sp(x,y-34,10,320,V2T.c);
},
dEnd(t){
L2.add({k:'ring',c:0,x:t[0],y:t[1],s:84,l:.32,m:.32});
L2.add({k:'ring',c:0,x:t[0],y:GY-2,s:90,l:.36,m:.36,gr:1});
L2.add({k:'glow',c:0,x:t[0],y:t[1],s:54,l:.22,m:.22});
L2.sp(t[0],t[1],12,300,V2T.c);
},
launch(t,d){
L2.add({k:'beam',c:0,x:t[0]-d*20,y:t[1],x1:t[0]+d*130,y1:t[1],w:34,l:.22,m:.22});
L2.add({k:'ring',c:0,x:t[0],y:t[1],s:44,l:.24,m:.24});
L2.add({k:'glow',c:0,x:t[0],y:t[1],s:50,l:.2,m:.2});
L2.sp(t[0],t[1],10,420,V2T.c);
},
jv(j){
L2.add({k:'beam',c:0,x:j.x-j.d*150,y:j.y,x1:j.x,y1:j.y,w:24,l:.07,m:.07});
L2.add({k:'glow',c:0,x:j.x,y:j.y,s:24,l:.07,m:.07});
},
bolt(x){
L2.add({k:'col',c:0,x,w:38,h:GY+60,l:.3,m:.3});
L2.add({k:'ring',c:0,x,y:GY-3,s:66,l:.3,m:.3,gr:1});
L2.add({k:'glow',c:0,x,y:GY-10,s:38,l:.2,m:.2});
L2.sp(x,GY-6,6,260,V2T.c,500);
},
strike(x){
L2.add({k:'col',c:0,x,w:92,h:GY+80,l:.4,m:.4});
L2.add({k:'ring',c:0,x,y:GY-3,s:150,l:.45,m:.45,gr:1});
L2.add({k:'ring',c:0,x,y:GY-30,s:96,l:.36,m:.36});
L2.add({k:'glow',c:0,x,y:GY-24,s:96,l:.3,m:.3});
L2.sp(x,GY-8,16,380,V2T.c,500);
dust(x,GY,spQ(5),90);
},
pillar(x,l,i){L2.add({k:'col',c:i,x,w:i?34:24,h:GY+80,l,m:l,pl:1})},
fall(a){
g.save();g.globalCompositeOperation='lighter';g.translate(a.x,a.y);g.rotate(PI/2);g.globalAlpha=a.st?0:.85;g.drawImage(l2s[0].bm,-190,-11,190,22);g.restore();
},
ult(x,y,i){
L2.add({k:'ring',c:i,x,y:GY-2,s:230,l:.5,m:.5,gr:1});
L2.add({k:'ring',c:i,x,y:y-30,s:130,l:.4,m:.4});
L2.add({k:'glow',c:i,x,y:y-30,s:110,l:.4,m:.4});
L2.add({k:'col',c:i,x,w:70,h:GY+120,l:.5,m:.5});
L2.sp(x,y-30,18,360,l2c[i][0],500);
},
muzzle(t,d,big){
const bx=t[0]-d*36;
L2.add({k:'beam',c:1,x:t[0]-d*8,y:t[1],x1:t[0]+d*(80+big*60),y1:t[1],w:30+big*18,l:.16,m:.16});
L2.add({k:'glow',c:1,x:t[0],y:t[1],s:40+big*22,l:.14,m:.14});
L2.add({k:'glow',c:1,x:bx,y:t[1],s:34+big*16,l:.18,m:.18});
L2.add({k:'beam',c:1,x:bx,y:t[1],x1:bx-d*(46+big*30),y1:t[1],w:22,l:.14,m:.14});
for(let i=0,k=spQ(8+big*6);i<k;i++){const b=rnd(-.45,.45);sp(3,t[0],t[1],d*M.cos(b)*rnd(120,380),M.sin(b)*rnd(120,380),rnd(.15,.32),1.8,'255,190,80',200,2)}
for(let i=0,k=spQ(5+big*3);i<k;i++)sp(0,bx,t[1]+rnd(-3,3),-d*rnd(40,150),rnd(-40,-8),rnd(.5,.9),rnd(4,8+big*4),'120,110,108',-14,1);
},
rk(r){
const d=r.d,z=r.z||1;
L2.add({k:'beam',c:1,x:r.x-d*54*z,y:r.y,x1:r.x,y1:r.y,w:15*z,l:.07,m:.07});
L2.add({k:'glow',c:1,x:r.x-d*8,y:r.y,s:20*z,l:.07,m:.07});
if(ST.pt&&M.random()<.5)sp(0,r.x-d*18,r.y+rnd(-2,2),rnd(-6,6),rnd(-14,-2),rnd(.5,.9),rnd(4,7)*z,'110,100,98',-8,1);
},
ms(m){
L2.add({k:'beam',c:1,x:m.x,y:m.y-120,x1:m.x,y1:m.y-24,w:20,l:.07,m:.07});
L2.add({k:'glow',c:1,x:m.x,y:m.y-26,s:28,l:.07,m:.07});
},
blast(x,y,s){
L2.add({k:'glow',c:1,x,y,s:78*s,l:.34,m:.34});
L2.add({k:'glow',c:1,x,y:y-10*s,s:130*s,l:.5,m:.5});
L2.add({k:'ring',c:1,x,y:GY-2,s:130*s,l:.5,m:.5,gr:1});
L2.add({k:'ring',c:1,x,y,s:86*s,l:.34,m:.34});
L2.sp(x,y,10+M.round(8*s),340*s,'255,190,80',500);
for(let i=0,k=spQ(4+M.round(3*s));i<k;i++)sp(1,x+rnd(-16,16)*s,y+rnd(-8,8),rnd(-30,30),rnd(-90,-30),rnd(.4,.7),rnd(16,30)*s,'f',-20,.6);
for(let i=0,k=spQ(5+M.round(3*s));i<k;i++)sp(0,x+rnd(-18,18)*s,y+rnd(-10,6),rnd(-40,40),rnd(-80,-20),rnd(.8,1.4),rnd(7,13)*s,'90,80,84',-10,.4);
dust(x,GY,spQ(6),90*s);
}
};
