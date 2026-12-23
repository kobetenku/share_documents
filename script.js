// 現在位置の章をナビゲーションに反映する
(function () {
  var links = document.querySelectorAll('.gnav a[data-sec]');
  var map = {};
  links.forEach(function (a) { map[a.dataset.sec] = a; });
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('on'); });
      var a = map[e.target.id];
      if (a) a.classList.add('on');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.chapter').forEach(function (s) { io.observe(s); });
})();
