(() => {
  'use strict';
  const frame=document.getElementById('content'),audio=document.getElementById('bg-audio'),base=new URL('.',location.href);
  const tracks=(window.NAC_AUDIO||[]).slice();
  let lastTrack=-1,firstPlayed=false,playingOther=false,failed=0;
  function choose(){
    if(!tracks.length)return;
    let n= Math.floor(Math.random()*(tracks.length-(lastTrack<0?0:1)));
    if(lastTrack>=0&&n>=lastTrack)n++;
    lastTrack=tracks.length===1?0:n;
    audio.src=tracks[lastTrack].url;
    if('mediaSession' in navigator&&'MediaMetadata' in window){
      navigator.mediaSession.metadata=new MediaMetadata({title:tracks[lastTrack].title,artist:'שבט הנשיא'});
    }
  }
  function attempt(){
    if(playingOther||document.hidden||!tracks.length)return;
    if(!audio.getAttribute('src'))choose();
    if(audio.paused)audio.play().catch(()=>{});
  }
  if(tracks.length){
    audio.volume=.28;
    audio.addEventListener('playing',()=>{firstPlayed=true;failed=0;});
    audio.addEventListener('ended',()=>{choose();attempt();});
    audio.addEventListener('error',()=>{if(firstPlayed&&++failed<tracks.length){choose();attempt();}else if(!firstPlayed&&++failed<tracks.length)choose();});
    if('mediaSession' in navigator){
      try{navigator.mediaSession.setActionHandler('play',attempt);navigator.mediaSession.setActionHandler('pause',()=>{firstPlayed=true;audio.pause();});navigator.mediaSession.setActionHandler('stop',()=>{firstPlayed=true;audio.pause();});}catch{}
    }
    attempt();
  }
  function safePath(value){try{const u=new URL(value,base);return u.origin===base.origin&&u.pathname.startsWith(base.pathname)&&u.pathname.endsWith('.html')?u:null;}catch{return null;}}
  function syncAddress(){
    try{
      const url=new URL(frame.contentWindow.location.href);
      if(url.origin!==location.origin||!url.pathname.startsWith(base.pathname))return;
      const route=url.pathname.slice(base.pathname.length)+url.search+url.hash;
      const dest=url.pathname.endsWith('/home.html')&&!url.hash?base.pathname:base.pathname+'?page='+encodeURIComponent(route);
      if(location.pathname+location.search+location.hash!==dest)history.replaceState(null,'',dest);
    }catch{}
  }
  const hooked=new WeakSet();
  function wireDocument(){
    try{
      const url=new URL(frame.contentWindow.location.href),doc=frame.contentDocument;
      if(url.pathname.endsWith('/index.html')){frame.contentWindow.location.replace(new URL('home.html?v=20261212',base).href);return;}
      if(!doc||url.origin!==location.origin)return;
      document.title=doc.title||'מאגר הנשיא';syncAddress();
      if(hooked.has(doc))return;hooked.add(doc);
      if(playingOther){playingOther=false;if(firstPlayed)attempt();}
      function kick(e){if(e.isTrusted&&!firstPlayed&&!e.target.closest?.('audio,video,button,input,textarea,select,a[data-youtube]'))attempt();}
      doc.addEventListener('touchend',kick,{capture:true,passive:true});
      doc.addEventListener('pointerup',kick,true);
      doc.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')kick(e);},true);
      doc.addEventListener('click',e=>{
        kick(e);
        const a=e.target.closest('a');if(!a||a.hasAttribute('download')||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
        if(a.hasAttribute('data-youtube')){playingOther=true;audio.pause();return;}
        if(a.target==='_blank')return;
        const u=safePath(a.href);if(u?.pathname.endsWith('/index.html')){e.preventDefault();frame.contentWindow.location.href=new URL('home.html?v=20261212',base).href;}
      });
      doc.addEventListener('play',()=>{playingOther=true;audio.pause();},true);
      frame.contentWindow.addEventListener('hashchange',syncAddress);
    }catch{}
  }
  window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==frame.contentWindow)return;if(e.data?.type==='nac-media-play'){playingOther=true;audio.pause();}else if(e.data?.type==='nac-resume-bg'){playingOther=false;if(firstPlayed)attempt();}});
  frame.addEventListener('load',wireDocument);
  const initial=safePath(new URL(location.href).searchParams.get('page')||'home.html?v=20261212');
  if(initial&&!initial.pathname.endsWith('/index.html')&&frame.src!==initial.href)frame.src=initial.href;
  if(frame.contentDocument?.readyState==='complete')wireDocument();
})();
