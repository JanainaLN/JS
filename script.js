let titulo = document.querySelector("h1")

function alterarTituloPrincipal(){
    titulo.innerText = "Fui alterado pelo botão"
}
let botao = document.querySelector("button")
botao. addEventListener("click", alterarTituloPrincipal)

