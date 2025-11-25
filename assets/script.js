function mascararTelefone(input) {
    let valor = input.value;

    // Remove tudo que não for número
    valor = valor.replace(/\D/g, "");

    // Aplica máscara: 00 0000-0000
    if (valor.length > 2 && valor.length <= 6) {
        valor = valor.replace(/(\d{2})(\d+)/, "$1 $2");
    } else if (valor.length > 6) {
        valor = valor.replace(/(\d{2})(\d{4})(\d+)/, "$1 $2-$3");
    }

    input.value = valor;
};
document.getElementById("meuFormulario").addEventListener("submit", function(event) {
    event.preventDefault(); // impede o envio automático

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const cidade = document.getElementById("cidade").value.trim();

    if (nome !== "" && email !== "" && telefone !== "") {
        alert("Formulário enviado!");
    } 
    else {
        alert("Por favor, preencha todos os campos.");
    };
});

