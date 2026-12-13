export const defaults=Object.freeze({lineColor:'#FFF7FA',nodeColor:'#FFD4E5',lineWidth:1.8,lineOpacity:0.68,nodeRadius:2.3,nodeOpacity:0.78,iconSize:28,iconOpacity:0.85,animationScale:1,animationDuration:1.5});
export const visual={...defaults};
export function resetVisual(){Object.assign(visual,defaults)}
