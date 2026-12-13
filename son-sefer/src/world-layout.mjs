const box=(x,z,hx,hz)=>({x,z,hx,hz});
export const HALL_DOOR={z:-26.08,minX:-.76,maxX:1.28};
export const HALL_BOUNDS={minX:-3.02,maxX:3.54,minZ:-33.34,maxZ:-25.94};
export const HALL_WALLS=[
  box(-2.02,HALL_DOOR.z,1.25,.17),box(2.52,HALL_DOOR.z,1.24,.17),
  box(-3.04,-29.57,.12,3.62),box(3.55,-29.57,.12,3.62),box(.26,-33.41,3.38,.12),
  box(.21,-32.50,1.12,.31),box(-2.59,-28.55,.38,1.41),box(2.62,-29.03,.39,1.42),
];
// The court is a lateral spur at the entrance, not a detour on the investigation route.
export const CAFE_DOOR=Object.freeze({x:-7.64,minZ:.57,maxZ:2.19});
export const CAFE_WALLS=Object.freeze([
  box(CAFE_DOOR.x,-1.08,.13,1.65),box(CAFE_DOOR.x,2.59,.13,.4),
  box(-11.75,.10,.12,2.72),box(-9.72,-2.52,2.16,.13),box(-9.72,2.87,2.16,.13),
]);
export const TERRACE_RAILS=Object.freeze([
  box(-5.39,-2.52,2.40,.065),box(-5.41,3.08,2.40,.065),
  box(-3.05,-1.62,.07,.89),box(-3.05,2.96,.07,.12),
]);
export const CAFE_FURNITURE=Object.freeze([
  box(-4.83,-1.31,.46,.36),box(-6.43,-1.31,.46,.36),
  box(-5.47,-1.30,.22,.21),box(-4.21,-1.30,.22,.21),box(-7.05,-1.30,.22,.21),box(-5.79,-1.30,.22,.21),
  box(-3.65,2.50,.25,.26),box(-7.10,2.50,.25,.27),
  box(-10.37,-.62,.44,1.17),box(-11.34,-.57,.24,1.27),box(-9.12,-1.98,1.18,.26)
]);
export const QUAY_OPENING=Object.freeze({minZ:3.02,maxZ:4.63});
export const PLAZA=Object.freeze({minX:-3.5,maxX:25.6,minZ:11.12,maxZ:28.2});
export const PLAZA_WALK_Z=30.55; // kent kaldırımı, bordüre kadar
export const PLAZA_PIER=Object.freeze({minX:-1.8,maxX:3.30,minZ:4.90,maxZ:11.39});
export const PLAZA_QUAY=Object.freeze({minX:11.72,maxX:13.16,minZ:10.21,maxZ:11.42});
export const PLAZA_PROPS=Object.freeze([
 box(20.65,26.17,2.44,1.45), box(23.1,27.16,.52,.52),
 box(-2.75,17.85,.42,1.78),box(-2.75,23.31,.42,1.14),
 box(24.53,17.71,.28,1.94),box(24.41,21.79,.30,1.49),
 box(15.94,26.69,.72,.48),box(2.65,26.82,1.06,.51),
 // 3B model eşyaları
 box(9.6,27.45,.64,.34),box(5.2,13.5,.64,.34),box(-2.3,29.5,.54,.54),box(23.0,29.6,1.04,.78),
 box(4.35,12.2,.24,.24),box(19.1,27.9,.24,.24),box(-2.5,27.7,.24,.24),
]);
const QUAY_PROPS=Object.freeze([
 box(7.62,9.42,2.33,1.48),box(10.95,8.45,.53,.4),box(4.64,6.82,.54,.4),
 box(12.96,3.0,.10,.10),box(12.96,9.58,.10,.10)
]);
const blocked=(x,z,t)=>Math.abs(x-t.x)<t.hx+.23&&Math.abs(z-t.z)<t.hz+.22;
export function zoneAt(x,z){
  if(x>HALL_BOUNDS.minX&&x<HALL_BOUNDS.maxX&&z>HALL_BOUNDS.minZ&&z<HALL_BOUNDS.maxZ){
    return 'hall';
  }
  if(x>-.75&&x<1.27&&z>=-25.94&&z<-25.65)return 'pier';
  if((x>PLAZA.minX&&x<PLAZA.maxX&&z>PLAZA.minZ&&z<PLAZA.maxZ)||
     (x>PLAZA_PIER.minX&&x<PLAZA_PIER.maxX&&z>PLAZA_PIER.minZ&&z<PLAZA_PIER.maxZ)||
     (x>PLAZA.minX&&x<PLAZA.maxX&&z>=PLAZA.maxZ-.01&&z<PLAZA_WALK_Z)||
     (x>PLAZA_QUAY.minX&&x<PLAZA_QUAY.maxX&&z>PLAZA_QUAY.minZ&&z<PLAZA_QUAY.maxZ))return 'plaza';
  if(x>=3.34&&x<3.76&&z>QUAY_OPENING.minZ&&z<QUAY_OPENING.maxZ)return 'quay';
  if(x>=3.62&&x<13.09&&z>1.80&&z<10.66)return 'quay';
  if(x>-2.55&&x<3.59&&z>-25.77&&z<5.1)return 'pier';
  if(x>BOARDING_PASS.x0&&x<BOARDING_PASS.x1&&z>BOARDING_PASS.minZ&&z<BOARDING_PASS.maxZ)return 'bridge';
  if(x>6.24&&x<9.86&&z>-8.33&&z<-5.56)return 'deck';
  if(x>-11.88&&x<-7.64&&z>-2.58&&z<2.94)return 'cafe';
  if(x>=-7.64&&x<-3&&z>-2.59&&z<3.16)return 'terrace';
  if(x>=-3&&x<-2.45&&z>-.71&&z<2.76)return 'terrace';
  return null;
}
export function canStand(x,z,objects=[]){
 const zone=zoneAt(x,z);
 if(!zone||HALL_WALLS.some(t=>blocked(x,z,t))||objects.some(t=>blocked(x,z,t)))return false;
 if(zone==='plaza')return !PLAZA_PROPS.some(t=>blocked(x,z,t));
 if(zone==='quay'){
  if(x<3.81&&(z<=QUAY_OPENING.minZ||z>=QUAY_OPENING.maxZ))return false;
  return !QUAY_PROPS.some(t=>blocked(x,z,t));
 }
 // Prevent cutting through the edges of the opening by moving diagonally.
 if(zone==='pier'&&x>3.39&&z>2.88&&z<4.82&&(z<=QUAY_OPENING.minZ||z>=QUAY_OPENING.maxZ))return false;
 return (zone!=='cafe'&&zone!=='terrace')||(
   !CAFE_WALLS.some(t=>blocked(x,z,t))&&!TERRACE_RAILS.some(t=>blocked(x,z,t))&&!CAFE_FURNITURE.some(t=>blocked(x,z,t))
 );
}
export function canSeeClue(fromX,fromZ,targetX,targetZ){
 const breaks=(fromZ<HALL_DOOR.z)!==(targetZ<HALL_DOOR.z);
 if(!breaks)return true;
 const x=fromX+(targetX-fromX)*(HALL_DOOR.z-fromZ)/(targetZ-fromZ);
 return x>HALL_DOOR.minX&&x<HALL_DOOR.maxX;
}

export const BOARDING_PASS=Object.freeze({x0:3.34,x1:6.55,minZ:-6.53,maxZ:-5.45,centerZ:-5.99});
