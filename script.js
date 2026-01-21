const botao = document.getElementById("botaoContato");
const campoTexto = document.getElementById("infoContato");

botao.addEventListener("click", function() {
    // A mágica acontece aqui dentro!
    campoTexto.textContent = "Rodrigo Silva\nEmail: rodrigo.silva@example.com\nTelefone: (11) 98765-4321";
});