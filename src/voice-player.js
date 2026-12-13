import {pinchSettings} from './finger-config.js';
export function createVoicePlayer(){let context=null,active=new Set(),cache=new Map();return {
 unlock(ctx){context=ctx},
 async play(path){if(!path||!context)return;try{if(!cache.has(path)){const response=await fetch(path);if(!response.ok)throw new Error('录音加载失败');cache.set(path,await context.decodeAudioData(await response.arrayBuffer()))}const source=context.createBufferSource(),gain=context.createGain(),now=context.currentTime;for(const old of active){old.gain.gain.cancelScheduledValues(now);old.gain.gain.setValueAtTime(old.gain.gain.value,now);old.gain.gain.linearRampToValueAtTime(old.gain.gain.value*pinchSettings.duck,now+pinchSettings.duckSeconds)}source.buffer=cache.get(path);source.connect(gain).connect(context.destination);let entry={source,gain};active.add(entry);source.onended=()=>{active.delete(entry);source.disconnect();gain.disconnect()};source.start()}catch(error){console.warn('录音暂不可用',error)}},
 dispose(){for(const a of active){try{a.source.stop()}catch{}}active.clear()}
}}
