function finger(textColor,animationScale=1.15,animationColor=textColor){
 return {textSize:17,textColor,textOpacity:1,textOffset:54,
  animationScale,animationColor,animationDuration:1.8,animationOpacity:1};
}
export const defaults=Object.freeze({lineColor:'#FFF7FA',nodeColor:'#FFD4E5',lineWidth:1.8,lineOpacity:.68,nodeRadius:2.3,nodeOpacity:.78,iconSize:36,iconColor:'#FFF7FA',iconOpacity:.85,iconLineWidth:1.8,iconOffset:39,particleSize:2.8,particleColor:'#FFD4E5',particleCount:21,particleSpread:47,particleSpeed:28,particleLifetime:1.6,perFinger:{
 'Left:0':finger('#FFD9A8',1.1),
 'Left:1':finger('#CCE8B5',1.15,'#E0EDD4'),
 'Left:2':finger('#FFDAD8'),
 'Left:3':finger('#D9CAFE'),
 'Right:0':finger('#F1C9FE'),
 'Right:1':finger('#CAF0FE'),
 'Right:2':finger('#FFECD5'),
 'Right:3':{...finger('#F4A4C0',1.75,'#F9D3E0'),textOpacity:.95,textOffset:48}
}});
const clone=value=>JSON.parse(JSON.stringify(value));
export const visual=clone(defaults);
export function resetVisual(){Object.assign(visual,clone(defaults))}
