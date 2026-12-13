(function () {
  'use strict';
  var y = document.querySelectorAll('.js-year');
  for (var i = 0; i < y.length; i++) { y[i].textContent = new Date().getFullYear(); }

  var form = document.getElementById('whatsapp-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (id) { return (document.getElementById(id).value || '').trim(); };
      var text = 'Hello Pro2col Realty,\n\n' +
        'Name: ' + v('name') + '\n' +
        'Phone: ' + v('phone') + '\n' +
        'Interested in: ' + v('interest') + '\n\n' +
        v('message');
      window.open('https://wa.me/2348062454746?text=' + encodeURIComponent(text), '_blank');
    });
  }
})();
