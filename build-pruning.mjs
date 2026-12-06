// Offline, input-independent table generator. Run: node build-pruning.mjs
// Coordinates follow the MIT cubejs/make.fun core; see NOTICE.
import {Cube,BASIC} from './cube.mjs';
import {writeFileSync} from 'node:fs';
import {deflateSync} from 'node:zlib';
const nt=2187,nf=2048;
function set(c,v,mod,name,n){
 let sum=0;
 for(let i=n-2;i>=0;i--){c[name][i]=v%mod;sum+=c[name][i];v=(v/mod)|0;}
 c[name][n-1]=(mod-sum%mod)%mod;
}
function get(c,mod,name,n){let v=0;for(let i=0;i<n-1;i++)v=v*mod+c[name][i];return v;}
function moves(size,mod,name,n,method){
 const t=new Uint16Array(size*18),c=new Cube();
 for(let i=0;i<size;i++){
  set(c,i,mod,name,n);
  for(let f=0;f<6;f++){
   for(let p=0;p<3;p++){c[method](BASIC[f]);t[i*18+f*3+p]=get(c,mod,name,n);}
   c[method](BASIC[f]);
  }
 }
 return t;
}
const twist=moves(nt,3,'co',8,'cornerMultiply');
const flip=moves(nf,2,'eo',12,'edgeMultiply');
const table=new Uint8Array(nt*nf).fill(255);
const queue=new Uint32Array(table.length);let head=0,tail=1;table[0]=0;
while(head<tail){
 const i=queue[head++],t=((i/nf)|0)*18,f=(i%nf)*18;
 for(let m=0;m<18;m++){
  const j=twist[t+m]*nf+flip[f+m];
  if(table[j]===255){table[j]=table[i]+1;queue[tail++]=j;}
 }
}
if(tail!==table.length)throw Error('Incomplete coordinate graph');
writeFileSync(new URL('./twist-flip.deflate',import.meta.url),deflateSync(table,{level:9}));
console.log(`Generated ${tail} exact coordinate distances`);
