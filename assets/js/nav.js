/* ARATICUM - menu mobile */
(function () {
  var t = document.querySelector(".nav-toggle");
  var n = document.querySelector(".main-nav");
  if (!t || !n) return;
  t.addEventListener("click", function () { n.classList.toggle("open"); });
  n.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { n.classList.remove("open"); });
  });
})();
