let inMenu=1,mView='h',mPrev=sv.sel;
const CP=[0,200,550,1300,4200,5500,8000];
const mnEl=document.getElementById('mn'),mhEl=document.getElementById('mh'),pnEl=document.getElementById('pn'),plEl=document.getElementById('pl'),ptEl=document.getElementById('pt'),cnEl=document.getElementById('cn');
const tbEl=document.getElementById('tb');
let shT='e';
let otT='s';
const coinImg=Object.assign(Object.create(GX.ext('wg of archer/bg/ui.png',640,512)),{u0:544.5/640,u1:575.5/640,v0:384.5/512,v1:415.5/512,w:32,h:32});
const coinTag='<i class="ci kc"></i>';
const GIM=[[],[]];
const gearImg=(i,t)=>GIM[i][t]||(GIM[i][t]=GX.spriteURL(GRC[i][t]));
const CHI=[],WGI=[],SQI=[];
let SPI=null;
function chRender(fn){
const x=GX.thumb(160,160),og=g,sv0=[p.x,p.y,p.f,p.vt,p.wa,p.wp,p.sq,p.air,p.vx,p.vy],ws=sv.ws;
x.setTransform(1.6,0,0,1.6,0,0);
g=x;
try{fn()}catch(e){}
g=og;
[p.x,p.y,p.f,p.vt,p.wa,p.wp,p.sq,p.air,p.vx,p.vy]=sv0;sv.ws=ws;
return GX.url(x);
}
function chImg(i){
return CHI[i]||(CHI[i]=chRender(()=>{
sv.ws=0;p.x=50;p.y=90;p.f=1;p.vt=i;p.wa=.3;p.wp=1.2;p.sq=0;p.air=0;p.vx=0;p.vy=0;
drawP(0);drawP(1);
}));
}
function sqImg(i){
return SQI[i]||(SQI[i]=chRender(()=>{
drawS({id:i,c:SC[i],x:50,y:92,f:1,vx:0,ph:0,sw:0,hf:0,dead:0,aa:0,hp:1,mh:1});
}));
}
function spImg(){
return SPI||(SPI=chRender(()=>{
const s0=SPC,pb=Object.assign({},p),ob={},a0=dxS.act;
for(const k in dxS.O)ob[k]=Object.assign({},dxS.O[k]);
SPC=1;dxS.act='T';
try{
spUpd(.016);spUpd(.016);
p.x=68;p.y=92;p.f=1;
dxS.O.B.x=34;dxS.O.B.y=92;dxS.O.B.f=1;
dxB.Draw();dxT.Draw();
}finally{
SPC=s0;dxS.act=a0;Object.assign(p,pb);
for(const k in ob)Object.assign(dxS.O[k],ob[k]);
}
}));
}
function wnImg(k){
return WGI[k]||(WGI[k]=chRender(()=>{
p.f=1;p.wa=1;p.wp=1.3;
g.translate(68,84);
if(k==1)evWn(p.wa,p.wp);else if(k==2)ev5W();else if(k==4)fwnEv();else swnEv();
}));
}
const PFK='pemanah_profil_v1';
const pf={nm:'Pemain',av:0,bn:0,cl:[],ok:0,lc:-1};
try{const o=JSON.parse(localStorage.getItem(PFK)||'null');if(o){if(typeof o.nm=='string')pf.nm=o.nm.slice(0,14);pf.av=o.av==10?10:o.av>0&&o.av<3?o.av|0:0;pf.lc=o.lc==null?-1:M.max(-1,M.min(7,o.lc|0));pf.bn=M.max(0,M.min(2,o.bn|0));if(Array.isArray(o.cl))pf.cl=o.cl.filter(v=>v>=0&&v<4);if(o.ok||(pf.nm.trim()&&pf.nm!='Pemain'))pf.ok=1}}catch(x){}
const pfSave=()=>{try{localStorage.setItem(PFK,JSON.stringify(pf))}catch(x){}};
const pfEl=document.getElementById('pf');
const FTK='pemanah_foto_v1',NMC=1000,PSH={};
const LCI=[40,56,43,42,44,46,45,50];
let pfFt='',pfTab='p';
try{const f=localStorage.getItem(FTK)||'';if(/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(f))pfFt=f}catch(x){}
const avTag=i=>i==10&&pfFt?'<img class="af" src="'+pfFt+'">':'<i class="ka" style="--c:'+(i<3?i:0)+'"></i>';
const pfTier=i=>XAC[i].l.filter(t=>XAC[i].v()>=t[0]).length;
const pfLc=()=>pf.lc>=0&&pfTier(pf.lc)?ui(LCI[pf.lc]):'';
const pfId=()=>pf.ok&&typeof wgGid=='function'?wgGid():'-';
function pfFill(el){
const av=el.querySelector('.av'),sp=el.querySelector('span');
av.innerHTML=avTag(pf.av);
sp.textContent=pf.nm.trim()||'Pemain';
sp.insertAdjacentHTML('afterbegin',pfLc());
}
function pfDraw(){
pfEl.className='bn'+pf.bn;
pfFill(pfEl);
const id=document.createElement('small');
id.textContent='ID '+pfId();
pfEl.querySelector('span').appendChild(id);
const pv=plEl.querySelector('.pv:not(.fpv)');
if(pv){pv.className='pv bn'+pf.bn;pfFill(pv);pv.querySelector('.pid').textContent='ID '+pfId()}
}
function pfShot(sel,ws,sp){
if(sp)return spImg();
const key=sel+':'+ws;
if(PSH[key])return PSH[key];
const x=GX.thumb(320,240),og=g,s0=[p.x,p.y,p.f,p.vt,p.wa,p.wp,p.sq,p.air,p.vx,p.vy],w0=sv.ws,c0=SPC;
x.setTransform(1.6,0,0,1.6,0,0);
g=x;sv.ws=ws;SPC=0;
try{p.x=100;p.y=132;p.f=1;p.vt=sel;p.wa=1;p.wp=1.3;p.sq=0;p.air=0;p.vx=0;p.vy=0;drawP(0);drawP(1)}catch(e){}
g=og;sv.ws=w0;SPC=c0;
[p.x,p.y,p.f,p.vt,p.wa,p.wp,p.sq,p.air,p.vx,p.vy]=s0;
return PSH[key]=GX.url(x);
}
function mPf(){
if(pfTab=='m'){frView();return}
const st=plEl.scrollTop;
plEl.className='pf';
const po=(k,i,c,h)=>'<div class="po '+c+(pf[k]==i?' on':'')+'" data-o="'+k+':'+i+'">'+h+'</div>';
const bn=[0,1,2].map(i=>po('bn',i,'bn'+i,'')).join('');
let av=[0,1,2].map(i=>po('av',i,'av',avTag(i))).join('');
if(pfFt)av+=po('av',10,'av',avTag(10));
const lc=XAC.map((a,i)=>{const t=pfTier(i);return po('lc',i,'bf'+(t?'':' lk'),ui(LCI[i])+'<small>'+a.n+'</small><small>'+t+'/'+a.l.length+'</small>')}).join('');
const wn=WND.find(q=>q.k==wgT()||(!SPC&&!sv.ws&&sv.sel>=5&&q.k==2));
const sk=sv.ek.map(k=>{const s=SKD.find(q=>q.k==k);return s?'<i>'+s.n+'</i>':''}).join('');
const sq=sv.eq.map(i=>'<img src="'+sqImg(i)+'">').join('');
const stat=[['Rekor Gelombang',sv.hi],['Koin',sv.coins],['Karakter',wgPerm('own').length+'/'+AE.length],['Sayap',wgPerm('wg').length+'/4'],['Squad',sv.sq.length+'/4'],['Skill',sv.sk.length+'/'+SKD.length]].map(q=>'<div><b>'+q[1]+'</b><small>'+q[0]+'</small></div>').join('');
plEl.innerHTML='<div class="pfl"><div class="pv"><div class="av"></div><span></span><div class="pid"></div><div class="bt" data-o="cp:0">Salin ID</div></div>'
+'<div class="psh"><img src="'+pfShot(sv.sel,sv.ws,SPC)+'"><b>'+(SPC?'Lassy × Kitty':AE[sv.sel].n)+'</b><small>'+(wn?wn.n:'Tanpa sayap')+'</small>'+(sq?'<div class="psq">'+sq+'</div>':'')+(sk?'<div class="psk">'+sk+'</div>':'')+'</div>'
+'<div class="pst">'+stat+'</div></div>'
+'<div class="pc"><div class="pq">Nama</div><div class="pnm"><input id="pi" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Pemain"><div class="bt'+(sv.coins>=NMC?'':' no')+'" data-o="nm:0">Ganti '+coinTag+NMC+'</div></div><div class="pq" id="pm"></div>'
+'<div class="pq">Banner</div><div class="pr">'+bn+'</div><div class="pq">Profil</div><div class="pr">'+av+'</div><div class="bt" data-o="gl:0">Pilih dari Galeri</div>'

+'<div class="pq">Lencana</div><div class="pr">'+lc+'</div></div>';
plEl.querySelector('#pi').value=pf.nm;
plEl.scrollTop=st;
cnEl.textContent=sv.coins;
pfDraw();
}
const GGK='pemanah_google_v1',GGC='486892378993-9n31qsuqdn8ai3f421s8sji38pe4pbam.apps.googleusercontent.com',GGS='openid email profile https://www.googleapis.com/auth/drive.appdata',GGF='wg-akun.wg',GGA=['pemanah_save_v1','pemanah_profil_v1','pemanah_bonus_v1','pemanah_redeem_v1','pemanah_set_v1','pemanah_id_v1','pemanah_vc_v1','pemanah_pvp_v1'];
let gg=null,ggP=null,ggTc=null,ggRs=null,ggAt='',ggEx=0,ggBz=0,ggLast='',ggNs=0;
try{const a=JSON.parse(localStorage.getItem(GGK)||'null');if(a&&typeof a.sub=='string'&&typeof a.n=='string'&&typeof a.e=='string')gg={sub:a.sub,n:a.n.slice(0,60),e:a.e.slice(0,100)}}catch(x){}
function ggLoad(){
if(window.google&&google.accounts&&google.accounts.oauth2)return Promise.resolve();
if(ggP)return ggP;
ggP=new Promise((ok,no)=>{
const s=document.createElement('script');
const to=setTimeout(()=>{s.remove();no()},9000);
s.src='https://accounts.google.com/gsi/client';
s.onload=()=>{clearTimeout(to);window.google&&google.accounts&&google.accounts.oauth2?ok():no()};
s.onerror=()=>{clearTimeout(to);s.remove();no()};
document.head.appendChild(s);
}).catch(e=>{ggP=null;throw e});
return ggP;
}
function ggMs(t,ok){if(window.wgAcc)wgAcc.ms(t,ok)}
function ggState(){try{return GGA.map(k=>localStorage.getItem(k)).join('|')}catch(x){return''}}
function ggTok(prompt){
return new Promise((ok,no)=>{
ggRs={ok,no};
if(!ggTc)ggTc=google.accounts.oauth2.initTokenClient({client_id:GGC,scope:GGS,callback:r=>{const q=ggRs;ggRs=null;if(!q)return;r&&r.access_token?q.ok(r):q.no()},error_callback:e=>{const q=ggRs;ggRs=null;if(q)q.no(e&&e.type=='popup_failed_to_open'?'Popup diblokir. Izinkan popup lalu coba lagi':e&&e.type=='popup_closed'?'Login Google dibatalkan':undefined)}});
ggTc.requestAccessToken({prompt:prompt,hint:gg?gg.e:''});
});
}
async function ggApi(u,o){
o=o||{};
o.headers=Object.assign({Authorization:'Bearer '+ggAt},o.headers||{});
const r=await fetch(u,o);
if(!r.ok){
const t=await r.text().catch(()=>'');
if(r.status==401){ggAt='';ggEx=0;throw 'Sesi Google habis, tekan lagi'}
if(r.status==403&&/accessNotConfigured|SERVICE_DISABLED/.test(t))throw 'Google Drive API belum diaktifkan di Google Cloud';
if(r.status==403){ggAt='';ggEx=0;ggNs=1;throw 'Izin Google Drive belum diberikan, tekan lagi'}
throw 'Google error '+r.status;
}
return r;
}
async function ggFind(){
const r=await ggApi('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&fields=files(id)&q='+encodeURIComponent("name='"+GGF+"'"));
const j=await r.json();
return j.files&&j.files[0]?j.files[0].id:'';
}
async function ggPush(){
if(!gg||!ggAt||!window.wgAcc)return;
const t=wgAcc.pk(),id=await ggFind();
if(id){await ggApi('https://www.googleapis.com/upload/drive/v3/files/'+id+'?uploadType=media',{method:'PATCH',headers:{'Content-Type':'text/plain'},body:t})}
else{
const b='wgb'+Date.now();
await ggApi('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body:'--'+b+'\r\nContent-Type: application/json\r\n\r\n'+JSON.stringify({name:GGF,parents:['appDataFolder']})+'\r\n--'+b+'\r\nContent-Type: text/plain\r\n\r\n'+t+'\r\n--'+b+'--'});
}
ggLast=ggState();
}
async function ggPull(){
const id=await ggFind();
if(!id)return 0;
const r=await ggApi('https://www.googleapis.com/drive/v3/files/'+id+'?alt=media');
wgAcc.im(await r.text());
ggLast=ggState();
return 1;
}
async function ggAuth(prompt){
await ggLoad();
const r=await ggTok(ggNs?'consent':prompt);
if(!google.accounts.oauth2.hasGrantedAllScopes(r,'https://www.googleapis.com/auth/drive.appdata')){ggNs=1;throw 'Centang izin Google Drive, lalu coba lagi'}
ggNs=0;
ggAt=r.access_token;
ggEx=Date.now()+Math.max(60,(+r.expires_in||3600)-60)*1000;
if(!gg){
const u=await (await ggApi('https://www.googleapis.com/oauth2/v3/userinfo')).json();
if(!u||typeof u.sub!='string')throw 0;
gg={sub:u.sub,n:String(u.name||u.email||'Pemain').slice(0,60),e:String(u.email||'').slice(0,100)};
try{localStorage.setItem(GGK,JSON.stringify(gg))}catch(x){}
}
}
async function ggRun(k){
if(ggBz)return;
if(!(window.google&&google.accounts&&google.accounts.oauth2)){ggLoad().catch(()=>{});ggMs('Memuat Google, coba lagi',0);return}
ggBz=1;
let m='',ok=0;
try{
if(!ggAt||Date.now()>ggEx)await ggAuth(gg?'':'select_account');
if(k=='i'){
if(await ggFind())throw 'Akun Google ini sudah terdaftar, pakai Login';
await ggPush();m='Daftar berhasil, akun tersimpan';
}
else if(k=='l'){
if(!await ggPull())throw 'Akun Google ini belum terdaftar, pakai Daftar';
if(inMenu&&mView=='s')mSt();m='Login berhasil';
}
else if(k=='u'){await ggPush();m='Akun tersimpan'}
else if(await ggPull()){if(inMenu&&mView=='s')mSt();m='Akun dipulihkan'}
else{await ggPush();m='Akun tersimpan'}
ok=1;
}catch(x){
m=typeof x=='string'?x:'Gagal. Cek internet/izin Google';
if(k=='i'||k=='l'){gg=null;ggAt='';ggEx=0;ggLast='';try{localStorage.removeItem(GGK)}catch(y){}}
}
ggBz=0;
if(inMenu&&mView=='s')ggPaint();
ggMs(m,ok);
}
setInterval(()=>{if(gg&&ggAt&&!ggBz&&Date.now()<ggEx&&ggState()!==ggLast){ggBz=1;ggPush().catch(()=>{}).then(()=>{ggBz=0})}},20000);
function ggPaint(){
const el=plEl.querySelector('#gg');
if(!el)return;
if(gg){
el.innerHTML='<div class="pnm"><div class="fid">'+esc(gg.n)+'</div><div class="bt" data-gl="x">Keluar</div></div><div class="pq">'+esc(gg.e)+'</div><div class="sr"><div class="so" data-gl="u">Simpan ke Akun</div><div class="so" data-gl="p">'+(ggAt&&Date.now()<ggEx?'Pulihkan Akun':'Masuk &amp; Pulihkan')+'</div></div><div class="pq wlm"></div>';
return;
}
el.innerHTML='<div class="sr"><div class="so" data-gl="i">Daftar dengan Google</div><div class="so" data-gl="l">Login dengan Google</div></div><div class="pq wlm"></div>';
ggLoad().catch(()=>{const e=plEl.querySelector('#gg .wlm');if(e&&!gg)e.textContent='Gagal memuat Google. Cek internet.'});
}
function pfDlgX(){const o=document.getElementById('nmd');if(o)o.remove()}
function pfDlg(done){
pfDlgX();
const o=document.createElement('div');
o.id='nmd';
o.innerHTML='<div class="nc"><b>Ganti Nama</b><span>Biaya '+NMC+' koin.</span><input id="nmi" maxlength="14" autocomplete="off" spellcheck="false"><span id="nme"></span><div class="yr"><div class="bt ds" data-x="0">Batal</div><div class="bt" data-x="1">Ganti</div></div></div>';
document.body.appendChild(o);
const i=o.querySelector('input');
i.value=pf.nm;
const go=()=>{const m=pfRen(i.value);if(m){o.querySelector('#nme').textContent=m;return}pfDlgX();done()};
o.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x=='1')go();else pfDlgX()});
o.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Enter')go()});
o.addEventListener('pointerdown',e=>e.stopPropagation());
}
document.addEventListener('contextmenu',e=>{if(e.target.tagName!='INPUT')e.preventDefault()});
function pfRen(v){
const n=String(v||'').trim().slice(0,14);
if(n.length<3)return 'Nama minimal 3 huruf';
if(n==pf.nm)return 'Nama masih sama';
if(sv.coins<NMC)return 'Koin kurang';
sv.coins-=NMC;pf.nm=n;save();pfSave();pfDraw();cnEl.textContent=sv.coins;
return '';
}
function pfGal(){
const f=document.createElement('input');
f.type='file';f.accept='image/*';f.style.display='none';
f.addEventListener('change',()=>{
const fl=f.files&&f.files[0];
f.remove();
if(!fl)return;
const u=URL.createObjectURL(fl),im=new Image();
im.onload=()=>{
const c=document.createElement('canvas'),s=M.min(im.width,im.height);
c.width=c.height=128;
c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,128,128);
URL.revokeObjectURL(u);
try{const d=c.toDataURL('image/jpeg',.85);localStorage.setItem(FTK,d);pfFt=d;pf.av=10;pfSave();pfDraw();if(mView=='f')mPf()}catch(x){}
};
im.onerror=()=>URL.revokeObjectURL(u);
im.src=u;
});
document.body.appendChild(f);
f.click();
}
function pfCopy(){
const t=pfId(),done=ok=>{const b=plEl.querySelector('[data-o="cp:0"]');if(b)b.textContent=ok?'ID disalin':'Gagal menyalin'};
if(t=='-')return;
const old=()=>{
const e=document.createElement('textarea');
e.value=t;e.style.cssText='position:fixed;opacity:0';
document.body.appendChild(e);e.select();
let ok=0;
try{ok=document.execCommand('copy')}catch(x){}
e.remove();
done(ok);
};
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>done(1),old);return}}catch(x){}
old();
}
function pfPick(k,i){
if(k=='cp'){pfCopy();return}
if(k=='nm'){const m=pfRen(plEl.querySelector('#pi').value);if(m)plEl.querySelector('#pm').textContent=m;else mPf();return}
if(k=='gl'){pfGal();return}
if(k=='lc'){if(!pfTier(i))return;if(pf.lc==i)i=-1}
pf[k]=i;pfSave();pfDraw();mPf();
}
plEl.addEventListener('keydown',e=>{if(e.target.id=='pi'){e.stopPropagation();if(e.key=='Enter'){e.target.blur();pfPick('nm',0)}}});
const LB=[["Wangsaf Gaming",3210],["Vikri",2765],["kucing_garong",2555],["WG • Rizal",2492],["cahyoo",2430],["Yusuf Alfa",2324],["bayu_aja",2125],["Rendi_gg",2072],["Ilham",2021],["reza_ganteng",1893],["Putra",1725],["dims",1682],["Salsa",1630],["bang ucup",1515],["ayam bakar",1470],["tobat_main",1434],["Alif",1399],["ujang",1352],["Reno",1319],["Dodi",1218],["kopi_sachet",1188],["Nanda_",1055],["Gilang",1029],["Zainal",1004],["Jaka",942],["mr.kevin",919],["Fahri",897],["ZR Dimas",874],["Umar",839],["Opik",819],["Lukman",777],["vino_",758],["kanjeng",687],["riski_yt",654],["Satria99",633],["Naufal",583],["Kevin Jr",545],["si botak",522],["Kiki",509],["Anwar",480],["lutfi",468],["bocil_epep",457],["Eka",421],["agus",411],["Maulana",401],["Tomi",370],["Oka",361],["Dinda",352],["Iqbal_",326],["Surya",303],["FikriXD",285],["n4ufal",278],["Mulyadi",272],["Zaki",262],["mas_bro_12",238],["si_paling_jago",233],["chandra",221],["dari_nol",209],["pak_haji",204],["Kris",199],["galih.ofc",179],["Aldo_14",175],["Putri Ayu",171],["hanif_09",159],["sultan_rawa",156],["alvinnn",153],["Yanto",149],["Tio",138],["Bima",133],["indra",120],["Nurul",116],["Tegar",111],["Kak Nanda",109],["ojan",107],["Mas Pur",98],["yoga_27",96],["Budi_",88],["Wahyu_",84],["farhan.id",82],["Widi",80],["wibu_kampung",73],["Danu",70],["Hendra",66],["gamau_kalah",65],["Rafli",64],["Arya",63],["rynz",59],["Bagas Prasetyo",57],["Kenzo",52],["Hafiz",51],["Fadil",50],["anak.kos",49],["ando",46],["Rangga",43],["Syahrul",42],["Qori",41],["nopal",37],["raffi_77",35],["ELL Fan",34],["tuan_kentang",33]];
const LT=[{a:1,b:3,n:'Top 1-3',c:2000},{a:4,b:10,n:'Top 4-10',c:1000},{a:11,b:50,n:'Top 11-50',c:500},{a:51,b:100,n:'Top 51-100',c:200}];
const LTT=['Legenda','Juara','Elit'];
const LCR=['#ffd45a','#d5dbe8','#d9966a'];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function lbRank(){
let n=0;
for(const q of LB)if(q[1]>=sv.hi)n++;
return n+1;
}
function mLb(){
const st=plEl.scrollTop;
plEl.className='lb';
const h=sv.hi,rk=lbRank(),inn=rk<=100,nm=esc(pf.nm.trim()||'Pemain');
let ms;
if(inn){
const up=rk>1?LB[rk-2]:null;
ms='<div class="ms me"><b>Peringkatmu #'+rk+'</b><span>Rekor gelombang '+h+(up?'. Capai gelombang '+(up[1]+1)+' untuk melewati '+esc(up[0])+'.':'. Kamu di puncak leaderboard!')+'</span></div>';
}else ms='<div class="ms"><b>Rekormu: Gelombang '+h+'</b><span>Capai rekor gelombang '+(LB[99][1]+1)+' untuk masuk top 100 leaderboard.</span></div>';
const rw=LT.map((t,i)=>{
const mine=inn&&rk>=t.a&&rk<=t.b,done=pf.cl.includes(i);
const b=done?'<div class="bt ds">Diklaim</div>':mine?'<div class="bt" data-r="'+i+'">Klaim</div>':'<div class="bt ds no">Terkunci</div>';
return '<div class="rw'+(mine&&!done?' on':'')+'"><small>'+t.n+'</small><div class="rc">'+coinTag+t.c+'</div>'+b+'</div>';
}).join('');
const m=LB.slice(0,inn?rk-1:100).map(q=>({n:esc(q[0]),w:q[1]}));
if(inn){m.push({n:nm,w:h,me:1});for(const q of LB.slice(rk-1,99))m.push({n:esc(q[0]),w:q[1]})}
const rows=m.map((q,i)=>{
const t=i<3;
return '<div class="lr'+(t?' r'+(i+1):'')+(q.me?' me':'')+'"><b>'+(t?ui(56+i):'')+'<i>'+(i+1)+'</i></b><div class="nm"><span>'+q.n+'</span>'+(t?'<small style="color:'+LCR[i]+'">'+LTT[i]+(q.me?' - Kamu':'')+'</small>':q.me?'<small>Kamu</small>':'')+'</div><em>'+q.w+'<small>gelombang</small></em></div>';
}).join('');
plEl.innerHTML=ms+'<div class="pq">Hadiah koin</div><div class="rg">'+rw+'</div><div class="pq">Top 100</div>'+rows;
plEl.scrollTop=st;
cnEl.textContent=sv.coins;
}
pfDraw();
let rb=sv.hi;
sv.sk=[];
try{const o=JSON.parse(localStorage.getItem(SK)||'null');if(o&&Array.isArray(o.sk))for(const v of o.sk)if(SKN.includes(v)&&!sv.sk.includes(v))sv.sk.push(v)}catch(x){}
sv.ek=[];sv.eq=[];
try{
const o=JSON.parse(localStorage.getItem(SK)||'null');
if(o&&Array.isArray(o.ek)){for(const v of o.ek)if(sv.sk.includes(v)&&!sv.ek.includes(v)&&sv.ek.length<3)sv.ek.push(v)}else sv.ek=sv.sk.slice(0,3);
if(o&&Array.isArray(o.eq)){for(const v of o.eq)if(sv.sq.includes(v|0)&&!sv.eq.includes(v|0)&&sv.eq.length<2)sv.eq.push(v|0)}else sv.eq=sv.sq.slice(0,2);
}catch(x){sv.ek=sv.sk.slice(0,3);sv.eq=sv.sq.slice(0,2)}
const SKD=[
{k:'q',n:'Skill',d:'Lima panah sekaligus',c:200,i:38},
{k:'v',n:'Gelombang Elektrik',d:'Sambaran listrik di depan',c:4000,i:39},
{k:'u',n:'Skill Hujan Panah',d:'Hujan panah',c:1000,i:40},
{k:'m',n:'WG ULTIMATE',d:'Serang semua musuh di layar',c:12000,i:41}
];
function skSync(){for(const k of SKN)document.getElementById(k).classList.toggle('lc',!hasSk(k)&&!(SPC&&k=='v'))}
function skHtml(){
let h='';
for(const s of SKD){
const ow=sv.sk.includes(s.k);
h+='<div class="cd sk" data-s="'+s.k+'"><div class="ic">'+ui(s.i)+'</div><b>'+s.n+'</b><small>'+s.d+'</small>'+(ow?'<div class="bt ds">Dimiliki</div>':'<div class="bt'+(sv.coins>=s.c?'':' no')+'">'+coinTag+s.c+'</div>')+'</div>';
}
return h;
}
function buySk(k){
if(sv.sk.includes(k))return;
const s=SKD.find(q=>q.k==k);
if(sv.coins<s.c){
const b=plEl.querySelector('[data-s="'+k+'"] .bt');
if(b)b.textContent='Koin kurang';
setTimeout(()=>{if(mView=='t')mList()},900);
return;
}
sv.coins-=s.c;sv.sk.push(k);if(sv.ek.length<3)sv.ek.push(k);save();mList();skSync();
}
sv.cw=1;
try{const o=JSON.parse(localStorage.getItem(SK)||'null');if(o)sv.cw=M.max(1,M.min(sv.hi,o.cw|0))}catch(x){}
skSync();
const niEl=document.getElementById('ni'),neEl=document.getElementById('ne');
function nmGo(){
const v=niEl.value.trim();
if(v.length<3){neEl.textContent='Nama minimal 3 huruf';return}
pf.nm=v.slice(0,14);pf.ok=1;pfSave();pfDraw();
document.body.classList.remove('nn');
}
document.getElementById('nb').addEventListener('click',nmGo);
document.getElementById('nm').addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Enter')nmGo()});
niEl.addEventListener('input',()=>{neEl.textContent=''});
if(!pf.ok)document.body.classList.add('nn');
let ofOn=0,ofFail=0;
function ofSet(v){
if(v==ofOn)return;
ofOn=v;
document.body.classList.toggle('of',!!v&&!trOn);
if(v&&!inMenu&&!paused&&!trOn)tp();
}
function ofChk(){
if(/^(localhost|127(\.\d+){3}|\[::1\])$/.test(location.hostname)||/\.localhost$/.test(location.hostname)){ofFail=0;ofSet(0);return}
if(!/^https?:/.test(location.protocol)){ofFail=0;ofSet(navigator.onLine?0:1);return}
if(!navigator.onLine)ofFail=M.max(ofFail,1);
fetch(location.pathname,{method:'HEAD',cache:'no-store'}).then(()=>{ofFail=0;ofSet(0)}).catch(()=>{ofFail++;if(ofFail>=2)ofSet(1)});
}
const trTE=document.getElementById('trt'),trCE=document.getElementById('trc');
function trDraw(){trTE.textContent=TRL[trT];trCE.textContent='x'+TRN[trC]}
trTE.addEventListener('click',()=>{trT=(trT+1)%TRL.length;trDraw()});
trCE.addEventListener('click',()=>{trC=(trC+1)%TRN.length;trDraw()});
document.getElementById('trs').addEventListener('click',trSpawn);
document.getElementById('trh').addEventListener('click',()=>{E.length=0});
document.getElementById('trx').addEventListener('click',()=>{if(paused)tp();menuGo()});
document.getElementById('tr').addEventListener('pointerdown',e=>e.stopPropagation());
document.getElementById('oft').addEventListener('click',()=>{if(inMenu)runStart(5)});
addEventListener('online',ofChk);
addEventListener('offline',ofChk);
setInterval(ofChk,15000);
ofChk();
const TB=[['e','Evolusi',28],['s','Skill',29],['u','Tingkatkan',30],['w','Sayap',31],['q','Squad',32]];
const OTB=[['s','Skill',TB[1][2]],['q','Squad',TB[4][2]]];
const PTB=[['p','Profil',19],['m','Teman',32]];
function tbDraw(){const o=mView=='o',f=mView=='f';tbEl.innerHTML=(o?OTB:f?PTB:TB).map(q=>'<div class="tbb'+((o?otT:f?pfTab:shT)==q[0]?' on':'')+'" data-t="'+q[0]+'">'+ui(q[2])+'<span>'+q[1]+'</span></div>').join('')}
const UC=[100,300,700,1200,1800,2500,3300,4200,5200,6300];
const LKC=l=>250+100*l+12*l*l;
const UP=[
{n:'Tebal HP',d:'Tambah HP maksimal',i:42,v:l=>'+'+l*10+'%'},
{n:'Damage Panah',d:'Tambah damage',i:43,v:l=>'+'+l*10+'%'},
{n:'Kecepatan Panah',d:'Panah lebih cepat',i:44,v:l=>'+'+l*5+'%'},
{n:'Panah Ganda',d:'Peluang 2 panah',i:45,v:l=>l*10+'%'}
];
function upHtml(){
let h='';
for(let i=0;i<UP.length;i++){
const s=UP[i],l=sv.up[i];
let pv='';
for(let j=0;j<10;j++)pv+='<i'+(j<l?' class="on"':'')+'></i>';
h+='<div class="cd up" data-u="'+i+'"><div class="ic">'+ui(s.i)+'</div><b>'+s.n+'</b><small>'+s.d+'</small><small>'+s.v(l)+(l<10?' \u2192 '+s.v(l+1):'')+'</small><div class="lv">'+pv+'</div><small>Lv '+l+'/10</small>'+(l>=10?'<div class="bt ds">Maks</div>':'<div class="bt'+(sv.coins>=UC[l]?'':' no')+'">'+coinTag+UC[l]+'</div>')+'</div>';
}
{
const l=sv.lk;
h+='<div class="cd up" data-u="z"><div class="ic">'+ui(46)+'</div><b>Zirah Lassy × Kitty</b><small>HP &amp; Damage khusus Lassy × Kitty</small><small>x'+(12+l)+(l<18?' \u2192 x'+(13+l):'')+'</small><small>Lv '+l+'/18</small>'+(l>=18?'<div class="bt ds">Maks</div>':'<div class="bt'+(sv.coins>=LKC(l)?'':' no')+'">'+coinTag+LKC(l)+'</div>')+'</div>';
}
return h;
}
function buyUp(i){
if(i=='z'){
const l=sv.lk;
if(l>=18)return;
if(sv.coins<LKC(l)){
const b=plEl.querySelector('[data-u="z"] .bt');
if(b)b.textContent='Koin kurang';
setTimeout(()=>{if(mView=='t')mList()},900);
return;
}
sv.coins-=LKC(l);sv.lk=l+1;save();mList();
return;
}
const l=sv.up[i];
if(l>=10)return;
if(sv.coins<UC[l]){
const b=plEl.querySelector('[data-u="'+i+'"] .bt');
if(b)b.textContent='Koin kurang';
setTimeout(()=>{if(mView=='t')mList()},900);
return;
}
sv.coins-=UC[l];sv.up[i]=l+1;save();mList();
}
const WND=[
{k:1,n:'Sayap Emas',d:'Bisa dipakai semua karakter',c:3000},
{k:2,n:'Sayap Biru',d:'Bisa dipakai semua karakter',c:3000},
{k:3,n:'Sayap Salju',d:'Eksklusif Natal, bisa dipakai semua karakter',c:3000,x:1},
{k:4,n:'Sayap Api',d:'Gaya phoenix, bisa dipakai semua karakter',c:3000}
];
const SQP=[300,800,1300,2500];
function wnHtml(){
let h='';
for(const s of WND){
if(s.x&&!sv.wg.includes(s.k))continue;
const ow=sv.wg.includes(s.k),on=sv.ws==s.k;
const b=!ow?'<div class="bt'+(sv.coins>=s.c?'':' no')+'">'+coinTag+s.c+'</div>':on?'<div class="bt">Lepas</div>':'<div class="bt">Pakai</div>';
h+='<div class="cd wn'+(on?' on':'')+'" data-y="'+s.k+'"><div class="ic ch"><img src="'+wnImg(s.k)+'"></div><b>'+s.n+'</b><small>'+s.d+'</small>'+b+'</div>';
}
{
const ow=sv.jp,b=ow?'<div class="bt ds">Dimiliki</div>':'<div class="bt'+(sv.coins>=3000?'':' no')+'">'+coinTag+3000+'</div>';
h+='<div class="cd wn" data-y="j"><div class="ic">'+ui(50)+'</div><b>Jetpack</b><small>Khusus Lassy × Kitty, terbang berdua</small>'+b+'</div>';
}
if(sv.wg.length||sv.own.includes(4)||sv.own.includes(5)){
const l=sv.wl;
h+='<div class="cd wn" data-y="u"><div class="ic">'+ui(51)+'</div><b>Kekuatan Sayap</b><small>+'+l*8+'% kecepatan terbang, lebih tinggi'+(l<5?' \u2192 +'+(l+1)*8+'%':'')+'</small>'+lvPips(l)+'<small>Lv '+l+'/5</small>'+(l>=5?'<div class="bt ds">Maks</div>':'<div class="bt'+(sv.coins>=WLU[l]?'':' no')+'">'+coinTag+WLU[l]+'</div>')+'</div>';
}
return h;
}
function buyWn(k){
if(k=='j'){
if(sv.jp)return;
if(sv.coins<3000){
const b=plEl.querySelector('[data-y="j"] .bt');
if(b)b.textContent='Koin kurang';
setTimeout(()=>{if(mView=='t')mList()},900);
return;
}
sv.coins-=3000;sv.jp=1;save();mList();
return;
}
if(k=='u'){
const l=sv.wl;
if(l>=5)return;
if(sv.coins<WLU[l]){
const b=plEl.querySelector('[data-y="u"] .bt');
if(b)b.textContent='Koin kurang';
setTimeout(()=>{if(mView=='t')mList()},900);
return;
}
sv.coins-=WLU[l];sv.wl=l+1;save();mList();
return;
}
k=+k;
const s=WND.find(q=>q.k==k);
if(sv.wg.includes(k)){sv.ws=sv.ws==k?0:k;save();mList();return}
if(!s||s.x)return;
if(sv.coins<s.c){
const b=plEl.querySelector('[data-y="'+k+'"] .bt');
if(b)b.textContent='Koin kurang';
setTimeout(()=>{if(mView=='t')mList()},900);
return;
}
sv.coins-=s.c;sv.wg.push(k);sv.ws=k;save();mList();
}
const SQU=[250,500,900,1400,2000],WLU=[300,600,1000,1600,2400];
function lvPips(l){let pv='';for(let j=0;j<5;j++)pv+='<i'+(j<l?' class="on"':'')+'></i>';return '<div class="lv">'+pv+'</div>'}
function sqHtml(){
let h='';
for(let i=0;i<SC.length;i++){
const ow=sv.sq.includes(i),l=sv.sl[i];
let b,d;
if(!ow){d='Rekan bertarung';b='<div class="bt'+(sv.coins>=SQP[i]?'':' no')+'">'+coinTag+SQP[i]+'</div>'}
else{d='+'+l*15+'% HP dan damage'+(l<5?' \u2192 +'+(l+1)*15+'%':'');b=lvPips(l)+'<small>Lv '+l+'/5</small>'+(l>=5?'<div class="bt ds">Maks</div>':'<div class="bt'+(sv.coins>=SQU[l]?'':' no')+'">'+coinTag+SQU[l]+'</div>')}
h+='<div class="cd sq" data-z="'+i+'"><div class="ic ch"><img src="'+sqImg(i)+'"></div><b>'+SC[i].n+'</b><small>'+d+'</small>'+b+'</div>';
}
return h;
}
function buySq(i){
if(sv.sq.includes(i)){
const l=sv.sl[i];
if(l>=5)return;
if(sv.coins<SQU[l]){
const b=plEl.querySelector('[data-z="'+i+'"] .bt');
if(b)b.textContent='Koin kurang';
setTimeout(()=>{if(mView=='t')mList()},900);
return;
}
sv.coins-=SQU[l];sv.sl[i]=l+1;save();mList();
return;
}
if(sv.coins<SQP[i]){
const b=plEl.querySelector('[data-z="'+i+'"] .bt');
if(b)b.textContent='Koin kurang';
setTimeout(()=>{if(mView=='t')mList()},900);
return;
}
sv.coins-=SQP[i];sv.sq.push(i);if(sv.eq.length<2)sv.eq.push(i);save();mList();
}
function mOt(){
const st=plEl.scrollTop,sk=SKD.filter(s=>sv.sk.includes(s.k)),G='grid-column:1/-1';
let h='';
if(otT=='s'){
h+='<div class="pq" style="'+G+'">Skill  -  '+sv.ek.length+'/3 dipakai</div>';
if(!sk.length)h+='<div class="pq" style="'+G+'">Belum punya skill, beli di Toko</div>';
for(const s of sk){
const on=sv.ek.includes(s.k);
h+='<div class="cd'+(on?' on':'')+'" data-ek="'+s.k+'"><div class="ic">'+ui(s.i)+'</div><b>'+s.n+'</b><small>'+s.d+'</small><div class="bt'+(on?' ds':sv.ek.length>=3?' no':'')+'">'+(on?'Lepas':'Pakai')+'</div></div>';
}
}else{
h+='<div class="pq" style="'+G+'">Squad  -  '+sv.eq.length+'/2 dibawa</div>';
if(!sv.sq.length)h+='<div class="pq" style="'+G+'">Belum punya squad, beli di Toko</div>';
for(const i of sv.sq){
const on=sv.eq.includes(i);
h+='<div class="cd'+(on?' on':'')+'" data-eq="'+i+'"><div class="ic ch"><img src="'+sqImg(i)+'"></div><b>'+SC[i].n+'</b><small>Lv '+sv.sl[i]+'/5</small><div class="bt'+(on?' ds':sv.eq.length>=2?' no':'')+'">'+(on?'Lepas':'Pakai')+'</div></div>';
}
}
plEl.className='';
plEl.innerHTML=h;
plEl.scrollTop=st;
cnEl.textContent=sv.coins;
}
function otFull(q){
const b=plEl.querySelector(q);
if(b)b.textContent='Slot penuh';
setTimeout(()=>{if(mView=='o')mOt()},900);
}
function otSk(k){
if(!sv.sk.includes(k))return;
const i=sv.ek.indexOf(k);
if(i>=0)sv.ek.splice(i,1);
else{
if(sv.ek.length>=3){otFull('[data-ek="'+k+'"] .bt');return}
sv.ek.push(k);
}
save();skSync();mOt();
}
function otSq(i){
if(!sv.sq.includes(i))return;
const j=sv.eq.indexOf(i);
if(j>=0)sv.eq.splice(j,1);
else{
if(sv.eq.length>=2){otFull('[data-eq="'+i+'"] .bt');return}
sv.eq.push(i);
}
save();mOt();
}
const FLT=['none','brightness(1.12) contrast(1.08) saturate(1.25)','sepia(.35) saturate(1.3) hue-rotate(-8deg)','contrast(1.25) saturate(1.15)','grayscale(1)','none'];
const SO=[['gq','Grafik',['Rendah','Sedang','Tinggi']],['pt','Partikel',['Minimum','Sedang','Maksimum']],['fp','FPS',['30','60','Maks','20']],['bg','Background',['Normal','Arena','Gelap','Gurun','Salju','Gunung Berapi']],['hu','Info FPS / CPU / GPU',['Mati','Nyala']],['ld','Pemulihan FPS otomatis (Loading...)',['Mati','Nyala']]];
const WAL='https://www.mediafire.com/file/oncv6b55oniqapy/A.+WOAS_1.apk/file';
let waP=0;
function stApply(){
cv.style.filter=FLT[ST.fl];
if(typeof pfApply=='function')pfApply();
}
function stSave(){try{localStorage.setItem(STK,JSON.stringify(ST))}catch(x){}}
const LYK='pemanah_btn_v1';
let lyC={};
const lyL=bt.concat([DPJ]);
try{const o=JSON.parse(localStorage.getItem(LYK)||'null');if(o&&typeof o=='object')for(const b of lyL){const v=o[b.k];if(v&&isFinite(v.x)&&isFinite(v.y)&&isFinite(v.s))lyC[b.k]={x:M.max(.02,M.min(.98,+v.x)),y:M.max(.02,M.min(.98,+v.y)),s:M.max(.5,M.min(2,+v.s))}}}catch(x){}
const lyB=new Map(lyL.map(b=>{const q=getComputedStyle(b.el);return[b.k,[parseFloat(q.width)||56,parseFloat(q.height)||56]]}));
function lySave(){try{localStorage.setItem(LYK,JSON.stringify(lyC))}catch(x){}}
function lyOne(b){
const c=lyC[b.k],e=b.el,sg=e.querySelector('.u');
if(!c){e.style.left=e.style.top=e.style.right=e.style.bottom=e.style.width=e.style.height='';if(sg)sg.style.width=sg.style.height='';return}
const z=lyB.get(b.k),w=z[0]*c.s,h=z[1]*c.s;
e.style.width=w+'px';e.style.height=h+'px';
e.style.left=(c.x*innerWidth-w/2)+'px';e.style.top=(c.y*innerHeight-h/2)+'px';e.style.right='auto';e.style.bottom='auto';
if(sg)sg.style.width=sg.style.height=22*c.s+'px';
}
function lyApply(){for(const b of lyL)lyOne(b)}
addEventListener('resize',lyApply);
lyApply();
let lySel=null,lyDr=null;
const lyEl=document.createElement('div');
lyEl.id='le';
lyEl.innerHTML='<div id="lt"><div data-lo="m">-</div><div id="ls"></div><div data-lo="p">+</div><div data-lo="r">Reset</div><div data-lo="d" class="ok">Selesai</div></div>';
document.body.appendChild(lyEl);
const lsEl=lyEl.querySelector('#ls');
function lyLb(){lsEl.textContent=lySel?'Ukuran '+M.round(lyC[lySel.k].s*100)+'%':'Tap & geser tombol'}
function lyEns(b){
if(!lyC[b.k]){const r=b.el.getBoundingClientRect();lyC[b.k]={x:(r.left+r.width/2)/innerWidth,y:(r.top+r.height/2)/innerHeight,s:1}}
return lyC[b.k];
}
function lySet(b){
if(lySel)lySel.el.classList.remove('sl');
lySel=b;
if(b){lyEns(b);b.el.classList.add('sl')}
lyLb();
}
function lyEdit(){document.body.classList.add('le');lySet(null)}
function lyEnd(){document.body.classList.remove('le');lyDr=null;lySet(null);lySave()}
function lyHit(x,y){
let o=null,bd=1e9;
for(const b of lyL){
const r=b.el.getBoundingClientRect();
if(!r.width||x<r.left-12||x>r.right+12||y<r.top-12||y>r.bottom+12)continue;
const d=M.hypot(x-(r.left+r.width/2),y-(r.top+r.height/2));
if(d<bd){bd=d;o=b}
}
return o;
}
lyEl.addEventListener('contextmenu',e=>e.preventDefault());
lyEl.addEventListener('pointerdown',e=>{
e.stopPropagation();
if(e.target.closest('#lt'))return;
e.preventDefault();
const h=lyHit(e.clientX,e.clientY);
lySet(h);
if(h){const c=lyEns(h);lyOne(h);lyDr={id:e.pointerId,b:h,dx:e.clientX-c.x*innerWidth,dy:e.clientY-c.y*innerHeight};try{lyEl.setPointerCapture(e.pointerId)}catch(x){}}
});
lyEl.addEventListener('pointermove',e=>{
e.stopPropagation();
if(!lyDr||e.pointerId!=lyDr.id)return;
const c=lyC[lyDr.b.k];
c.x=M.max(.02,M.min(.98,(e.clientX-lyDr.dx)/innerWidth));c.y=M.max(.02,M.min(.98,(e.clientY-lyDr.dy)/innerHeight));
lyOne(lyDr.b);
});
const lyUp=e=>{e.stopPropagation();if(lyDr&&e.pointerId==lyDr.id){lyDr=null;lySave()}};
lyEl.addEventListener('pointerup',lyUp);
lyEl.addEventListener('pointercancel',lyUp);
lyEl.addEventListener('click',e=>{
const o=e.target.closest('[data-lo]');
if(!o)return;
const a=o.dataset.lo;
if(a=='d'){lyEnd();return}
if(a=='r'){lyC={};lyApply();lySave();lySet(null);return}
if(!lySel)return;
const c=lyC[lySel.k];
c.s=M.max(.5,M.min(2,M.round((c.s+(a=='p'?.1:-.1))*10)/10));
lyOne(lySel);lySave();lyLb();
});
function stSet(k,v){
ST[k]=v;stSave();stApply();
if(k=='gq')rs();
mSt();
}
function ktSet(){
ST.gq=0;ST.fp=0;ST.pt=0;ST.bg=0;ST.fl=0;ST.am=0;ST.ld=1;
stSave();stApply();rs();
if(typeof auSave=='function')auSave();
if(typeof auApply=='function')auApply();
mSt();
}
function stShare(){
if(ST.wa)return;
waP=1;
window.open('https://api.whatsapp.com/send?text='+encodeURIComponent('Ayo main WG of Archer Survival! Download game-nya di sini: '+WAL),'_blank');
}
function stWa(){
if(waP!=2||ST.wa)return;
waP=0;ST.wa=1;sv.coins+=100;save();stSave();
if(mView=='g')mGf();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(waP==1)waP=2}else stWa()});
addEventListener('blur',()=>{if(waP==1)waP=2});
addEventListener('focus',stWa);
addEventListener('pageshow',stWa);
const BK='pemanah_bonus_v1';
const BL=[{k:'c',c:50,t:'Follow Saluran',u:'https://whatsapp.com/channel/0029Vb6t3YqIXnluSByJvh1g',d:'Follow saluran WhatsApp, lalu kembali ke game untuk mendapat bonus. Hanya bisa diklaim sekali.'},{k:'y',c:70,t:'Buka YouTube',u:'https://youtu.be/xq3DUQa4JTs?si=rEoFRHZmSkbQRKQI',d:'Like dan subscribe di YouTube, lalu kembali ke game untuk mendapat bonus. Hanya bisa diklaim sekali.'},{k:'u',c:30,t:'Follow Woas Update',u:'https://whatsapp.com/channel/0029VbE0SuKGZNCyxMgAf702',d:'Follow saluran WhatsApp Woas Update, lalu kembali ke game untuk mendapat bonus. Hanya bisa diklaim sekali.'},{k:'s',c:800,t:'Subscribe & Like',u:'https://youtube.com/shorts/3otIGVRIYLo?si=W5_hO7T8UjO6fnxT',d:'Subscribe dan like di YouTube, lalu kembali ke game untuk mendapat bonus. Hanya bisa diklaim sekali.'}];
const bnD={};
try{const o=JSON.parse(localStorage.getItem(BK)||'null');if(o)for(const q of BL)if(o[q.k])bnD[q.k]=1}catch(x){}
let bnK='',bnP=0;
function bnSave(){try{localStorage.setItem(BK,JSON.stringify(bnD))}catch(x){}}
function bnOpen(k){
if(bnD[k])return;
bnK=k;bnP=1;
window.open(BL.find(q=>q.k==k).u,'_blank');
}
function bnClaim(){
if(bnP!=2||!bnK||bnD[bnK])return;
const q=BL.find(z=>z.k==bnK);
bnP=0;bnK='';
bnD[q.k]=1;sv.coins+=q.c;save();bnSave();
if(mView=='g')mGf();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(bnP==1)bnP=2}else bnClaim()});
addEventListener('blur',()=>{if(bnP==1)bnP=2});
addEventListener('focus',bnClaim);
addEventListener('pageshow',bnClaim);
function bgImg(k){return'wg of archer/bg/t'+k+'.png'}
function mSt(){
const st=plEl.scrollTop;
plEl.className='st';
let h='';
for(const q of SO)h+='<div class="pq">'+q[1]+'</div><div class="sr">'+q[2].map((n,i)=>'<div class="so'+(ST[q[0]]==i?' on':'')+'" data-g="'+q[0]+':'+i+'"'+(q[0]=='bg'?' style="position:relative;overflow:hidden"':'')+'>'+(q[0]=='bg'?'&nbsp;<img src="'+bgImg(i)+'" alt="" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;pointer-events:none">':n)+'</div>').join('')+'</div>';
h+='<div class="pq">Pengaturan HP kentang</div><div class="sr"><div class="so" data-kt="1">Terapkan pengaturan HP kentang</div></div>';
h+='<div class="pq">Tata letak tombol</div><div class="sr"><div class="so" data-ly="1">Atur posisi &amp; ukuran tombol</div></div>';
h+='<div class="pq">Data Akun (.wg)</div><div class="sr"><div class="so" data-wf="s">Simpan File</div><div class="so" data-wf="m">Masukkan File</div></div><div class="pq wlm"></div><input type="file" id="wgf" accept=".wg,.txt,text/plain" style="display:none">';
h+='<div class="pq">Akun Google</div><div id="gg"></div>';
plEl.innerHTML=h;
plEl.scrollTop=st;
cnEl.textContent=sv.coins;
ggPaint();
}
function mGf(){
plEl.className='st';
plEl.innerHTML='<div class="ms"><b>Bonus 100 koin</b><span>Bagikan link game ke WhatsApp, lalu kembali ke game untuk mendapat bonus. Hanya bisa diklaim sekali.</span>'+(ST.wa?'<div class="bt ds">Diklaim</div>':'<div class="bt" data-w="1">Bagikan ke WhatsApp</div>')+'</div>'+BL.map(q=>'<div class="ms"><b>Bonus '+q.c+' koin</b><span>'+q.d+'</span>'+(bnD[q.k]?'<div class="bt ds">Diklaim</div>':'<div class="bt" data-n="'+q.k+'">'+q.t+'</div>')+'</div>').join('');
cnEl.textContent=sv.coins;
}
const RDK='pemanah_redeem_v1';
const RDL=[{k:'a',n:'VIP777',c:400},{k:'b',n:'VIP888',c:700},{k:'c',n:'WOASXWG',c:200},{k:'e',n:'WGXRPVIPPP',c:0,r:7512},{k:'f',n:'WGXGELOMBANGVIPPP',c:0,w:3211},{k:'g',n:'WOASXWG1',c:500},{k:'h',n:'LASSYXKITTYJETPACK',c:0,jp:1},{k:'i',n:'4KCOINWOAS',c:4000,ex:new Date(2026,11,12,23,59,59,999).getTime()},{k:'j',n:'SAYAPSALJU25',c:0,wg:3,st:new Date(2026,11,25).getTime(),ex:new Date(2026,11,27,23,59,59,999).getTime()},{k:'l',n:'WGCHRISTMAS',c:0,ch:6,st:new Date(2026,11,25).getTime()},{k:'m',n:'A75G881253REDEEMWOAS',c:0,tr:1,ex:TRE}];
const FNE=new Date(2026,11,25).getTime();
const rdD={};
try{const o=JSON.parse(localStorage.getItem(RDK)||'null');if(o)for(const q of RDL)if(o[q.k])rdD[q.k]=1}catch(x){}
function rdSave(){try{localStorage.setItem(RDK,JSON.stringify(rdD))}catch(x){}}
function rdMsg(t,k){const m=plEl.querySelector('#rdm');if(m){m.textContent=t;m.className=k}}
function mRd(){
plEl.className='st';
plEl.innerHTML='<div class="ms"><b>Kode Redeem</b><span>Masukkan kode untuk mendapat hadiah koin. Setiap kode hanya bisa dipakai sekali.</span><input id="rdi" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Masukkan kode"><div id="rdm"></div><div class="bt" data-rd="1">Klaim</div></div>';
cnEl.textContent=sv.coins;
}
const EVN='6285928976092',EVE=new Date(2027,0,1,23,59,59,999).getTime();
function evIcon(cv){
const g=cv.getContext('2d');
g.clearRect(0,0,112,112);
const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const st=(x,y,s)=>{g.beginPath();g.moveTo(x,y-s);g.quadraticCurveTo(x,y,x+s,y);g.quadraticCurveTo(x,y,x,y+s);g.quadraticCurveTo(x,y,x-s,y);g.quadraticCurveTo(x,y,x,y-s);g.fill()};
g.lineWidth=2;
g.strokeStyle='rgba(60,10,20,.45)';
let q=g.createLinearGradient(0,54,0,104);q.addColorStop(0,'#ff6b81');q.addColorStop(1,'#b82a44');
g.fillStyle=q;rr(18,54,76,50,6);g.fill();g.stroke();
q=g.createLinearGradient(0,38,0,58);q.addColorStop(0,'#ff93a2');q.addColorStop(1,'#e0405b');
g.fillStyle=q;rr(12,38,88,19,5);g.fill();g.stroke();
q=g.createLinearGradient(50,0,62,0);q.addColorStop(0,'#ffe27a');q.addColorStop(1,'#e6a91c');
g.fillStyle=q;g.fillRect(50,38,12,66);
g.strokeStyle='rgba(120,70,0,.45)';g.strokeRect(50,38,12,66);
g.fillStyle='rgba(255,255,255,.22)';rr(23,60,6,38,3);g.fill();
for(const d of[-1,1]){
g.save();g.translate(56+d*15,30);g.rotate(d*.45);
q=g.createLinearGradient(0,-10,0,10);q.addColorStop(0,'#ffe27a');q.addColorStop(1,'#e0a017');
g.fillStyle=q;g.strokeStyle='rgba(120,70,0,.55)';
g.beginPath();g.ellipse(0,0,17,10,0,0,Math.PI*2);g.fill();g.stroke();
g.fillStyle='rgba(180,110,0,.45)';
g.beginPath();g.ellipse(0,1,8,4,0,0,Math.PI*2);g.fill();
g.restore();
}
g.fillStyle='#ffd45a';g.strokeStyle='rgba(120,70,0,.55)';
g.beginPath();g.arc(56,34,8,0,Math.PI*2);g.fill();g.stroke();
g.fillStyle='#fff6c8';
st(98,16,9);st(14,20,7);st(104,52,5);
}
function mEv(){
plEl.className='st';
const on=Date.now()<=EVE;
plEl.innerHTML='<div class="ms"><b>Event Mini</b><span>Syarat: upload video singkat WG of Archer Survival ke sosmed, lalu kirim link videonya ke WhatsApp.</span><span>Berakhir: 1 Januari 2027</span><span>Pemenang: view terbanyak (minimal 7.000 view)</span><span>Pemenang diumumkan: 3 Januari 2027</span></div><div class="ms"><b>Hadiah</b><span>Juara 1: Grup WhatsApp 1000 member</span><span>Juara 2: 10.000 koin</span><span>Juara 3: Grup wa 300 member</span>'+(on?'<div class="bt" data-evw="1">Kirim Link ke WhatsApp</div>':'<div class="bt ds">Event sudah berakhir</div>')+'</div>';
cnEl.textContent=sv.coins;
}
function evSend(){
let id='';
try{id=gid()}catch(x){}
window.open('https://wa.me/'+EVN+'?text='+encodeURIComponent('Halo, saya ikut Event Mini WG of Archer Survival.\nLink video: \nID Pemain: '+id),'_blank');
}
const evEl=document.createElement('div');
evEl.className='ev';
evEl.dataset.a='e';
evEl.innerHTML='<canvas width="112" height="112"></canvas><span>Event Mini</span>';
const mcEl=mhEl.querySelector('.mc');
if(mcEl){mcEl.insertBefore(evEl,mcEl.firstChild);evIcon(evEl.querySelector('canvas'))}
wgTrChk();setInterval(wgTrChk,1000);
function rdClaim(){
const inp=plEl.querySelector('#rdi');
if(!inp)return;
const v=inp.value.trim().toUpperCase();
if(!v){rdMsg('Masukkan kode dulu','er');return}
const q=RDL.find(z=>z.n==v);
if(!q){rdMsg('Kode tidak valid','er');return}
if(rdD[q.k]){rdMsg('Kode sudah dipakai','er');return}
if(q.st&&Date.now()<q.st){rdMsg('Kode belum aktif','er');return}
if(q.ex&&Date.now()>=q.ex){rdMsg('Kode sudah kadaluarsa','er');return}
if(q.wg&&wgPerm('wg').includes(q.wg)){rdMsg('Kamu sudah punya Sayap Salju','er');return}
if(q.ch&&wgPerm('own').includes(q.ch)){rdMsg('Kamu sudah punya Frost Noel','er');return}
if(q.jp&&sv.jp){rdMsg('Kamu sudah punya Jetpack','er');return}
rdD[q.k]=1;sv.coins+=q.c;if(q.ch)wgGive('own',q.ch);if(q.tr)wgTrStart();if(q.jp)sv.jp=1;if(q.wg){wgGive('wg',q.wg);sv.ws=q.wg}if(q.r!=null){pvS.rp=q.r;pvS.w=313;pvSave()}if(q.w!=null){if(q.w>sv.hi)sv.hi=q.w;sv.cw=q.w}save();rdSave();
inp.value='';
cnEl.textContent=sv.coins;
rdMsg(q.tr?'Berhasil! Trial semua karakter & sayap sampai 25 Desember 2026':q.ch?'Berhasil! Frost Noel didapat':q.wg?'Berhasil! Sayap Salju didapat':q.jp?'Berhasil! Jetpack Lassy × Kitty didapat':q.w!=null?'Berhasil! Gelombang kamu jadi '+q.w:q.r!=null?'Berhasil! RP kamu jadi '+q.r:'Berhasil! +'+q.c.toLocaleString('id-ID')+' koin','ok');
}
plEl.addEventListener('keydown',e=>{if(e.target.id=='rdi'){e.stopPropagation();if(e.key=='Enter'){e.preventDefault();rdClaim();e.target.blur()}}});
stApply();
function mList(){
if(mView=='s'){mSt();return}
if(mView=='g'){mGf();return}
if(mView=='r'){mRd();return}
if(mView=='e'){mEv();return}
if(mView=='b'){mLb();return}
if(mView=='f'){mPf();return}
if(mView=='o'){mOt();return}
if(mView=='m'){xzMisi();return}
plEl.className='';
const k=mView=='k',a=[],st=plEl.scrollTop;
for(let i=0;i<AE.length;i++){
if(!k&&shT!='e')break;
const ow=sv.own.includes(i);
if(k&&!ow)continue;
let b;
if(k)b=i==sv.sel&&!SPC?'<div class="bt ds">Dipilih</div>':'<div class="bt">Pilih</div>';
else if(ow)b='<div class="bt ds">Dimiliki</div>';
else if(i==6)b=Date.now()<FNE?'<div class="bt">Rp15.000</div>':'<div class="bt ds">Kode Redeem</div>';
else b='<div class="bt'+(sv.coins>=CP[i]?'':' no')+'">'+coinTag+CP[i]+'</div>';
a.push('<div class="cd'+((k?i==sv.sel&&!SPC:i==mPrev)?' on':'')+'" data-i="'+i+'"><div class="ic ch"><img src="'+chImg(i)+'"></div><b>'+AE[i].n+'</b><small>HP x'+GRM[i]+'  Damage x'+GRM[i]+'</small>'+b+'</div>');
}
if(k)a.push(spCard());
if(!k&&shT=='s')a.push(skHtml());
if(!k&&shT=='u')a.push(upHtml());
if(!k&&shT=='w')a.push(wnHtml());
if(!k&&shT=='q')a.push(sqHtml());
plEl.innerHTML=a.join('');
plEl.scrollTop=st;
cnEl.textContent=sv.coins;
}
function mShow(v,t){
mView=v;mPrev=sv.sel;
mnEl.dataset.v=v;
mhEl.style.display=v=='h'?'flex':'none';
pnEl.style.display=v=='h'?'none':'flex';
ptEl.textContent=v=='k'?'Karakter':v=='b'?'Leaderboard':v=='f'?'Profil':v=='s'?'Pengaturan':v=='g'?'Bonus':v=='r'?'Redeem':v=='e'?'Event Mini':v=='m'?'Misi':v=='o'?'Skill & Squad':'Toko';
cnEl.textContent=sv.coins;
tbEl.style.display=v=='t'||v=='o'||v=='f'?'flex':'none';
if(v=='f')pfTab=t=='m'?'m':'p';
if(v=='t'||v=='o'||v=='f')tbDraw();
if(v!='h')mList();
}
function buyCh(i){
if(sv.own.includes(i))return;
if(i==6){if(Date.now()<FNE)tOpen();return}
if(sv.coins<CP[i]){
const b=plEl.querySelector('[data-i="'+i+'"] .bt');
if(b)b.textContent='Koin kurang';
setTimeout(()=>{if(mView=='t')mList()},900);
return;
}
sv.coins-=CP[i];sv.own.push(i);save();mList();
}
let mBusy=0;
function mFx(t,e){
t.classList.remove('fx');void t.offsetWidth;t.classList.add('fx');
const r=t.getBoundingClientRect(),d=document.createElement('i');
d.className='rp';d.style.left=(e.clientX-r.left)+'px';d.style.top=(e.clientY-r.top)+'px';
t.appendChild(d);
setTimeout(()=>{d.remove();t.classList.remove('fx')},520);
}
mnEl.addEventListener('click',e=>{
if(mBusy)return;
const t=e.target.closest('#mh .mb');
if(t)mFx(t,e);
const a=e.target.closest('[data-a]');
if(a){
const go=()=>{if(a.dataset.a=='p')mdOpen();else mShow(a.dataset.a,a.dataset.t)};
if(t){mBusy=1;setTimeout(()=>{mBusy=0;go()},a.dataset.a=='p'?280:170)}else go();
return;
}
const tb=e.target.closest('[data-t]');
if(tb&&mView=='f'){pfTab=tb.dataset.t;tbDraw();mPf();plEl.scrollTop=0;return}
if(tb&&mView=='o'){otT=tb.dataset.t;tbDraw();mOt();plEl.scrollTop=0;return}
if(tb&&mView=='t'){shT=tb.dataset.t;tbDraw();mList();plEl.scrollTop=0;return}
const up=e.target.closest('[data-u]');
if(up&&mView=='t'){if(e.target.closest('.bt'))buyUp(up.dataset.u=='z'||up.dataset.u=='a'?up.dataset.u:+up.dataset.u);return}
const s=e.target.closest('[data-s]');
if(s&&mView=='t'){if(e.target.closest('.bt'))buySk(s.dataset.s);return}
const wy=e.target.closest('[data-y]');
if(wy&&mView=='t'){if(e.target.closest('.bt'))buyWn(wy.dataset.y);return}
const zq=e.target.closest('[data-z]');
if(zq&&mView=='t'){if(e.target.closest('.bt'))buySq(+zq.dataset.z);return}
const ek=e.target.closest('[data-ek]');
if(ek&&mView=='o'){otSk(ek.dataset.ek);return}
const eq=e.target.closest('[data-eq]');
if(eq&&mView=='o'){otSq(+eq.dataset.eq);return}
const xm=e.target.closest('[data-xm]');
if(xm&&mView=='m'){xzClaimD(+xm.dataset.xm);return}
const xa=e.target.closest('[data-xa]');
if(xa&&mView=='m'){xzClaimA(+xa.dataset.xa);return}
const r=e.target.closest('[data-r]');
if(r&&mView=='b'){
const i=+r.dataset.r,rk=lbRank();
if(!pf.cl.includes(i)&&rk<=100&&rk>=LT[i].a&&rk<=LT[i].b){pf.cl.push(i);sv.coins+=LT[i].c;save();pfSave();mLb()}
return;
}
const lyb=e.target.closest('[data-ly]');
if(lyb&&mView=='s'){lyEdit();return}
const ga=e.target.closest('[data-g]');
if(ga&&mView=='s'){const z=ga.dataset.g.split(':');stSet(z[0],+z[1]);return}
const kt=e.target.closest('[data-kt]');
if(kt&&mView=='s'){ktSet();return}
const bn=e.target.closest('[data-n]');
if(bn&&mView=='g'){bnOpen(bn.dataset.n);return}
const wa=e.target.closest('[data-w]');
if(wa&&mView=='g'){stShare();return}
const rd=e.target.closest('[data-rd]');
if(rd&&mView=='r'){rdClaim();return}
const evw=e.target.closest('[data-evw]');
if(evw&&mView=='e'){evSend();return}
const gx=e.target.closest('[data-gl]');
if(gx&&mView=='s'){
const k=gx.dataset.gl;
if(k=='x'){
gg=null;ggAt='';ggEx=0;ggLast='';
try{localStorage.removeItem(GGK)}catch(x){}
ggPaint();
}else ggRun(k);
return;
}
const wf=e.target.closest('[data-wf]');
if(wf&&mView=='s'){
if(wf.dataset.wf=='s')wgFileSave();
else{const fi=plEl.querySelector('#wgf');if(fi)fi.click()}
return;
}
const fo=e.target.closest('[data-f]');
if(fo&&mView=='f'){frAct(fo.dataset.f);return}
const o=e.target.closest('[data-o]');
if(o){const q=o.dataset.o.split(':');pfPick(q[0],+q[1]);return}
const c=e.target.closest('.cd');
if(!c)return;
const i=+c.dataset.i;
if(mView=='k'){if(i==99){spSet(1);mList()}else if(sv.own.includes(i)){sv.sel=i;mPrev=i;spSet(0);save();mList()}}
else if(e.target.closest('.bt'))buyCh(i);
else{mPrev=i;mList()}
});
function wgFileSave(){
try{
const bl=new Blob([wgAcc.pk()],{type:'text/plain'}),a=document.createElement('a');
a.href=URL.createObjectURL(bl);
a.download=((pf.nm||'').replace(/[^\w\- ]/g,'').trim()||'Pemain')+'.wg';
document.body.appendChild(a);a.click();a.remove();
setTimeout(()=>URL.revokeObjectURL(a.href),4000);
wgAcc.ms('File tersimpan',1);
}catch(x){wgAcc.ms('Gagal menyimpan',0)}
}
plEl.addEventListener('change',e=>{
const fi=e.target;
if(!fi||fi.id!='wgf')return;
const f=fi.files&&fi.files[0];
fi.value='';
if(!f)return;
const r=new FileReader();
r.onload=()=>{
try{wgAcc.im(String(r.result));if(inMenu&&mView=='s')mSt();wgAcc.ms('Akun dimasukkan',1)}
catch(x){wgAcc.ms(typeof x=='string'?x:'File rusak',0)}
};
r.onerror=()=>wgAcc.ms('Gagal membaca file',0);
r.readAsText(f);
});
const MMK='pemanah_monster_v1';
const mdEl=document.getElementById('md'),mdLb=document.getElementById('mdl'),ykEl=document.getElementById('yk'),mdBr=document.getElementById('mdb');
const mdDay=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const mdOk=()=>{try{return localStorage.getItem(MMK)!=mdDay()}catch(x){return 1}};
function mdOpen(){
const ok=mdOk();
mdEl.querySelector('.m1').classList.toggle('lk',!ok);
mdLb.textContent=ok?'Tersedia hari ini  -  1x sehari':'Sudah dimainkan hari ini. Tersedia lagi besok.';
mdBr.textContent=brBest?'Rekor '+brBest+' bos':'';
const hw=!wgPerm('wg').includes(1),dl=duLeft();
mdEl.querySelector('.m3').classList.toggle('lk',!dl);
mdEl.querySelector('.m3').classList.toggle('hd',hw&&dl>0);
document.getElementById('mdw').textContent=(hw?'HADIAH: Sayap Emas  -  menangkan 2 babak!':'Sayap Emas sudah kamu miliki')+(dl?'  -  Sisa '+dl+'/'+DUMX+' hari ini':'  -  Jatah habis, tersedia lagi besok');
pvCard();mdEl.classList.add('on');
}
function mdClose(){mdEl.classList.remove('on')}
mdEl.addEventListener('click',e=>{
if(e.target===mdEl||e.target.closest('#mdx')){mdClose();return}
const c=e.target.closest('[data-d]');
if(!c)return;
const m=+c.dataset.d;
if(m==1){if(!mdOk())return;ykEl.classList.add('on');return}
if(m==3){if(!duLeft())return;duUse()}
if(m==4){mdClose();pvFind();return}
mdClose();runStart(m);
});
ykEl.addEventListener('click',e=>{
if(e.target.closest('#yy')){try{localStorage.setItem(MMK,mdDay())}catch(x){}ykEl.classList.remove('on');mdClose();runStart(1);return}
if(e.target===ykEl||e.target.closest('#yn'))ykEl.classList.remove('on');
});
function resetRun(){
xzReset();cmbReset();E.length=0;S.length=0;Pr.length=0;A.length=0;P.length=0;DS.length=0;
p.x=0;p.y=GY;p.vx=0;p.vy=0;p.f=1;p.on=1;p.fy=0;p.air=0;p.sq=0;p.rc=0;p.sf=0;
p.ch=0;p.pc=0;p.dr=0;p.da=0;p.sh=0;p.cd=0;p.kc=0;p.uc=0;p.ut=0;p.us=0;
p.go=0;p.gf=0;p.gx=0;p.gc=0;p.ga=0;p.dc=0;p.dn=0;p.dw=0;p.dsp=0;p.dht=0;p.dz=0;p.dl=-1;
p.hu=0;p.inv=0;p.dead=0;p.rg=0;p.hp=p.mh;
shake=0;msg=null;GQ.l=0;FXA.fl=0;FXA.sa=0;
cam=p.x-VW*.5+50;
}
function menuGo(){
inMenu=1;WV.n=0;mmOn=0;brOn=0;if(pvOn&&!duF)pvRes(0);duOn=0;pvOn=0;trOn=0;document.body.classList.remove('tr');document.body.classList.toggle('of',!!ofOn);skSync();
resetRun();
document.body.classList.add('mn');
mShow('h');
}
function runStart(m){
inMenu=0;
document.body.classList.remove('mn');
resetRun();
p.vt=sv.sel;skSync();
if(SPC){p.uc=1;cmbInit()}
if(SPC||p.vt>0)gearUp(p.vt);else{p.mh=100;p.hp=100}
p.mh=M.round(p.mh*gUh());p.hp=p.mh;
WV.k=0;WV.ts=T;
rb=sv.hi;
wake();
if(m==4)pvGo();else if(m==3)duGo();else if(m==2)brGo();else if(m==5)trGo();else if(m)mmGo();else waveGo(sv.cw);
}
function upMn(dt){
p.vt=mPrev;
p.wa+=((wgT()?.3:0)-p.wa)*M.min(1,dt*6);p.wp+=dt*1.8;
p.bl-=dt;if(p.bl<-.12)p.bl=rnd(2.2,5);
upH(dt);evFx(dt);
}
menuGo();
