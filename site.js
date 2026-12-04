(function () {
  var frame = document.querySelector("[data-frame]");
  var mark = document.querySelector("[data-mark]");
  var hx = document.querySelector("[data-hx]");
  var vx = document.querySelector("[data-vx]");
  var xEl = document.querySelector("[data-x]");
  var yEl = document.querySelector("[data-y]");
  if (!frame || !mark || !window.matchMedia) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = window.matchMedia("(pointer: coarse)").matches;
  if (reduce || coarse) return;

  function place(clientX, clientY) {
    var rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    var y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    mark.style.left = x + "%";
    mark.style.top = y + "%";
    if (hx) hx.style.top = y + "%";
    if (vx) vx.style.left = x + "%";
    if (xEl) xEl.textContent = "X " + x.toFixed(1);
    if (yEl) yEl.textContent = "Y " + y.toFixed(1);
  }

  frame.addEventListener("pointermove", function (event) {
    place(event.clientX, event.clientY);
  });
})();
