// Düşman aklı: yol bulma, görme, duyma, arama, kovalama
import {zorluk,K,P,O,DIF,CELL,cx,ce,kod,clamp,wrap,hyp} from './temel.js';
import {cell,NS} from './kat.js';
import * as S from './ses.js';
const R=Math.random,D=zorluk;
// m: model, walk/seek/run hızlar, see: görme, hear: duyma, aci: yarım görüş açısı, tut: yakalama mesafesi
export const E={
 nurse:{m:'hemsire',walk:1.25,seek:2.1,run:3.35,see:11,hear:1,aci:1.15,tut:.95},
 crawl:{m:'hasta',walk:1.35,seek:2.6,run:3.4,see:0,hear:1.45,aci:0,tut:1},
 dev:{m:'dev',walk:1.15,seek:1.9,run:3.05,see:15,hear:.7,aci:1.05,tut:1.12},
 bekci:{m:'bekci',walk:1.2,seek:2,run:3.2,see:15,hear:.9,aci:.5,tut:.95},
 cerrah:{m:'cerrah',walk:1.3,seek:2.4,run:3.75,see:12,hear:1.15,aci:1.2,tut:.98},
 rahibe:{m:'rahibe',walk:1.15,seek:2.1,run:3.35,see:9,hear:.7,aci:1.25,tut:.95},
 kukla:{m:'kukla',walk:1.5,seek:2.7,run:3.85,see:10,hear:1,aci:1.4,tut:.9},
 sekiz:{m:'sekiz',walk:.85,seek:1.3,run:2.05,see:0,hear:0,aci:0,tut:.82}};
