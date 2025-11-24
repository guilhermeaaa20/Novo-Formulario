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
}
