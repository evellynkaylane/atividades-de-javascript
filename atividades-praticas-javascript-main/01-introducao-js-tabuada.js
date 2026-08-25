//Variavel: guarda o numero escolhido
//pode muda por isso usamos let
let numero = 5;

document.getElementById("btnGerar").addEventListener("click", function() {
    //converte de texto para numero
    numero = number(document.getElementById("numero").value);
    const listra = document.getElementById("resultao");
    lista.innerHTML = ""; //limpa o resultado anterior 
    //Loop: repete de 1 até 10, 
    //usando o operador de multiplicação
    for(let i = 1; i <=10; i++){
        const item = document.createElement("li");
        itemm.textContent = `${numero} x ${i} = ${numero * i}`;
        lista.appendChild(item);
    }
}