export const panTo=(x,z)=>clamp(Math.sin(wrap(Math.atan2(-(x-P.x),-(z-P.z))-P.h))*-1,-1,1);
// ---------- Çarpışma ve görüş ----------
export function dolu(x,z,r=.27,cr=false){for(const a of [-r,r])for(const b of [-r,r]){const c=cell(ce(x+a),ce(z+b));if(c==='#'||c==='V'&&!cr)return true}const l=K.bk.get(kod(ce(x),ce(z)));if(l)for(const b of l)if(!b.yok&&x>b[0]-r&&x<b[2]+r&&z>b[1]-r&&z<b[3]+r)return true;return false}
// low: oyuncu eğik, masa boyu eşya da saklar
export function gorus(ax,az,bx,bz,low=false){const d=hyp(bx-ax,bz-az),n=Math.ceil(d/.3);for(let k=1;k<n;k++){const x=ax+(bx-ax)*k/n,z=az+(bz-az)*k/n,i=ce(x),j=ce(z),c=cell(i,j);if(c==='#'||c==='V'&&!low)return false;const l=K.bk.get(kod(i,j));if(l)for(const q of l)if(q.b>(low?.75:1.5)&&x>q[0]&&x<q[2]&&z>q[1]&&z<q[3])return false;if(c==='D'){const o=K.dk.get(kod(i,j));if(o&&o.a<.5&&Math.abs(o.ns?z-o.z:x-o.x)<.2)return false}for(const p of K.per)if(Math.abs(x-p.x)<.17&&Math.abs(z-p.z)<p.b/2)return false}return true}
export const isikli=(x=P.x,z=P.z)=>!(K.kesin>0)&&K.lamps.some(l=>l.k===1&&hyp(l.x-x,l.z-z)<3.3);
// ---------- Yol bulma (A*) ----------
let N=0,g,f,pr,dm,hp=[],no=0;const hz=()=>{const n=K.ng.b.length;if(n!==N){N=n;g=new Float32Array(n);f=new Float32Array(n);pr=new Int32Array(n);dm=new Int32Array(n);no=0}};
const it=(c)=>{let i=hp.length;hp.push(c);while(i>0){const p=(i-1)>>1;if(f[hp[p]]<=f[c])break;hp[i]=hp[p];i=p}hp[i]=c},al=()=>{const t=hp[0],c=hp.pop(),n=hp.length;if(n){let i=0;for(;;){let k=i*2+1;if(k>=n)break;if(k+1<n&&f[hp[k+1]]<f[hp[k]])k++;if(f[hp[k]]>=f[c])break;hp[i]=hp[k];i=k}hp[i]=c}return t};
const gec=(n,o)=>{const b=K.ng.b[n];if(b===1||b===2&&!o.sur)return -1;const w=K.ng.w,i=n%w>>2,j=(n/w|0)>>2;let c=K.ng.yz[n]?.8:0;const d=K.dk.get(kod(i,j));if(d?.bolt){if(!o.kir)return -1;c+=16}if(o.isik&&K.isk.has(kod(i,j)))c+=o.isik;return c};
export function yakin(x,z,o={},r=1.9){const {w,h,b}=K.ng,ci=Math.floor(x/NS),cj=Math.floor(z/NS),q=Math.ceil(r/NS);let e=-1,m=r,e2=-1,m2=r;for(let j=Math.max(0,cj-q);j<=Math.min(h-1,cj+q);j++)for(let i=Math.max(0,ci-q);i<=Math.min(w-1,ci+q);i++){const n=j*w+i;if(b[n]===1||b[n]===2&&!o.sur)continue;const X=(i+.5)*NS,Z=(j+.5)*NS,d=hyp(X-x,Z-z);if(d<m&&duvarsiz(x,z,X,Z)){m=d;e=n}else if(d<m2){m2=d;e2=n}}return e<0?e2:e}
const duvarsiz=(ax,az,bx,bz)=>{for(let k=0;k<=5;k++)if(cell(ce(ax+(bx-ax)*k/5),ce(az+(bz-az)*k/5))==='#')return false;return true};
export function rota(ax,az,bx,bz,o={}){hz();const {w}=K.ng,s=yakin(ax,az,o),t=yakin(bx,bz,o);if(s<0||t<0)return null;if(s===t)return[[bx,bz]];no++;hp.length=0;const tx=t%w,tz=t/w|0,H=n=>{const a=Math.abs(n%w-tx),b=Math.abs((n/w|0)-tz);return Math.max(a,b)+.414*Math.min(a,b)};g[s]=0;f[s]=H(s);pr[s]=-1;dm[s]=no;it(s);let ok=false,say=0;while(hp.length){const c=al();if(c===t){ok=true;break}if(dm[c]===-no)continue;dm[c]=-no;if(++say>16000)break;for(let q=0;q<8;q++){const dx=[1,-1,0,0,1,1,-1,-1][q],dz=[0,0,1,-1,1,-1,1,-1][q],n=c+dz*w+dx;if(dm[n]===-no)continue;const m=gec(n,o);if(m<0)continue;if(q>3&&(gec(c+dx,o)<0||gec(c+dz*w,o)<0))continue;const y=g[c]+(q>3?1.414:1)+m;if(dm[n]!==no||y<g[n]-1e-4){g[n]=y;f[n]=y+H(n);pr[n]=c;dm[n]=no;it(n)}}}
  if(!ok)return null;const l=[];for(let c=t;c>=0;c=pr[c])l.push([(c%w+.5)*NS,((c/w|0)+.5)*NS]);l.reverse();l.unshift([ax,az]);
  // Gereksiz köşeler düzleşir
  const y=[];let a=0;while(a<l.length-1){let b=a+1;for(let k=Math.min(l.length-1,a+16);k>a+1;k--)if(duz(l[a][0],l[a][1],l[k][0],l[k][1],o)){b=k;break}y.push(l[b]);a=b}return y}
