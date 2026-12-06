// Proper URF-axis relabellings and inverse-state search, authored for this entry.
import {Cube,FACES} from './cube.mjs';
const corners=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'];
const edges=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
export function inverseMoves(ms){return ms.slice().reverse().map(m=>3*((m/3)|0)+2-m%3)}
function inverse(c){
 const r=new Cube();
 for(let i=0;i<8;i++){r.cp[c.cp[i]]=i;r.co[c.cp[i]]=(3-c.co[i])%3}
 for(let i=0;i<12;i++){r.ep[c.ep[i]]=i;r.eo[c.ep[i]]=c.eo[i]}
 return r;
}
function relabel(c,map){
 const r=new Cube();
 for(const [names,p,o,mod] of [[corners,'cp','co',3],[edges,'ep','eo',2]]){
  const slots=names.map(s=>{
   const colors=[...s].map(x=>FACES[map[FACES.indexOf(x)]]);
   const to=names.findIndex(n=>colors.every(x=>n.includes(x)));
   return {to,ori:colors.map(x=>names[to].indexOf(x))};
  });
  for(let i=0;i<names.length;i++){
   const src=slots[c[p][i]],dst=slots[i];
   r[p][dst.to]=src.to;
   r[o][dst.to]=(dst.ori[c[o][i]]-src.ori[0]+mod)%mod;
  }
 }
 return r;
}
const maps=[[0,1,2,3,4,5],[1,2,0,4,5,3],[2,0,1,5,3,4]];
export function views(c){
 const out=[];
 for(let inv=0;inv<2;inv++)for(const map of maps){
  const unmap=map.map((_,i)=>map.indexOf(i));
  const trans=(ms,mp)=>ms.map(m=>mp[(m/3)|0]*3+m%3);
  out.push({cube:relabel(inv?inverse(c):c,map),
   encode:ms=>trans(inv?inverseMoves(ms):ms,map),
   decode:ms=>{const a=trans(ms,unmap);return inv?inverseMoves(a):a}});
 }
 return out;
}
