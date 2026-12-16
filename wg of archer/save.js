const SK='pemanah_save_v1';
const sv={coins:0,hi:1,sel:0,own:[0],up:[0,0,0,0],sk:[],wg:[],ws:0,sq:[],sl:[0,0,0,0],wl:0,jp:0,lk:0,sp:0};
let SPC=0;
function spSet(v){SPC=v&&sv.sp?1:0;sv.sp=SPC;save();if(typeof skSync=='function')skSync()}
try{
const o=JSON.parse(localStorage.getItem(SK)||'null');
if(o){
sv.coins=M.max(0,o.coins|0);sv.hi=M.max(1,o.hi|0);
if(Array.isArray(o.own))sv.own=o.own.filter(v=>v>=0&&v<7);
if(!sv.own.includes(0))sv.own.unshift(0);
sv.sel=sv.own.includes(o.sel)?o.sel:0;
if(Array.isArray(o.up))for(let i=0;i<4;i++)sv.up[i]=M.max(0,M.min(10,o.up[i]|0));
if(Array.isArray(o.wg))sv.wg=o.wg.filter(v=>v>=1&&v<=3);
sv.ws=sv.wg.includes(o.ws)?o.ws:0;
if(Array.isArray(o.sq))sv.sq=o.sq.filter(v=>v>=0&&v<4);
if(Array.isArray(o.sl))for(let i=0;i<4;i++)sv.sl[i]=M.max(0,M.min(5,o.sl[i]|0));
sv.wl=M.max(0,M.min(5,o.wl|0));
sv.jp=o.jp?1:0;
sv.lk=M.max(0,M.min(18,o.lk|0));
sv.sp=o.sp?1:0;SPC=sv.sp;
}
}catch(e){}
function save(){try{localStorage.setItem(SK,JSON.stringify({coins:sv.coins,hi:sv.hi,sel:sv.sel,own:sv.own,up:sv.up,sk:sv.sk,ek:sv.ek,wg:sv.wg,ws:sv.ws,sq:sv.sq,eq:sv.eq,sl:sv.sl,wl:sv.wl,jp:sv.jp,lk:sv.lk,cw:sv.cw,sp:sv.sp}))}catch(e){}}
const gUh=()=>1+sv.up[0]*.1+.08*xzB.h,gUd=()=>1+sv.up[1]*.1+.08*xzB.d,gUs=()=>1+sv.up[2]*.05,gUm=()=>sv.up[3]*.1;
const PV={
hood:['#19202c','#162230','#2a1414','#1e1730','#2c2416','#162544','#1a3a66'],
tun:['#222c3d','#1b2d42','#3b1a18','#261e3e','#3c311c','#1d335c','rgba(170,222,255,.46)'],
cape:['#3b1c26','#1c3952','#5e1a18','#2e1f4d','#5c461c','#1e3766','rgba(155,215,255,.36)'],
arm:['#2a3548','#20364e','#471e1a','#2d234a','#473a20','#223b6a','rgba(195,235,255,.52)'],
arm2:['#1e2736','#17283b','#341513','#211938','#352b16','#192d52','rgba(150,210,255,.44)'],
pd:['#2f3c50','#244866','#63261d','#3d2d66','#6b5322','#2a4e88','rgba(220,244,255,.58)'],
tr:['#5a6d85','#5d9ac4','#d96b38','#8c6cd9','#d9b65a','#78aee8','#ffffff'],
rm:['#293446','#274561','#5c221b','#38295c','#5c481e','#2e5490','#bae4ff'],
bk:['#9aa3ad','#8fc2e6','#eb8c46','#b59ef0','#f6dd92','#cfe6ff','#ffffff'],
ey:['#a8dcd6','#8ce6ff','#ff9d5c','#c8a6ff','#fff0a8','#dff0ff','#ffffff']
};
const wgT=()=>SPC?0:sv.ws?sv.ws:p.vt>=5?2:0;