export function duz(ax,az,bx,bz,o={}){const w=K.ng.w,d=hyp(bx-ax,bz-az),n=Math.max(1,Math.ceil(d/.12));for(let k=0;k<=n;k++){const x=ax+(bx-ax)*k/n,z=az+(bz-az)*k/n,c=gec(Math.floor(z/NS)*w+Math.floor(x/NS),o);if(c<0||c>1&&k)return false}return true}
const ops=(e,kir=false)=>({sur:e.t==='crawl',kir,isik:e.t==='cerrah'?(e.st==='kov'?30:60):0});
// ---------- Ses ----------
export function gurultu(x,z,r,kim){for(const e of K.en){if(e===kim||K.sl>0||['kov','sers','buyu'].includes(e.st)||!e.hear||e.bek>0)continue;const d=hyp(e.x-x,e.z-z);if(d<r*e.hear*D().s*(gorus(e.x,e.z,x,z)?1.1:.85)){if(e.st!=='ses')e.din=.55;e.st='ses';e.tg=[x,z];e.path=null;e.wait=0}}K.sonSes={x,z,r,t:K.time}}
export function dogur(liste){K.en=liste;for(const e of K.en)Object.assign(e,E[e.t],{h:R()*6,v:0,st:'gez',path:null,wait:2+R()*2,sz:0,lost:0,din:0,sr:0,cry:0,sl:0,by:0,rp:0,bek:0,gor:1,film:0,kp:null,kn:null,bolge:null,var:0,dur:0})}
const say=(t,s)=>K.say?.(t,s);
export function kovala(e,ses=true){if(e.st==='kov')return;e.st='kov';e.lost=0;e.rp=0;e.kp=null;e.cry=O.dif==='kabus'?.7:e.t==='sekiz'?.5:1.25;e.kn=[P.x,P.z];K.st.kov=(K.st.kov||0)+1;if(!ses)return;say(e.t==='crawl'?'Seni duydu':'Seni gördü',1.6);if(O.scare)S.sting(.7);S.ciglik?.(e.t,panTo(e.x,e.z));K.shake=.5;if(e.t==='bekci'){e.dud=1.6;S.duduk?.(panTo(e.x,e.z));for(const o of K.en)if(o!==e&&o.st!=='kov'&&o.t!=='sekiz'){o.st='ses';o.tg=[P.x,P.z];o.path=null;o.wait=.8}}}
const git=(e,sp,dt)=>{e.hv=sp*D().v*(K.hz||1);const n=e.path?.[0];if(!n)return true;const dx=n[0]-e.x,dz=n[1]-e.z,l=hyp(dx,dz);if(l<.18){e.path.shift();return!e.path.length}e.h+=wrap(Math.atan2(dx,dz)-e.h)*Math.min(1,dt*(e.st==='kov'?8:5));const yn=Math.max(.25,Math.cos(wrap(Math.atan2(dx,dz)-e.h))),m=Math.min(l,e.v*dt*yn);e.x+=dx/l*m;e.z+=dz/l*m;return false};
// Rastgele gidilecek yer: oyuncu uzun süre yalnız kaldıysa yakına, kovalamacadan sonra uzağa
function gezi(e){const ozel=K.G?.gez?.(e);if(ozel){const p=rota(e.x,e.z,...ozel,ops(e));if(p)return e.path=p}if(e.bolge)for(let k=0;k<6;k++){const a=R()*6.28,r=1+R()*6,x=e.bolge[0]+Math.sin(a)*r,z=e.bolge[1]+Math.cos(a)*r;if(cell(ce(x),ce(z))!=='.')continue;const p=rota(e.x,e.z,x,z,ops(e));if(p&&p.length<7)return e.path=p}const rs=K.M.rooms,m=r=>hyp(cx((r.x0+r.x1)/2)-P.x,cx((r.y0+r.y1)/2)-P.z);let l=rs;const u=R();if(K.sakin>0)l=rs.filter(r=>m(r)>18);else if(u<.42+Math.min(.4,(K.yal||0)/160))l=rs.filter(r=>m(r)<17);if(!l.length)l=rs;for(let k=0;k<4;k++){const r=l[R()*l.length|0],x=cx(r.x0+(R()*(r.x1-r.x0+1)|0)),z=cx(r.y0+(R()*(r.y1-r.y0+1)|0));if(e.t==='sekiz')return e.path=[[x,z]];const p=rota(e.x,e.z,x,z,ops(e));if(p)return e.path=p}e.path=null;e.wait=1}
// Kapı kırma: sürgülü kapıya gelince vurur
function kapi(e,dt){const n=e.path?.[0];if(!e.kp){if(!n)return false;for(const d of K.doors)if(d.bolt&&hyp(d.x-e.x,d.z-e.z)<1.25&&(n[0]-e.x)*(d.x-e.x)+(n[1]-e.z)*(d.z-e.z)>-.1){e.kp=d;e.vr=.3;break}}const d=e.kp;if(!d)return false;if(!d.bolt){e.kp=null;return false}e.h+=wrap(Math.atan2(d.x-e.x,d.z-e.z)-e.h)*Math.min(1,dt*8);e.hv=0;d.bh-=dt*(e.t==='dev'?2:e.t==='kukla'?.7:1);d.sar=.25;if((e.vr-=dt)<0){e.vr=.85+R()*.3;e.vurus=.35;const g=Math.max(.15,1-hyp(d.x-P.x,d.z-P.z)/18);S.slam(g*.9,panTo(d.x,d.z));S.tahta?.(g,panTo(d.x,d.z));if(hyp(d.x-P.x,d.z-P.z)<5)K.shake=.45}if(d.bh<=0){d.bolt=0;d.kirik=1;d.kb.yok=true;d.to=1;d.t=1e9;d.sg=d.ns?(e.z<d.z?-1:1):(e.x<d.x?-1:1);e.kp=null;S.slam(1.1,panTo(d.x,d.z));say('Kapı kırıldı',2);for(const s of d.sm)s.visible=false}return true}
// Sonuç: oyuncuya uzaklık. Yakalarsa K.yakala çağrılır
// Oyuncu ona bakıyor mu: ekranın içinde ve arada engel yok
const bakiyor=(e,d)=>{if(P.hide||d>12.5)return false;const c=K.kam,a=Math.atan(Math.tan(c.fov*Math.PI/360)*Math.max(.62,c.aspect))+.06;return(d<.9||Math.abs(wrap(Math.atan2(-(e.x-P.x),-(e.z-P.z))-P.h))<a)&&gorus(P.x,P.z,e.x,e.z)};
// Kukla: bakılırken taş gibi durur. Yeterince bakılırsa vazgeçip uzaklaşır
function kukla(e,dt,d){if(e.sr>0||!bakiyor(e,d)){e.dn=0;e.dk=Math.max(0,(e.dk||0)-dt*.4);e.kac=Math.max(0,(e.kac||0)-dt);return false}e.dn=1;e.v=e.hv=0;if(e.st==='kov'&&(e.dk=(e.dk||0)+dt)>({kolay:4.5,normal:6,kabus:8})[K.mod==='meydan'?'normal':O.dif]){e.dk=0;e.kac=14;e.st='gez';e.sz=0;e.path=null;e.wait=0;K.sakin=12;K.basar?.('gozgoze');say('Kukla vazgeçti. Şimdi uzaklaş',2.6)}return true}
// Rahibenin gördüğü şey ışıktır: açık kamera, yanan mum ya da lamba altı
const isikta=()=>P.cam||K.el?.g==='mum'&&!P.cr||isikli();
export function dusun(e,dt){const d=hyp(P.x-e.x,P.z-e.z),D0=D();if(e.t==='sekiz')return sekiz(e,dt,d);if(e.t==='kukla'&&kukla(e,dt,d))return d;e.hv=0;e.dud=Math.max(0,(e.dud||0)-dt);e.vurus=Math.max(0,(e.vurus||0)-dt);const h=P.hide;
  if(e.sr>0){e.sr-=dt;if(e.sr<=0){e.st='ara';e.tn=2;e.wait=.4;e.path=null;if(!h&&d<7){e.st='gez';kovala(e,false);e.cry=.3}}return son(e,dt,d)}
  // Müzik kutusuna kapılan kişi yalnız dibindekini fark eder
  if(e.st==='buyu'){e.sz=Math.max(0,e.sz-dt);if(d<1.35&&!h&&!K.god&&gorus(e.x,e.z,P.x,P.z,true)){e.var=0;kovala(e)}else if(e.var||hyp(e.tg[0]-e.x,e.tg[1]-e.z)<1.15){e.var=1;e.path=null;e.h+=wrap(Math.atan2(e.tg[0]-e.x,e.tg[1]-e.z)-e.h)*Math.min(1,dt*3)}else if(!e.path?.length)e.path=rota(e.x,e.z,...e.tg,ops(e,true))||[];else if(!kapi(e,dt))git(e,e.seek,dt);return son(e,dt,d)}
  // Görme ve sezme
  let g=false;const manken=e.t==='bekci'&&e.st!=='kov'&&P.mv<.15&&K.man.some(m=>hyp(m.x-P.x,m.z-P.z)<1.3),yan=Math.abs(wrap(Math.atan2(P.x-e.x,P.z-e.z)-e.h));if(!h&&!K.god&&!manken){const vis=e.see*D0.s*(P.cr?.62:1)*(K.ln?.72:1)*(P.cam?1.05:1)*(isikli()?1.15:.85)*(K.sis?.6:1)*(K.L.id===18?.72:1)*(e.t==='rahibe'?isikta()?1.75:.45:1),aci=e.t==='rahibe'&&isikta()?2.2:e.aci;if(e.see&&!(e.kac>0)&&(d<vis&&yan<aci||d<1.5&&yan<2.2||e.st==='kov'&&d<vis*1.25&&yan<1.7)&&gorus(e.x,e.z,P.x,P.z,P.cr))g=true;if(!e.see&&d<(P.cr?1.25:P.mv>2.5?4.6:P.mv>.4?3:1.7)&&gorus(e.x,e.z,P.x,P.z,true))g=true}
  // Kılık: koşmayan, eğilmeyen, kamerası kapalı personel göze batmaz
  if(g&&K.kilik&&e.st!=='kov'&&(K.yok||!P.run&&!P.cr&&!P.cam&&d>.95))g=false;
  e.sz=clamp(e.sz+(g?dt*(d<4?5:e.t==='bekci'?1.7:2.1):-dt*.55),0,1);if(e.sz>=1&&e.st!=='kov')kovala(e);e.gr=g;
  if(e.st==='kov')kov(e,dt,d,g);else if(e.st==='ses'){if(e.din>0){e.din-=dt;if(e.tg)e.by=clamp(wrap(Math.atan2(e.tg[0]-e.x,e.tg[1]-e.z)-e.h),-1.2,1.2)}else if(!e.path){e.path=rota(e.x,e.z,...e.tg,ops(e,true))||[];e.by=0}else if(!kapi(e,dt)&&git(e,e.seek,dt)){e.st='ara';e.tn=2+(R()*2|0);e.wait=1.5;e.kn=e.tg}}
  else if(e.st==='ara')ara(e,dt,d);
  else if(e.wait>0){e.wait-=dt;if(R()<dt*.5)e.by=(R()-.5)*1.8}else if(!e.path?.length){e.by=0;gezi(e)}else if(git(e,e.walk,dt))e.wait=(e.dur||1.2)+R()*3.2;
  return son(e,dt,d)}
