/* Row-first "masonry" layout for the paper and talk lists.
   The newest item sits top left, the next one to its right, and so on; each further item
   goes into whichever column is currently shortest, so the columns stay balanced.
   The HTML keeps its original order (newest first), so screen readers, keyboard order and
   #anchors are unchanged. Without JavaScript the lists fall back to plain CSS columns.
   A list opts in with data-masonry="<minimum column width in em>". */
(function () {
  var lists = Array.prototype.slice.call(document.querySelectorAll('[data-masonry]'));
  if (!lists.length) return;

  function layout(list) {
    var items = Array.prototype.slice.call(list.children);
    var fs = parseFloat(getComputedStyle(list).fontSize);
    var minW = parseFloat(list.getAttribute('data-masonry')) * fs;
    var gap = 2.4 * fs;
    var W = list.clientWidth;
    var n = Math.max(1, Math.floor((W + gap) / (minW + gap)));

    if (n === 1) {                       // phones: plain single column
      list.classList.remove('masonry-on');
      list.style.height = '';
      items.forEach(function (it) { it.style.width = ''; it.style.transform = ''; });
      return;
    }
    list.classList.add('masonry-on');
    var colW = (W - gap * (n - 1)) / n;
    var heights = [];
    for (var i = 0; i < n; i++) heights.push(0);
    items.forEach(function (it) {
      it.style.width = colW + 'px';
      var c = heights.indexOf(Math.min.apply(null, heights));   // shortest column, leftmost on ties
      it.style.transform = 'translate(' + (c * (colW + gap)) + 'px,' + heights[c] + 'px)';
      heights[c] += it.offsetHeight + parseFloat(getComputedStyle(it).marginBottom);
    });
    list.style.height = Math.max.apply(null, heights) + 'px';
  }

  var widths = new Map();
  function layoutAll(force) {
    lists.forEach(function (list) {
      var w = list.clientWidth;
      if (force || widths.get(list) !== w) { widths.set(list, w); layout(list); }
    });
  }

  function toHash() {                     // keep links like /research/#lighthouse on target
    if (!location.hash) return;
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
  layoutAll(true);
  toHash();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layoutAll(true); toHash(); });
  window.addEventListener('load', function () { layoutAll(true); });
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function () { layoutAll(false); });
    lists.forEach(function (list) { ro.observe(list); });
  } else {
    window.addEventListener('resize', function () { layoutAll(false); });
  }
})();
