// Home only: Cairo clock in the hero
(function () {
  var el = document.getElementById('cairo-time');
  if (!el) return;
  function tick() {
    try {
      el.textContent = new Intl.DateTimeFormat('ar-EG', {
        timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit'
      }).format(new Date());
    } catch (e) { el.textContent = ''; }
  }
  tick();
  setInterval(tick, 30000);
})();