function kov(e,dt,d,g){const h=P.hide;e.rp-=dt;e.lost=g?0:e.lost+dt;if(e.lost<1.4&&!h)e.kn=[P.x,P.z];
  if(h){if(h.gor){if(d<1.75)return K.yakala(e)}else if(e.lost>.6){e.st='ara';e.tn=3+(R()*2|0);e.wait=.7;e.path=rota(e.x,e.z,h.fx,h.fz,ops(e,true));e.kn=[h.fx,h.fz];K.sakin=4;return}}
  else if(e.lost>5.5||e.lost>1.5&&hyp(e.kn[0]-e.x,e.kn[1]-e.z)<1.3){e.st='ara';e.tn=3;e.wait=.9;e.path=null;K.sakin=6;say('İzini kaybettirdin',2);return}
  if(e.cry>0){e.cry-=dt;e.h+=wrap(Math.atan2(P.x-e.x,P.z-e.z)-e.h)*Math.min(1,dt*8);return}
  // Cerrah ışığa giremez, sınırda bekler, sonunda lamba söner
  if(e.t==='cerrah'&&!h&&isikli()&&d<7){e.lb=(e.lb||0)+dt;const l=K.lamps.filter(l=>l.k===1).sort((a,b)=>hyp(a.x-P.x,a.z-P.z)-hyp(b.x-P.x,b.z-P.z))[0];l.zor=Math.min(1,e.lb/8);if(e.lb>8){l.k=0;l.zor=0;e.lb=0;K.isikYenile();S.spark();say('Lamba söndü, kaç',2.2);return}const m=hyp(l.x-e.x,l.z-e.z)||1;if(m>4.1&&d>4){if((e.rp-=dt)<0||!e.path?.length){e.rp=.5;e.path=rota(e.x,e.z,l.x+(e.x-l.x)/m*3.7,l.z+(e.z-l.z)/m*3.7,ops(e,true))}git(e,e.seek,dt)}else if(m<3.5){if((e.rp-=dt)<0||!e.path?.length){e.rp=.6;let b=null,q=99;for(let k=0;k<10;k++){const a=k*.628,x=l.x+Math.sin(a)*4,z=l.z+Math.cos(a)*4;if(cell(ce(x),ce(z))==='.'&&!isikli(x,z)&&hyp(x-e.x,z-e.z)<q){q=hyp(x-e.x,z-e.z);b=[x,z]}}e.path=b&&rota(e.x,e.z,b[0],b[1],ops(e,true))}git(e,e.seek,dt)}else e.h+=wrap(Math.atan2(P.x-e.x,P.z-e.z)-e.h)*Math.min(1,dt*6);return}e.lb=Math.max(0,(e.lb||0)-dt);
  if(kapi(e,dt))return;if(e.rp<0){e.rp=.28;const y=d<3.6&&g&&duz(e.x,e.z,P.x,P.z,{sur:e.t==='crawl'});e.path=y?[[P.x,P.z]]:rota(e.x,e.z,e.kn[0],e.kn[1],ops(e,true))||[[e.kn[0],e.kn[1]]]}
  git(e,e.run*(K.fin?1.04:1)*(e.t==='cerrah'&&isikli(e.x,e.z)?.6:1),dt);if(d<e.tut&&!h&&!K.god&&gorus(e.x,e.z,P.x,P.z,true))K.yakala(e)}
