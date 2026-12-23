// Kat görevleri: her katın kendine özgü işi. Durum K.gv içinde tutulur ve kayda yazılır
import * as THREE from 'three';
import {K,P,O,CELL,cx,ce,kod,clamp,wrap,hyp} from './temel.js';
import * as E from './gesya.js';
import * as A from './akil.js';
import * as S from './ses.js';
import {F} from './esya.js';
import {Kisi} from './kisi.js';
const R=Math.random,PI=Math.PI,sin=Math.sin,cos=Math.cos,g=()=>K.gv,say=(t,s=3.6)=>K.say(t,s),uz=(o,x=P.x,z=P.z)=>hyp(o.x-x,o.z-z),
 sg=(o,u=18)=>Math.max(0,1-uz(o)/u),pn=o=>A.panTo(o.x,o.z),dus=t=>K.en.find(e=>e.t===t),icinde=(r,x,z)=>ce(x)>=r.x0&&ce(x)<=r.x1&&ce(z)>=r.y0&&ce(z)<=r.y1,
 top=a=>a.reduce((x,y)=>x+(y?1:0),0),zor=(a,b,c)=>({kolay:a,normal:b,kabus:c})[O.dif],ilk=(...a)=>K.items.filter(i=>a.includes(i.g)),orta=r=>[cx((r.x0+r.x1)/2),cx((r.y0+r.y1)/2)],
 on=(l=.62)=>[P.x-sin(P.h)*l,P.z-cos(P.h)*l],ok=(o,t=1)=>K.yonS={x:o.x,z:o.z,t},sil=m=>m.traverse(o=>{if(o.geometry&&!o.userData.ortak){o.geometry.dispose();o.material.map?.dispose?.();o.material.dispose?.()}}),
 gizle=(i,v)=>{i.al=i.done=v?1:0;if(i.m)i.m.visible=!v},koyYer=(i,x,z,h)=>{i.x=i.fx=x;i.z=i.fz=z;if(i.m){i.m.position.x=x;i.m.position.z=z;if(h!==undefined)i.m.rotation.y=h}};
