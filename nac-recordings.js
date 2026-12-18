'use strict';
(() => {
  const list = document.querySelector('.nac-recordings');
  if (!list) return;
  document.addEventListener('play', (e) => {
    if (!(e.target instanceof HTMLMediaElement)) return;
    const peers = list.contains(e.target) ? document.querySelectorAll('audio,video') : list.querySelectorAll('audio,video');
    for (const peer of peers) if (peer !== e.target && !peer.paused) peer.pause();
  }, true);
  for (const group of list.querySelectorAll('details')) {
    group.addEventListener('toggle', () => {
      if (!group.open) for (const player of group.querySelectorAll('audio,video')) player.pause();
    });
  }
})();
