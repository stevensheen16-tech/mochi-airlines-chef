'use strict';
// One audio clock for both loops and short synthesized cues. No network calls
// on the cooking path, and a missed audio load never blocks the game.
const flightAudio=(()=>{
 let context,musicBus,fxBus,noise,current,hidden=false;
 let scene='window',music=true,effects=true,paused=false,requested='',pending=0;
 const buffers=new Map(),loading=new Map(),lastCue=new Map(),offsets={window:0,tray:0};
 function unlock(){
  if(hidden||(!music&&!effects))return;
  try{
   if(!context){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    context=new Audio();
    musicBus=context.createGain();fxBus=context.createGain();
    musicBus.connect(context.destination);fxBus.connect(context.destination);
    noise=context.createBuffer(1,Math.ceil(.4*context.sampleRate),context.sampleRate);
    const samples=noise.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
   }
   if(context.state!=='running')context.resume().catch(()=>{});
  }catch{ return }
 }
 function load(track){
  if(buffers.has(track))return Promise.resolve(buffers.get(track));
  if(!loading.has(track)){
   const request=fetch('music/'+track+'.mp3').then(r=>{
    if(!r.ok)throw Error('music unavailable');
    return r.arrayBuffer()
   }).then(data=>context.decodeAudioData(data)).then(buf=>{
    buffers.set(track,buf);return buf
   }).finally(()=>loading.delete(track));
   loading.set(track,request)
  }
  return loading.get(track)
 }
 function fade(param,value,time){
  const at=context.currentTime;
  const before=param.value;
  param.cancelScheduledValues(at);
  param.setValueAtTime(before,at);param.linearRampToValueAtTime(value,at+time)
 }
 function stop(seconds){
  if(!current)return;
  const {src,gain,track,start}=current;
  offsets[track]=Math.max(0,context.currentTime-start)%src.buffer.duration;
  fade(gain.gain,0,seconds);src.stop(context.currentTime+seconds+.02);current=null
 }
 function sync(){
  if(!context)return;
  const next=music&&!paused&&!hidden?scene:'';
  if(requested===next)return;
  requested=next;
  const token=++pending;
  if(!next){stop(.16);return}
  if(current?.track===next)return;
  load(next).then(buffer=>{
   if(token!==pending)return;
   stop(.55);
   const src=context.createBufferSource(),gain=context.createGain(),t=context.currentTime;
   src.buffer=buffer;src.loop=true;src.connect(gain);gain.connect(musicBus);
   gain.gain.setValueAtTime(0,t);
   gain.gain.linearRampToValueAtTime(next==='tray'?.205:.27,t+.58);
   src.start(t,offsets[next]);current={src,gain,track:next,start:t-offsets[next]}
  }).catch(()=>{if(token===pending){requested='';stop(.22)}})
 }
 function configure(m,s){
  music=m;effects=s;
  if(context)fade(fxBus.gain,effects?1:0,.018);
  sync()
 }
 function show(track,hold=false){scene=track;paused=hold;sync()}
 function background(off){
  hidden=off;
  if(!context)return;
  if(hidden){context.suspend().catch(()=>{})}
  else if(!paused&&(music||effects)){unlock();sync()}
 }
 function tone(f,t,len,vol,end=f,type='sine',attack=.006){
  const o=context.createOscillator(),g=context.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);
  if(end!==f)o.frequency.exponentialRampToValueAtTime(end,t+len);
  g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(vol,t+attack);
  g.gain.exponentialRampToValueAtTime(.00001,t+len);
  o.connect(g);g.connect(fxBus);o.start(t);o.stop(t+len+.01)
 }
 function bell(f,t,len=.68,vol=.091){
  tone(f,t,len,vol);
  tone(f*2.005,t,len*.57,vol*.21);
  tone(f*3.03,t,len*.33,vol*.065)
 }
 function air(t,len,freq,end,volume){
  const src=context.createBufferSource(),filter=context.createBiquadFilter(),g=context.createGain();
  src.buffer=noise;filter.type='bandpass';filter.Q.value=.85;
  filter.frequency.setValueAtTime(freq,t);filter.frequency.exponentialRampToValueAtTime(end,t+len);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+len*.29);g.gain.exponentialRampToValueAtTime(.00001,t+len);
  src.connect(filter);filter.connect(g);g.connect(fxBus);src.start(t);src.stop(t+len)
 }
 function chirp(t){
  // A soft up-and-down kitten call on the last delivery of each group.
  for(const h of [1,2,3]){
   const o=context.createOscillator(),g=context.createGain(),level=[0,.047,.032,.012][h];
   o.frequency.setValueAtTime(510*h,t);o.frequency.exponentialRampToValueAtTime(880*h,t+.087);
   o.frequency.exponentialRampToValueAtTime(455*h,t+.31);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.069);g.gain.linearRampToValueAtTime(level*.68,t+.15);
   g.gain.exponentialRampToValueAtTime(.0001,t+.32);
   o.connect(g);g.connect(fxBus);o.start(t);o.stop(t+.34)
  }
 }
 const waits={ready:.34,warning:.6,burn:.45,miss:.45,drink:.09,cook:.09,serve:.09};
 function cue(id){
  if(!effects||hidden||!context||context.state==='closed')return;
  const t=context.currentTime+.008;
  if(t-(lastCue.get(id)??-10)<(waits[id]||.048))return;
  lastCue.set(id,t);
  function notes(list,step,amp=.084,dur=.48){list.forEach((n,i)=>bell(n,t+i*step,dur,amp))}
  if(['ready','warning','win','lose','takeoff','batch'].includes(id)){
   const a=musicBus.gain;
   fade(a,.42,.036);
   a.setValueAtTime(.42,t+(id==='win'?1.1:.35));a.linearRampToValueAtTime(1,t+(id==='win'?1.7:.72))
  }
  switch(id){
   case 'tap':tone(540,t,.105,.064,380);break;
   case 'cook':tone(235,t,.132,.102,195,'triangle');air(t+.027,.24,4100,1600,.047);break;
   case 'drink':tone(330,t,.143,.083,620);tone(520,t+.065,.14,.068,1030);break;
   case 'ready':bell(1046.5,t,.81,.112);bell(1318.5,t+.102,.79,.087);break;
   case 'warning':for(const d of [0,.18])tone(880,t+d,.185,.118,690,'triangle');break;
   case 'burn':air(t,.32,4000,670,.09);tone(292,t,.39,.117,124,'triangle');break;
   case 'pack':tone(555,t,.115,.09,360);tone(820,t+.027,.15,.045,705);break;
   case 'combine':notes([523,659,987],.062);break;
   case 'wrong':case 'miss':tone(370,t,.25,.084,215,'triangle');tone(294,t+.09,.28,.061,180);break;
   case 'serve':tone(690,t,.16,.076,845);break;
   case 'sale':notes([784,1047],.074,.074,.42);break;
   case 'last':bell(1047,t,.39,.068);chirp(t+.11);break;
   case 'reward':notes([784,1047,1318,1568],.078,.077);break;
   case 'cabin':case 'galley':air(t,.32,id==='cabin'?480:1550,id==='cabin'?1550:480,.062);break;
   case 'batch':notes([659,988],.13,.074,.72);break;
   case 'takeoff':notes([659,880,1318],.126,.084,.8);break;
   case 'win':notes([523,659,784,1047,988,1047,1318],.11,.092,.76);bell(784,t+.66,1,.066);break;
   case 'lose':notes([659,587,523,392],.155,.07,.76);break;
  }
 }
 return {unlock,configure,show,background,cue,sync}
})();
