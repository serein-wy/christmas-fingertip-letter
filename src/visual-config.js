const overrides=()=>Object.fromEntries(['Left','Right'].flatMap(hand=>[0,1,2,3].map(index=>[`${hand}:${index}`,{scale:1,duration:1,particleSize:1,particleCount:1,particleSpread:1,particleSpeed:1,particleLifetime:1}])));
export const defaults=Object.freeze({lineColor:'#FFF7FA',nodeColor:'#FFD4E5',lineWidth:1.8,lineOpacity:.68,nodeRadius:2.3,nodeOpacity:.78,iconSize:28,iconColor:'#FFF7FA',iconOpacity:.85,iconLineWidth:1.4,iconOffset:24,textSize:17,textColor:'#FFF7FA',textOpacity:.95,textOffset:48,animationScale:1,animationColor:'#FFE1A9',animationDuration:1.5,animationOpacity:.9,particleSize:2,particleColor:'#FFD4E5',particleCount:18,particleSpread:42,particleSpeed:28,particleLifetime:1.4,perFinger:overrides()});
const clone=value=>JSON.parse(JSON.stringify(value));
export const visual=clone(defaults);
export function resetVisual(){Object.assign(visual,clone(defaults))}
