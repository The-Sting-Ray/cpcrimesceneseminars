(function () {
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (!form) return;
  var TO = 'cpcrimescene@gmail.com';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    if (data.get('_gotcha')) return;

    // Form service not configured yet: fall back to the visitor's email app.
    if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
      var body = 'Organization: ' + data.get('organization') + '\n' +
                 'Email: ' + data.get('email') + '\n\n' + data.get('message');
      window.location.href = 'mailto:' + TO +
        '?subject=' + encodeURIComponent(data.get('_subject')) +
        '&body=' + encodeURIComponent(body);
      return;
    }

    status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error();
        form.reset();
        status.textContent = 'Thank you! We will contact you as soon as possible.';
      })
      .catch(function () {
        status.innerHTML = 'Sorry, something went wrong. Please email <a href="mailto:' + TO + '">' + TO + '</a> or call (314) 780-0863.';
      });
  });
})();
