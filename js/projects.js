// Projects only: filter cards by type
(function () {
  var buttons = document.querySelectorAll('.filters button');
  var cards = document.querySelectorAll('.proj');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      var f = btn.getAttribute('data-filter');
      cards.forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-type') === f;
        card.classList.toggle('hide', !show);
      });
    });
  });
})();
