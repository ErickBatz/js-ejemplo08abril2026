//crear los elementos JS que se enlazaran con los elementos de HTML
const numValor = document.querySelector("#numValor");
const btnVerificar = document.querySelector("#btnVerificar");
const divRespuesta = document.querySelector("#divRespuesta");
const divGenerarNumeros = document.querySelector("#generarNumeros");

function ejecutarAcciones(e){
    e.preventDefault();//evitar que se recargue la página
    verificar(); //llamar a la funcion verificar
    generarNumeros(); 
}
//esta función verifica si el numero ingresado es par o impar
function verificar(){
    let residuo = numValor.value % 2;
    if (residuo ==0){
        divRespuesta.innerHTML = "El número es PAR";
    } else{
        divRespuesta.innerHTML = "El número es IMPAR";
    }
}
//generar los numeros pares entre el 2 y el valor ingresado
function generarNumeros(){
    let numeros = "";
    //ciclo desde el 2 hasta el valor ingresado
    for (let index = 2; index <= numValor.value; index++) {
        let residuo = index % 2;
        if(residuo==0){
            numeros += "<br>"+index;
        }        
    }
    divGenerarNumeros.innerHTML=numeros;
}
//asignar el evento clic al boton e indicar la funcion a ejecutar
btnVerificar.addEventListener("click",ejecutarAcciones);