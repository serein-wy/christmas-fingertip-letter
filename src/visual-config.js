export const defaults=Object.freeze({lineWidth:1.3,lineOpacity:0.68,nodeRadius:1.8,nodeOpacity:0.78,iconSize:28,iconOpacity:0.85,animationScale:1,animationDuration:1.5});
export const visual={...defaults};
export function resetVisual(){Object.assign(visual,defaults)}
