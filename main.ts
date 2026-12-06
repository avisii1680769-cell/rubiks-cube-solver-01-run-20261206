// Deterministic multi-axis two-phase solver. See NOTICE for coordinate-core attribution.
import {mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {Cube,moveName} from './cube.mjs';
import {initTables,solve} from './twophase.mjs';
import {views} from './views.mjs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input';
const O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
initTables();
for(const id of readdirSync(I).sort()){
 const cube=Cube.fromFacelets(readFileSync(join(I,id,'cube.txt'),'utf8').trim());
 if(!cube)throw Error('Invalid cube '+id);
 let best=solve(cube,{first:true,maxPhase2:22}).moves;
 if(!best)throw Error('No fallback solution');
 for(const v of views(cube)){
  const r=solve(v.cube,{maxLength:best.length-1,nodes:5500000});
  if(r.moves){const ms=v.decode(r.moves);if(!cube.clone().apply(ms).isSolved())throw Error('Invalid transformed solution');best=ms;}
 }
 mkdirSync(join(O,id),{recursive:true});
 writeFileSync(join(O,id,'solution.txt'),best.map(moveName).join(' ')+'\n');
}