function ara(e,dt,d){const h=P.hide;if(kapi(e,dt))return;if(e.wait>0){e.wait-=dt;if(R()<dt*1.2)e.by=(R()-.5)*2;return}
  if(!e.path?.length){if(e.tn--<=0){e.st='gez';e.by=0;e.wait=.5;K.sakin=Math.max(K.sakin||0,14);return}const m=e.kn||[e.x,e.z],yk=K.hides.filter(q=>hyp(q.fx-m[0],q.fz-m[1])<8);for(let k=0;k<10;k++){let x,z;if(yk.length&&R()<.5){const q=yk[R()*yk.length|0];x=q.fx;z=q.fz}else{x=m[0]+(R()-.5)*12;z=m[1]+(R()-.5)*12}if(cell(ce(x),ce(z))==='#'||cell(ce(x),ce(z))==='V')continue;const p=rota(e.x,e.z,x,z,ops(e));if(p&&p.length<9){e.path=p;break}}if(!e.path?.length)e.wait=.5}
  else if(git(e,e.seek*.8,dt))e.wait=1.1+R()*1.1;
  // Dev dolapları da yoklar
  if(e.t==='dev'&&h&&h.tip!=='yatak'&&d<1.7&&!h.yok){h.yok=1;e.wait=2;e.h=Math.atan2(h.x-e.x,h.z-e.z);S.slam(.6,0);S.tahta?.(.6,0);K.shake=.4;if(R()<.24*D().s)return K.yakala(e);say('Kapağa vurdu',2.4)}}
