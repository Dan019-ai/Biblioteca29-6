const API_URL = "http://localhost:3000/api/mascotas";

const formulario = document.querySelector("#formLibro");
const titulo = document.querySelector("#titulo");
const autor = document.querySelector("#autor");
const anio = document.querySelector("#anio");
const disponible = document.querySelector("#disponible");
const listado = document.querySelector("#listadoLibros");
const mensaje = document.querySelector("#mensaje");
const btnCargar = document.querySelector("#btnCargar");
const btnTodas = document.querySelector("#btnTodas");
const btnDisponibles = document.querySelector("#btnDisponibles");
const btnNoDisponibles = document.querySelector("#btnNoDisponibles");


let librosActuales = [];

async function cargarLibros() {
  try {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
      throw new Error("Error al obtener libros");
    }

    const libros = await respuesta.json();
    librosActuales = libros;
    mostrarLibros(librosActuales);

  } catch (error) {
    mensaje.textContent = "No se pudo conectar con la API.";
    mensaje.className = "error";
    console.error(error);
  }
}

function mostrarLibros(libros) {
  listado.innerHTML = "";

  if (libros.length === 0) {
    listado.innerHTML = `<p class="sin-resultados">No hay libros para mostrar.</p>`;
    return;
  }

  libros.forEach(libro => {
    const textoDisponible = libro.disponible ? "Disponible" : "No disponible";
    const claseDisponible = libro.disponible ? "disponible" : "no-disponible";

    listado.innerHTML += `
      <div class="tarjeta">
        <h3>${libro.titulo}</h3>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <p><strong>Año:</strong> ${libro.anio}</p>
        <p class="${claseDisponible}">${textoDisponible}</p>
        <button class="eliminar" onclick="eliminarLibro(${libro.id})">Eliminar</button>
      </div>
    `;
  });
}

function mostrarTodas() {
  mostrarLibros(librosActuales);
  mensaje.textContent = "Mostrando todos los libros.";
  mensaje.className = "ok";
}

function mostrarDisponibles() {
  const librosDisponibles = librosActuales.filter(libro => libro.disponible);

  mostrarLibros(librosDisponibles);
  mensaje.textContent = "Mostrando libros disponibles.";
  mensaje.className = "ok";
}

function mostrarNoDisponibles() {
  const librosNoDisponibles = librosActuales.filter(libro => !libro.disponible);
  mostrarLibros(librosNoDisponibles);
  mensaje.textContent = "Mostrando libros no disponibles.";
  mensaje.className = "ok";
}

async function guardarLibro(evento) {
  evento.preventDefault();

  const nuevoLibro = {
    titulo: titulo.value.trim(),
    autor: autor.value.trim(),
    anio: Number(anio.value),
    disponible: disponible.value === "true"
  };

  if (nuevoLibro.titulo === "" || nuevoLibro.autor === "" || nuevoLibro.anio <= 0) {
    mensaje.textContent = "Debe completar todos los datos correctamente.";
    mensaje.className = "error";
    return;
  }

  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoLibro)
    });

    if (!respuesta.ok) {
      throw new Error("Error al guardar");
    }

    mensaje.textContent = "Libro guardado correctamente.";
    mensaje.className = "ok";
    formulario.reset();
    cargarLibros();

  } catch (error) {
    mensaje.textContent = "Error al guardar el libro.";
    mensaje.className = "error";
    console.error(error);
  }
}

async function eliminarLibro(id) {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (!respuesta.ok) {
      throw new Error("Error al eliminar");
    }

    mensaje.textContent = "Libro eliminado correctamente.";
    mensaje.className = "ok";
    cargarLibros();

  } catch (error) {
    mensaje.textContent = "Error al eliminar el libro.";
    mensaje.className = "error";
  }
}

formulario.addEventListener("submit", guardarLibro);
btnCargar.addEventListener("click", cargarLibros);
btnTodas.addEventListener("click", mostrarTodas);
btnDisponibles.addEventListener("click", mostrarDisponibles);
btnNoDisponibles.addEventListener("click", mostrarNoDisponibles);

cargarLibros();