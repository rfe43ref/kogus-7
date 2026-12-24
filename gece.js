// Flaş, kurmalı oyuncak, gece olayları, günün gecesi ve kamera renkleri
import * as THREE from 'three';
import {Batch,rng} from './util.js';
import {K,P,O,LV,PR,up,hyp,wrap,clamp} from './temel.js';
import {N} from './esya.js';
import {gurultu,gorus,panTo,kovala,dolu} from './akil.js';
import {isaretle} from './gorev.js';
import * as S from './ses.js';
const R=Math.random,az=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- Kamera renkleri: üst ışık, alt ışık, el feneri, yakın ışık, sis ----------
const bas=()=>Object.keys(PR.bas).length,silu=()=>PR.nt.filter(n=>n[0]==='h').length;
export const CAMR={yesil:{ad:'Yeşil',k:'#59ff80',c:[0x59ff80,0x1c5a2c,0x8dffa6,0x6cff8c,0x06180b],ac:()=>true},
 mavi:{ad:'Buz mavisi',k:'#7cc4ff',s:'6 başarım',c:[0x6fb8ff,0x1c3c5a,0x9cd0ff,0x7cc4ff,0x061018],ac:()=>bas()>=6},
 kehribar:{ad:'Kehribar',k:'#ffb84d',s:'9 siluet',c:[0xffb050,0x5a3a14,0xffcf8a,0xffb84d,0x181004],ac:()=>silu()>=9},
 gri:{ad:'Siyah beyaz',k:'#d8dcd8',s:'5 madalya',c:[0xc6ccc8,0x3c403e,0xe4e8e4,0xd0d6d2,0x0d0f0e],ac:()=>Object.keys(PR.mey||{}).length>=5},
 kizil:{ad:'Kızılötesi',k:'#ff5a48',s:'16 başarım',c:[0xff3626,0x5a120c,0xff6450,0xff4634,0x180504],ac:()=>bas()>=16}};
export const camr=()=>{const r=CAMR[O.renk];return(r&&r.ac()?r:CAMR.yesil).c};
// ---------- Flaş ----------
const BED=14;
export function flas(){if(!P.cam||P.hide||K.flT>0)return;if(P.bat<BED+2){K.say('Flaş için pil yetmiyor',1.8);return}P.bat-=BED;K.flT=6;K.fl=1;S.flas();gurultu(P.x,P.z,4);let n=0;
 for(const e of K.en){const d=hyp(e.x-P.x,e.z-P.z);if(e.bek>0||e.t==='sekiz'||d>6.5||Math.abs(wrap(Math.atan2(-(e.x-P.x),-(e.z-P.z))-P.h))>.62||!gorus(P.x,P.z,e.x,e.z))continue;
  if(e.t==='crawl'){K.say('31 numara kör, flaş işe yaramaz',2.2);continue}if(e.t==='rahibe'){K.say('Işık Rahibe\'yi üstüne çekti',2.2);kovala(e);continue}
  Object.assign(e,{st:'sers',sr:2.8,sz:.4,path:null});n++;S.ciglik(e.t,panTo(e.x,e.z),.5)}
 if(n){K.say('Gözleri kamaştı, kaç',1.8);K.basar('flas')}}
// ---------- Kurmalı oyuncak ----------
let oy=[],sah;
export function hazirla(s){sah=s;const b=new Batch();N.kurma(b);const g=b.geo();for(let i=0;i<2;i++){const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x2a1a10}));m.visible=false;s.add(m);oy.push({m,on:0,t:0,z:0,n:0})}}
export function oyuncak(){const q=oy.find(q=>!q.on);if(!q||P.hide||!(K.oy>0))return false;let x=P.x-Math.sin(P.h)*.6,z=P.z-Math.cos(P.h)*.6;if(dolu(x,z,.12)){x=P.x;z=P.z}Object.assign(q,{on:1,t:-3,z:0,n:0,x,z0:z,h:P.h});q.m.position.set(x,0,z);q.m.rotation.set(0,P.h,0);q.m.visible=true;for(let i=0;i<5;i++)S.takir(.2,0,i*.09);K.say('Kurdun. Üç saniye sonra çalacak, uzaklaş',2.4);return true}
function oyTik(dt){for(const q of oy){if(!q.on)continue;q.t+=dt;if(q.t<0)continue;const d=hyp(q.x-P.x,q.z0-P.z),g=Math.max(.04,1-d/18);q.m.rotation.y=q.h+Math.sin(q.t*5)*.5;q.m.position.y=az?0:Math.abs(Math.sin(q.t*14))*.02;
  if((q.z-=dt)<0){q.z=.24;S.takir(g*.45,panTo(q.x,q.z0));S.kutu(q.n,g,panTo(q.x,q.z0));if(q.n++%5===0)gurultu(q.x,q.z0,15)}
  const e=K.en.find(e=>e.t!=='sekiz'&&!(e.bek>0)&&hyp(e.x-q.x,e.z-q.z0)<.95);
  if(e&&e.st!=='kov'){Object.assign(e,{st:'ara',tn:2,wait:2.6,kn:[q.x,q.z0],path:null});K.basar('kurma')}
  if(e||q.t>12){q.on=0;q.m.visible=false;S.slam(g*.35,panTo(q.x,q.z0))}}}
