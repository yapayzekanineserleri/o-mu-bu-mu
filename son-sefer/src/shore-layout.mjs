const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const sq=v=>v*v;
export function seawallX(z){
 return 69+5.2*Math.sin((z+4)*.030)+4.8*Math.sin(z*.066)+.0014*sq(z+10);
}
export function coastHill(z,depth){
 const hill=(5+9*Math.exp(-sq((z+27)/29))+6*Math.exp(-sq((z-44)/21)));
 return .46+Math.pow(clamp((depth-2)/28,0,1.42),1.33)*hill+.38*Math.sin(z*.23)*Math.min(1,depth*.12);
}
export const LANDMARKS=Object.freeze({lowerZ:20.5,upperZ:-15.6});
export const COAST_LIGHTS=Object.freeze([-55,-37,-16,4,19,36,51].map(z=>[seawallX(z)-.36,z]));
