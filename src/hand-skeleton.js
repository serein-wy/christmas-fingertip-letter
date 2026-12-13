import {visual} from './visual-config.js';
const links=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
const nodes=[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
export function mapToCover(point,videoWidth,videoHeight,width,height){const scale=Math.max(width/videoWidth,height/videoHeight),x=(width-videoWidth*scale)/2+point.x*videoWidth*scale,y=(height-videoHeight*scale)/2+point.y*videoHeight*scale;return {x:width-x,y}}
export function createSkeleton(canvas){const ctx=canvas.getContext('2d');let width=0,height=0;
 function resize(){width=innerWidth;height=innerHeight;let dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
 function render(frame){if(!width||width!==innerWidth||height!==innerHeight)resize();ctx.clearRect(0,0,width,height);for(const hand of frame.landmarks){const pts=hand.map(p=>mapToCover(p,frame.videoWidth,frame.videoHeight,width,height));ctx.strokeStyle=visual.lineColor;ctx.globalAlpha=visual.lineOpacity;ctx.lineWidth=visual.lineWidth;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();for(const [a,b] of links){ctx.moveTo(pts[a].x,pts[a].y);ctx.lineTo(pts[b].x,pts[b].y)}ctx.stroke();ctx.fillStyle=visual.nodeColor;ctx.globalAlpha=visual.nodeOpacity;for(const i of nodes){ctx.beginPath();ctx.arc(pts[i].x,pts[i].y,visual.nodeRadius*(i===5||i===9||i===13||i===17?.55:1),0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1}}
 return {render,clear(){ctx.clearRect(0,0,width,height)},resize};
}
