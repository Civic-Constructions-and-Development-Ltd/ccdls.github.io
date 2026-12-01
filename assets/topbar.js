/* Rotating top-bar messages: fades between messages every 6 seconds.
   Pauses on hover or keyboard focus, has a pause button, and stays still
   for visitors who prefer reduced motion. */
(function () {
  var box = document.querySelector('.topbar-rotator'); if (!box) return;
  var msgs = box.querySelectorAll('.quote-message'); if (msgs.length < 2) return;
  var btn = box.querySelector('.rotator-pause');
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { if (btn) btn.hidden = true; return; }
  var i = 0, paused = false, hover = false, timer;
  function show(n) {
    msgs.forEach(function (m, k) { var on = k === n; m.classList.toggle('is-active', on); m.setAttribute('aria-hidden', on ? 'false' : 'true'); m.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; }); });
  }
  function tick() { if (!paused && !hover) { i = (i + 1) % msgs.length; show(i); } }
  show(0); timer = setInterval(tick, 6000);
  box.addEventListener('mouseenter', function () { hover = true; });
  box.addEventListener('mouseleave', function () { hover = false; });
  box.addEventListener('focusin', function () { hover = true; });
  box.addEventListener('focusout', function () { hover = false; });
  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () {
      paused = !paused;
      btn.setAttribute('aria-label', paused ? 'Play rotating messages' : 'Pause rotating messages');
      btn.textContent = paused ? '▶' : '❚❚';
    });
  }
})();
