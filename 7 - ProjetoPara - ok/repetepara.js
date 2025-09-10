// Pega o formulário pelo id
document.getElementById("formNumero").addEventListener("submit", function(event) {
    event.preventDefault(); // Não deixa a página recarregar

    // Pega o número digitado e converte para inteiro
    let numero = parseInt(document.getElementById("numero").value);

    // Área onde o resultado será mostrado
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // Limpa resultados anteriores

    // Valida se é um número
    if (isNaN(numero)) {
        resultado.textContent = "⚠️ Por favor, digite um número válido.";
        return;
    }

    // String para acumular os números
    let saida = "########### RESULTADO #############<br><br>";

    // Estrutura de repetição "para" (for), como no PHP
    for (let x = numero; x <= 10; x++) {
        saida += x + "<br>";
    }

    // Mostra o resultado na tela
    resultado.innerHTML = saida;
});
