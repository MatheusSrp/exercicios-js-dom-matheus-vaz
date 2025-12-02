function inserirTitulo() {
    let tituloDigitado = document.getElementById("txt-titulo").value;

    document.getElementById("titulo").innerText = tituloDigitado;

    document.getElementById("titulo").style.color = "blue";
    
    document.getElementById("txt-titulo").value = "";
}