// Yanlış hamle: katta kim varsa sese gelir
export function alarm(x,z,t){for(let k=0;k<3;k++)setTimeout(()=>S.ring(0),k*520);for(const e of K.en){if(e.st==='kov'||e.st==='sers'||e.bek>0||e.t==='sekiz')continue;e.st='ses';e.din=.4;e.tg=[x,z];e.path=null;e.wait=0}K.shake=.5;if(t)say(t,3.6)}
// ---------- Elde taşınan nesne ----------
const elG=new THREE.Group();
export function elBirak(){elG.removeFromParent();for(const c of elG.children.slice()){elG.remove(c);sil(c)}K.el=null}
function eleAl(m,o,k,yer,d){elBirak();m.traverse(q=>{if(q.material){q.material.color?.multiplyScalar(.13);q.material.emissive?.multiplyScalar(.5)}});m.scale.setScalar(k);m.rotation.y=d||0;elG.add(m);elG.y0=yer;elG.position.set(...yer);K.kam.add(elG);K.el=o;P.run=false;K.U.tus()}
const elTik=()=>{if(!K.el||K.el.it)return;const b=P.mv>.1?sin(P.ph/.95*PI):0,[x,y,z,w]=elG.y0,dik=K.kam.aspect<1;elG.scale.setScalar(dik?.72:1);elG.position.set((dik?w:x)+b*.004,y+(dik?.02:0)-Math.abs(b)*.006,z);elG.visible=!P.cam||!P.hide};
// Sandalyedeki hasta oyun boyunca bir kez yüklenir
let ECE;const ece=()=>{if(!ECE){ECE=new Kisi('ece');ECE.soz.then(()=>ECE.m.userData.ortak=1)}return ECE};
// ---------- Görevler ----------
// bas: başlangıç durumu. harita/once/kur: yerleşim. ciz: görüntü. tazele: durumdan görüntüye. bul: düğmeler. tik: her adım
export const GV={
// Kabul: üç kanıt çek, sonra çalan telefonu aç
0:{ip:'Kanıta yaklaş, kamerayı aç, ortadaki halka dolana kadar bak',bas:()=>({f:Array(K.az?2:3).fill(0),t:0}),need:()=>g().f.length+1,got:()=>top(g().f)+g().t,adet:()=>g().f.length+1,
 once(h){const r=h.uzak.find(r=>/^Danışma/.test(r.ad))||h.uzak[0],y=h.yer(r);this.m=y?Object.assign(h.koy('masa',...y),{r}):null},
 kur(h){const l=h.kar(h.uzak.filter(r=>r!==this.m?.r)),t=h.kar([0,1,2]);g().f.forEach((_,n)=>{const r=l[n%l.length],k=t[n],w=k===2?h.orta(r,.34):h.bosDuvar(r);if(w)h.it('gorev',{...w,y:k===1?1.55:0,r},{g:'kanit',n,k,duvar:k===1});if(w&&k===2)h.kap(w.x-.34,w.z-.34,w.x+.34,w.z+.34,.9)});if(this.m)h.it('gorev',h.ust(this.m),{g:'telefon'})},
 ciz:i=>i.g==='telefon'?E.telefon():[E.ayakkabilar,E.cetele,E.sandalye][i.k](),
 cal:()=>!g().t&&top(g().f)===g().f.length,
 amac(){const k=g().f.length-top(g().f);return k?`Kamerayla ${k} kanıt çek`:'Çalan telefonu aç'},
 hedef(){return this.cal()?ilk('telefon'):ilk('kanit').filter(i=>!g().f[i.n])},
 tazele(){for(const i of ilk('kanit'))i.done=g().f[i.n];for(const i of ilk('telefon'))i.her=this.cal()},
 film(gor,al){for(const i of ilk('kanit'))if(!g().f[i.n]&&gor(i.x,i.z,5))al('g'+i.n,1.6,()=>{g().f[i.n]=1;this.tazele();say(['Yedi çift ayakkabı kuru. Sekizinci çift ıslak.','Çentikler yedişer yedişer. Yalnız sonuncusu sekiz.','Sandalye boş ama sana döndü.'][i.k],4.6);K.ilerledi(4.8)})},
 bul(c){if(!P.cam)for(const i of ilk('kanit'))if(!g().f[i.n])c(i.x,i.z,3.2,'kamera','Kamerayı aç, kanıtı çek',()=>K.E1.li(),0,.5,i);if(this.cal())for(const i of ilk('telefon'))c(i.x,i.z,1.8,'telefon','Telefonu aç',()=>{g().t=1;this.tazele();S.tik();S.fisilti(.3,0);K.ilerledi(9);say('Karşıda kendi sesin var: "Kapıyı açtım. Arkana bakma."',4.6);K.kilitAc('',1)},0,-.4,i)},
 tik(dt){for(const i of ilk('kanit')){if(i.k!==2||i.done||!i.m)continue;const d=uz(i);if(d>9)continue;const h=Math.atan2(P.x-i.x,P.z-i.z),f=wrap(h-i.m.rotation.y),b=(-sin(P.h)*(i.x-P.x)-cos(P.h)*(i.z-P.z))/(d||1);if(b<.6&&Math.abs(f)>.05){i.m.rotation.y+=clamp(f,-dt*1.5,dt*1.5);if((this.ts=(this.ts||0)-dt)<0){this.ts=.8;S.teker(.4*sg(i),pn(i))}}}
  if(this.cal()&&(this.tt=(this.tt||0)-dt)<0){this.tt=2.7;const i=ilk('telefon')[0];S.telefon(Math.max(.14,sg(i,30)),pn(i));ok(i,1.7);if(uz(i)>5)A.gurultu(i.x,i.z,9)}if(this.cal()){const a=ilk('telefon')[0].m?.ahize;if(a)a.rotation.z=this.tt>1.6?sin(K.time*70)*.05:0}}},
// Yatakhane: müzik kutusuyla Başhemşire'yi odasından çek
1:{sart:'nurse',ip:'Altın renkli ok ninninin geldiği yönü gösterir',bas:()=>({a:0,x:0,z:0,s:0,b:0,k:0}),need:()=>3,got:()=>(g().a?1:0)+g().b+g().k,adet:()=>2,
 once(h){const u=h.uzak.slice(),m=(a,b)=>hyp(...orta(a).map((v,i)=>v-orta(b)[i])),o=u.find(r=>/^Hemşire/.test(r.ad))||u[0],q=u.filter(r=>r!==o).sort((a,b)=>m(b,o)-m(a,o))[0];this.o=o;for(const r of u)if(/^Çocuk/.test(r.ad))r.ad='Oyun odası';o.ad='Başhemşire odası';o.tk=['koltuk','arsiv','gardrop','lavabo'];q.ad='Çocuk koğuşu';const y=h.yer(o),z=h.yer(q);this.m=y?Object.assign(h.koy('masa',...y),{r:o}):null;this.n=z?Object.assign(h.koy('sandik',...z),{r:q}):null},
 kur(h){if(this.m)h.it('gorev',h.ust(this.m),{g:'anahtar'});if(this.n)h.it('gorev',h.ust(this.n),{g:'kutu',x0:0})},
 ciz:i=>i.g==='kutu'?E.muzik():E.anahtar(),
 // Anahtar alınana kadar Başhemşire odasını bekler
 basla(){this.e=dus('nurse');this.geri()},
 geri(){const e=this.e,d=K.doors.filter(d=>d.od.includes(this.o)).sort((a,b)=>a.od.length-b.od.length)[0];if(!e||!d||g().k)return;const b=orta(this.o),n=K.bosYer(this.o);e.bolge=[(b[0]+d.x*2)/3,(b[1]+d.z*2)/3];e.x=n[0];e.z=n[1]},
 amac(){const s=g();return!s.a?'Ninniyi takip et, müzik kutusunu bul':s.k?'Çıkışa git':s.a===1?'Kutuyu odasından uzağa bırak':!s.b?'Uzaklaş ve saklan, kutuya gelsin':s.s>0?'Odasındaki anahtarı al':'Kutu durdu, yeniden kur'},
 hedef(){const s=g(),k=ilk('kutu')[0],a=ilk('anahtar')[0];return!s.a?[k]:s.a===1||!s.b?[a]:s.s>0?[a]:[k,a]},
 tazele(){const s=g(),k=ilk('kutu')[0],a=ilk('anahtar')[0];a.her=!!s.a;gizle(a,s.k);k.al=s.a===1;if(k.m)k.m.visible=!k.al;if(s.a===2){koyYer(k,s.x,s.z);k.y=0;if(k.m)k.m.position.y=0;k.her=1}if(s.a===1&&K.el?.g!=='kutu')this.eline()},
 eline(){eleAl(E.muzik(),{g:'kutu',yav:.84,ad:'Kutu'},.42,[-.12,-.17,-.3,-.075],.25)},
 yere(ses){const s=g(),[x,z]=on(.6),b=A.dolu(x,z,.2)||!A.gorus(P.x,P.z,x,z,true);s.a=2;s.x=b?P.x:x;s.z=b?P.z:z;elBirak();this.tazele();if(ses)S.tahta(.3,0);K.U.tus();K.U.hud()},
 dusur(){this.yere(1);say('Kutuyu bıraktın',1.6)},
 dustu(){const s=g();s.s=0;if(s.a===1)this.yere()},
 bul(c){const s=g(),k=ilk('kutu')[0],a=ilk('anahtar')[0];if(!s.k)c(a.x,a.z,1.8,'anahtar','Anahtarı al',()=>{s.k=1;if(!s.b)s.b=1;if(!s.a)s.a=2,s.x=k.x,s.z=k.z;if(this.e)this.e.bolge=null;this.tazele();S.pick();K.ilerledi(9);K.kilitAc('Çıkış anahtarı sende, kaç',1)},0,-.3,a);
  if(s.k)return;if(s.a!==1&&s.s<=0)c(k.x,k.z,1.8,'kutu',s.a?'Kutuyu yeniden al':'Müzik kutusunu al',()=>{const i=!s.a;s.a=1;this.eline();this.tazele();S.pick();if(i){K.ilerledi(3);say('Kutuyu seven biri var. Uzak bir yere bırak',3.6)}else K.U.hud()},0,-.2,k);
  if(s.a===1){const [x,z]=on(.5);c(x,z,2,'kutu','Kutuyu kur ve bırak',()=>{const d=this.e?hyp(P.x-this.e.bolge?.[0],P.z-this.e.bolge?.[1]):99;this.yere();s.s=70;this.v=0;S.tik(.7);this.tl=0;if(this.e)this.e.var=0;K.U.hud();if(d<9)say('Odasına çok yakın oldu, dikkat et',3)},1.1,2.4,this)}},
 tik(dt){const s=g(),k=ilk('kutu')[0],e=this.e;elTik();if(k.m?.kiz){k.m.kiz.rotation.y+=dt*(s.a===0||s.s>0?2:0);k.m.kol.rotation.x+=dt*(s.a===0||s.s>0?3:0)}
  const cal=s.a===0||s.a===2&&s.s>0;if(cal&&(this.tl=(this.tl||0)-dt)<0){this.tl=.43;const d=uz(k);S.lull(Math.max(.02,.2*(1-d/34)**2),pn(k));if(d<24)ok(k,.8)}
  if(s.s>0){s.s-=dt;if(e&&e.st!=='kov'&&e.st!=='sers'){e.st='buyu';e.tg=[k.x,k.z]}if(e?.var&&!this.v){this.v=1;s.s=zor(52,40,30);if(!s.b){s.b=1;K.ilerledi(9)}K.U.hud();say('Başhemşire kutunun başında. Odasına git',3.4)}if(this.v&&!s.k)K.sayac={t:s.s};if(s.s<=0){s.s=0;if(e?.st==='buyu'){e.st='ara';e.tn=3;e.wait=1.2;e.kn=[k.x,k.z];e.path=null}say('Kutu durdu, Başhemşire kendine geldi',3);K.U.hud()}}}},
// Mutfak: kör adamı soğuk odaya çek, üstüne sürgüle
2:{sart:'crawl',ip:'Kör adam yalnız sese gelir. Zamanlayıcı soğuk odada çalsın, sen dışarıda bekle',acik:()=>K.G.d.bolt?'Kapı kırılmadan çıkışa git':'Çıkışa git',kilitTut:()=>g().a===3,kapiTut(){return g().a!==3&&this.icerde()},bas:()=>({a:0,c:0}),need:()=>3,got:()=>Math.min(3,g().a===4?1:g().a),adet:()=>2,kapi:{t:'Paslı kapıyı aç',h:2.4,ses:11},kilitli:'Paslı kapı, gıcırtısını duyar',
 // Tek kapılı bir oda ayrılır
 harita(M,r){const l=M.rooms.filter(o=>o.dr.length===1&&!(o.b===0&&o.x0<6)&&o.x1-o.x0>=2&&!(o.b===M.cor.length&&o.x1>M.W-6)),o=l[r()*l.length|0];M.sog=o;if(!o)return;for(let j=o.y0;j<=o.y1;j++)for(const x of [o.x0-1,o.x1+1])if('VD'.includes(M.g[j][x])){M.g[j][x]='#';M.vents=M.vents.filter(v=>v[0]!==x||v[1]!==j)}},
 once(h){const o=this.r=K.M.sog;if(!o)return;for(const r of K.M.rooms)if(/^Soğuk/.test(r.ad))r.ad='Kuru depo';o.ad='Soğuk oda';o.tk=['buzluk','raf','buzluk','kutu'];const [dx,dy]=o.dr[0],y=h.kar(h.duvarlar(o)).filter(([i,j])=>!h.kapiYani(i,j)).sort((a,b)=>hyp(b[0]-dx,b[1]-dy)-hyp(a[0]-dx,a[1]-dy))[0],q=h.uzak.find(r=>/^Ocak/.test(r.ad)&&r!==o)||h.uzak.find(r=>r!==o),z=h.yer(q);this.m=y?Object.assign(h.koy('tezgah',...y),{r:o}):null;this.n=z?Object.assign(h.koy('tezgah',...z),{r:q}):null},
 kur(h){if(this.n)h.it('gorev',h.ust(this.n),{g:'saat'});if(this.m)h.it('gorev',h.ust(this.m),{g:'tezgah'})},
 ciz:i=>{const m=E.saat();if(i.g==='tezgah')m.visible=false;return m},
 basla(){this.e=dus('crawl');this.d=K.doors.find(d=>d.od.includes(this.r));this.d.og=1;this.geri()},
 // Kayıttan ya da yakalanınca dönen oyuncu için: kilitli kaldıysa yine içeridedir
 geri(){const e=this.e;if(!e||g().a!==3)return;const p=K.bosYer(this.r);e.x=p[0];e.z=p[1];K.sur(this.d,1);this.d.bh=zor(95,72,50);this.disari()},
 amac(){const a=g().a,c=g().c;return a===0?'Domates zamanlayıcıyı bul':a===1||a===4?'Zamanlayıcıyı soğuk odaya kur':a===3?'Kapı kırılmadan çıkışa git':this.icerde()?'Şimdi soğuk odanın kapısını sürgüle':c>0?'Soğuk odadan çık, yakında bekle':'Kıpırdama, soğuk odaya girsin'},
 icerde(){const e=this.e;return e&&icinde(this.r,e.x,e.z)},
 // Oyuncu odada değil ve kapının iç eşiğinde de değil
 dis(){const d=this.d,[a,b]=orta(this.r);return!icinde(this.r,P.x,P.z)&&!(ce(P.x)===ce(d.x)&&ce(P.z)===ce(d.z)&&(d.ns?(P.z-d.z)*(b-d.z):(P.x-d.x)*(a-d.x))>0)},
 hedef(){const a=g().a;return a===0?ilk('saat'):a===3?[]:ilk('tezgah')},
 tazele(){const a=g().a,s=ilk('saat')[0],t=ilk('tezgah')[0];gizle(s,a);t.her=!!a;t.gizli=a<2;if(t.m)t.m.visible=!t.gizli},
 dustu(){if(g().a===2){g().a=4;this.tazele()}},
 bul(c){const s=g(),a=ilk('saat')[0],t=ilk('tezgah')[0],d=this.d,e=this.e;if(s.a===0)c(a.x,a.z,1.8,'saat','Zamanlayıcıyı al',()=>{s.a=1;this.tazele();S.pick();K.ilerledi(3);say('Kör adam sese gelir. Bunu soğuk odada çaldır',4)},0,-.2,a);
  if(s.a===1||s.a===4)c(t.x,t.z,1.9,'saat','Zamanlayıcıyı kur',()=>{s.a=2;s.c=zor(18,14,11);this.tazele();for(let k=0;k<6;k++)setTimeout(()=>S.tik(1.2),k*70);K.ilerledi(9);say('Çalmadan odadan çık',2.6)},.8,-.2,t);
  if(s.a!==3&&!d.bolt&&this.dis()&&(this.icerde()||s.a===2&&K.ch))c(d.x,d.z,2.1,'surgu',this.icerde()?'Üstüne sürgüle':'Kapıyı sürgüle',()=>{K.sur(d,1);S.slam(.5,0)},0,-.8)},
 tik(dt){const s=g(),t=ilk('tezgah')[0],e=this.e,d=this.d;if(s.a===2){s.c-=dt;if(s.c>0){K.sayac={t:s.c};if((this.tl=(this.tl||0)-dt)<0){this.tl=.5;S.tik(1.3)}}else{const ic=this.icerde();if(ic!==this.oi){this.oi=ic;K.U.hud();if(ic)say('İçeri girdi, kapıyı sürgüle',2.6)}
    if(s.c>-38){if((this.tl=(this.tl||0)-dt)<0){this.tl=1.15;S.zil(Math.max(.1,sg(t,34)),pn(t));ok(t,.9);if(t.m)t.m.rotation.y+=.4;if(e&&e.st!=='kov'&&e.st!=='sers'&&!(uz(e,t.x,t.z)<1.7)){e.st='ses';e.din=0;e.wait=0;const p=e.tg;e.tg=[t.x,t.z];if(!p||p[0]!==t.x||!e.path)e.path=null}}if(e&&uz(e,t.x,t.z)<1.7&&!this.var){this.var=1;e.st='ara';e.wait=zor(18,14,10);e.tn=1;e.kn=[t.x,t.z];e.path=null;s.c=Math.min(s.c,e.wait-37)}if(this.var&&ic&&e.st==='ara'&&e.wait>0)K.sayac={t:e.wait}}else{s.a=4;this.var=0;this.tazele();K.U.hud();say('Zamanlayıcı sustu, yeniden kur',3)}}
  }else this.var=0;
  // Nasıl girdiği önemli değil: o içeride, sen dışarıdaysan sürgü yeter
  if(s.a!==3&&d.bolt&&this.icerde()&&this.dis()){s.a=3;d.bh=zor(95,72,50);this.tazele();this.disari();K.ilerledi(9);K.kilitAc('Kör adam içeride kaldı. Çıkışa koş',1)}
  if(s.a===3&&d.bolt){K.sayac={t:d.bh};if(e&&this.icerde()&&!e.kp&&(!['kov','sers','ses'].includes(e.st)||e.st==='ses'&&e.path&&!e.path.length))this.disari()}},
 disari(){const e=this.e,d=this.d;if(!e)return;e.st='ses';e.din=0;e.tg=[d.x+(d.ns?0:(d.x>orta(this.r)[0]?1.4:-1.4)),d.z+(d.ns?(d.z>orta(this.r)[1]?1.4:-1.4):0)];e.path=null}},
// Çamaşırhane: Bekçi'nin belinden anahtarı çal
8:{sart:'bekci',ip:'Bekçiye eğilerek arkadan yaklaş. Mankenin yanında kıpırdamazsan seni ayırt edemez',bas:()=>({k:0,t:0}),need:()=>1,got:()=>g().k,adet:()=>0,kapi:{t:'Doğru anahtarı bul',h:3.4,ses:8},
 basla(){const e=this.e=dus('bekci');if(e){e.walk=.8;e.dur=3.6}},
 amac:()=>g().k?'Çıkışa git':'Bekçiye arkadan yaklaş, anahtarı çal',hedef:()=>[],tazele(){if(this.h)this.h.visible=!g().k},
 sil(){if(this.h){this.h.removeFromParent();sil(this.h);this.h=null}},
 bul(c){const s=g(),e=this.e;if(s.k||!e||e.st==='kov')return;const a=Math.abs(wrap(Math.atan2(P.x-e.x,P.z-e.z)-e.h));if((e.sr>0||a>2.05)&&A.gorus(P.x,P.z,e.x,e.z,true))c(e.x,e.z,1.5,'anahtar','Anahtarı çal',()=>{s.k=1;s.t=zor(28,20,12);this.tazele();S.pick();S.tik(1.5);K.ilerledi(9);K.st.cal=1;K.basar?.('cepci');K.kilitAc('Anahtar sende. Fark etmeden uzaklaş',1)},.7,-.9,e,1,()=>S.halka(.12,0))},
 tik(dt){const s=g(),e=this.e;if(!e)return;if(!this.h&&!s.k&&e.k?.hazir){this.h=E.halka();this.h.position.set(-.185,-.05,-.15);this.h.rotation.y=PI+.45;this.h.scale.setScalar(1.35);e.k.b[e.k.i.pelvis].add(this.h)}if(this.h){this.h.rotation.z=sin(K.time*6)*.12*Math.min(1,e.v)}
  if(!s.k&&(this.tl=(this.tl||0)-dt)<0){this.tl=1.7+R();const d=uz(e);if(d<26){S.halka(.6*sg(e,26),pn(e));if(d>5)ok(e,1)}}
  if(s.t>0){s.t-=dt;K.sayac={t:s.t};if(s.t<=0){s.t=0;e.dud=1.6;S.duduk(pn(e));say('Bekçi anahtarın yokluğunu fark etti',3);e.dur=0;e.walk=1.25;for(const o of K.en)if(o.st!=='kov'&&o.t!=='sekiz'){o.st='ses';o.din=.3;o.tg=[P.x,P.z];o.path=null}}}}},
// Hamam: aynalardaki şifre yalnız kamerada görünür
3:{ip:'Buğulu aynalardaki sayılar yalnız kamerada görünür. Altındaki noktalar sırasını söyler',bas:()=>({f:Array(K.az?3:4).fill(0),d:0}),need:()=>g().f.length+1,got:()=>top(g().f)+g().d,adet:()=>g().f.length+1,
 kur(h){this.k=g().f.map(()=>1+(h.R()*9|0));this.k.forEach((s,n)=>{for(let q=0;q<h.uzak.length;q++){const r=h.uzak[(n+q*g().f.length)%h.uzak.length],w=h.bosDuvar(r);if(!w)continue;h.it('gorev',{...w,y:1.52,r},{g:'ayna',n,s,duvar:1});break}});h.it('gorev',{...h.cikis(),y:1.36},{g:'tus',duvar:1})},
 ciz:i=>i.g==='tus'?E.tuslar():E.ayna(i.s,i.n+1),
 bilinen(){return g().f.map((f,n)=>f?this.k[n]:'_').join('\u00a0')},
 amac(){return top(g().f)<g().f.length?`Aynalara kamerayla bak, şifre: ${this.bilinen()}`:`Çıkışın yanındaki tuşlara gir: ${this.bilinen()}`},
 hedef(){return top(g().f)<g().f.length?ilk('ayna').filter(i=>!g().f[i.n]):ilk('tus')},
 tazele(){for(const i of ilk('ayna'))i.done=g().f[i.n];for(const i of ilk('tus')){i.her=top(g().f)===g().f.length;i.done=g().d;if(g().d&&i.m)i.m.isik.material.color.set(0x59ff8a)}},
 film(gor,al){for(const i of ilk('ayna'))if(!g().f[i.n]&&gor(i.x,i.z,4.4))al('g'+i.n,1.2,()=>{g().f[i.n]=1;this.tazele();if(top(g().f)===3){S.fisilti(.3,0);K.shake=.35}say(`Aynadaki ${i.n+1}. rakam ${i.s}`,3);K.ilerledi(3.2)})},
 bul(c){for(const i of ilk('ayna'))if(!P.cam&&!g().f[i.n])c(i.x,i.z,2.6,'kamera','Aynaya kamerayla bak',()=>K.E1.li(),0,.5,i);if(!g().d)for(const i of ilk('tus'))c(i.x,i.z,1.7,'tus','Şifreyi gir',()=>K.U.sifre(this.k,this.bilinen(),()=>{g().d=1;this.tazele();S.ac();K.ilerledi(9);K.kilitAc('Şifre doğru, kaç')},()=>alarm(i.x,i.z,'Yanlış şifre, alarm çaldı')),0,-.9,i)},
 tik(){for(const i of ilk('ayna'))if(i.m)i.m.yz.visible=P.cam}},
// Ameliyathane: tekerlekli sandalyedeki Ece'yi Cerrah'tan kaçır
4:{sart:'cerrah',ip:'Ece\'yi bırakman gerekirse yanan bir lambanın altına bırak',bas:()=>({a:0,x:0,z:0,h:0,n:0}),need:()=>2,got:()=>(g().a?1:0)+(K.open?1:0),adet:()=>1,kilitli:'Ece olmadan gitme',
 kur(h){const u=h.uzak.slice().sort((a,b)=>hyp(orta(b)[0]-K.exit.x,orta(b)[1]-K.exit.z)-hyp(orta(a)[0]-K.exit.x,orta(a)[1]-K.exit.z)),l=u.slice(1,Math.max(3,u.length>>1));for(const r of h.kar(l.concat())){const p=h.orta(r,.2);if(p){h.it('gorev',{...p,y:0,r},{g:'ece'});break}}},
 ciz(){const q=new THREE.Group(),s=E.sandalye(),k=E.kayis(),e=ece();e.g.position.set(0,0,-.12);e.g.rotation.y=0;q.add(s,k,e.g);q.kayis=k;return q},
 basla(){this.e=dus('cerrah');const i=ilk('ece')[0];this.y0=[i.x,i.z,i.m.rotation.y]},
 amac(){const s=g();return!s.a?'Ece\'yi bul ve çöz':K.open?'Çıkışa git':K.el?'Ece\'yi çıkışa götür':'Ece\'yi yalnız bırakma'},
 hedef:()=>ilk('ece'),
 tazele(){const s=g(),i=ilk('ece')[0];if(s.a)koyYer(i,s.x,s.z,s.h);i.her=!!s.a;if(i.m)i.m.kayis.visible=!s.a},
 it(){const i=ilk('ece')[0];K.el={g:'ece',it:1,yav:.88,o:i,l:.95};P.run=P.cr=false;P.h=Math.atan2(-(i.x-P.x),-(i.z-P.z));K.U.tus();K.U.hud()},
 birak(){K.el=null;K.U.tus();K.U.hud();const s=g();if(!A.isikli(s.x,s.z)&&!this.uy){this.uy=1;say('Onu karanlıkta bırakma, Cerrah geri götürür',3.4)}},dusur(){this.birak()},dustu(){K.el=null},
 bul(c){const s=g(),i=ilk('ece')[0];if(!s.a)c(i.x,i.z,1.9,'ece','Ece\'yi çöz',()=>{s.a=1;s.x=i.x;s.z=i.z;s.h=i.m.rotation.y;this.tazele();S.creak(.3,0);K.ilerledi(9);say(s.n?'Ece: "Bu sefer bırakma beni."':'Ece: "Işık olan yerlere gelemiyor. Beni çıkar buradan."',5)},s.n?1.2:2.6,-.3,i);else if(!K.el)c(i.x,i.z,1.8,'ece','Sandalyeyi it',()=>this.it(),0,-.3,i);else{const [x,z]=on(.5);c(x,z,2,'birak','Sandalyeyi bırak',()=>this.birak(),0,2.6,this)}},
 // Yalnız ve karanlıkta kalan Ece'ye Cerrah gelir
 gez(e){const s=g();return e.t==='cerrah'&&s.a&&!K.el&&!K.open&&!A.isikli(s.x,s.z)&&R()<.7?[s.x,s.z]:null},
 tik(dt){const s=g(),i=ilk('ece')[0],e=this.e,m=i.m;if(!m)return;const d=uz(i),ec=e?hyp(e.x-i.x,e.z-i.z):99;if(K.el){let l=.95;const sx=-sin(P.h),sz=-cos(P.h);while(l>.46&&A.dolu(P.x+sx*l,P.z+sz*l,.27))l-=.05;K.el.l+=(l-K.el.l)*Math.min(1,dt*12);s.x=P.x+sx*K.el.l;s.z=P.z+sz*K.el.l;s.h=P.h+PI;koyYer(i,s.x,s.z,s.h);if(P.mv>.2&&(this.ts=(this.ts||0)-dt)<0){this.ts=.75;S.teker(.35,0);A.gurultu(P.x,P.z,4.5)}if(!K.open&&hyp(s.x-K.exit.x,s.z-K.exit.z)<3.6){K.kilitAc('Kapı açık, Ece\'yle kaç',1);if(!s.n)K.basar('ece')}}
  // Durduğu yerde sandalyenin içinden geçilmez
  else if(d<.68&&d>.01&&!P.hide){const x=i.x+(P.x-i.x)/d*.68,z=i.z+(P.z-i.z)/d*.68;if(!A.dolu(x,z,.27,P.cr)){P.x=x;P.z=z}}
  if(d<16){const k=ece(),y=e&&ec<14&&K.sl<=0?clamp(wrap(Math.atan2(e.x-i.x,e.z-i.z)-m.rotation.y),-1,1):!K.el&&d<5?clamp(wrap(Math.atan2(P.x-i.x,P.z-i.z)-m.rotation.y),-1,1):0;k.poz(dt,{v:0,d:'otur',by:y,cig:e?.st==='kov'&&ec<7?.7:0,bag:s.a?0:1})}
  if(K.el&&e&&K.sl<=0&&(this.tf=(this.tf||4)-dt)<0){const l=hyp(e.x-P.x,e.z-P.z);if(l<17&&e.st!=='kov'){this.tf=7+R()*4;const a=wrap(Math.atan2(-(e.x-P.x),-(e.z-P.z))-P.h),y=Math.abs(a)<.8?'Önümüzde':Math.abs(a)>2.35?'Arkamızda':a>0?'Solumuzda':'Sağımızda';S.fisilti(.24,0);say(`Ece: "${y}, ${l<6?'çok yakın':l<11?'yakın':'uzakta'}."`,2.4)}else this.tf=2}
  if(s.a&&!K.el&&!K.open&&e&&ec<1.5&&e.st!=='kov'&&e.st!=='sers'&&!A.isikli(i.x,i.z)&&(d>7||!A.gorus(P.x,P.z,i.x,i.z))){s.a=0;s.n++;koyYer(i,...this.y0);e.x=i.x+.9;e.z=i.z;const n=A.yakin(e.x,e.z);if(n>=0){e.x=(n%K.ng.w+.5)*CELL/4;e.z=((n/K.ng.w|0)+.5)*CELL/4}e.path=null;e.wait=2;this.tazele();S.creak(.3,pn(i));say('Cerrah Ece\'yi odasına geri götürdü',4);K.U.hud()}}},
// Morg: görünmeyeni kayda al, sonra vuran çekmeceyi aç
9:{sart:'sekiz',ip:'Kamerayı aç ve çevrene bak. Sinyal güçlendikçe ona yaklaşıyorsun',bas:()=>({f:0,c:0}),n:()=>K.az?2:3,need(){return this.n()+1},got:()=>g().f+g().c,adet:()=>1,
 once(h){const r=h.uzak.find(r=>/^Soğuk/.test(r.ad))||h.uzak[0];for(const q of [r,...h.uzak]){const y=h.yer(q);if(y){this.p=Object.assign(h.koy('morg',...y),{r:q});K.hides.pop();return}}this.p=null},
 kur(h){const p=this.p;if(p)h.it('gorev',{x:p.x,z:p.z,fx:p.fx,fz:p.fz,h:p.h,y:0,r:p.r},{g:'cekmece'})},
 ciz(){const q=new THREE.Group(),t=E.cekmece();q.add(t);q.t=t;return q},
 amac(){const k=this.n()-g().f;return k>0?`Kamerayla ara, onu ${k} kez kayda al`:'Vuran çekmeceyi bul ve aç'},
 hedef(){return g().f>=this.n()?ilk('cekmece'):[]},hiz:()=>1+g().f*.16,
 tazele(){for(const i of ilk('cekmece')){i.her=g().f>=this.n();i.done=g().c}this.ac=g().c?1:0},
 // Kayda giren uyuyan kaybolur, bir sonrakinde daha hızlıdır
 kayit(){const s=g();if(s.f>=this.n())return 0;s.f++;this.tazele();const k=this.n()-s.f;K.ilerledi(3);say(k?`Kayda girdi. ${k} kez daha`:'Üçü de kayıtta. Bir çekmeceden ses geliyor',3.2);if(!k&&this.n()<3)say('İkisi de kayıtta. Bir çekmeceden ses geliyor',3.2);return k?6+R()*4:22},
 bul(c){if(g().f>=this.n()&&!g().c)for(const i of ilk('cekmece'))c(i.x+(i.fx-i.x)*.4,i.z+(i.fz-i.z)*.4,1.9,'cekmece','8 numarayı aç',()=>{g().c=1;this.tazele();S.slam(.8,0);S.creak(.5,0);K.ilerledi(9);say(O.story?'Çekmece boş. Yalnız senin basın kartın var, altı yıl öncesinden':'Çekmecede çıkış kartı var',4.6);K.kilitAc('',0)},2.2,-.6,i)},
 tik(dt){const e=dus('sekiz'),s=g();if(P.cam&&e&&s.f<this.n()&&!(e.bek>0)){const d=uz(e),b=(-sin(P.h)*(e.x-P.x)-cos(P.h)*(e.z-P.z))/(d||1);K.sinyal=clamp((1.12-d/30)*(.5+.5*Math.max(0,b)),.04,1)}else if(P.cam&&s.f<this.n())K.sinyal=0;
  if(s.f>=this.n()&&!s.c&&(this.tl=(this.tl||0)-dt)<0){const i=ilk('cekmece')[0];this.tl=2.3;this.vr=.8;for(let k=0;k<3;k++)setTimeout(()=>{S.tahta(Math.max(.12,sg(i,26)),pn(i));S.slam(.3*sg(i),pn(i))},k*260);if(uz(i)<26)ok(i,1.2)}
  const t=ilk('cekmece')[0]?.m?.t;if(t){this.vr=Math.max(0,(this.vr||0)-dt);this.ay=(this.ay||0)+(this.ac-(this.ay||0))*Math.min(1,dt*2.4);t.position.z=this.ay*.86+(this.vr>0?Math.abs(sin(K.time*24))*.018:0)}}},
// Arşiv: üç ipucuyla kendi dosyanı bul
5:{ip:'Üç ipucu kartı dosyanın rengini, yılını ve damgasını söyler',bas:()=>({i:[0,0,0],y:[],d:0}),need:()=>4,got:()=>top(g().i)+g().d,adet:()=>11,
 kur(h){const Y=h.kar([1979,1983,1987,1991,1994,1998]),o=[h.R()*4|0,Y[0],h.R()*4|0],l=[o],f=(k)=>{const q=o.slice();for(const a of k)q[a]=a===1?Y[1+(h.R()*3|0)]:(q[a]+1+(h.R()*3|0))%4;return q};for(const k of [[0],[1],[2],[0,1],[1,2],[0,2],[0,1,2],[0],[2],[1]]){for(let e=0;e<9&&l.length<8;e++){const q=f(k);if(!l.some(d=>d.join()===q.join())){l.push(q);break}}}this.o=o;const ds=h.kar(l),rs=h.uzak.slice(0,Math.min(5,h.uzak.length));let n=0;for(let q=0;q<40&&n<8;q++){const r=q<20?rs[q%rs.length]:h.uzak[q%h.uzak.length],s=h.kul(r);if(!s||s.yer)continue;h.it('gorev',{...h.ust(s),r},{g:'dosya',n,o:ds[n],hy:s.h});n++}
  const ip=h.uzak.slice(rs.length).concat(rs);for(let k=0,q=0;k<3&&q<30;q++){const s=h.kul(ip[q%ip.length]);if(!s)continue;h.it('gorev',h.ust(s),{g:'ipucu',n:k});k++}},
 ciz:i=>i.g==='dosya'?E.dosya(i.o):E.ipucu(),
 ad:o=>`${E.RENK[o[0]][0]}, ${o[1]}, ${E.DAMGA[o[2]]} damgalı`,
 amac(){const [a,b,c]=g().i,o=this.o;return `Kendi dosyanı bul: ${a?E.RENK[o[0]][0]:'?'}, ${b?o[1]:'?'}, ${c?E.DAMGA[o[2]]+' damgalı':'?'}`},
 hedef(){const k=ilk('ipucu').filter(i=>!g().i[i.n]);return k.length?k:ilk('dosya').filter(i=>i.o===this.o||i.o.join()===this.o.join())},
 tazele(){for(const i of ilk('ipucu'))gizle(i,g().i[i.n]);for(const i of ilk('dosya')){gizle(i,g().y.includes(i.n)||g().d&&i.o.join()===this.o.join());i.renk=E.RENK[i.o[0]][1]}},
 bul(c){for(const i of ilk('ipucu'))if(!i.done)c(i.x,i.z,1.8,'ipucu','İpucu kartını al',()=>{g().i[i.n]=1;this.tazele();S.kagit();const o=this.o;K.ilerledi(4);say([`Kart: Dosyanın kapağı ${E.RENK[o[0]][0]}.`,`Kart: Dosyanın yılı ${o[1]}.`,`Kart: Üstünde ${E.DAMGA[o[2]]} damgası var.`][i.n],4)},0,-.1,i);
  if(!g().d)for(const i of ilk('dosya'))if(!i.done)c(i.x,i.z,1.75,'dosya','Dosyayı aç: '+this.ad(i.o),()=>{if(i.o.join()===this.o.join()){g().d=1;this.tazele();S.kagit();if(!g().y.length)K.basar('dosya');K.ilerledi(9);say(O.story?'Dosyada senin fotoğrafın var. Arkasına çıkış kartı iliştirilmiş':'Doğru dosya, çıkış kartı içinde',4.6);K.kilitAc('',0)}else{g().y.push(i.n);this.tazele();alarm(i.x,i.z,'Yanlış dosya, alarm çaldı');K.kaydet(true)}},.9,0,i)}},
// Avlu: kürek bul, isimsiz mezarı kaz
10:{ip:'Kazmak uzun sürer ve ses çıkarır, önce çevrene bak',bas:()=>({k:0,m:[],h:0}),need:()=>2,got:()=>g().k+g().h,adet:()=>7,kapi:{t:'Kolu tak ve çevir',h:2.2,ses:9},
 once(h){const l=h.uzak.slice().sort((a,b)=>/^Mezar/.test(b.ad)-/^Mezar/.test(a.ad)).slice(0,3);this.p=[];l.forEach((r,n)=>{r.ad=['Mezarlık','Eski mezarlık','Kimsesizler'][n];r.tk=['agac','cali','mezar','agac'];const y=h.kar(h.duvarlar(r)).filter(([i,j])=>!h.kapiYani(i,j));let k=0;for(const [i,j,s] of y){if(k>=2||this.p.length>=6)break;const [a,b]=[[0,-1],[0,1],[-1,0],[1,0]][s];if(h.yuva.has(kod(i,j))||h.kapiYani(i-a,j-b))continue;this.p.push(Object.assign(h.koy('tas',i,j,s),{r}));k++}})},
 kur(h){this.o=h.R()*this.p.length|0;this.p.forEach((p,n)=>{const s=sin(p.h),c=cos(p.h);h.it('gorev',{x:p.bx+s*1.15,z:p.bz+c*1.15,fx:p.bx+s*1.7,fz:p.bz+c*1.7,y:0,h:p.h,r:p.r},{g:'mezar',n,ad:n===this.o?'':E.MEZAR[n],p})});const l=h.uzak.filter(r=>!this.p.some(p=>p.r===r));for(let q=0;q<l.length*2;q++){const w=h.bosDuvar(l[q%l.length]);if(w){h.it('gorev',{...w,y:0,r:l[q%l.length]},{g:'kurek'});break}}},
 ciz(i){if(i.g==='kurek'){const q=new THREE.Group(),m=E.kurek();m.rotation.x=-.2;m.position.z=.27;q.add(m);return q}const q=new THREE.Group(),t=E.tas(i.ad,i.ad?`${1921+i.n*4}-${1974+i.n}`:''),a=E.toprak(0),b=E.toprak(1);t.position.z=-1.15+.2;b.visible=false;q.add(t,a,b);q.a=a;q.b=b;return q},
 amac:()=>g().h?'Çıkışa git':g().k?'İsmi silinmiş mezarı bul ve kaz':'Kürek bul',
 hedef(){return g().k?ilk('mezar').filter(i=>!i.done):ilk('kurek')},
 tazele(){for(const i of ilk('kurek'))gizle(i,g().k);for(const i of ilk('mezar')){i.done=g().m.includes(i.n);if(i.m){i.m.a.visible=!i.done;i.m.b.visible=i.done}}},
 bul(c){const s=g();if(!s.k)for(const i of ilk('kurek'))c(i.x,i.z,1.8,'kurek','Küreği al',()=>{s.k=1;this.tazele();S.pick();K.ilerledi(3)},0,-.2,i);
  if(!s.h)for(const i of ilk('mezar'))if(!i.done)c(i.x,i.z,1.7,'kurek',(i.ad?`Taşta ${i.ad} yazıyor`:'Taştaki isim silinmiş')+(s.k?i.ad?', yine de kaz':', burayı kaz':', kürek lazım'),s.k?()=>{s.m.push(i.n);this.tazele();if(i.ad){say('Burada biri yatıyor. İsimsiz olanı ara',3.4);K.kaydet(true);return}s.h=1;S.pick();K.ilerledi(9);K.kilitAc('Toprağın altından kapının kolu çıktı, kaç',0)}:null,zor(4.5,6,7),0,i,0,()=>{S.kaz();A.gurultu(i.x,i.z,8)})}},
// Kazan dairesi: yakıt taşı, ateşle, patlamadan kaç
6:{ip:'Bidonu yere bırakıp kaçabilir, sonra geri alabilirsin',acik:()=>'Kazan patlayacak, çıkışa koş',bas:()=>({b:Array(K.az||O.dif==='kabus'?2:3).fill(0),k:[],y:0,s:0}),need:()=>g().b.length+1,got:()=>top(g().b)+g().y,adet:()=>g().b.length+1,
 once(h){const u=h.uzak.slice().sort((a,b)=>hyp(orta(b)[0]-K.exit.x,orta(b)[1]-K.exit.z)-hyp(orta(a)[0]-K.exit.x,orta(a)[1]-K.exit.z));this.p=null;for(const r of u.slice(1).concat(u[0])){const y=h.kar(h.duvarlar(r)).find(([i,j,s])=>!h.yuva.has(kod(i,j))&&!h.kapiYani(i,j)&&!h.kapiYani(i-[0,0,-1,1][s],j-[-1,1,0,0][s]));if(y){for(const q of u)if(/^Kazan/.test(q.ad))q.ad='Yakıt deposu';r.ad='Ana kazan';this.p=Object.assign(h.koy('kazan',...y),{r});return}}},
 kur(h){const p=this.p;if(!p)return;const s=sin(p.h),c=cos(p.h);h.it('gorev',{x:p.bx+s*1.62,z:p.bz+c*1.62,fx:p.fx,fz:p.fz,h:p.h,y:0,r:p.r},{g:'kazan'});const l=h.kar(h.uzak.filter(r=>r!==p.r));let n=0;for(let q=0;q<l.length*3&&n<g().b.length;q++){const o=h.orta(l[q%l.length],0);if(o){h.it('gorev',{...o,y:0,r:l[q%l.length]},{g:'bidon',n});n++}}},
 ciz(i){if(i.g==='bidon')return E.bidon();const q=new THREE.Group(),a=E.ates();a.position.set(0,.76,-.03);a.visible=false;q.add(a);q.a=a;return q},
 amac(){const s=g(),k=s.b.length-top(s.b);return s.y?'Kazan patlayacak, çıkışa koş':K.el?'Bidonu ana kazana götür':k?`Kazana ${k} bidon yakıt taşı`:'Kazanı ateşle'},
 hedef(){const s=g(),k=ilk('kazan');return s.y?[]:K.el||top(s.b)===s.b.length?k:ilk('bidon').filter(i=>!i.done)},
 tazele(){const s=g();for(const i of ilk('bidon')){const e=K.el?.g==='bidon'&&K.el.n===i.n;gizle(i,s.b[i.n]||e);if(s.k[i.n]&&!e)koyYer(i,...s.k[i.n])}for(const i of ilk('kazan')){i.her=!!K.el||top(s.b)===s.b.length;if(i.m)i.m.a.visible=!!s.y}},
 yere(){const n=K.el.n,[x,z]=on(.55),b=A.dolu(x,z,.17)||!A.gorus(P.x,P.z,x,z,true);g().k[n]=b?[P.x,P.z]:[x,z];elBirak();this.tazele();S.tahta(.4,0);A.gurultu(P.x,P.z,6);K.U.tus();K.U.hud()},dusur(){this.yere();say('Bidonu bıraktın',1.6)},
 dustu(){const s=g();if(K.el)this.yere();if(s.y){s.y=0;s.s=0;K.kilitKapa();this.tazele()}},
 bul(c){const s=g(),p=ilk('kazan')[0],hz=top(s.b)===s.b.length;if(s.y)return;if(K.el){const n=K.el.n;c(p.x,p.z,2,'bidon','Yakıtı kazana dök',()=>{s.b[n]=1;elBirak();this.tazele();S.buhar(.3);K.U.tus();K.ilerledi(1.5)},1.8,-.8,p);const [x,z]=on(.5);c(x,z,2,'birak','Bidonu bırak',()=>this.yere(),0,2.6,this)}
  else{for(const i of ilk('bidon'))if(!i.done)c(i.x,i.z,1.75,'bidon','Bidonu al',()=>{eleAl(E.bidon(),{g:'bidon',n:i.n,yav:.8},.42,[.05,-.24,-.3,-.005],.5);this.tazele();S.pick();K.U.hud()},0,-.2,i);if(hz)c(p.x,p.z,2,'ates','Kazanı ateşle',()=>{K.nokta();s.y=1;const y=A.rota(P.x,P.z,K.exit.fx,K.exit.fz)||[];let l=0,a=[P.x,P.z];for(const b of y){l+=hyp(b[0]-a[0],b[1]-a[1]);a=b}s.s=(l/2.7+22)*zor(1.4,1.1,.9);this.tazele();S.slam(1,0);S.power();K.shake=1;K.U.hud();K.kilitAc('Kazan yandı, çıkışa koş',0);for(const e of K.en)if(e.t!=='sekiz')e.tg=[p.fx,p.fz]},1.4,-.8,p)}},
 tik(dt){const s=g(),i=ilk('kazan')[0];elTik();if(i.m?.a.visible){let k=0;for(const a of i.m.a.a){const u=(K.time*1.4+k*.37)%1;a.position.set(sin(k*2.4)*.13+sin(K.time*7+k)*.02,u*.24-.08,cos(k*1.7)*.05);const q=(.66-u*.42)*(1+.2*sin(K.time*23+k*3));a.scale.set(q,q*1.2,1);a.material.opacity=.75*(1-u);k++}}
  if(!s.y)return;s.s-=dt;K.sayac={t:s.s,k:1};if((this.tl=(this.tl||0)-dt)<0){this.tl=Math.max(.8,Math.min(3.2,s.s/12));S.slam(.35+.5*(1-Math.min(1,s.s/50)),R()-.5);S.ring(0);K.shake=Math.max(K.shake||0,.4);for(const l of K.lamps)l.cut=Math.max(l.cut,.25)}if(s.s<=0)K.patla()}},
// Koğuş 7: yedi uyanığı en uzun süredir uyumayandan başlayarak uyut
11:{ip:'Gördüğün gün sayıları haritana yazılır',bas:()=>({s:[],g:[],h:0}),n:()=>K.az?5:7,need(){return this.n()},got:()=>g().s.length,adet(){return this.n()},
 once(h){this.p=[];const l=h.uzak.slice().sort((a,b)=>/^Yatak/.test(b.ad)-/^Yatak/.test(a.ad));for(let q=0;q<60&&this.p.length<this.n();q++){const r=l[q%l.length],d=h.kar(h.duvarlar(r)).filter(([i,j])=>!h.yuva.has(kod(i,j))&&!h.kapiYani(i,j)),bos=(i,j)=>d.some(e=>e[0]===i&&e[1]===j);let y=null,b=null;for(const [i,j,s] of d){const [a,c]=s<2?[1,0]:[0,1],ic=[-[0,0,-1,1][s],-[-1,1,0,0][s]];for(const t of [1,-1]){const I=i+a*t,J=j+c*t;if(d.some(e=>e[0]===I&&e[1]===J&&e[2]===s)&&!h.yuva.has(kod(I+ic[0],J+ic[1]))&&!h.kapiYani(I+ic[0],J+ic[1])){y=[i,j,s];b=[I,J,s];break}}if(y)break}if(!y&&q>=l.length)y=d[0];if(!y)continue;const p=Object.assign(h.koy('konsol',...y),{r,gor:1});if(b){const e=h.koy('sedye',...b);e.r=r;p.sd=e}this.p.push(p)}},
 kur(h){const M=K.M,k=p=>{const c=Math.min(p.r.b,M.cor.length-1);return c*99+(c%2?M.W-p.i:p.i)},l=this.p.slice().sort((a,b)=>k(a)-k(b));for(let q=0;q<2;q++){const a=h.R()*(l.length-1)|0;[l[a],l[a+1]]=[l[a+1],l[a]]}let v=34+(h.R()*6|0);l.forEach((p,n)=>{h.it('gorev',{x:p.x,z:p.z,fx:p.fx,fz:p.fz,h:p.h,y:0,r:p.r},{g:'monitor',n,p,v,yt:+(p.r.ad.match(/\d+/)||[n+1])[0]});v-=1+(h.R()*3|0)})},
 ciz(i){const q=new THREE.Group(),p=i.p,d=F.konsol.d/2,a=E.gunEkran(i.v,i.yt),b=E.duzEkran(.4,.3);for(const m of [a,b]){m.position.set(-.3,1.3,.36-d+.012);q.add(m)}b.visible=false;if(p.sd){const u=E.uyuyan(),e=p.sd,s=sin(p.h),c=cos(p.h),dx=e.x-p.x,dz=e.z-p.z;u.position.set(dx*c-dz*s,.92,dx*s+dz*c);q.add(u);q.u=u}q.a=a;q.b=b;return q},
 sira(){return ilk('monitor').filter(i=>!g().s.includes(i.n)).sort((a,b)=>b.v-a.v)[0]},
 amac(){const i=this.sira();return i?`Sıradaki: ${i.v} gündür uyanık olanı uyut`:'Çıkışa git'},
 hedef:()=>ilk('monitor').filter(i=>!i.done),
 tazele(){for(const i of ilk('monitor')){i.done=g().s.includes(i.n);i.yz=g().g.includes(i.n)?String(i.v):'';if(i.m){i.m.a.visible=!i.done;i.m.b.visible=i.done}}},
 bul(c){for(const i of ilk('monitor'))if(!i.done)c(i.x,i.z,1.75,'monitor',`${i.v} gündür uyanık, uyut`,()=>{if(this.sira()!==i){g().h=1;S.ciglik('sekiz',0,1);alarm(i.x,i.z,`Sıra onun değildi. Önce ${this.sira().v} gün`);return}g().s.push(i.n);this.tazele();S.uyut();A.gurultu(i.x,i.z,8);K.ilerledi(3);const k=this.n()-g().s.length;if(k)say(`Uyudu. ${k} kişi kaldı`,2.6);else{if(!g().h)K.basar('sira');K.kilitAc(this.n()<7?'Hepsi uyudu, kaç':'Yedisi de uyudu, kaç',0)}},1.8,-.2,i)},
 tik(dt){for(const i of ilk('monitor')){if(i.m?.u&&!i.done)i.m.u.scale.y=1+.09*sin(K.time*1.7+i.n*2);if(!i.yz&&uz(i)<5&&A.gorus(P.x,P.z,i.fx,i.fz)){g().g.push(i.n);i.yz=String(i.v)}}}},
// Çatı katı: vericileri elle ayarlayıp sustur
7:{ip:'İbreyi yeşil bantta tut: basınca sağa, bırakınca sola gider',bas:()=>({v:Array(K.az?2:3).fill(0)}),need:()=>g().v.length,got:()=>g().v.filter(v=>v>=1).length,adet:()=>g().v.length,
 once(h){this.p=[];const l=h.uzak.slice().sort((a,b)=>/^Verici/.test(b.ad)-/^Verici/.test(a.ad));for(let q=0;q<60&&this.p.length<g().v.length;q++){const r=l[(q*2+(q>=l.length?1:0))%l.length],y=h.yer(r);if(y&&!this.p.some(p=>p.r===r)||y&&q>30)this.p.push(Object.assign(h.koy('verici',...y),{r,gor:1}))}},
 kur(h){this.p.forEach((p,n)=>h.it('gorev',{x:p.x,z:p.z,fx:p.fx,fz:p.fz,h:p.h,y:0,r:p.r},{g:'verici',n,p}))},
 ciz(){const q=new THREE.Group(),d=F.verici.d/2,a=E.dalgaEkran(.3,.22),b=E.duzEkran(.3,.22);for(const m of [a,b]){m.position.set(.24,1.5,.62-d+.012);q.add(m)}b.visible=false;q.a=a;q.b=b;return q},
 amac(){const k=g().v.filter(v=>v<1).length;return k?`${k} vericinin frekansını bul, sustur`:'Çıkışa git'},hedef:()=>ilk('verici').filter(i=>!i.done),
 tazele(){for(const i of ilk('verici')){i.done=g().v[i.n]>=1;if(i.m){i.m.a.visible=!i.done;i.m.b.visible=i.done}}},
 bul(c){for(const i of ilk('verici'))if(!i.done)c(i.x,i.z,1.8,'ayarla',K.mini?'Basılı tut: ibre sağa gider':'Frekansı ayarla',()=>{if(!K.mini){K.mini={i,y:.12,v:0,b:.5,t:R()*9};P.h=Math.atan2(-(i.x-P.x),-(i.z-P.z));K.U.hud()}},0,-.4,i)},
 // Basılı tutunca ibre sağa, bırakınca sola gider. Bant yavaşça gezer
 mini(dt,bas){const m=K.mini,n=m.i.n,v=g().v,k=g().v.filter(v=>v>=1).length;m.t+=dt;m.b=clamp(.5+.3*sin(m.t*(.42+k*.1))+.13*sin(m.t*1.13),.14,.86);m.v+=((bas?.62:-.5)-m.v)*Math.min(1,dt*5);m.y=clamp(m.y+m.v*dt,0,1);if(m.y===0||m.y===1)m.v=0;m.g=.115-.012*k+(O.dif==='kolay'?.03:0);const ic=Math.abs(m.y-m.b)<m.g;m.ic=ic;v[n]=clamp(v[n]+(ic?dt/6.5:-dt/16),0,1);if((m.s=(m.s||0)-dt)<0){m.s=ic?.42:.13;if(ic)S.lull(.09,0);else S.cizirti(.1,0)}if((m.k=(m.k||1)-dt)<0){m.k=1;A.gurultu(P.x,P.z,5)}
  if(v[n]>=1){K.mini=null;this.tazele();S.sekizGit(0);S.slam(.4,0);const q=v.filter(v=>v<1).length;K.ilerledi(3);if(q)say(`Verici sustu. ${q} tane kaldı`,2.8);else K.kilitAc('Yayın kesildi. Hepsi uyandı, kaç',0)}}}};
// ---------- Ortak ----------
// Uzun süre ilerleyemeyene haritada işaret
export function isaretle(){const i=(K.G.hedef()||[]).filter(i=>i&&!i.done&&!i.isr&&!i.her).sort((a,b)=>uz(a)-uz(b))[0];if(i)i.isr=1;return i||null}
// Katın kişisi önceden yüklenir
export const hazirla=id=>id===4?ece().soz:0;
export const sayim=()=>{K.need=K.G.need();K.got=K.G.got()};
