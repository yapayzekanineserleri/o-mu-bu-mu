/** A person's place in the first-case scene is persistent. No actor or route is recycled. */
const routes = {
  deckPassenger: {wait:1.5,speed:.94,points:[[1.65,1.78],[1.61,-1.97],[1.72,-4.64],[2.23,-6.11],[3.53,-6.12],[6.56,-6.12],[7.30,-6.40],[8.18,-6.54]]},
  hallPassenger: {wait:6.8,speed:.83,points:[[-.31,-22.68],[-.31,-24.46],[-.21,-25.41],[-.21,-27.22],[-.51,-28.88],[-.99,-30.06]]},
  stranger: {wait:1.2,speed:.71,points:[[-1.01,-14.59],[-1.02,-13.10],[-.93,-10.12],[-.96,-8.80]]},
};
for(const r of Object.values(routes)){
  r.ends=[0];
  for(let i=1;i<r.points.length;i++)r.ends.push(r.ends.at(-1)+Math.hypot(r.points[i][0]-r.points[i-1][0],r.points[i][1]-r.points[i-1][1]));
  r.length=r.ends.at(-1);
}
export const passengerRoutes=Object.freeze(Object.keys(routes));
export function newTrip(id){
  const r=routes[id];if(!r)throw new Error('Unknown passenger route: '+id);
  return {id,metres:0,wait:r.wait,velocity:0,done:false};
}
function sample(r,metres){
  const v=Math.max(0,Math.min(metres,r.length));
  let k=1;while(k<r.ends.length-1&&v>r.ends[k])k++;
  const [x,z]=r.points[k-1],[xx,zz]=r.points[k],a=(v-r.ends[k-1])/(r.ends[k]-r.ends[k-1]);
  return [x+(xx-x)*a,z+(zz-z)*a];
}
export function passengerPose(t){
  const r=routes[t.id];
  const [x,z]=sample(r,t.metres),[a,b]=sample(r,t.metres-.59),[c,d]=sample(r,t.metres+.59);
  return {x,z,yaw:Math.atan2(a-c,b-d),walking:t.velocity>.09,settled:t.done};
}
export function advanceTrip(t,dt,player){
  const delta=Math.min(.06,Math.max(0,dt));
  if(t.done||!delta)return passengerPose(t);
  if(t.wait>0){t.wait=Math.max(0,t.wait-delta);return passengerPose(t);}
  const r=routes[t.id],remaining=r.length-t.metres;
  const walkingSpeed=Math.min(r.speed,Math.sqrt(1.7*remaining));
  let desired=walkingSpeed;
  if(player&&t.id!=='stranger'){
    const [x,z]=sample(r,t.metres),[xx,zz]=sample(r,t.metres+.70);
    const before=Math.hypot(x-player.x,z-player.z),after=Math.hypot(xx-player.x,zz-player.z);
    // The player can pass on either side. If they're directly in front, this
    // person waits in their current place rather than teleporting around them.
    if(before<1.5&&after<.54&&after<before-.10)desired=0;
  }
  const diff=desired-t.velocity;
  t.velocity+=Math.sign(diff)*Math.min(Math.abs(diff),delta*(diff>=0?2.15:3.6));
  t.metres=Math.min(r.length,t.metres+delta*t.velocity);
  if(r.length-t.metres<.003){t.metres=r.length;t.velocity=0;t.done=true;}
  return passengerPose(t);
}
