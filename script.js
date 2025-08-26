// Alternar alto contraste
document.getElementById("alto-contraste").addEventListener("click", () => {
  document.body.classList.toggle("contraste");
});

// Acessibilidade extra: alerta ao enviar formulário
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Mensagem enviada com sucesso! Obrigado pelo contato.");
});
