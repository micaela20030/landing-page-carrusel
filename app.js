const imagenes = [
  "./imagenes/image-experiencias.webp",
  "./imagenes/image-experiencias-2.jpg",
  "./imagenes/image-experiencias-3.jpg",
  "./imagenes/image-experiencias-4.jpg",
  "./imagenes/image-experiencias-5.jpg",
  "./imagenes/image-experiencias-6.jpg",
];

const botonSiguiente = document.querySelector(".boton-siguiente");
const botonAnterior = document.querySelector(".boton-anterior");
const imagen = document.querySelector("#img-carrusel");

let imagenActual = 0;

botonSiguiente.addEventListener("click", function () {
  imagenActual = imagenActual + 1;
  // imagenAactual
  console.log(imagenActual);

  if (imagenActual > imagenes.length - 1) {
    imagenActual = 0;
  }

  imagen.classList.add("fade");

  setTimeout(function () {
    imagen.classList.remove("fade");
    imagen.src = imagenes[imagenActual];
  }, 500);
});

botonAnterior.addEventListener("click", function () {
  imagenActual = imagenActual - 1;
  // imagenAactual
  console.log(imagenActual);

  if (imagenActual < 0) {
    imagenActual = imagenes.length - 1;
  }

  imagen.classList.add("fade");

  setTimeout(function () {
    imagen.classList.remove("fade");
    imagen.src = imagenes[imagenActual];
  }, 500);
});

//console.log(imagenes.length -1);
