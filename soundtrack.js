/* Dorama: original two-cue adaptive score, no remote calls. */
(function () {
  'use strict';
  const base = document.currentScript ? document.currentScript.src : document.baseURI;
  const url = key => new URL('./assets/music/' + key + '.ogg', base).href;
  const cue = s => /^(?:lake|chapel)$/.test(s) ? 'lustro' : 'odblask';
  let ctx, output, live, scene='forest', enabled=false, duck=false, volume=.64, gen=0;
  let nativeAudio=null, nativeKey='', useNative=false;
  const cache=Object.create(null);
  const target=() => enabled && !document.hidden ? volume*(duck ? .26 : .86) : 0;
  function level() {
    if (ctx && output) {
      const t=ctx.currentTime, p=output.gain;
      p.cancelScheduledValues(t); p.setTargetAtTime(target(), t, duck ? .05 : .15);
    }
    if(nativeAudio) nativeAudio.volume=target();
  }
  function stop(old, fade) {
    if(!old) return;
    const t=ctx.currentTime; old.g.gain.cancelScheduledValues(t);
    old.g.gain.setTargetAtTime(0,t,Math.max(.018,fade/5));
    try { old.s.stop(t+fade+.02); } catch (_) {}
  }
  function silent() {
    gen++; if(nativeAudio) nativeAudio.pause();
    level(); if(live){stop(live,.17);live=null;}
  }
  function htmlPlay() {
    const key=cue(scene);
    if(!nativeAudio || nativeKey!==key) {
      if(nativeAudio)nativeAudio.pause();
      nativeAudio=new Audio(url(key)); nativeKey=key; nativeAudio.loop=true;
      nativeAudio.preload='metadata';
    }
    level();
    if(nativeAudio.paused) { const playing=nativeAudio.play(); if(playing&&playing.catch)playing.catch(()=>{}); }
  }
  function decoded(key) {
    if(!cache[key]) {
      cache[key]=fetch(url(key),{credentials:'same-origin'}).then(r=>{
        if(!r.ok) throw Error('Muzyka: '+r.status); return r.arrayBuffer();
      }).then(bytes=>new Promise((yes,no)=>ctx.decodeAudioData(bytes,yes,no))).catch(e=>{delete cache[key]; throw e;});
    }
    return cache[key];
  }
  async function sync() {
    if(!enabled || document.hidden){silent();return;}
    const current=++gen, key=cue(scene);
    if(useNative) {htmlPlay();return;}
    try {
      if(!ctx) {
        const AC=window.AudioContext||window.webkitAudioContext;
        if(!AC){useNative=true;htmlPlay();return;}
        ctx=new AC(); output=ctx.createGain(); output.gain.value=0; output.connect(ctx.destination);
      }
      // resume() must be requested inside or immediately following a user gesture.
      if(ctx.state!=='running') await ctx.resume();
      if(gen!==current || !enabled || document.hidden)return;
      level(); if(live && live.key===key)return;
      const buffer=await decoded(key);
      if(gen!==current || !enabled || document.hidden)return;
      const t=ctx.currentTime, s=ctx.createBufferSource(), g=ctx.createGain();
      s.buffer=buffer; s.loop=true; s.connect(g); g.connect(output);
      const old=live; let offset=0;
      if(old){ offset=((t-old.start+old.offset)%old.duration)*buffer.duration/old.duration; }
      live={key,s,g,start:t,duration:buffer.duration,offset};
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+(old?1.1:.7));
      s.onended=()=>{try{s.disconnect();g.disconnect();}catch(_){}};
      s.start(t,offset); if(old)stop(old,1.15);
    } catch (e) {
      if(gen!==current || !enabled || document.hidden)return;
      // Browsers without decoder/fetch support still get the local soundtrack.
      if(e && e.name==='NotAllowedError') return;
      if(live) {stop(live,.2);live=null;}
      useNative=true;htmlPlay();
    }
  }
  function wake() {
    if(enabled && !document.hidden && (useNative ? !nativeAudio || nativeAudio.paused : !ctx || ctx.state!=='running')) sync();
  }
  window.addEventListener('pointerdown',wake,{passive:true});
  window.addEventListener('keydown',wake);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){silent(); if(ctx && ctx.state==='running')ctx.suspend().catch(()=>{});}
    else if(enabled)sync();
  });
  window.addEventListener('pagehide',silent);
  window.addEventListener('pageshow',()=>{if(enabled)sync();});
  window.DoramaAudio=Object.freeze({
    setEnabled(on){ enabled=!!on;if(enabled)sync();else silent(); },
    setScene(s){const prev=cue(scene);scene=typeof s==='string'?s:'forest';if(prev!==cue(scene) && enabled)sync();},
    setDucked(on){duck=!!on;level();},
    setVolume(v){v=Number(v);if(Number.isFinite(v)){volume=Math.min(1,Math.max(0,v));level();}}
  });
})();
