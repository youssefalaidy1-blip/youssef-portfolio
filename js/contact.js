// Contact only: build the message, copy it, open Telegram.
// The form never sets a price: kind/budget are checked against fixed
// lists (a tampered page value is dropped), and the final price is
// always confirmed by Youssef himself before any payment.
(function () {
  var form = document.getElementById('brief');
  if (!form) return;

  var KINDS = [
    'صفحة هبوط لنشاطي',
    'موقع صغير (كام صفحة)',
    'محتوى سوشيال ميديا',
    'حاجة تانية — هشرحها'
  ];
  var BUDGETS = [
    'لسه مش عارف — قولّي الأسعار',
    'حوالي $25',
    'حوالي $50',
    'حوالي $90 أو أكتر'
  ];
  function pick(list, value, fallback) {
    return list.indexOf(value) !== -1 ? value : fallback;
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = document.getElementById('name').value.trim().slice(0, 80);
    var kind = pick(KINDS, document.getElementById('kind').value, KINDS[3]);
    var budget = pick(BUDGETS, document.getElementById('budget').value, BUDGETS[0]);
    var msg = document.getElementById('msg').value.trim().slice(0, 1000);
    var text = 'أهلًا يوسف، أنا ' + (name || '…') + '\n' +
      'محتاج: ' + kind + '\n' +
      'الميزانية التقريبية: ' + budget + '\n' +
      'التفاصيل: ' + (msg || 'هشرحلك هنا') + '\n' +
      '(عارف إن السعر النهائي إنت اللي بتأكده قبل أي دفع)';
    var done = document.getElementById('done');
    function open() {
      if (done) done.style.display = 'block';
      window.open('https://t.me/youssef_alaidy', '_blank');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(open, open);
    } else { open(); }
  });
})();
