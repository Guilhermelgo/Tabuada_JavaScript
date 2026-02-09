const botao = document.getElementById('botao');
const imput = document.getElementById('numero_escolha');

const multiplicar = (event) =>{

if (event.type === "keydown" && event.key !== "Enter") return

event.preventDefault()


const numero = Number(document.getElementById('numero_escolha').value);
const quadro = document.getElementById("quadro"); 
quadro.innerHTML='';



for(var a =1 ; a <11 ; a++){

    let resposta =numero*a;
    
    quadro.innerHTML +=`${numero} x ${a} = ${resposta}<br>`;
    
     
}

}

const numero_escolha = document.querySelector("#numero_escolha");

numero_escolha.addEventListener("keydown",multiplicar);

botao.addEventListener('click',multiplicar);





