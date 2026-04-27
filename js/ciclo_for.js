const btnEjecutar = document.querySelector("#btnEjecutar");
const valor1 = document.querySelector("#txtValor1");
const valor2 = document.querySelector("#txtValor2");
const incremento = document.querySelector("#txtIncremento");

function llamarFunciones(){
    generarContinuos();
    numerosDescendentes();
}

function generarContinuos(e){
    for(let i = 1; i<=10;i++){
        console.log(i);
    }   
}

function numerosDescendentes(e){
    console.log("numeros descendentes");
    for(let i = 10; i>=1; i--){
        console.log(i);
    }
}

function incremento2(e){
    for(let j = 2; j<=20; j+=2){
        console.log(j);
    }
}

function decremento8(e){
    for(let i = 1000; i>=600; i-=8){
        console.log(i);
    }
}
function generarNumeros(e){
    e.preventDefault();
    
    for(let i = Number(valor1.value); i<=Number(valor2.value);i+=Number(incremento.value) ){
        console.log(i);
    }
}

//generamos evento
btnEjecutar.addEventListener("click",generarNumeros);