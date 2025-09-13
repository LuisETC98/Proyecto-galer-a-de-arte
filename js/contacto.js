console.log("Hola mundo!")
//1.Defino variables
const nombre = document.getElementById('nombre');
const domicilio = document.getElementById('domicilio');
const telefono = document.getElementById('telefono');
const correo = document.getElementById('correo');
const tipoSolicitud = document.getElementById('tipoSolicitud');
const comentarios = document.getElementById('comentarios');
const formulario = document.getElementById('formulario');

//Botones
const enviar = document.getElementById('enviar');
const confirmar = document.getElementById('confirmar');

//Modales
const myModalAlternative1 = document.getElementById('nombreModal');
const myModalAlternative2 = document.getElementById('domicilioModal');
const myModalAlternative3 = document.getElementById('telefonoModal');
const myModalAlternative4 = document.getElementById('correoModal');
const myModalAlternative5 = document.getElementById('solicitudModal');
const myModalAlternative6 = document.getElementById('comentariosModal');

const modal = new bootstrap.Modal('#exampleModal1');
const toastExito = new bootstrap.Toast(document.getElementById('toastExito'));
const toastError = new bootstrap.Toast(document.getElementById('toastError'));

console.log("Antes de los eventos");

//2.Agrego eventos (funciones)

//Función para evitar espacios en blanco en campos teléfono y correo.
const flecha = (evento)=> {
    if (evento.key === ' '){
            evento.preventDefault();
        }
    }
telefono.addEventListener('keydown', flecha);
correo.addEventListener('keydown', flecha);


//Función de modal de confirmación
enviar.addEventListener('click', function(evento){
    evento.preventDefault();
    myModalAlternative1.innerText = nombre.value;
    myModalAlternative2.innerText = domicilio.value;
    myModalAlternative3.innerText = telefono.value;
    myModalAlternative4.innerText = correo.value;
    myModalAlternative5.innerText = tipoSolicitud.value;
    myModalAlternative6.innerText = comentarios.value;
    modal.show();
    console.log(evento);
});

//Función para seleccionar automáticamente tipo de solicitud dependiendo de la palabra clave escrita en el campo de texto
comentarios.addEventListener('input', function (evento) {
    console.log(evento);
    const texto = comentarios.value.toLowerCase();

    if (texto.includes('comprar')) {
        tipoSolicitud.value = "1"; 
    } else if (texto.includes('vender')) {
        tipoSolicitud.value = "2"; 
    } else if (texto.includes('consultar')) {
        tipoSolicitud.value = "3"; 
    }
});


   
//Función para validar ingreso de datos obligatorios (required) y enviar formulario a través del botón Sí contenido en la modal
confirmar.addEventListener('click', function(evento){
    console.log(evento);
    if (
        nombre.value.trim() === "" || 
        domicilio.value.trim() === "" || 
        telefono.value.trim() === "" ||
        correo.value.trim() === "" || 
        tipoSolicitud.value.trim() === ""
    ) {
        evento.preventDefault();
        toastError.show();
    } else {
        toastExito.show();
    //Función para dar tiempo a que se muestre el toast de éxito antes de recargar completamente la página
        setTimeout(() => {
            formulario.submit();
        }, 1000);
    }
});

console.log("Después de los eventos");