import {FilesetResolver,HandLandmarker} from '../vendor/mediapipe/vision_bundle.mjs';
export async function startHandTracking(video,{onFrame,onError}){
 let model,stopped=false,frameId=0,lastTime=-1;const frame=document.createElement('canvas'),ctx=frame.getContext('2d');
 try{const files=await FilesetResolver.forVisionTasks(new URL('../vendor/mediapipe/wasm',import.meta.url).href);const options={baseOptions:{modelAssetPath:new URL('../vendor/mediapipe/hand_landmarker.task',import.meta.url).href},runningMode:'VIDEO',numHands:2};
 try{model=await HandLandmarker.createFromOptions(files,{...options,baseOptions:{...options.baseOptions,delegate:'GPU'}})}catch{model=await HandLandmarker.createFromOptions(files,options)}
 }catch(error){onError(error);return null}
 function tick(now){if(stopped)return;try{if(video.readyState>=2&&video.currentTime!==lastTime&&video.videoWidth&&video.videoHeight){lastTime=video.currentTime;if(frame.width!==video.videoWidth||frame.height!==video.videoHeight){frame.width=video.videoWidth;frame.height=video.videoHeight}ctx.drawImage(video,0,0);const result=model.detectForVideo(frame,now);onFrame({landmarks:result.landmarks,handedness:result.handednesses,videoWidth:frame.width,videoHeight:frame.height})}}catch(error){stopped=true;model.close();onError(error);return}frameId=requestAnimationFrame(tick)}frameId=requestAnimationFrame(tick);
 return {stop(){stopped=true;cancelAnimationFrame(frameId);model?.close()}};
}
