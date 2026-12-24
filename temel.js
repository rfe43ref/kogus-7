// Ortak sabitler, ayarlar ve oyun durumu
export const $=i=>document.getElementById(i),clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),hyp=Math.hypot,sec=(a,r=Math.random)=>a[r()*a.length|0];
export const touch=matchMedia('(pointer:coarse)').matches,CELL=2.6,HT=3.05,cx=i=>(i+.5)*CELL,ce=v=>Math.floor(v/CELL),kod=(i,j)=>j*64+i;
// t: yerleşim ve eşya sayısı için sıra no, kat eklenince değişmez. id: tema (doku, belge ve görev), g: görevin adı, w: genişlik, c: koridor, e: düşmanlar
export const LV=[
 {t:0,id:0,n:'Kabul',g:'Kanıtları çek',w:25,c:2,e:['nurse'],fog:15},
 {t:1,id:1,n:'Yatakhane',g:'Ninniyi takip et',w:27,c:2,e:['nurse'],fog:14,perde:.35},
 {t:2,id:2,n:'Mutfak',g:'Kör adamı kilitle',w:29,c:2,e:['crawl'],fog:14},
 {t:3,id:8,n:'Çamaşırhane',g:'Bekçinin anahtarını çal',w:29,c:2,e:['bekci'],fog:13,perde:.8,manken:5,buhar:1},
 {t:4,id:3,n:'Hamam',g:'Aynadaki şifreyi bul',w:29,c:3,e:['nurse','crawl'],fog:12,wet:1},
 {t:12,id:12,n:'Çocuk bölümü',g:'Saklambaçta onu bul',w:29,c:2,e:['kukla'],fog:13,manken:4},
 {t:5,id:4,n:'Ameliyathane',g:'Ece\'yi kurtar',w:31,c:2,e:['cerrah'],fog:14,isik:1,perde:.3},
 {t:6,id:9,n:'Morg',g:'Görünmeyeni kayda al',w:29,c:2,e:['sekiz'],fog:12},
 {t:13,id:14,n:'Santral',g:'Çalan telefonlara yetiş',w:29,c:2,e:['dev','crawl'],fog:13},
 {t:7,id:5,n:'Arşiv',g:'Kendi dosyanı bul',w:31,c:3,e:['crawl','bekci'],fog:11,manken:3},
 {t:14,id:13,n:'Şapel',g:'Mumu söndürmeden taşı',w:29,c:2,e:['rahibe'],fog:14},
 {t:8,id:10,n:'Avlu',g:'İsimsiz mezarı kaz',w:31,c:3,e:['dev','bekci'],fog:21,out:1},
 {t:15,id:16,n:'Sinema salonu',g:'Yasak filmi kaydet',w:31,c:2,e:['rahibe','dev'],fog:13,perde:.3},
 {t:16,id:17,n:'Hücreler',g:'Sekiz kez vuran kapıyı aç',w:31,c:3,e:['bekci','kukla'],fog:12},
 {t:18,id:18,n:'Personel katı',g:'Kılık değiştir, sayımdan geç',w:31,c:3,e:['nurse','bekci','dev'],fog:14},
 {t:9,id:6,n:'Kazan dairesi',g:'Kazanı ateşle ve kaç',w:33,c:3,e:['dev','nurse'],fog:12,red:1,buhar:1},
 {t:17,id:15,n:'Başhekimlik',g:'Seni izleyen portreleri bul',w:31,c:3,e:['kukla','nurse'],fog:13,manken:3},
 {t:10,id:11,n:'Koğuş 7',g:'Yedisini sırayla uyut',w:31,c:3,e:['cerrah','sekiz'],fog:12,isik:1,manken:4,perde:.3},
 {t:11,id:7,n:'Çatı katı',g:'Yayını kes',w:33,c:3,e:['nurse','crawl','dev','sekiz'],fog:11}];
// v: düşman hızı, s: duyuları, l: katı baştan başlat, h: can, b: pil tüketimi, kp: sürgünün dayanma süresi
export const DIF={kolay:{n:'Kolay',v:.86,s:.75,l:0,h:3,b:.75,kp:8},normal:{n:'Normal',v:1,s:1,l:0,h:2,b:1,kp:6},kabus:{n:'Kâbus',v:1.13,s:1.25,l:1,h:1,b:1.5,kp:4}};
export const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
export const O=Object.assign({sens:1,bri:1,vol:.8,scare:true,story:true,iz:true,bob:true,dif:'normal',cap:{},ipc:{}},store('kogus7-ayar')||{});if(!DIF[O.dif])O.dif='normal';
// Eski kayıttaki kat sırası: 12 katlı sürümden 19 katlı sürüme
export const YENI=[0,1,2,3,4,6,7,9,11,15,17,18];
export const ayarla=()=>store('kogus7-ayar',O);
// Bütün oyunlarda kalıcı ilerleme
const pr0=store('kogus7-ilerleme');export const PR=Object.assign({max:0,nt:[],bas:{},rekor:0,v:2},pr0||{});
// 12 katlı sürümün ilerlemesi yeni kat numarasına bir kez çevrilir
if(pr0&&!pr0.v){PR.max=YENI[PR.max]??0;PR.v=2;store('kogus7-ilerleme',PR)}export const ilerle=()=>store('kogus7-ilerleme',PR);
export const K=window.K={mode:'title',mod:'hikaye',LV,O,PR,P:{x:0,z:0,h:0,p:0,y:1.62,bat:100,sta:1,br:1,cam:false,run:false,cr:false,hide:null,ph:0,mv:0},en:[],items:[],mk:[],gl:[],nt:[],up:{},sg:0,bt:0,dv:0,time:0,deaths:0,sl:0,ln:0,zm:1,tb:new Set(),tall:new Set(),litc:new Set(),sh:new Map(),seen:new Set(),fs:{},god:false,gv:{},G:null,el:null,mini:null,sayac:null,yonS:null,sinyal:null};
// Meydan okumada süreler kıyaslanabilsin diye zorluk hep Normal
export const zorluk=()=>DIF[K.mod==='meydan'?'normal':O.dif];
export const P=K.P,up=k=>K.up[k]||0,maxHp=()=>K.ku?.can||zorluk().h;
