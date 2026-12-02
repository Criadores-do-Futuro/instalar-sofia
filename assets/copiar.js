// Botão "Copiar" ao lado de cada comando. O texto do botão confirma a cópia por 2 segundos.
document.querySelectorAll(".copiar").forEach(function (botao) {
  var original = botao.textContent;
  botao.addEventListener("click", function () {
    var codigo = botao.parentElement.querySelector("code").textContent;
    var pronto = function () {
      botao.textContent = botao.dataset.copiado || "OK";
      setTimeout(function () { botao.textContent = original; }, 2000);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(codigo).then(pronto, function () {});
    } else {
      var area = document.createElement("textarea");
      area.value = codigo;
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); pronto(); } catch (e) {}
      document.body.removeChild(area);
    }
  });
});
