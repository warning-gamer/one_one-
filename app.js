
console.log("app.js conectado");

const anio = new Date().getFullYear();
document.querySelector("#anio").textContent = anio;

const hora = new Date().getHours();
let saludo = "Buenas noches";
if (hora >= 5 && hora < 12) {
  saludo = "Buenos días";
} else if (hora >= 12 && hora < 19) {
  saludo = "Buenas tardes";
}
const mensaje = `${saludo}, gracias por tu visita`;
document.querySelector("#saludo").textContent = mensaje;


const botonTema = document.querySelector("#boton-tema");
botonTema.addEventListener("click", function () {
  document.body.classList.toggle("oscuro");
  if (document.body.classList.contains("oscuro")) {
    botonTema.textContent = "Modo claro";
    localStorage.setItem("tema", "oscuro");
  } else {
    botonTema.textContent = "Modo oscuro";
    localStorage.setItem("tema", "claro");
  }
});

const parrafoExtra = document.querySelector(".extra");
const botonLeerMas = document.querySelector("#leer-mas");
botonLeerMas.addEventListener("click", function () {
  parrafoExtra.classList.toggle("oculto");
  if (parrafoExtra.classList.contains("oculto")) {
    botonLeerMas.textContent = "Leer más";
  } else {
    botonLeerMas.textContent = "Leer menos";
  }
});

const habilidades = [
  "Combate de infantería",
  "Liderazgo",
  "Supervivencia",
  "Disciplina militar",
  "Sangre fría"
];
const lista = document.querySelector("#lista-habilidades");
for (const habilidad of habilidades) {
  lista.innerHTML += `<li>${habilidad}</li>`;
}

const proyectos = [
  { titulo: "No Mercy",
    descripcion: "El inicio del viaje: los cuatro sobrevivientes abren camino por la ciudad.",
    arte: "arte-1", nuevo: false },
  { titulo: "Blood Harvest",
    descripcion: "Una de las campañas del primer juego, en la ruta hacia el sur.",
    arte: "arte-2", nuevo: false },
  { titulo: "The Sacrifice",
    descripcion: "La historia que cuenta cómo termina el camino de Bill.",
    imagen: "img/sacrificio.jpg", nuevo: true }
];

function crearTarjeta(proyecto) {
  let etiqueta = "";
  if (proyecto.nuevo) {
    etiqueta = `<span class="etiqueta">Nuevo</span>`;
  }
  let imagen = `<div class="arte ${proyecto.arte}" role="img" aria-label="Fondo con el nombre de la campaña ${proyecto.titulo}">${proyecto.titulo}</div>`;
  if (proyecto.imagen) {
    imagen = `<img src="${proyecto.imagen}" alt="Captura de ${proyecto.titulo}" width="533" height="400">`;
  }
  return `<article class="proyecto">${etiqueta}
    ${imagen}
    <h3>${proyecto.titulo}</h3>
    <p>${proyecto.descripcion}</p>
  </article>`;
}

const galeria = document.querySelector("#galeria");
for (const proyecto of proyectos) {
  galeria.innerHTML += crearTarjeta(proyecto);
}
const total = document.querySelector("#total-proyectos");
total.textContent = `Total: ${proyectos.length} proyectos`;

const servicios = [
  { titulo: "Líder", texto: "Marca el rumbo y las prioridades del grupo." },
  { titulo: "Soldado", texto: "Entrenamiento militar de las Fuerzas Especiales." },
  { titulo: "Mentor", texto: "Aporta calma y experiencia a los demás." },
  { titulo: "Veterano", texto: "Reconoce el peligro antes que nadie." }
];

function crearServicio(servicio) {
  return `<article class="mini-tarjeta"><h3>${servicio.titulo}</h3><p>${servicio.texto}</p></article>`;
}

const listaServicios = document.querySelector("#servicios-lista");
for (const servicio of servicios) {
  listaServicios.innerHTML += crearServicio(servicio);
}

const formulario = document.querySelector("#formulario");
const exito = document.querySelector("#mensaje-exito");

function mostrarError(id, texto) {
  document.querySelector(`#error-${id}`).textContent = texto;
}

function limpiarErrores() {
  for (const error of document.querySelectorAll(".error")) {
    error.textContent = "";
  }
  exito.textContent = "";
}

function validarNombre(nombre) {
  if (nombre.length < 3) {
    mostrarError("nombre", "El nombre debe tener mínimo 3 caracteres.");
    return false;
  }
  return true;
}

function validarMensaje(mensaje) {
  if (mensaje.length < 10) {
    mostrarError("mensaje", "El mensaje debe tener mínimo 10 caracteres.");
    return false;
  }
  return true;
}

function validarCorreo(correo) {
  if (!correo.includes("@") || !correo.includes(".")) {
    mostrarError("correo", "El correo debe tener @ y . (por ejemplo: tu@correo.com).");
    return false;
  }
  return true;
}

const campoMensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");
campoMensaje.addEventListener("input", function () {
  contador.textContent = `${campoMensaje.value.length} / 300`;
  localStorage.setItem("borrador", campoMensaje.value);
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  limpiarErrores();
  const nombre = document.querySelector("#nombre").value.trim();
  const correo = document.querySelector("#correo").value.trim();
  const mensaje = campoMensaje.value.trim();
  const okNombre = validarNombre(nombre);
  const okCorreo = validarCorreo(correo);
  const okMensaje = validarMensaje(mensaje);
  if (okNombre && okCorreo && okMensaje) {
    exito.textContent = `Gracias, ${nombre}. Tu mensaje fue enviado.`;
    formulario.reset();
    localStorage.removeItem("borrador");
    contador.textContent = "0 / 300";
  }
});

if (localStorage.getItem("tema") === "oscuro") {
  document.body.classList.add("oscuro");
  botonTema.textContent = "Modo claro";
}

const borrador = localStorage.getItem("borrador");
if (borrador !== null) {
  campoMensaje.value = borrador;
  contador.textContent = `${borrador.length} / 300`;
}