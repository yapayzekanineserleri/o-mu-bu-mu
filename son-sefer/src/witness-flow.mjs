/** The witness moves once, only after the aft-deck handoff. Coordinates are metres. */
export const WITNESS_BENCH=Object.freeze({ x:-2.08,z:-5.35,hx:.48,hz:1.04 });
const route=[[-.37,-3.34],[-.53,-4.10],[-.78,-4.72],[-1.11,-5.14]];
const startYaw=-.76, waitYaw=-Math.PI*.46;
const steps=[0];
for(let i=1;i<route.length;i++)steps.push(steps.at(-1)+Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]));
const distance=steps.at(-1), pace=.78;
export function newWitness(){return {metres:0};}
export function advanceWitness(s,dt,approachingHandoff){
 if(!approachingHandoff)return;
 s.metres=Math.min(distance,s.metres+Math.min(.065,Math.max(0,dt))*pace);
}
export function witnessPose(s){
 const m=s.metres;
 if(m<=0)return {x:route[0][0],z:route[0][1],yaw:startYaw,walking:false,phase:'near-bench'};
 if(m>=distance)return {x:route.at(-1)[0],z:route.at(-1)[1],yaw:waitYaw,walking:false,phase:'waiting'};
 let i=1;while(i<steps.length-1&&m>steps[i])i++;
 const [x,z]=route[i-1],[xx,zz]=route[i],alpha=(m-steps[i-1])/(steps[i]-steps[i-1]);
 return {x:x+(xx-x)*alpha,z:z+(zz-z)*alpha,yaw:Math.atan2(x-xx,z-zz),walking:true,phase:'walking'};
}
