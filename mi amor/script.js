// Validación del acceso inicial
function verificarRespuestas() {
  const nombre = document.getElementById("nombre").value.toLowerCase();
  const color = document.getElementById("color").value.toLowerCase();
  if ((nombre === "maría" || nombre === "maria" || nombre === "leonardo") && color === "morado") {
    mostrarSeccion("pregunta-romantica");
  } else {
    alert("Respuestas incorrectas. Intenta de nuevo 💞");
  }
}

// Control de música
const bgMusic = document.getElementById("bg-music");
const toggleBtn = document.getElementById("toggle-music");
let musicaActiva = true;

toggleBtn.addEventListener("click", () => {
  musicaActiva = !musicaActiva;
  if (musicaActiva) {
    bgMusic.play();
    toggleBtn.textContent = "🔊";
  } else {
    bgMusic.pause();
    toggleBtn.textContent = "🔇";
  }
});

// Cambiar entre secciones
function mostrarSeccion(id) {
  document.querySelectorAll(".seccion").forEach(s => s.classList.remove("activa"));
  document.getElementById(id).classList.add("activa");
  crearCorazones(); // Animación de corazones en cada paso
}

// Escaparse del botón "No"
const botonNo = document.getElementById("boton-no");
botonNo.addEventListener("mouseover", () => {
  const maxX = window.innerWidth - botonNo.offsetWidth;
  const maxY = window.innerHeight - botonNo.offsetHeight;
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);
  botonNo.style.left = `${randomX}px`;
  botonNo.style.top = `${randomY}px`;
});

// Mostrar gif y mensaje si logra presionar "No"
function mostrarMensajeNo() {
  const contenedor = document.getElementById("mensaje-no");
  contenedor.innerHTML = `
    Esta opción no está disponible para ti 😤<br>
    <img src="https://media0.giphy.com/media/x3nHzwnlVJraxeDxoE/giphy.gif" width="200">
  `;
}

// Botón "Sí" a flores
function mostrarFlores() {
  mostrarSeccion("flores");
}

// Cielo estrellado interactivo
function mostrarEstrellas() {
  mostrarSeccion("cielo");
  const contenedor = document.getElementById("contenedor-estrellas");
  contenedor.innerHTML = "";
  const mensajes = [
    "eres muy importante en mi vida 💞",
    "gracias por ser tan especial siempre 💞",
    "cada detalle tuyo es único 💞",
    "eres la persona que más amo 💞",
    "siempre serás la mejor persona de mi vida 💞"
  ];

  for (let i = 0; i < 50; i++) {
    const estrella = document.createElement("div");
    estrella.classList.add("estrella");
    estrella.style.top = `${Math.random() * 100}%`;
    estrella.style.left = `${Math.random() * 100}%`;
    contenedor.appendChild(estrella);

    estrella.addEventListener("click", () => {
      const mensaje = document.createElement("div");
      mensaje.classList.add("mensaje-estrella");
      mensaje.textContent = mensajes[Math.floor(Math.random() * mensajes.length)];
      mensaje.style.top = estrella.style.top;
      mensaje.style.left = estrella.style.left;
      contenedor.appendChild(mensaje);
      setTimeout(() => mensaje.remove(), 3000);
    });
  }
}

// Cronómetro desde el 6 de marzo de 2025
function mostrarCronometro() {
  mostrarSeccion("cronometro");
  const inicio = new Date("2025-03-06T00:00:00");
  const contador = document.getElementById("contador");

  setInterval(() => {
    const ahora = new Date();
    const diferencia = ahora - inicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    contador.textContent = `${dias} días, ${horas}h ${minutos}m ${segundos}s`;
  }, 1000);
}

// Carta animada
function mostrarCarta() {
  mostrarSeccion("carta");
}

function mostrarCartaCompleta() {
  const texto = `Gracias por los 5 meses que has estado junto a mí, eres la persona que más amo en el mundo y siempre lo serás. Te amo de una manera que no se puede explicar, por lo que me pone muy feliz estar contigo todo este tiempo. Nunca habrán palabras que puedan expresar lo feliz y afortunada que me siento de haberte conocido y tener la oportunidad de ser tu novia. Eres una persona magnífica y mereces cosas hermosas, mi amor. Amo tu carita, tus ojitos, tu personalidad, tu sonrisa. De verdad te amo, con todo mi corazón. 💞`;

  const contenedor = document.getElementById("contenido-carta");
  const parrafo = document.getElementById("texto-carta");
  const btn = document.getElementById("btn-sig-carta");
  contenedor.classList.remove("oculto");
  parrafo.textContent = "";
  let i = 0;

  const intervalo = setInterval(() => {
    if (i < texto.length) {
      parrafo.textContent += texto.charAt(i);
      i++;
    } else {
      clearInterval(intervalo);
      btn.classList.remove("oculto");
    }
  }, 40);
}

// Razones para amarla
function mostrarRazones() {
  mostrarSeccion("razones");
}

// Eclipse
function mostrarEclipse() {
  mostrarSeccion("eclipse");
}

// Video
function mostrarVideo() {
  mostrarSeccion("video");
}

// Corazones flotantes cuando da click en "Siguiente"
function crearCorazones() {
  const cantidad = 15;
  for (let i = 0; i < cantidad; i++) {
    const corazon = document.createElement("div");
    corazon.textContent = "♥️";
    corazon.style.position = "fixed";
    corazon.style.left = `${Math.random() * 100}%`;
    corazon.style.top = `${Math.random() * 100}%`;
    corazon.style.fontSize = `${Math.random() * 20 + 10}px`;
    corazon.style.opacity = "0.4";
    corazon.style.animation = "caer 2s ease-out forwards";
    document.body.appendChild(corazon);
    setTimeout(() => corazon.remove(), 2000);
  }
}

// Animación de caída para corazones flotantes
const estiloAnimacion = document.createElement("style");
estiloAnimacion.innerHTML = `
  @keyframes caer {
    0% { transform: translateY(0); opacity: 0.5; }
    100% { transform: translateY(50vh); opacity: 0; }
  }
`;
document.head.appendChild(estiloAnimacion);
