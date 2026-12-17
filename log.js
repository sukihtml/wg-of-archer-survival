(function(){
const VER=1,SALT='wangsaf-gaming-woas',MAXC=1e11,MAXH=99999;
const Z=[
['a9921','o',0],
['921529A','o',1],
['acbd671','o',2],
['wgnegatifo','o',3],
['sukinegatifo09','o',4],
['panahdewa71','o',5],
['lima88x','k','q'],
['listrikwg4','k','v'],
['hujans56','k','u'],
['ultimatewg99','k','m'],
['tebalhpr31','u',0,10],
['dmgpanahm82','u',1,10],
['cepatpanaht47','u',2,10],
['gandap15','u',3,10],
['zirahlk63','z',0,18],
['sayapemasg70','w',1],
['sayapbirub28','w',2],
['jetpacklk55','j',0],
['kekuatansy42','e',0,5],
['sqwg18','q',0,5],
['sqellb77','q',1,5],
['sqsuki39','q',2,5],
['sqells60','q',3,5]
];
const KW={};for(const z of Z)KW[z[0]]=z;
const KS=VER+SALT+Z.map(z=>z[0]).join('');
Z.push(['sayapsaljun25','w',3]);KW.sayapsaljun25=Z[Z.length-1];
Z.push(['frostnoel25','o',6]);KW.frostnoel25=Z[Z.length-1];
Z.push(['sayapapi26','w',4]);KW.sayapapi26=Z[Z.length-1];
const sb=s=>{const o=[];s=unescape(encodeURIComponent(s));for(let i=0;i<s.length;i++)o.push(s.charCodeAt(i));return o};
const bs=a=>decodeURIComponent(escape(String.fromCharCode.apply(null,a)));
const pr=[];for(let n=2;pr.length<64;n++)if(pr.every(p=>n%p))pr.push(n);
const fr=x=>((x-Math.floor(x))*4294967296)>>>0;
const KC=pr.map(p=>fr(Math.cbrt(p))),H0=pr.slice(0,8).map(p=>fr(Math.sqrt(p)));
const rt=(x,n)=>(x>>>n)|(x<<(32-n));
function sha(m){
const h=H0.slice(),l=m.length*8,b=m.slice();
b.push(128);
while(b.length%64!=56)b.push(0);
for(let i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);
for(let o=0;o<b.length;o+=64){
const w=[];
for(let i=0;i<16;i++)w[i]=(b[o+i*4]<<24|b[o+i*4+1]<<16|b[o+i*4+2]<<8|b[o+i*4+3])|0;
for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=(w[i-16]+(rt(a,7)^rt(a,18)^(a>>>3))+w[i-7]+(rt(c,17)^rt(c,19)^(c>>>10)))|0}
let a=h[0],B=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],k=h[7];
for(let i=0;i<64;i++){
const t1=(k+(rt(e,6)^rt(e,11)^rt(e,25))+((e&f)^(~e&g))+KC[i]+w[i])|0;
const t2=((rt(a,2)^rt(a,13)^rt(a,22))+((a&B)^(a&c)^(B&c)))|0;
k=g;g=f;f=e;e=(d+t1)|0;d=c;c=B;B=a;a=(t1+t2)|0;
}
h[0]=(h[0]+a)|0;h[1]=(h[1]+B)|0;h[2]=(h[2]+c)|0;h[3]=(h[3]+d)|0;h[4]=(h[4]+e)|0;h[5]=(h[5]+f)|0;h[6]=(h[6]+g)|0;h[7]=(h[7]+k)|0;
}
const o=[];
for(const v of h)o.push(v>>>24&255,v>>>16&255,v>>>8&255,v&255);
return o;
}
function hmac(k,m){
if(k.length>64)k=sha(k);
k=k.slice();while(k.length<64)k.push(0);
return sha(k.map(v=>v^92).concat(sha(k.map(v=>v^54).concat(m))));
}
const hex=a=>a.map(v=>('0'+v.toString(16)).slice(-2)).join('');
const KB=sb(KS);
function ks(n){
let o=[],i=0;
while(o.length<n){o=o.concat(sha(KB.concat([i&255,i>>8])));i++}
return o.slice(0,n);
}
function xr(a){const s=ks(a.length);return a.map((v,i)=>v^s[i])}
const b64=a=>btoa(String.fromCharCode.apply(null,a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const t=atob(s),o=[];for(let i=0;i<t.length;i++)o.push(t.charCodeAt(i));return o};
const sig=s=>hex(hmac(KB,sb(s))).slice(0,20);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v|0));
const P1=['pemanah_save_v1','pemanah_profil_v1','pemanah_bonus_v1','pemanah_redeem_v1','pemanah_set_v1'],IDK='pemanah_id_v1',VCK='pemanah_vc_v1',PK=P1.concat([IDK,VCK]),SG='pemanah_sg_v1',S2='pemanah_sg_v2',LEGACY=1;
const KL=sb(KS+'live');
const lsig=ks=>hex(hmac(KL,sb(ks.map(k=>k+'='+(localStorage.getItem(k)||'')).join('\n')))).slice(0,20);
const BNK='pemanah_ban_v1';
let bnLock=0,bnNew=0;
let tamp=0;
try{
const g2=localStorage.getItem(S2),g1=localStorage.getItem(SG);
if(g2!=null?g2!==lsig(PK):g1!=null?g1!==lsig(P1):(!LEGACY&&PK.some(k=>localStorage.getItem(k)!=null))){
for(const k of PK)localStorage.removeItem(k);
tamp=1;
}
localStorage.setItem(S2,lsig(PK));
localStorage.removeItem(SG);
const si=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){if(bnLock&&this===localStorage&&k!==BNK)return;si.call(this,k,v);if(this===localStorage&&PK.includes(k))si.call(localStorage,S2,lsig(PK))};
}catch(x){}
const BIR=/^[A-Z0-9]{1,4}-[A-Z0-9]{5}$/;
function banRec(){
try{const o=JSON.parse(localStorage.getItem(BNK)||'null');if(o&&+o.t>0)return{t:+o.t,ids:Array.isArray(o.ids)?o.ids.filter(v=>BIR.test(v)).slice(-20):[]}}catch(x){}
try{const m=/(?:^|;\s*)wg_bn=(\d+)/.exec(document.cookie);if(m&&+m[1]>0)return{t:+m[1],ids:[]}}catch(x){}
return null;
}
function doBan(){
const old=banRec(),ids=old?old.ids.slice():[];
try{const i=localStorage.getItem(IDK);if(i&&BIR.test(i)&&!ids.includes(i))ids.push(i)}catch(x){}
const rec={t:Date.now(),ids:ids.slice(-20)};
try{localStorage.clear()}catch(x){}
try{sessionStorage.clear()}catch(x){}
try{localStorage.setItem(BNK,JSON.stringify(rec))}catch(x){}
if(!bnLock)try{localStorage.setItem(S2,lsig(PK))}catch(x){}
try{document.cookie.split(';').forEach(c=>{const n=c.split('=')[0].trim();if(n&&n!='wg_bn')document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'})}catch(x){}
try{document.cookie='wg_bn='+rec.t+';max-age=315360000;path=/;SameSite=Lax'}catch(x){}
try{if(window.caches&&caches.keys)caches.keys().then(ks=>{for(const k of ks)caches.delete(k)}).catch(()=>{})}catch(x){}
try{if(window.indexedDB&&indexedDB.databases)indexedDB.databases().then(ds=>{for(const d of ds)if(d.name)indexedDB.deleteDatabase(d.name)}).catch(()=>{})}catch(x){}
return rec;
}
function showBan(live){
if(document.getElementById('wgbn'))return;
const o=document.createElement('div');
o.id='wgbn';
o.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;background:rgba(8,12,22,.96);font-family:system-ui,sans-serif;color:#e8dfcc;-webkit-tap-highlight-color:transparent';
o.innerHTML='<div style="width:min(460px,100%);padding:18px 16px;box-sizing:border-box;border-radius:16px;background:rgba(18,24,38,.98);border:1px solid rgba(255,138,151,.5);text-align:center"><div style="font-size:18px;font-weight:800;color:#ff8a97;margin-bottom:8px">Akun diblokir</div><div style="font-size:13px;line-height:1.5;margin-bottom:14px">Akun ini diblokir karena memakai kode redeem terlarang. Data akun dan cache-nya sudah dihapus. Kamu masih bisa membuat akun baru, tetapi akun lama (file .wg yang sudah diunduh) tidak bisa dimasukkan lagi.</div><div id="wgbk" style="display:inline-block;min-width:150px;padding:10px 18px;border-radius:10px;background:linear-gradient(180deg,#ffc542,#ee8a00);color:#fff;font-weight:800;font-size:14px;cursor:pointer">'+(live?'Buat Akun Baru':'Mengerti')+'</div></div>';
(document.body||document.documentElement).appendChild(o);
o.addEventListener('click',e=>{
if(!e.target.closest('#wgbk'))return;
if(live)location.reload();else o.remove();
});
}
function banNow(){
if(bnLock)return;
bnLock=1;
doBan();
showBan(1);
}
window.wgBanNow=banNow;
try{
const r=JSON.parse(localStorage.getItem('pemanah_redeem_v1')||'null');
if(r&&r.d){doBan();bnNew=1}
else{const b=banRec();if(b&&localStorage.getItem(BNK)==null)localStorage.setItem(BNK,JSON.stringify(b))}
}catch(x){}
if(bnNew)showBan(0);
function chk(d){
if(d.T.includes('#rd'))throw 'Akun ini diblokir karena memakai kode redeem terlarang';
const b=banRec();
if(b){
const id=(d.T.find(t=>t[0]=='#'&&t[1]=='i')||'').slice(2);
if(d.ts<=b.t||(id&&b.ids.includes(id)))throw 'Akun lama tidak bisa dimasukkan di perangkat ini. Silakan buat akun baru';
}
}
const AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',IDR=/^[A-Z0-9]{1,4}-[A-Z0-9]{5}$/,NCR=/^[A-Z0-9]{4,12}$/;
const WAN='6285928976092',PUB='BM2d_KqGyXhGQeEnQiAW9Uyglt5cDoRiDaE0ZkssZSuRmRi-cRMOG862PcYnoTAal8YLzyefKsbBuaNVEN82MyA';
const PKG=[[5000,3000],[10000,7000],[20000,16000],[50000,45000]];
const SWS=new Date(2026,11,12).getTime(),SWE=new Date(2026,11,25).getTime();
const swOn=()=>{const t=Date.now();return t>=SWS&&t<SWE};
const nf=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
function gid(){
let v=localStorage.getItem(IDK);
if(v&&IDR.test(v))return v;
const a=new Uint8Array(5);
crypto.getRandomValues(a);
let q='';
for(const x of a)q+=AL[x&31];
const n=((typeof pf=='object'&&pf.nm||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4))||'WG';
v=n+'-'+q;
localStorage.setItem(IDK,v);
return v;
}
function used(){
try{const a=JSON.parse(localStorage.getItem(VCK)||'[]');return Array.isArray(a)?a.filter(v=>NCR.test(v)):[]}catch(x){return[]}
}
let vk=null,busy=0;
async function vcheck(code){
if(!(window.crypto&&crypto.subtle))throw 'Browser tidak mendukung verifikasi voucher';
const q=String(code).trim().split('.');
if(q.length!=3||q[0]!='V1')throw 'Kode voucher tidak valid';
let d;
try{d=bs(ub64(q[1])).split('|')}catch(x){throw 'Kode voucher tidak valid'}
let ok=false;
try{
if(!vk)vk=await crypto.subtle.importKey('raw',new Uint8Array(ub64(PUB)),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
ok=await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},vk,new Uint8Array(ub64(q[2])),new Uint8Array(sb(q[1])));
}catch(x){}
if(!ok||(d.length!=4&&d.length!=5))throw 'Kode voucher tidak valid';
const c=+d[1],e=+d[3],w=d.length==5?d[4]:'';
if(!NCR.test(d[2])||(w?((w!='SW'&&w!='FN')||c!==0):(!(c>=1&&c<=1e6)||c%1)))throw 'Kode voucher tidak valid';
if(d[0]!==gid())throw 'Voucher ini untuk ID pemain lain';
if(!(e>Date.now()/1000))throw 'Voucher sudah kedaluwarsa';
if(used().includes(d[2]))throw 'Voucher sudah dipakai';
if(w=='SW'&&wgPerm('wg').includes(3))throw 'Kamu sudah punya Sayap Salju';
if(w=='FN'&&wgPerm('own').includes(6))throw 'Kamu sudah punya Frost Noel';
return {c,n:d[2],w:w=='FN'?2:w?1:0};
}
function tmsg(t,ok){
const m=document.getElementById('tpm');
if(m){m.textContent=t;m.style.color=ok?'#8fe0a0':'#ff8a97'}
}
async function klaim(){
const i=document.getElementById('tpi');
if(busy||!i||!i.value.trim())return;
busy=1;
try{
const r=await vcheck(i.value);
const u=used();
u.push(r.n);
localStorage.setItem(VCK,JSON.stringify(u.slice(-200)));
sv.coins+=r.c;
if(r.w==1){wgGive('wg',3);sv.ws=3}
if(r.w==2){wgGive('own',6);if(mView=='t'||mView=='k')mList()}
save();
cnEl.textContent=sv.coins;
i.value='';
tmsg(r.w==2?'Berhasil! Frost Noel didapat':r.w?'Berhasil! Sayap Salju didapat':'Berhasil! +'+nf(r.c)+' koin',1);
}catch(x){tmsg(typeof x=='string'?x:'Kode voucher tidak valid',0)}
busy=0;
}
function cp2(t){
const e=document.createElement('textarea');
e.value=t;e.style.cssText='position:fixed;opacity:0';
document.body.appendChild(e);e.select();
let ok=0;
try{ok=document.execCommand('copy')}catch(x){}
e.remove();
tmsg(ok?'ID disalin':'Salin manual: '+t,ok);
}
function cp(t){
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>tmsg('ID disalin',1),()=>cp2(t));return}}catch(x){}
cp2(t);
}
function tClose(){
const o=document.getElementById('tp');
if(o)o.classList.remove('on');
}
function tClick(e){
if(e.target.id=='tp'){tClose();return}
const b=e.target.closest('[data-t]');
if(!b)return;
const t=b.dataset.t;
if(t=='x')tClose();
else if(t=='c')cp(gid());
else if(t=='k')klaim();
else if(t=='pw'){
if(!swOn()){tClose();return}
const a=document.createElement('a');
a.href='https://wa.me/'+WAN+'?text='+encodeURIComponent('Halo, saya mau beli Sayap Salju (Rp15.000).\nID Pemain: '+gid());
a.target='_blank';a.rel='noopener';
document.body.appendChild(a);a.click();a.remove();
}
else if(t=='pf'){
if(!swOn()){tClose();return}
const a=document.createElement('a');
a.href='https://wa.me/'+WAN+'?text='+encodeURIComponent('Halo, saya mau beli Frost Noel (Rp15.000).\\nID Pemain: '+gid());
a.target='_blank';a.rel='noopener';
document.body.appendChild(a);a.click();a.remove();
}
else if(t[0]=='p'){
const q=PKG[+t.slice(1)];
if(!q)return;
const a=document.createElement('a');
a.href='https://wa.me/'+WAN+'?text='+encodeURIComponent('Halo, saya mau top-up Rp'+nf(q[0])+' ('+nf(q[1])+' koin).\nID Pemain: '+gid());
a.target='_blank';a.rel='noopener';
document.body.appendChild(a);a.click();a.remove();
}
}
window.tOpen=tOpen;
window.wgGid=gid;
function tOpen(){
let o=document.getElementById('tp');
if(!o){
o=document.createElement('div');
o.id='tp';
document.body.appendChild(o);
o.addEventListener('click',tClick);
o.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Enter'&&e.target.id=='tpi'){e.preventDefault();klaim()}});
}
const ct=typeof coinTag=='string'?coinTag:'';
o.innerHTML='<div class="tw"><div class="th"><b>Top-up Koin</b><div class="tx" data-t="x">&times;</div></div><div class="pq">ID Pemain</div><div class="ti"><span>'+gid()+'</span><div class="bt" data-t="c">Salin</div></div><div class="pq">Pilih paket, lalu bayar lewat WhatsApp</div><div class="tg">'+PKG.map((q,i)=>'<div class="tc"><div class="rc">'+ct+nf(q[1])+'</div><small>Rp'+nf(q[0])+'</small><div class="bt" data-t="p'+i+'">Pesan</div></div>').join('')+'</div>'+(swOn()&&typeof wnImg=='function'?'<div class="tc" style="flex-direction:row;gap:8px;padding:8px 10px"><img src="'+wnImg(3)+'" alt="" style="width:44px;height:44px;object-fit:contain;flex:none"><div style="flex:1;min-width:0;text-align:left"><div style="font:700 13px system-ui,sans-serif;color:#ffd45a">Sayap Salju (Eksklusif)</div><small>Rp15.000 - sampai 24 Des 2026</small></div><div class="bt" data-t="pw" style="width:auto;min-width:64px;padding:0 12px">Pesan</div></div>':'')+(swOn()&&typeof chImg=='function'?'<div class="tc" style="flex-direction:row;gap:8px;padding:8px 10px"><img src="'+chImg(6)+'" alt="" style="width:44px;height:44px;object-fit:contain;flex:none"><div style="flex:1;min-width:0;text-align:left"><div style="font:700 13px system-ui,sans-serif;color:#ffd45a">Frost Noel (Eksklusif)</div><small>Rp15.000 - sampai 24 Des 2026</small></div><div class="bt" data-t="pf" style="width:auto;min-width:64px;padding:0 12px">Pesan</div></div>':'')+'<div class="pq">Punya kode voucher?</div><div class="tv"><input id="tpi" autocomplete="off" spellcheck="false" placeholder="Tempel kode voucher"><div class="bt" data-t="k">Klaim</div></div><div class="pq" id="tpm"></div></div>';
o.classList.add('on');
}
const find=(t,i)=>Z.find(z=>z[1]==t&&z[2]===i);
function pack(){
const T=[];
for(const i of wgPerm('own'))T.push(find('o',i)[0]);
if(wgPerm('own').includes(sv.sel))T.push('@'+find('o',sv.sel)[0]);
for(const k of sv.sk){const z=find('k',k);if(z)T.push(z[0])}
for(const k of sv.ek){const z=find('k',k);if(z&&sv.sk.includes(k))T.push('@'+z[0])}
for(let i=0;i<4;i++)if(sv.up[i]>0)T.push(find('u',i)[0]+'.'+sv.up[i]);
if(sv.lk>0)T.push(find('z',0)[0]+'.'+sv.lk);
for(const k of wgPerm('wg'))T.push(find('w',k)[0]);
if(sv.ws&&wgPerm('wg').includes(sv.ws))T.push('@'+find('w',sv.ws)[0]);
if(sv.jp)T.push(find('j',0)[0]);
if(sv.wl>0)T.push(find('e',0)[0]+'.'+sv.wl);
for(const i of sv.sq)T.push(find('q',i)[0]+'.'+sv.sl[i]);
for(const i of sv.eq)if(sv.sq.includes(i))T.push('@'+find('q',i)[0]);
for(const i of pf.cl)T.push('#l'+i);
for(const q of BL)if(bnD[q.k])T.push('#b'+q.k);
for(const q of RDL)if(rdD[q.k])T.push('#r'+q.k);
if(ST.wa)T.push('#wa');
T.push('#i'+gid());
T.push('#f'+(pf.lc+1));
T.push('#p'+[pvS.rp,pvS.w,pvS.l].join('.'));
for(const v of used().slice(-40))T.push('#v'+v);
const nm=(pf.nm.trim()||'Pemain').replace(/[|,]/g,'');
const pl=['WG',nm,pf.av,pf.bn,M.floor(sv.coins),sv.hi,Date.now(),T.join(',')].join('|');
const c=b64(xr(sb(pl)));
return 'WG'+VER+'.'+c+'.'+sig('WG'+VER+'.'+c);
}
function unpack(t){
t=String(t).trim();
const q=t.split('.');
if(q.length!=3||!/^WG\d+$/.test(q[0]))throw 'File bukan akun WG';
if(q[0]!='WG'+VER)throw 'Versi file akun sudah lama';
if(sig(q[0]+'.'+q[1])!==q[2])throw 'File rusak atau sudah diubah';
let p;
try{p=bs(xr(ub64(q[1]))).split('|')}catch(x){throw 'File rusak atau sudah diubah'}
if(p.length!=8||p[0]!='WG')throw 'File rusak atau sudah diubah';
const nm=p[1].trim().slice(0,14),coins=+p[4],hi=+p[5],ts=+p[6];
if(nm.length<3||!isFinite(coins)||coins<0||coins>MAXC||!isFinite(hi)||hi<1||hi>MAXH||!isFinite(ts)||ts>Date.now()+172800000)throw 'Data akun tidak wajar';
return {nm,av:cl(p[2],0,10),bn:cl(p[3],0,2),coins:M.floor(coins),hi:hi|0,ts,T:p[7]?p[7].split(','):[]};
}
function apply(d){
const own=[],sk=[],wg=[],sq=[],up=[0,0,0,0],sl=[0,0,0,0],cls=[],bn={},rd={};
let sel=0,ws=0,ek=[],eq=[],lk=0,wl=0,jp=0,wa=0,nid='',pr=null,pk=null;
const vs=[];
for(let t of d.T){
if(t[0]=='#'){
const c=t[1],k=t.slice(2);
if(c=='l'&&+k>=0&&+k<4&&!cls.includes(+k))cls.push(+k);
else if(c=='b'&&BL.some(q=>q.k==k))bn[k]=1;
else if(c=='r'&&RDL.some(q=>q.k==k))rd[k]=1;
else if(c=='w'&&k=='a')wa=1;
else if(c=='i'&&IDR.test(k))nid=k;
else if(c=='f')pk=k;
else if(c=='p')pr=k.split('.').map(v=>cl(v,0,1e9));
else if(c=='v'&&NCR.test(k)&&vs.length<60)vs.push(k);
continue;
}
const eqp=t[0]=='@';
if(eqp)t=t.slice(1);
const x=t.split('.'),z=KW[x[0]];
if(!z)continue;
const lv=z[3]?cl(x[1],0,z[3]):0,ty=z[1],i=z[2];
if(ty=='o'){if(eqp)sel=i;else if(!own.includes(i))own.push(i)}
else if(ty=='k'){if(eqp)ek.push(i);else if(!sk.includes(i))sk.push(i)}
else if(ty=='u')up[i]=lv;
else if(ty=='z')lk=lv;
else if(ty=='w'){if(eqp)ws=i;else if(!wg.includes(i))wg.push(i)}
else if(ty=='j')jp=1;
else if(ty=='e')wl=lv;
else if(ty=='q'){if(eqp)eq.push(i);else if(!sq.includes(i)){sq.push(i);sl[i]=lv}}
}
if(!own.includes(0))own.unshift(0);
if(!own.includes(sel))sel=0;
if(!wg.includes(ws))ws=0;
ek=ek.filter((v,i)=>sk.includes(v)&&ek.indexOf(v)==i).slice(0,3);
eq=eq.filter((v,i)=>sq.includes(v)&&eq.indexOf(v)==i).slice(0,2);
sv.coins=d.coins;sv.hi=d.hi;sv.own.length=0;sv.own.push(...own);sv.sel=sel;
for(let i=0;i<4;i++){sv.up[i]=up[i];sv.sl[i]=sl[i]}
sv.wg.length=0;sv.wg.push(...wg);sv.ws=ws;own.forEach(v=>wgGive('own',v));wg.forEach(v=>wgGive('wg',v));
sv.sq.length=0;sv.sq.push(...sq);
sv.sk=sk;sv.ek=ek;sv.eq=eq;sv.lk=lk;sv.wl=wl;sv.jp=jp;sv.cw=1;
pf.nm=d.nm;pf.av=d.av;pf.bn=d.bn;pf.cl=cls;pf.ok=1;
pf.lc=pk?cl(pk,0,8)-1:-1;
for(const q of BL)delete bnD[q.k];
for(const k in bn)bnD[k]=1;
for(const q of RDL)delete rdD[q.k];
for(const k in rd)rdD[k]=1;
ST.wa=wa;
if(nid)localStorage.setItem(IDK,nid);
{const u=used();for(const v of vs)if(!u.includes(v))u.push(v);localStorage.setItem(VCK,JSON.stringify(u.slice(-200)))}
rb=sv.hi;mPrev=sv.sel;
save();pfSave();bnSave();rdSave();stSave();
if(pr){pvS.rp=pr[0]||0;pvS.w=pr[1]||0;pvS.l=pr[2]||0;pvS.pd=-1;pvSave()}
skSync();pfDraw();document.body.classList.remove('nn');
cnEl.textContent=sv.coins;
}
function msg(t,ok){
for(const m of document.querySelectorAll('.wlm')){m.textContent=t;m.style.color=ok?'#8fe0a0':'#ff8a97'}
}
function dl(){
const s=pack(),n=((pf.nm.trim()||'akun').replace(/[^A-Za-z0-9_-]+/g,'_').replace(/^_+|_+$/g,'')||'akun')+'.wg';
const u=URL.createObjectURL(new Blob([s],{type:'application/octet-stream'})),a=document.createElement('a');
a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();
setTimeout(()=>URL.revokeObjectURL(u),4000);
msg('Akun diunduh: '+n,1);
}
function ld(){
const f=document.createElement('input');
f.type='file';f.style.display='none';
f.addEventListener('change',()=>{
const fl=f.files&&f.files[0];
f.remove();
if(!fl)return;
if(fl.size>4096){msg('File bukan akun WG',0);return}
const r=new FileReader();
r.onload=()=>{
try{
const d=unpack(r.result);chk(d);apply(d);
if(mView=='s')mSt();
msg('Akun berhasil dimasukkan: '+pf.nm,1);
}catch(x){msg(typeof x=='string'?x:'File tidak bisa dibaca',0)}
};
r.onerror=()=>msg('File tidak bisa dibaca',0);
r.readAsText(fl);
});
document.body.appendChild(f);
f.click();
}
function wire(){
const sty=document.createElement('style');
sty.textContent=`#cb{padding-right:5px}
#cb .tpb{pointer-events:auto;flex:none;width:24px;height:24px;margin-left:2px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#ffc542,#ee8a00);color:#fff;font:800 17px/1 system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
#tp{position:fixed;inset:0;z-index:12;display:none;align-items:center;justify-content:center;padding:8px;box-sizing:border-box;background:rgba(8,12,22,.88);font-family:system-ui,sans-serif;color:#e8dfcc;-webkit-tap-highlight-color:transparent}
#tp.on{display:flex}
#tp .tw{width:min(580px,100%);max-height:100%;overflow-y:auto;box-sizing:border-box;display:flex;flex-direction:column;gap:6px;padding:12px 14px;border-radius:16px;background:rgba(18,24,38,.98);border:1px solid rgba(220,228,244,.16)}
#tp .th{display:flex;align-items:center}
#tp .th b{flex:1;font-size:16px;color:#ffd45a}
#tp .tx{width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid rgba(220,228,244,.18);font-size:22px;line-height:1;cursor:pointer}
#tp .ti,#tp .tv{display:flex;align-items:center;gap:8px}
#tp .ti span{flex:1;min-width:0;height:36px;display:flex;align-items:center;padding:0 12px;box-sizing:border-box;border-radius:10px;background:rgba(10,14,24,.8);border:1px solid rgba(220,228,244,.2);font:700 16px system-ui,sans-serif;letter-spacing:1px;user-select:text;-webkit-user-select:text}
#tp .tg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
#tp .tc{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;box-sizing:border-box;border-radius:10px;background:rgba(18,24,38,.9);border:1px solid rgba(220,228,244,.14)}
#tp .tc small{font-size:11px;color:rgba(232,223,204,.8)}
#tp .bt{cursor:pointer;min-width:64px}
#tp .tc .bt{width:100%;min-width:0;height:26px;font-size:11px}
#tp input{flex:1;min-width:0;height:36px;padding:0 10px;box-sizing:border-box;border-radius:10px;border:1px solid rgba(220,228,244,.25);background:rgba(10,14,24,.8);color:#f4e8d2;font:600 14px system-ui,sans-serif;outline:none;user-select:text;-webkit-user-select:text}
`;
document.head.appendChild(sty);
const cb=document.getElementById('cb');
if(cb){
cb.insertAdjacentHTML('beforeend','<b class="tpb">+</b>');
cb.querySelector('.tpb').addEventListener('click',e=>{e.stopPropagation();tOpen()});
}
const mS=mSt;
mSt=function(){
mS();
plEl.insertAdjacentHTML('beforeend','<div class="pq">Akun (file .wg)</div><div class="sr"><div class="so" data-wl="d">Unduh Akun (.wg)</div><div class="so" data-wl="u">Masukkan Akun (.wg)</div></div><div class="pq wlm"></div>');
};
const nc=document.querySelector('#nm .nc');
if(nc){
nc.insertAdjacentHTML('beforeend','<div class="so" data-wl="u" style="flex:none">Sudah punya akun? Masukkan file .wg</div><span class="wlm"></span>');
nc.addEventListener('click',e=>{if(e.target.closest('[data-wl]'))ld()});
}
plEl.addEventListener('click',e=>{
const b=e.target.closest('[data-wl]');
if(!b||mView!='s')return;
if(b.dataset.wl=='d')dl();else ld();
});
const mS2=mSt;
mSt=function(){
mS2();
plEl.insertAdjacentHTML('beforeend','<div id="ptw"></div>');
ptLm=null;
ptDraw();
};
if(nc){
nc.insertAdjacentHTML('beforeend','<div class="so" data-pt="i" style="flex:none">Masuk Puter (muat progress cloud)</div><span class="pcm"></span>');
nc.addEventListener('click',e=>{if(e.target.closest('[data-pt]'))ptIn()});
}
plEl.addEventListener('click',e=>{
const b=e.target.closest('[data-pt]');
if(!b||mView!='s')return;
const a=b.dataset.pt;
if(a=='i')ptIn();else if(a=='s')ptSaveNow();else if(a=='l')ptLoad();else if(a=='o')ptOut();
});
ptSeen=ptFpNow();
setInterval(ptTick,5000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)ptTick()});
ptRd=1;
ptGo();
if(tamp)msg('Data akun terdeteksi diubah dan direset. Masukkan file .wg untuk memulihkan akun.',0);
}
const PTK='wg_archer_save_v1',MDK='pemanah_cm_v1',UPK='pemanah_cu_v1',PVS='pemanah_pvp_v1';
let ptBusy=0,ptUser='',ptLm=null,ptUpB=0,ptSeen='',ptNx=0,ptLd=0,ptRd=0,ptGoD=0;
const ptNum=k=>{try{return+localStorage.getItem(k)||0}catch(x){return 0}};
const ptPut=(k,v)=>{try{localStorage.setItem(k,String(v))}catch(x){}};
const ptFpNow=()=>{try{return PK.concat([PVS]).map(k=>localStorage.getItem(k)||'').join('\n')}catch(x){return''}};
const ptErr=x=>{const m=x&&(typeof x=='string'?x:x.msg||x.message||x.error||x.code);return typeof m=='string'&&m?m.slice(0,80):'tidak diketahui'};
const ptEsc=s=>String(s).replace(/[&<>"']/g,'');
async function ptOn(){try{return!!(window.puter&&puter.auth&&puter.kv&&await puter.auth.isSignedIn())}catch(x){return false}}
function ptMsg(t,ok){ptLm=[t,ok];for(const m of document.querySelectorAll('.pcm')){m.textContent=t;m.style.color=ok?'#8fe0a0':'#ff8a97'}}
async function ptDraw(){
if(!document.getElementById('ptw'))return;
const on=await ptOn();
if(on&&!ptUser){try{const u=await puter.auth.getUser();ptUser=u&&u.username||''}catch(x){}}
if(!on)ptUser='';
const w=document.getElementById('ptw');
if(!w)return;
w.innerHTML=on?'<div class="pq">Simpan progress (Puter)'+(ptUser?': '+ptEsc(ptUser):'')+'</div><div class="sr"><div class="so" data-pt="s">Simpan ke Cloud</div><div class="so" data-pt="l">Muat dari Cloud</div><div class="so" data-pt="o">Keluar Puter</div></div><div class="pq pcm"></div>':'<div class="pq">Simpan progress (Puter)</div><div class="sr"><div class="so" data-pt="i">Masuk Puter</div></div><div class="pq pcm"></div>';
if(ptLm)ptMsg(ptLm[0],ptLm[1]);
}
async function ptGet(){
const r=await puter.kv.get(PTK);
if(typeof r!='string'||!r)return null;
const d=unpack(r);
chk(d);
return d;
}
function ptApply(d){
apply(d);
ptSeen=ptFpNow();
ptPut(MDK,d.ts);
ptPut(UPK,d.ts);
}
async function ptUp(manual){
if(ptUpB||!pf.ok)return;
ptUpB=1;
let ok=0,er='belum login';
try{
if(await ptOn()){
const t0=Date.now();
await puter.kv.set(PTK,pack());
ptPut(UPK,t0);ptNx=0;ok=1;
}
}catch(x){ptNx=Date.now()+30000;er=ptErr(x)}
ptUpB=0;
if(manual)ptMsg(ok?'Progress tersimpan ke cloud':'Gagal menyimpan ke cloud: '+er,ok);
}
async function ptSync(){
let d=null;
try{d=await ptGet()}catch(x){ptMsg(typeof x=='string'?x:'Data cloud tidak bisa dibaca: '+ptErr(x),0);return}
try{
const lm=ptNum(MDK)||(pf.ok?Date.now():0),up=ptNum(UPK);
if(d&&(!pf.ok||d.ts>M.max(lm,up)+2000)){
ptApply(d);
if(mView=='s')mSt();
ptMsg('Progress dimuat dari cloud: '+pf.nm,1);
return;
}
if(!pf.ok){ptMsg(d?'Progress cloud sudah yang terbaru':'Belum ada data cloud. Buat nama dulu, progress akan tersimpan otomatis',1);return}
if(lm>up||!d){await ptUp(1);return}
ptMsg('Progress sudah sinkron dengan cloud',1);
}catch(x){ptMsg('Gagal sinkronisasi cloud',0)}
}
async function ptIn(){
if(ptBusy)return;
if(!(window.puter&&puter.auth&&puter.kv)){ptMsg('Puter belum siap, periksa koneksi internet',0);return}
ptBusy=1;
ptMsg('Menghubungkan ke Puter...',1);
try{
let on=false;
try{on=puter.auth.isSignedIn()===true}catch(x){}
if(!on){
try{if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen()}catch(x){}
await puter.auth.signIn();
}
ptUser='';
await ptSync();
}catch(x){ptMsg('Gagal masuk Puter: '+ptErr(x),0)}
ptBusy=0;
ptDraw();
}
async function ptSaveNow(){
if(ptBusy)return;
ptBusy=1;
if(!pf.ok)ptMsg('Buat nama pemain dulu',0);
else if(!await ptOn())ptMsg('Masuk Puter dulu',0);
else await ptUp(1);
ptBusy=0;
}
async function ptLoad(){
if(ptBusy)return;
ptBusy=1;
try{
if(!await ptOn())ptMsg('Masuk Puter dulu',0);
else{
const d=await ptGet();
if(!d)ptMsg('Belum ada data di cloud',0);
else{
ptApply(d);
if(mView=='s')mSt();
ptMsg('Progress dimuat dari cloud: '+pf.nm,1);
}
}
}catch(x){ptMsg(typeof x=='string'?x:'Gagal memuat dari cloud: '+ptErr(x),0)}
ptBusy=0;
}
async function ptOut(){
if(ptBusy)return;
ptBusy=1;
try{await puter.auth.signOut();ptUser='';ptMsg('Keluar dari Puter',1)}catch(x){ptMsg('Gagal keluar dari Puter',0)}
ptBusy=0;
ptDraw();
}
function ptTick(){
const f=ptFpNow();
if(f!==ptSeen){ptSeen=f;if(pf.ok)ptPut(MDK,Date.now())}
if(ptNum(MDK)>ptNum(UPK)&&Date.now()>=ptNx&&pf.ok)ptUp(0);
}
async function ptBoot(){
try{
if(!await ptOn())return;
if(!inMenu||mView!='h')return;
await ptSync();
}catch(x){}
}
function ptGo(){
if(!ptLd||!ptRd||ptGoD)return;
ptGoD=1;
ptBoot();
}
const pts=document.createElement('script');
pts.src='https://js.puter.com/v2/';
pts.async=true;
pts.onload=()=>{ptLd=1;ptGo()};
document.head.appendChild(pts);
let tm=0;
const wt=setInterval(()=>{
let ok=0;
try{ok=typeof mSt=='function'&&typeof plEl!='undefined'&&typeof pfDraw=='function'&&typeof stSave=='function'}catch(x){}
if(ok){clearInterval(wt);wire()}else if(++tm>600)clearInterval(wt);
},50);
})();
