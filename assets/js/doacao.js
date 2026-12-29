/* ARATICUM - botão de doação (reutilizável)
   Na versão atual a doação fica "em definição": sem _data/doacao.yml nem chave PIX.
   O modal abre com a mensagem de "em definição". A cópia da chave e os valores
   só existiriam se houvesse _data/doacao.yml preenchido. */
(function () {
  var modal = document.getElementById("donate-modal");
  if (!modal) return;

  function open() { modal.classList.add("open"); document.body.style.overflow = "hidden"; }
  function close() { modal.classList.remove("open"); document.body.style.overflow = ""; }

  // Qualquer botão com a classe .js-donate abre o modal
  document.querySelectorAll(".js-donate").forEach(function (b) { b.addEventListener("click", open); });
  var closeBtn = modal.querySelector(".close");
  if (closeBtn) closeBtn.addEventListener("click", close);
  modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  // Copiar chave PIX (só existe se _data/doacao.yml estiver preenchido)
  var copy = document.getElementById("donate-copy");
  var key = document.getElementById("donate-key");
  if (copy && key) {
    copy.addEventListener("click", function () {
      var valor = key.textContent.trim();
      function done() {
        copy.textContent = "Copiado!";
        copy.classList.add("copied");
        setTimeout(function () { copy.textContent = "Copiar"; copy.classList.remove("copied"); }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(valor).then(done, fallback);
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = valor; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }

  // Valores sugeridos (somente visuais / informativos)
  document.querySelectorAll("#donate-modal .amounts button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("#donate-modal .amounts button").forEach(function (x) { x.style.background = ""; });
      b.style.background = "var(--terra)"; b.style.color = "#fff";
    });
  });
})();
