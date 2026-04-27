//definir un elemento de JS por cada elemento que utilizaremos de HTML
const carnet = document.querySelector("#numCarnet");
const nombre = document.querySelector("#txtNombre");
const btnVerificar = document.querySelector("#btnVerificar");
const parrafoInformacion = document.querySelector("#parrafoInformacion");
//crear funciones
function verificarDatos(e){
    e.preventDefault(); //evita que se recargue la página
    let datos = "carnet: " + carnet.value + " Nombre: " + nombre.value;
    //cargar los datos en elemento HTML
    parrafoInformacion.innerHTML = datos;
    //enviar datos a un alert
    alert("Hola " + datos);
    //imprimir en consola
    console.log(datos);
}

//establecer el evento clic para el boton e indicar la funcion que se ejecutara
btnVerificar.addEventListener("click",verificarDatos);