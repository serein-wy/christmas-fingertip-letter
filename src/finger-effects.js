import {visual} from './visual-config.js?v=4';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function createFingerEffects(){const texts=[],animations=[],emitters=[],particles=[];let lastTime=0;
 function trigger(key,item,now,anchor){texts.push({key,text:item.text,at:now,anchor});emitters.push({key,at:now,anchor,emitted:0});animations.push({key,icon:item.icon,at:now,anchor})}
 function render(ctx,now,getAnchor){const dt=lastTime?Math.min((now-lastTime)/1000,.05):0;lastTime=now;
  for(let i=texts.length-1;i>=0;i--){const e=texts[i],o=visual.perFinger[e.key],age=(now-e.at)/1000,duration=o.animationDuration;if(age>=duration){texts.splice(i,1);continue}const a=getAnchor(e.key)||e.anchor;if(!a||!e.text)continue;e.anchor=a;const q=age/duration;ctx.save();ctx.globalAlpha=o.textOpacity*Math.min(1,age/.2)*Math.min(1,(1-q)*4);ctx.fillStyle=o.textColor;ctx.font=`${Math.round(o.textSize*a.scale)}px cursive`;ctx.textAlign='center';ctx.fillText(e.text,a.x,a.y-o.textOffset*a.scale-q*12*a.scale);ctx.restore()}
  for(let i=animations.length-1;i>=0;i--){const e=animations[i],o=visual.perFinger[e.key],age=(now-e.at)/1000,duration=o.animationDuration;if(age>=duration){animations.splice(i,1);continue}const a=getAnchor(e.key)||e.anchor;if(!a)continue;e.anchor=a;const q=clamp(age/duration,0,1),size=o.animationScale*a.scale;ctx.save();ctx.translate(a.x,a.y);ctx.scale(size,size);ctx.globalAlpha=o.animationOpacity*Math.min(1,age/.2)*Math.min(1,(1-q)*4);ctx.strokeStyle=o.animationColor;ctx.lineWidth=1.4;ctx.lineCap='round';let y=-20-15*Math.sin(q*Math.PI/2);drawMotif(ctx,e.icon,y,q);ctx.restore();}
  for(let i=emitters.length-1;i>=0;i--){const e=emitters[i],age=(now-e.at)/1000,a=getAnchor(e.key)||e.anchor;if(!a)continue;e.anchor=a;const total=Math.max(0,Math.round(visual.particleCount)),desired=Math.min(total,Math.floor(total*clamp(age/.825,0,1)));while(e.emitted<desired){const angle=Math.random()*Math.PI*2,spread=visual.particleSpread*a.scale;particles.push({x:a.x+Math.cos(angle)*spread*.15,y:a.y-22*a.scale+Math.sin(angle)*spread*.15,vx:Math.cos(angle)*(.4+Math.random()*.6),vy:Math.sin(angle)*(.4+Math.random()*.6)-.5,at:now,scale:a.scale});e.emitted++}if(age>=.825)emitters.splice(i,1)}
  for(let i=particles.length-1;i>=0;i--){const p=particles[i],age=(now-p.at)/1000,life=visual.particleLifetime;if(age>=life){particles.splice(i,1);continue}const speed=visual.particleSpeed*p.scale;p.x+=p.vx*speed*dt;p.y+=p.vy*speed*dt;ctx.save();ctx.globalAlpha=.8*(1-age/life);ctx.fillStyle=visual.particleColor;ctx.beginPath();ctx.arc(p.x,p.y,Math.max(.2,visual.particleSize*p.scale*(1-age/life*.5)),0,Math.PI*2);ctx.fill();ctx.restore()}
 }
 return {trigger,render,clear(){texts.length=animations.length=emitters.length=particles.length=0}};
}


// Animation-only outlines, centered on the moving point above the fingertip.
const motifs={
 bubble:'M-12 -1 C-13 -12 12 -14 12 -2 Q12 7 -2 6 Q-5 10 -10 10 L-8 5 Q-12 3 -12 -1 Z M-5 -2 l.4 .1 M0 -2 l.4 .1 M5 -2 l.4 .1',
 bowl:'M-12 0 Q0 2 12 0 C10 13 -10 14 -12 0 Z M-6 -4 C-9 -7 -4 -8 -6 -11 M0 -3 C-3 -7 2 -8 0 -12 M6 -4 Q4 -6 6 -10',
 moon:'M3 -11 C-13 -12 -14 13 5 10 Q-7 3 3 -11 Z M8 -7 Q8 -3 12 -3 Q8 -2 8 1 Q7 -2 4 -3 Q7 -4 8 -7 Z',
 heart:'M0 10 C-22 -5 -6 -15 0 -6 C7 -16 21 -5 0 10 Z M-8 -3 Q-8 -6 -5 -6',
 wink:'M-10 0 C-11 -14 11 -14 10 0 C10 14 -10 13 -10 0 Z M-6 -2 Q-4 -5 -2 -2 M4 -3 l0 1.6 M-4 3 Q0 7 4 2',
 bowl2:'M-12 0 Q0 2 12 0 C10 13 -10 14 -12 0 Z M-4 4 Q0 8 4 4 M-5 -3 Q-8 -6 -5 -10 M1 -3 Q-2 -6 1 -11 M8 -10 v6 M5 -7 h6',
 heartBloom:'M-2 11 C-20 -2 -9 -11 -2 -4 C5 -13 16 -1 -2 11 Z M10 -5 C2 -10 8 -14 10 -10 C13 -15 17 -10 10 -5 Z M-11 6 v6 M-14 9 h6'
};
const strokes=Object.fromEntries(Object.entries(motifs).map(([name,d])=>[name,new Path2D(d)]));
function drawMotif(ctx,icon,y,q){
 const growth=.7+.3*Math.min(1,q*4);
 if(icon==='sun'){
  ctx.beginPath();ctx.arc(0,y,10*growth,0,Math.PI*2);ctx.stroke();for(let k=0;k<8;k++){let angle=k*Math.PI/4+q*.3,r=14+2*Math.sin(q*4+k);ctx.beginPath();ctx.moveTo(Math.cos(angle)*r,y+Math.sin(angle)*r);ctx.lineTo(Math.cos(angle)*(r+5),y+Math.sin(angle)*(r+5));ctx.stroke()}
  return;
 }
 ctx.translate(0,y);
 ctx.scale(growth,growth);
 ctx.lineWidth/=growth;
 ctx.lineJoin='round';
 ctx.stroke(strokes[icon]);
}
