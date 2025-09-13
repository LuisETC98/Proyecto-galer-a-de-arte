console.log("Hola mundo!")
//1. Defino variables a utilizar.
//Utilizo una modal personalizada por cada imagen, ya que cada una contiene un texto diferente.
const modalUno = document.getElementById('imagen1');
const modalDos = document.getElementById('imagen2');
const modalTres = document.getElementById('imagen3');
const modalCuatro = document.getElementById('imagen4');
const modalCinco = document.getElementById('imagen5');
const botonEliminar = document.querySelectorAll('.btn.btn-primary.ocultar');
const botonMostrar = document.getElementById('mostrar');

const myModalAlternative1 = new bootstrap.Modal('#exampleModal1');
const myModalAlternative2 = new bootstrap.Modal('#exampleModal2');
const myModalAlternative3 = new bootstrap.Modal('#exampleModal3');
const myModalAlternative4 = new bootstrap.Modal('#exampleModal4');
const myModalAlternative5 = new bootstrap.Modal('#exampleModal5');


console.log("Antes de los eventos")

//2. Agrego eventos (funciones).

//Funciones para activar modales en las correspondientes imágenes.
modalUno.addEventListener("click", function(){
    myModalAlternative1.show();
})

modalDos.addEventListener("click", function(){
    myModalAlternative2.show();
})

modalTres.addEventListener("click", function(){
    myModalAlternative3.show();
})
modalCuatro.addEventListener("click", function(){
    myModalAlternative4.show();
})
modalCinco.addEventListener("click", function(){
    myModalAlternative5.show();
})

//Función para volver a mostrar imágenes ocultas.
botonMostrar.addEventListener("click", function(){
    document.getElementById('imagen1').style.visibility='visible';
    document.getElementById('imagen2').style.visibility='visible'; 
    document.getElementById('imagen3').style.visibility='visible';
    document.getElementById('imagen4').style.visibility='visible';
    document.getElementById('imagen5').style.visibility='visible';
})

//Función con bucle forEach para evitar que se oculten todas las imágenes a la vez al presionar este botón.
botonEliminar.forEach(boton => {
  boton.addEventListener("click", function() {
    const idImagen = boton.getAttribute("data-imagen");
    const imagen = document.getElementById(idImagen);
    if (imagen) {
      imagen.style.visibility='hidden';
    }
  });
});

console.log("Después de los eventos")


