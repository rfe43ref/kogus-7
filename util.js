// Yardımcılar: tohumlu rastgelelik, birleşik geometri, tuval dokusu
import * as THREE from 'three';
export function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const C=new THREE.Color(),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),S=new THREE.Vector3(1,1,1);
// Aynı ölçüdeki parçalar bir kez hesaplanır
const gc=new Map(),geo=(k,f)=>{let g=gc.get(k);if(!g){g=f();if(g.index)g=g.toNonIndexed();gc.set(k,g)}return g};
// Kenarı pahlı kutu: ışığı kenarında yakalar, düz kutu kadar kaba durmaz
function pah(w,h,d,k){const H=[w/2,h/2,d/2],pos=[],uv=[],nor=[],pt=(s,a)=>H.map((v,i)=>s[i]*(i===a?v:v-k)),
  tri=(a,b,c,ua,ub,uc,o)=>{const x=[0,1,2].map(i=>b[i]-a[i]),y=[0,1,2].map(i=>c[i]-a[i]);let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);if(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0){[b,c]=[c,b];[ub,uc]=[uc,ub];n=n.map(v=>-v)}pos.push(...a,...b,...c);uv.push(...ua,...ub,...uc);for(let i=0;i<3;i++)nor.push(...n)},
  q=(a,b,c,e,u,o)=>{tri(a,b,c,u[0],u[1],u[2],o);tri(a,c,e,u[0],u[2],u[3],o)},m=[.5,.5],mm=[m,m,m,m];
  for(let a=0;a<3;a++)for(const s of [-1,1]){const [b,c]=a===0?[2,1]:a===1?[0,2]:[0,1],f=(u,v)=>{const g=[0,0,0];g[a]=s;g[b]=u;g[c]=v;return pt(g,a)},o=[0,0,0];o[a]=s;q(f(-1,-1),f(1,-1),f(1,1),f(-1,1),[[0,0],[1,0],[1,1],[0,1]],o)}
  for(const [a,b,c] of [[0,1,2],[1,2,0],[0,2,1]])for(const s of [-1,1])for(const t of [-1,1]){const f=(w,x)=>{const g=[0,0,0];g[a]=s;g[b]=t;g[c]=w;return pt(g,x)},o=[0,0,0];o[a]=s;o[b]=t;q(f(-1,a),f(1,a),f(1,b),f(-1,b),mm,o)}
  for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){const s=[x,y,z];tri(pt(s,0),pt(s,1),pt(s,2),m,m,m,s)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return g}
// Yumuşak gövde: üst üste elips kesitler [x,y,z,rx,rz,kıvrım]. Kumaş ve beden için
export function organ(pts,{n=16,fk=9,s=3,kapak=true}={}){
  const P=[];for(let i=0;i<pts.length-1;i++){const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(pts.length-1,i+2)];for(let k=0;k<s;k++){const t=k/s,o=[];for(let j=0;j<6;j++){const [A,B,D,G]=[a,b,c,d].map(p=>p[j]??(j===4?p[3]:0));o.push(.5*(2*B+(D-A)*t+(2*A-5*B+4*D-G)*t*t+(3*B-A-3*D+G)*t*t*t))}P.push(o)}}{const l=pts.at(-1);P.push([l[0],l[1],l[2],l[3],l[4]??l[3],l[5]||0])}
  const m=P.length,pos=[],uv=[],ix=[];P.forEach(([x,y,z,rx,rz,f],i)=>{for(let k=0;k<=n;k++){const a=k/n*Math.PI*2,q=1+(f||0)*Math.cos(a*fk+i*.13);pos.push(x+Math.cos(a)*Math.max(0,rx)*q,y,z+Math.sin(a)*Math.max(0,rz)*q);uv.push(k/n,i/(m-1))}});
  const N=n+1;for(let i=0;i<m-1;i++)for(let k=0;k<n;k++){const a=i*N+k,b=a+1,c=a+N,d=c+1;ix.push(a,c,b,b,c,d)}
  if(kapak)for(const [i,w] of [[0,0],[m-1,1]]){const c=pos.length/3;pos.push(P[i][0],P[i][1],P[i][2]);uv.push(.5,w);for(let k=0;k<n;k++)w?ix.push(i*N+k,c,i*N+k+1):ix.push(i*N+k+1,c,i*N+k)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  const nr=g.attributes.normal;for(let i=0;i<m;i++){const a=i*N,b=a+n,x=nr.getX(a)+nr.getX(b),y=nr.getY(a)+nr.getY(b),z=nr.getZ(a)+nr.getZ(b),l=Math.hypot(x,y,z)||1;nr.setXYZ(a,x/l,y/l,z/l);nr.setXYZ(b,x/l,y/l,z/l)}return g}