// Sekizinci uyuyan: duvardan geçer, yalnız kamerada görünür, kayda alınınca donar
function sekiz(e,dt,d){const h=P.hide;e.hv=0;if(e.bek>0){e.bek-=dt;e.gor=0;e.film=0;if(e.bek<=0){const l=K.M.rooms.filter(r=>{const m=hyp(cx((r.x0+r.x1)/2)-P.x,cx((r.y0+r.y1)/2)-P.z);return m>11&&m<30}),r=(l.length?l:K.M.rooms)[R()*(l.length||K.M.rooms.length)|0];e.x=cx((r.x0+r.x1)/2);e.z=cx((r.y0+r.y1)/2);e.st='gez';e.path=null;e.wait=1}return 99}
  const bak=P.cam&&!h&&!K.god&&d<10&&(-Math.sin(P.h)*(e.x-P.x)-Math.cos(P.h)*(e.z-P.z))/(d||1)>(d<2?.6:.9)&&gorus(P.x,P.z,e.x,e.z);
  e.film=clamp(e.film+(bak?dt/2.1:-dt*.35),0,1);e.donuk=bak;if(e.film>=1){e.film=0;const oz=K.G?.kayit?.();e.bek=oz||17+R()*9;e.gor=0;e.st='gez';K.sakin=10;S.sekizGit?.(panTo(e.x,e.z));K.st.film8=(K.st.film8||0)+1;if(!oz)say('Kayda girdi ve kayboldu',2.4);K.basar?.('uyuyan');return 99}
  const his=!h&&!K.god&&d<(P.cr?5:7.5);if(e.st!=='kov'){if(his){e.sz=clamp(e.sz+dt*.5,0,1);if(e.sz>=1)kovala(e,d<5)}else e.sz=Math.max(0,e.sz-dt*.3)}else if(h||d>13){e.lost+=dt;if(e.lost>1.6){e.st='gez';e.sz=0;e.path=null;e.wait=2}}else e.lost=0;
  if(!bak){if(e.st==='kov'){if(e.cry>0)e.cry-=dt;else{e.path=[[P.x,P.z]];git(e,e.run*(K.G?.hiz?.()||1),dt);if(d<e.tut&&!h&&!K.god)K.yakala(e)}}else if(e.wait>0)e.wait-=dt;else if(!e.path?.length)gezi(e);else if(git(e,e.walk,dt))e.wait=1.5+R()*2.5}else{e.h+=wrap(Math.atan2(P.x-e.x,P.z-e.z)-e.h)*Math.min(1,dt*6);if(d<.7&&!K.god)K.yakala(e)}
  e.v+=(e.hv-e.v)*Math.min(1,dt*5);const w=cell(ce(e.x),ce(e.z));e.gor=P.cam?clamp((11-d)/4,0,.94)*(w==='#'||w==='V'?.25:1):clamp((2.6-d)/2,0,.3);return d}
// Hız yumuşatma ve adım sesleri
function son(e,dt,d){e.v+=(e.hv-e.v)*Math.min(1,dt*(e.hv>e.v?5:9));if(e.v<.02)e.v=0;e.sl+=e.v*dt;const u=e.t==='crawl'?.5:e.t==='dev'?.8:e.st==='kov'?1.15:.72;if(e.sl>u){e.sl=0;const g=Math.max(0,1-d/15);if(g>0){const p=panTo(e.x,e.z);if(e.t==='dev'){S.slam(g*g*.5,p);if(d<6)K.shake=Math.max(K.shake||0,.22*g)}else if(e.t==='kukla')S.takir(g*g,p);else if(e.t==='crawl')S.noise(2400,.06,g*g*.3,p,'bandpass',3);else S.step(g*g*(e.t==='bekci'?.75:.55),p,e.t==='bekci'?1:0);if(K.L.wet)S.noise(1400,.18,g*g*.16,p,'bandpass',1)}}
  if(!e.see){}e.gor=1;return d}
