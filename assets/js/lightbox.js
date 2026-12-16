(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('#gallery a'));
  var box = document.getElementById('lightbox');
  if (!links.length || !box) return;
  var img = box.querySelector('img');
  var i = 0;
  function show(n) { i = (n + links.length) % links.length; img.src = links[i].href; box.classList.add('open'); }
  function hide() { box.classList.remove('open'); img.src = ''; }
  links.forEach(function (a, n) { a.addEventListener('click', function (e) { e.preventDefault(); show(n); }); });
  box.querySelector('.close').onclick = hide;
  box.querySelector('.prev').onclick = function () { show(i - 1); };
  box.querySelector('.next').onclick = function () { show(i + 1); };
  box.addEventListener('click', function (e) { if (e.target === box) hide(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') hide();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
