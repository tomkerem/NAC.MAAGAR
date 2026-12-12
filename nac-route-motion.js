(() => {
 'use strict';
 const content=document.getElementById('content'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let running, last='';
 function enter(){
   const doc=content.contentDocument; if(!doc || !doc.body || doc.location.href==='about:blank')return;
   const route=doc.location.pathname+doc.location.search;
   if(route===last)return; last=route;
   if(reduce.matches || typeof content.animate!=='function')return;
   running?.cancel();
   running=content.animate([{opacity:.7,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:200,easing:'cubic-bezier(.2,.75,.25,1)'});
 }
 content.addEventListener('load',enter);
 if(content.contentDocument?.readyState==='complete')enter();
 reduce.addEventListener?.('change',()=>{if(reduce.matches)running?.cancel();});
})();
