// Ortak sabitler, ayarlar ve oyun durumu
export const $=i=>document.getElementById(i),clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),hyp=Math.hypot,sec=(a,r=Math.random)=>a[r()*a.length|0];
export const touch=matchMedia('(pointer:coarse)').matches,CELL=2.6,HT=3.05,cx=i=>(i+.5)*CELL,ce=v=>Math.floor(v/CELL),kod=(i,j)=>j*64+i;
// id: tema (doku ve belge), w: genişlik, c: koridor, t: görev, k: adet, x: sonraki adımlar, e: düşmanlar
export const LV=[
 {id:0,n:'Kabul',g:'Elektriği aç',t:'sigorta',k:3,x:[],w:25,c:2,e:['nurse'],fog:15},
 {id:1,n:'Yatakhane',g:'Suyu kes',t:'vana',k:3,x:['kart'],w:27,c:2,e:['nurse'],fog:14,perde:.35},
 {id:2,n:'Mutfak',g:'Yük asansörünü çalıştır',t:'sigorta',k:4,x:['salter'],w:29,c:2,e:['crawl'],fog:14},
 {id:8,n:'Çamaşırhane',g:'Buharı kes',t:'makine',k:4,x:['kart'],w:29,c:2,e:['bekci'],fog:13,perde:.8,manken:5,buhar:1},
 {id:3,n:'Hamam',g:'Havuzu boşalt',t:'vana',k:4,x:['salter'],w:29,c:3,e:['nurse','crawl'],fog:12,wet:1},
 {id:4,n:'Ameliyathane',g:'Jeneratörü çalıştır',t:'sigorta',k:5,x:['kart'],w:31,c:2,e:['cerrah'],fog:14,isik:1,perde:.3},
 {id:9,n:'Morg',g:'Soğuk odayı aç',t:'etiket',k:4,x:['salter'],w:29,c:2,e:['sekiz'],fog:12},
 {id:5,n:'Arşiv',g:'Kayıt odasını aç',t:'anahtar',k:4,x:['salter'],w:31,c:3,e:['crawl','bekci'],fog:11,manken:3},
 {id:10,n:'Avlu',g:'Bahçe kapısını aç',t:'kol',k:3,x:['salter'],w:31,c:3,e:['dev','bekci'],fog:21,out:1},
 {id:6,n:'Kazan dairesi',g:'Basıncı düşür',t:'vana',k:5,x:['kart'],w:33,c:3,e:['dev','nurse'],fog:12,red:1,buhar:1},
 {id:11,n:'Koğuş 7',g:'Yedi uyuyanı sustur',t:'monitor',k:7,x:['kart'],w:31,c:3,e:['cerrah','sekiz'],fog:12,isik:1,manken:4,perde:.3},
 {id:7,n:'Çatı katı',g:'Vericiyi sustur',t:'sigorta',k:6,x:['salter'],w:33,c:3,e:['nurse','crawl','dev','sekiz'],fog:11}];
// yer: olduğu yerde basılı tutulur. pano: toplanır, sonra panoya takılır
export const TK={
 sigorta:{ad:'sigorta',pano:1,bul:k=>`${k} sigorta bul`,tak:'Sigortaları panoya tak',al:'Sigortayı al'},
 etiket:{ad:'etiket',pano:1,bul:k=>`${k} kimlik etiketi bul`,tak:'Etiketleri kayıt dolabına tak',al:'Etiketi al'},
 kol:{ad:'kol',pano:1,bul:k=>`${k} çevirme kolu bul`,tak:'Kolları kapı düzeneğine tak',al:'Kolu al'},
 vana:{ad:'vana',yer:2.8,bul:k=>`${k} vanayı kapat`,al:'Vanayı çevir'},
 makine:{ad:'makine',yer:2.4,bul:k=>`${k} makineyi durdur`,al:'Makineyi durdur'},
 monitor:{ad:'monitör',yer:2.2,bul:k=>`${k} monitörü kapat`,al:'Monitörü kapat'},
 anahtar:{ad:'anahtar',bul:k=>`${k} anahtar bul`,al:'Anahtarı al'}};
export const EK={salter:{o:'Ana şalteri bul ve indir',use:'Şalteri indir'},kart:{o:'Çıkış anahtarını bul',use:'Çıkış anahtarını al'}};
// v: düşman hızı, s: duyuları, l: katı baştan başlat, h: can, b: pil tüketimi, kp: sürgünün dayanma süresi
export const DIF={kolay:{n:'Kolay',v:.86,s:.75,l:0,h:3,b:.75,kp:8},normal:{n:'Normal',v:1,s:1,l:0,h:2,b:1,kp:6},kabus:{n:'Kâbus',v:1.13,s:1.25,l:1,h:1,b:1.5,kp:4}};
export const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
export const O=Object.assign({sens:1,bri:1,vol:.8,scare:true,story:true,iz:true,bob:true,dif:'normal',cap:{},ipc:{}},store('kogus7-ayar')||{});if(!DIF[O.dif])O.dif='normal';
export const ayarla=()=>store('kogus7-ayar',O);
// Bütün oyunlarda kalıcı ilerleme
export const PR=Object.assign({max:0,nt:[],bas:{},rekor:0},store('kogus7-ilerleme')||{});export const ilerle=()=>store('kogus7-ilerleme',PR);
export const K=window.K={mode:'title',mod:'hikaye',LV,O,PR,P:{x:0,z:0,h:0,p:0,y:1.62,bat:100,sta:1,br:1,cam:false,run:false,cr:false,hide:null,ph:0,mv:0},en:[],items:[],mk:[],gl:[],nt:[],up:{},sg:0,bt:0,dv:0,time:0,deaths:0,sl:0,ln:0,zm:1,tb:new Set(),tall:new Set(),litc:new Set(),sh:new Map(),seen:new Set(),fs:{},god:false};
export const P=K.P,up=k=>K.up[k]||0,maxHp=()=>DIF[O.dif].h;