// Renkli parçaları tek geometride birleştirir (tek çizim çağrısı)
export class Batch{
  constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.base=null}
  // Sonraki parçalar bu konum ve yöne göre eklenir
  at(x,y,z,h=0){this.base=new THREE.Matrix4().makeRotationY(h).setPosition(x,y,z);return this}
  add(g,x=0,y=0,z=0,color=0xffffff,rx=0,ry=0,rz=0,uv){if(g.index)g=g.toNonIndexed();M.compose(V.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),S);if(this.base)M.premultiply(this.base);
    const e=M.elements,p=g.attributes.position.array,n=g.attributes.normal.array,t=g.attributes.uv?.array;C.set(color);
    for(let i=0,k=0;i<p.length;i+=3,k+=2){const a=p[i],b=p[i+1],c=p[i+2],f=n[i],h=n[i+1],j=n[i+2];this.p.push(e[0]*a+e[4]*b+e[8]*c+e[12],e[1]*a+e[5]*b+e[9]*c+e[13],e[2]*a+e[6]*b+e[10]*c+e[14]);this.n.push(e[0]*f+e[4]*h+e[8]*j,e[1]*f+e[5]*h+e[9]*j,e[2]*f+e[6]*h+e[10]*j);this.c.push(C.r,C.g,C.b);let u=t?t[k]:0,v=t?t[k+1]:0;if(uv){u=u*uv[0]+(uv[2]||0);v=v*uv[1]+(uv[3]||0)}this.u.push(u,v)}return this}
  box(w,h,d,x,y,z,c,rx,ry,rz){return this.add(geo(`b${w},${h},${d}`,()=>new THREE.BoxGeometry(w,h,d)),x,y,z,c,rx,ry,rz)}
  // Pahlı kutu
  k(w,h,d,x,y,z,c,rx,ry,rz){const k=Math.min(.02,w/4,h/4,d/4);return this.add(geo(`k${w},${h},${d}`,()=>pah(w,h,d,k)),x,y,z,c,rx,ry,rz)}
  cyl(r1,r2,h,s,x,y,z,c,rx,ry,rz){return this.add(geo(`c${r1},${r2},${h},${s}`,()=>new THREE.CylinderGeometry(r1,r2,h,s)),x,y,z,c,rx,ry,rz)}
  sph(a,b,d,x,y,z,c,rx,ry,rz,s=12){return this.add(geo(`s${a},${b},${d},${s}`,()=>new THREE.SphereGeometry(1,s,Math.ceil(s*.7)).scale(a,b,d)),x,y,z,c,rx,ry,rz)}
  tor(r,t,x,y,z,c,rx,ry,rz,s=18,a=6.2832){return this.add(geo(`t${r},${t},${s},${a}`,()=>new THREE.TorusGeometry(r,t,7,s,a)),x,y,z,c,rx,ry,rz)}
  // İki nokta arası yuvarlak uçlu çubuk
  cub(a,b,r1,r2,c,s=8){const ince=Math.max(r1,r2)<.02;s=ince?5:Math.min(s,9);const d=[0,1,2].map(i=>b[i]-a[i]),l=Math.hypot(...d),g=new THREE.CylinderGeometry(r2,r1,l,s,1,!ince),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...d).normalize()),e=new THREE.Euler().setFromQuaternion(q);this.add(g,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,c,e.x,e.y,e.z);if(ince)return this;s=Math.max(5,s-2);this.sph(r1,r1,r1,...a,c,0,0,0,s);return this.sph(r2,r2,r2,...b,c,0,0,0,s)}
  // Dörtgen: köşeler saat yönünün tersine
  quad(a,b,c,d,col=0xffffff,uv=[[0,0],[1,0],[1,1],[0,1]]){const x=[0,1,2].map(i=>b[i]-a[i]),y=[0,1,2].map(i=>c[i]-a[i]),n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],l=Math.hypot(...n)||1;C.set(col);for(const [p,u] of [[a,uv[0]],[b,uv[1]],[c,uv[2]],[a,uv[0]],[c,uv[2]],[d,uv[3]]]){this.p.push(...p);this.n.push(n[0]/l,n[1]/l,n[2]/l);this.c.push(C.r,C.g,C.b);this.u.push(...u)}return this}
  geo(){const g=new THREE.BufferGeometry(),f=(a,n)=>new THREE.Float32BufferAttribute(a,n);g.setAttribute('position',f(this.p,3));g.setAttribute('normal',f(this.n,3));g.setAttribute('color',f(this.c,3));g.setAttribute('uv',f(this.u,2));g.computeBoundingSphere();return g}
  mesh(mat){return new THREE.Mesh(this.geo(),mat)}
}
export function canvasTex(w,h,draw,opt={}){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=opt.aniso||4;if(opt.repeat)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