// ---------- Gece olayları: her katta en çok iki kez, sakin anda ----------
const OLAY={
 kesinti:{ol:()=>K.lamps.some(l=>l.k)&&K.L.id!==4&&!K.en.some(e=>e.t==='cerrah'),f(){K.kesin=24;for(const l of K.lamps)l.cut=24+R()*2;S.spark();S.slam(.6,0);K.say('Elektrik kesildi. Karanlıkta seni daha zor görürler',4)}},
 anons:{ol:()=>K.en.some(e=>e.t!=='sekiz'),f(){const o=K.M.rooms.map(r=>[r,((r.x0+r.x1)/2+.5)*2,((r.y0+r.y1)/2+.5)*2]).sort((a,b)=>hyp(b[1]-P.x,b[2]-P.z)-hyp(a[1]-P.x,a[2]-P.z))[R()*2|0];S.anons();for(const e of K.en)if(e.t!=='sekiz'&&!['kov','sers','buyu'].includes(e.st)&&!(e.bek>0))Object.assign(e,{st:'ses',din:1,tg:[o[1],o[2]],path:null,wait:0});K.say(`Hoparlör: "Bütün personel, ${o[0].ad}." Oraya gidiyorlar`,4.6)}},
 sis:{ol:()=>K.L.id!==9,f(){K.gsis=26;S.buhar(.4,0);K.say('Her yere sis doldu. Sen az görüyorsun, onlar da',4)}},
 fisilti:{ol:()=>true,f(){const i=isaretle();S.fisilti(.35,0);K.say(i?.r?.ad?`Biri kulağına fısıldadı: "${i.r.ad}." Haritana işaret düştü`:'Biri kulağına adını fısıldadı',4.4)}}};
export const olaylar=OLAY;
export function basla(){for(const q of oy){q.on=0;q.m.visible=false}K.fl=K.flT=K.kesin=K.gsis=K.kilik=K.yok=0;K.olT=45+R()*50;K.olS=''}
export function tik(dt){K.fl=Math.max(0,(K.fl||0)-dt*(az?1.6:3.2));K.flT=Math.max(0,(K.flT||0)-dt);K.kesin=Math.max(0,(K.kesin||0)-dt);K.gsis=Math.max(0,(K.gsis||0)-dt);if(K.mode!=='play')return;oyTik(dt);
 if(K.mod==='meydan'||K.mod==='hikaye'&&!K.lv||(K.st.gol||0)>1||K.ch||K.sayac||P.hide||K.open)return;if((K.olT-=dt)>0)return;K.olT=80+R()*70;
 const l=Object.keys(OLAY).filter(k=>k!==K.olS&&OLAY[k].ol());if(!l.length)return;K.olS=l[R()*l.length|0];K.st.gol=(K.st.gol||0)+1;OLAY[K.olS].f()}
// ---------- Günün gecesi: tarih aynıysa kat, düşman ve kural da aynı ----------
export const bugun=(k=0)=>{const d=new Date();d.setDate(d.getDate()+k);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const SART={1:'nurse',2:'crawl',8:'bekci',4:'cerrah',9:'sekiz',12:'kukla',13:'rahibe',16:'rahibe',15:'kukla'};
const KURAL=[['Kural yok, yalnız gece',{},2],['Bütün lambalar kapalı',{lamba:0},1],['Tek can, tek düşman',{can:1},1],['Üç can, üç düşman',{can:3},3],['Peşindeki daha hızlı',{hiz:1.1},1]];
export function gunun(g=bugun()){const r=rng(g*7+3);for(let i=0;i<5;i++)r();const id=LV[r()*LV.length|0].id;let k=KURAL[r()*KURAL.length|0];if(id===4&&k[1].lamba===0)k=KURAL[0];const e=SART[id]?[SART[id]]:[],l=['nurse','crawl','bekci','dev','kukla','rahibe'];while(e.length<k[2]){const t=l[r()*l.length|0];if(!e.includes(t))e.push(t)}return{ad:'Günün gecesi',y:k[0],id,e,ku:k[1],g}}
export function gunBitti(t){const p=PR.gun||{},g=bugun();if(p.g===g){const y=t<p.t;PR.gun={...p,t:Math.min(t,p.t)};return y}PR.gun={g,t,seri:p.g===bugun(-1)?(p.seri||0)+1:1,n:(p.n||0)+1};return true}
export const seri=()=>PR.gun&&PR.gun.g>=bugun(-1)?PR.gun.seri:0;
