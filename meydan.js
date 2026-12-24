// Meydan okuma: sabit kat, sabit düşman, tek kural ve süreye göre madalya
// id: tema, ku: kural (kam/lamba/kos 0 ise yok, can: can sayısı, hiz: düşman hızı), s: altın ve gümüş süresi
export const MEY=[
 {ad:'Işıklar söndü',y:'Bütün lambalar kapalı',id:1,e:['nurse'],ku:{lamba:0},s:[185,295]},
 {ad:'Kamerasız',y:'Kameran yok, gözüne güven',id:2,e:['crawl'],ku:{kam:0},s:[180,290]},
 {ad:'Tek can',y:'İlk dokunuşta biter',id:5,e:['bekci'],ku:{can:1},s:[205,330]},
 {ad:'Çifte nöbet',y:'Bekçi yalnız değil, arkanda Kukla var',id:8,e:['bekci','kukla'],ku:{},s:[75,120]},
 {ad:'Koşmak yok',y:'Nefesin yetmiyor, yalnız yürü',id:10,e:['crawl','nurse'],ku:{kos:0},s:[155,250]},
 {ad:'Göz kırpma',y:'Üç kukla, iki gözün var',id:15,e:['kukla','kukla','kukla'],ku:{},s:[85,135]},
 {ad:'Karanlık ayin',y:'Lambalar kapalı, iki Rahibe geziyor',id:13,e:['rahibe','rahibe'],ku:{lamba:0},s:[115,185]},
 {ad:'Son gösterim',y:'Lambalar kapalı, tek ışık perdede',id:16,e:['rahibe'],ku:{lamba:0},s:[210,335]},
 {ad:'Meşgul hat',y:'Tek can, kör adam her zili duyar',id:14,e:['crawl'],ku:{can:1},s:[185,295]},
 {ad:'Sayım gecesi',y:'Kamera yok, lamba yok, yalnız vuruşlar var',id:17,e:['bekci','kukla'],ku:{kam:0,lamba:0},s:[180,290]},
 {ad:'Kazan yarışı',y:'Peşindekiler daha hızlı, kazan beklemez',id:6,e:['dev','crawl'],ku:{hiz:1.15},s:[235,375]},
 {ad:'Yedi gece',y:'Üç can, Kukla ve Başhemşire el ele',id:11,e:['nurse','kukla'],ku:{can:3},s:[270,430]}];
export const MAD=['Altın','Gümüş','Bronz'],madalya=(m,t)=>t<=m.s[0]?0:t<=m.s[1]?1:2;
