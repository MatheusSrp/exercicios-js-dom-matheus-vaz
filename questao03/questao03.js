function cadastrarUsuario() {
    // Capturar o valor digitado em cada campo do formulario usando getElementById
    // Montar uma frase dentro de <p> com os valores capturados
    // Definir cor do texto para verde e o tamanho da fonte para 24px
    var nome = document.getElementById("nome").value;
    var dataNascimento = document.getElementById("dataNasc").value;
    var rua = document.getElementById("rua").value;
    var numero = document.getElementById("numero").value;
    var cidade = document.getElementById("cidade").value;
    var estado = document.getElementById("uf").value;
    var resultado = document.getElementById("resultado");

    var frase = "Olá, meu nome é " + nome + ", nasci em " + dataNascimento + 
                " e moro na rua " + rua + ", do número " + numero + 
                ", na cidade de " + cidade + ", estado " + estado + ".";
    resultado.innerHTML = frase;
    resultado.style.color = "green";
    resultado.style.fontSize = "24px";
}