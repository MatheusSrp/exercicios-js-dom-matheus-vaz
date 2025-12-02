function mudarForma() {
    let forma = document.getElementById("forma");
    let botao = document.getElementById("btn-forma");

    if (forma.style.borderRadius === "50%") {
        forma.style.borderRadius = "0%";
        botao.innerText = "Retornar Forma Original";
    } else {
        forma.style.borderRadius = "50%";
        botao.innerText = "Mudar Forma";
    }
    
}