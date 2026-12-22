/* Dorama · episode player. No network, toolchain or account required by the engine. */
(() => {
  'use strict';
  function boot() {
    const $ = id => document.getElementById(id);
    const listen = (id, event, fn) => { if ($(id)) $(id).addEventListener(event, fn); };
    const visible = (id, yes) => { if ($(id)) $(id).hidden = !yes; };
    const put = (id, value) => { if ($(id)) $(id).textContent = value; };
    const data = window.STORY, nodes = data && data.nodes;
    const valid = id => typeof id === 'string' && nodes && Object.prototype.hasOwnProperty.call(nodes,id);
    if (!data || !valid(data.start)) {
      put('save-status','Nie udało się wczytać odcinka. Odśwież stronę.');
      if ($('new-game')) $('new-game').disabled = true;
      return;
    }
    const SAVE = 'dorama.ep1.progress.v1', BACKUP = SAVE + '.previous', PREFS = 'dorama.player.settings.v1';
    const places = {forest:'Las',school:'Szkoła',library:'Biblioteka',chapel:'Kaplica',lake:'Jezioro'};
    const metricNames = {trust:'Zaufanie',courage:'Odwaga'};
    const get = key => { try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; } };
    const has = (obj, val) => Object.prototype.hasOwnProperty.call(obj,val);
    function options(n) { return Array.isArray(n.choices) ? n.choices : []; }
    const prefsRaw = get(PREFS) || {};
    const prefs = {music:prefsRaw.music !== false, voice:prefsRaw.voice === true,
      voiceURI:typeof prefsRaw.voiceURI === 'string' ? prefsRaw.voiceURI : '',
      motion:typeof prefsRaw.motion === 'boolean' ? prefsRaw.motion : !window.matchMedia('(prefers-reduced-motion: reduce)').matches};
    function savePrefs() {try {localStorage.setItem(PREFS,JSON.stringify(prefs));}catch(_){}}
    function applyEffect(stats,effect) {
      if (!effect) return;
      for (const k of Object.keys(metricNames)) if (Number.isFinite(effect[k])) stats[k] += effect[k];
    }
    function allowed(c,stats) {
      return !!c && valid(c.next) && (!c.requires || Object.keys(metricNames).every(k => !has(c.requires,k) || stats[k] >= c.requires[k]));
    }
    /* Store only visited edges. Derive statistics and the transcript from trusted story data. */
    function restore(saved) {
      if (!saved || saved.version !== 1 || !Array.isArray(saved.path) || !saved.path.length || saved.path.length>1024 || saved.path[0]?.id!==data.start) return null;
      const stats = {trust:0,courage:0}, path = [{id:data.start,via:null}];
      for (const row of saved.path.slice(1)) {
        const prev = nodes[path[path.length-1].id];
        if (!row || !valid(row.id)) return null;
        if (row.via === null) {
          if (prev.next !== row.id || options(prev).length) return null;
        } else {
          const c = options(prev)[row.via];
          if (!Number.isInteger(row.via) || !allowed(c,stats) || c.next !== row.id) return null;
          applyEffect(stats,c.effect);
        }
        path.push({id:row.id,via:row.via});
      }
      return {path,stats};
    }
    let run = restore(get(SAVE)) || restore(get(BACKUP)), view='home', saved=true;
    const current = () => run && nodes[run.path[run.path.length-1].id];
    function save() {
      if (!run) return;
      const packet=JSON.stringify({version:1,path:run.path});
      try {
        const old=localStorage.getItem(SAVE);
        // Keep the last known playable checkpoint if a browser write gets interrupted.
        if (old && old!==packet) {try {if(restore(JSON.parse(old))) localStorage.setItem(BACKUP,old);}catch(_){}}
        localStorage.setItem(SAVE,packet);
        saved=true;
      } catch(_) {saved=false;}
      put('save-status',saved?'Zapisano na tym urządzeniu':'Zapis niedostępny w tej przeglądarce');
    }
    const audio = (method,value) => { try {const s=window.DoramaAudio;if(s && typeof s[method]==='function'){const v=s[method](value);if(v && typeof v.catch==='function')v.catch(()=>{});}} catch(_){} };
    const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
    const voices = () => {try{return synth ? synth.getVoices().filter(v=>(/^pl(?:[-_]|$)/i).test(v.lang)) : [];}catch(_){return [];}};
    const voiceScore=v=>(/natural|neural|premium|enhanced|wavenet|google/i.test(v.name)?100:0)+(v.localService?5:0)+(v.default?2:0);
    function sortedVoices(){return voices().sort((a,b)=>voiceScore(b)-voiceScore(a)||a.name.localeCompare(b.name));}
    let voiceToken=0, clip=null, spoken=null, readingError='', waiting=false;
    const clipUrl=id=>Object.prototype.hasOwnProperty.call(window.DoramaVoiceClips||{},id) ? window.DoramaVoiceClips[id] : null;
    function stopVoice() {
      ++voiceToken; waiting=false; spoken=null;
      if(clip){clip.onended=clip.onerror=null;clip.pause();clip=null;}
      try {synth?.cancel();}catch(_){}
      audio('setDucked',false);
    }
    function showVoices() {
      const vs=sortedVoices(),sel=$('voice-select'),clips=Object.keys(window.DoramaVoiceClips||{}).length>0;
      if (sel) {
        const opt=document.createElement('option');opt.value='';opt.textContent='Dobieraj głos automatycznie';
        sel.replaceChildren(opt);
        for (const v of vs) {const o=document.createElement('option');o.value=v.voiceURI;o.textContent=v.name;sel.append(o);}
        sel.value=vs.some(v=>v.voiceURI===prefs.voiceURI)?prefs.voiceURI:'';
        sel.disabled=!vs.length;
      }
      put('voice-note',readingError || (clips?'Dialogi z nagraniem są odtwarzane w pierwszej kolejności.':vs.length?'Polskie głosy z tego urządzenia. Napisy zawsze zostają na ekranie.':synth?'Brak polskiego głosu na liście urządzenia. Możesz dodać polski głos w ustawieniach syntezy mowy telefonu.':'Ta przeglądarka nie obsługuje głosu. Dialogi są dostępne jako napisy.'));
    }
    function speak(allowClip=true) {
      stopVoice();readingError='';
      if(view!=='play'||!prefs.voice||document.hidden||document.querySelector('dialog[open]')) return;
      const n=current(), id=run.path[run.path.length-1].id, token=voiceToken;
      const end=()=>{if(token===voiceToken){audio('setDucked',false);spoken=null;clip=null;}};
      if (allowClip && clipUrl(id)) {
        try {
          clip=new Audio(clipUrl(id));clip.onended=end;
          clip.onerror=()=>{if(token===voiceToken)speak(false);};audio('setDucked',true);
          clip.play().catch(()=>{if(token===voiceToken)speak(false);});return;
        }catch(_){}
      }
      if (!synth || !window.SpeechSynthesisUtterance) return;
      const vs=sortedVoices();
      if (!vs.length) {waiting=true;showVoices();return;}
      const u=new SpeechSynthesisUtterance(n.text);
      let pick=vs.find(v=>v.voiceURI===prefs.voiceURI);
      if(!pick) {
        const re=n.speaker==='Milan'?/Marek|Adam|Jacek|Piotr|Tomasz|Krzysztof|Rafal|Rafał/i:
            n.speaker==='Iga'?/Zofia|Ewa|Maja|Magda|Paulina|Agnieszka/i:/Agnieszka|Paulina|Zofia|Ewa|Maja|Anna/i;
        pick=vs.find(v=>re.test(v.name)) || vs[n.speaker==='Milan'&&vs.length>1?1:0];
      }
      u.voice=pick;u.lang=pick.lang || 'pl-PL';u.rate=n.speaker==='Narrator'?0.93:1.0;u.pitch=1;spoken=u;
      u.onend=end;u.onerror=()=>{if(token===voiceToken){end();readingError='Głos nie został odtworzony. Spróbuj wybrać inny głos w ustawieniach.';showVoices();}};
      audio('setDucked',true);try{synth.speak(u);}catch(_){end();}
    }
    synth?.addEventListener?.('voiceschanged',()=>{showVoices();if(waiting&&voices().length)speak();});
    function flagView(name) {
      view=name;document.body.dataset.view=name;visible('home',name==='home');visible('play',name==='play');
      visible('continue-game',!!run);
      document.body.dataset.motion=prefs.motion?'on':'off';
    }
    function showHome() {
      stopVoice();audio('setEnabled',false);flagView('home');
      document.body.dataset.scene='forest';document.body.dataset.speaker='Narrator';
    }
    function choiceButton(c,i) {
      const b=document.createElement('button');b.type='button';b.className='choice';b.dataset.choice=String(i);
      b.textContent=c.label;b.addEventListener('click',()=>step(i));return b;
    }
    function draw(doFocus=true) {
      flagView('play');
      const n=current(), ending=!n.next&&!options(n).length;
      document.body.dataset.scene=n.scene;document.body.dataset.speaker=n.speaker;
      put('place',n.location||places[n.scene]||n.scene);put('speaker',n.speaker);put('line',n.text);
      const list=$('choices');list.replaceChildren();
      for(const [i,c] of options(n).entries())if(allowed(c,run.stats))list.append(choiceButton(c,i));
      visible('choices',list.childElementCount>0);visible('next',!!n.next||ending);
      if($('next')){const b=$('next');b.setAttribute('aria-label',ending?'Wróć do menu głównego':'Czytaj dalej');const label=b.querySelector('[data-next-label]');if(label) label.textContent=ending?'Wróć do menu':'Dalej';else b.textContent=ending?'Wróć do menu':'Dalej';}
      visible('ending',ending);if(ending)put('ending',typeof n.ending==='string'?n.ending:'Koniec odcinka 01');
      audio('setScene',n.scene);save();speak();
      if(doFocus) $('line')?.focus({preventScroll:true});
    }
    function begin() {
      run={path:[{id:data.start,via:null}],stats:{trust:0,courage:0}};
      audio('setEnabled',prefs.music);draw();
    }
    function resume() {if(run){audio('setEnabled',prefs.music);draw();}}
    function step(i) {
      if(view!=='play'||document.querySelector('dialog[open]'))return;
      const n=current(),choices=options(n);
      if(run.path.length>=1024)return;
      if(i===null&&!choices.length&&!n.next){showHome();$('continue-game')?.focus();return;}
      const c=i===null?null:choices[i], target=c?c.next:n.next;
      if((i===null&&choices.length)||(i!==null&&!allowed(c,run.stats))||!valid(target))return;
      if(c)applyEffect(run.stats,c.effect);
      run.path.push({id:target,via:i});draw();
    }
    function modal(id,open) {
      const el=$(id);if(!el)return;
      if(open){stopVoice();if(!el.open)el.showModal();}else if(el.open)el.close();
    }
    function showHistory() {
      if(!run)return;
      const list=$('history-list');if(!list)return;list.replaceChildren();
      for(let i=0;i<run.path.length;i++){
        const row=run.path[i],n=nodes[row.id],li=document.createElement('li');
        if(i>0&&row.via!==null){
          const c=nodes[run.path[i-1].id].choices[row.via],tag=document.createElement('p');
          tag.className='history-choice';tag.textContent='Twój wybór: '+c.label;li.append(tag);
        }
        const by=document.createElement('strong');by.textContent=n.speaker+': ';
        li.append(by,document.createTextNode(n.text));list.append(li);
      }
      modal('history',true);
    }
    listen('new-game','click',()=>run?modal('restart-dialog',true):begin());
    listen('restart-yes','click',()=>{modal('restart-dialog',false);begin();});
    listen('restart-no','click',()=>modal('restart-dialog',false));
    listen('continue-game','click',resume);listen('home-btn','click',()=>{showHome();$('continue-game')?.focus();});
    listen('next','click',()=>step(null));
    listen('history-btn','click',showHistory);listen('history-close','click',()=>modal('history',false));
    listen('settings-btn','click',()=>{showVoices();modal('settings',true);});
    listen('settings-close','click',()=>modal('settings',false));
    for (const id of ['settings','history'])listen(id,'close',()=>{if(view==='play'&&!document.hidden)speak();});
    for(const [id,key] of [['voice','voice'],['music','music'],['reduce-motion','motion']]){
      const el=$(id);if(!el)continue;el.checked=key==='motion'?!prefs.motion:prefs[key];
      el.addEventListener('change',()=>{
        prefs[key]=key==='motion'?!el.checked:el.checked;savePrefs();
        if(key==='music')audio('setEnabled',view==='play'&&prefs.music);
        if(key==='voice'){if(!prefs.voice)stopVoice();showVoices();}
        if(key==='motion')document.body.dataset.motion=prefs.motion?'on':'off';
      });
    }
    listen('voice-select','change',e=>{prefs.voiceURI=e.target.value;readingError='';savePrefs();});
    document.addEventListener('visibilitychange',()=>{if(document.hidden){stopVoice();} });
    window.addEventListener('pagehide',stopVoice);
    showVoices();showHome();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
