// Contact only: build the message, copy it, open Telegram
(function () {
  var form = document.getElementById('brief');
  if (!form) return;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = document.getElementById('name').value.trim();
    var kind = document.getElementById('kind').value;
    var budget = document.getElementById('budget').value;
    var msg = document.getElementById('msg').value.trim();
    var text = 'أهلًا يوسف، أنا ' + (name || '…') + '\n' +
      'محتاج: ' + kind + '\n' +
      'الميزانية التقريبية: ' + budget + '\n' +
      'التفاصيل: ' + (msg || 'هشرحلك هنا');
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
