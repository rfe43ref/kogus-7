// Kat üretici: koridor ızgarası ve odalar. '#' duvar, '.' boş, 'D' kapı, 'V' duvar deliği
import {rng} from './util.js';
export function make(seed,W,cor){const R=rng(seed),ri=(a,b)=>a+(R()*(b-a+1)|0),dep=[];for(let i=0;i<=cor;i++)dep.push(ri(3,4));let H=1;const blk=[],cr=[];for(let i=0;i<=cor;i++){blk.push([H,H+dep[i]-1]);H+=dep[i]+1;if(i<cor){cr.push(H);H+=3}}
  const g=Array.from({length:H},()=>Array(W).fill('#')),rooms=[],vents=[];for(const y of cr)for(let x=1;x<W-1;x++)g[y][x]=g[y+1][x]='.';
  blk.forEach(([y0,y1],b)=>{const mid=b>0&&b<cor,vx=mid?(R()<.5?[ri(3,W/3|0),ri(W*.6|0,W-6)]:[ri(W*.35|0,W*.6|0)]):[];for(const v of vx)for(let y=y0-1;y<=y1+1;y++)g[y][v]=g[y][v+1]='.';
    const seg=[];let s=1;for(const v of vx){seg.push([s,v-2]);s=v+3}seg.push([s,W-2]);for(const [a,z] of seg){let x=a;while(z-x+1>=3){let w=ri(4,7);if(z-(x+w-1)<4)w=z-x+1;if(w>9)w=w>>1;const o={id:rooms.length,x0:x,x1:x+w-1,y0,y1,b,dr:[]};for(let j=y0;j<=y1;j++)for(let i=x;i<x+w;i++)g[j][i]='.';
        const side=[];if(b>0)side.push(y0-1);if(b<cor)side.push(y1+1);const use=side.length>1&&R()<.45?side:[side[R()*side.length|0]];for(const y of use){const dx=ri(o.x0,o.x1);g[y][dx]='D';o.dr.push([dx,y])}
        const pr=rooms.at(-1);if(pr&&pr.b===b&&pr.x1===x-2){const dy=ri(y0,y1),t=R();if(t<.34)g[dy][x-1]='D';else if(t<.8){g[dy][x-1]='V';vents.push([x-1,dy])}}rooms.push(o);x+=w+1}}});
  return{g,W,H,rooms,vents,cor:cr}}
