// Screen-space hand matching is used only to smooth visual size; it does not change gesture identity.
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function createHandScaleTracker({referenceSize=120,minScale=.55,maxScale=1.8,smoothingMs=220,lostMs=650}={}){
 let tracks=[],nextId=1;
 return {
  update(hands,now=performance.now()){
   tracks=tracks.filter(t=>now-t.lastSeen<=lostMs);
   const observations=hands.map(points=>({center:points[9],size:(distance(points[5],points[17])+distance(points[0],points[9]))/2}));
   const pairs=[];
   for(let i=0;i<observations.length;i++)for(let j=0;j<tracks.length;j++){
    const d=distance(observations[i].center,tracks[j].center);
    if(d<Math.max(160,observations[i].size*2.5,tracks[j].size*2.5))pairs.push({i,j,d});
   }
   pairs.sort((a,b)=>a.d-b.d);const assigned=new Map(),used=new Set();
   for(const pair of pairs)if(!assigned.has(pair.i)&&!used.has(pair.j)){assigned.set(pair.i,tracks[pair.j]);used.add(pair.j)}
   return observations.map((obs,i)=>{
    const target=clamp(obs.size/referenceSize,minScale,maxScale);let track=assigned.get(i);
    if(!track){track={id:nextId++,center:obs.center,size:obs.size,scale:target,lastSeen:now};tracks.push(track)}
    else{const dt=clamp(now-track.lastSeen,0,100);const alpha=1-Math.exp(-dt/smoothingMs);track.scale+=alpha*(target-track.scale);track.center=obs.center;track.size=obs.size;track.lastSeen=now}
    return clamp(track.scale,minScale,maxScale);
   });
  },
  reset(){tracks=[]}
 };
}
