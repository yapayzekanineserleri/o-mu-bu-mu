/** The group walks once from the waiting hall onto the rear deck and waits there. */
const path=[[.16,-29.66],[.16,-25.11],[.43,-21.21],[.62,-10.2],[1.84,-6.12],[3.61,-6.12],[6.68,-6.09],[7.15,-7.11],[7.35,-7.78]];
const cumulative=[0];
for(let i=1;i<path.length;i++)cumulative.push(cumulative[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
const length=cumulative.at(-1),clamp=m=>Math.max(0,Math.min(length,m));
function sample(m){
 const v=clamp(m);let k=1;while(k<cumulative.length-1&&v>cumulative[k])k++;
 const [x,z]=path[k-1],[xx,zz]=path[k],a=(v-cumulative[k-1])/(cumulative[k]-cumulative[k-1]);
 return [x+(xx-x)*a,z+(zz-z)*a];
}
export function newFamily(){return {metres:0,waiting:3.1,done:false};}
export function advanceFamily(f,dt){
 const step=Math.max(0,Math.min(.08,dt));if(f.done)return;
 if(f.waiting>0){f.waiting=Math.max(0,f.waiting-step);return;}
 f.metres=Math.min(length+.31,f.metres+step*.86);if(f.metres>=length+.31)f.done=true;
}
export function familyPose(f,role){
 const child=role==='child',m=clamp(f.metres-(child?.43:0));
 const [x,z]=sample(m),[a,b]=sample(m-.72),[c,d]=sample(m+.72);
 const l=Math.hypot(c-a,d-b)||1,offset=child?.34:-.13,dx=(c-a)/l,dz=(d-b)/l;
 return {x:x-dz*offset,z:z+dx*offset,yaw:Math.atan2(-dx,-dz),visible:true};
}
export const actorAssets=Object.freeze(['tanik','yolcu','gorevli','kalabalik','genc-yolcu','guverte-yolcusu','salon-yolcusu']);
export function actorAsset(c){
 if(c.family==='child')return 'genc-yolcu';
 if(c.family==='guardian')return 'kalabalik';
 return c.clue==='witness'?'tanik':c.clue==='stranger'?'yolcu':c.clue==='sailor'?'gorevli':c.avatar;
}
