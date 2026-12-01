const contenedorProductos = document.querySelector("#productos-container");
const estaEnPages = window.location.pathname.includes("/pages/");
const rutaJson = estaEnPages ? "../productos.json" : "productos.json";

async function cargarProductos() {
  if (!contenedorProductos) return;

  try {
    const respuesta = await fetch(rutaJson);
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar productos.json");
      }

    const productos = await respuesta.json();
    catalogoProductos = productos;
    renderizarProductos(productos);
    }
    catch (error) {
    console.error("Error al leer el JSON:", error);
    contenedorProductos.innerHTML = "<p>No se pudieron cargar los productos.</p>";
  }
}

function renderizarProductos(productos) {
  contenedorProductos.innerHTML = "";

  productos.forEach((producto) => {
    const rutaImagen = estaEnPages && !producto.imagen.startsWith("../")
      ? `../${producto.imagen}`
      : producto.imagen;

    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card-producto");

    tarjeta.innerHTML = `
      <img src="${rutaImagen}" alt="${producto.titulo}">
      <h3>${producto.titulo}</h3>
      <p>${producto.descripcion}</p>
      <p>${producto.precio}</p>
      <button type="button" class="btn-comprar" data-id="${producto.id}">
        ${producto.boton}
      </button>
    `;

    contenedorProductos.appendChild(tarjeta);
  });
}
const CLAVE_CARRITO = "carritoSanriocutelove";
let carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
let catalogoProductos = [];

const contenedorCarrito = document.querySelector("#carrito-container");
const totalCarrito = document.querySelector("#carrito-total");
const botonVaciar = document.querySelector("#vaciar-carrito");
const avisoCarrito = document.querySelector("#mensaje-carrito");

function guardarEnLocalStorage() {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

function mostrarMensaje(texto) {
  if (!avisoCarrito) return;
  avisoCarrito.textContent = texto;
}

function agregarAlCarrito(idProducto) {
  const producto = catalogoProductos.find(
    (item) => String(item.id) === String(idProducto)
  );
  if (!producto) return;

  const existente = carrito.find(
    (item) => String(item.id) === String(idProducto)
  );

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      titulo: producto.titulo,
      precio: Number(producto.precio),
      imagen: producto.imagen,
      cantidad: 1,
    });
  }
  guardarEnLocalStorage();
  mostrarMensaje(`"${producto.titulo}" se agregó al carrito.`);
}

function renderizarCarrito() {

  if (!contenedorCarrito) return;

  contenedorCarrito.innerHTML = "";

  if (carrito.length === 0) {
    contenedorCarrito.innerHTML = "<p>Todavía no agregaste productos al carrito.</p>";
    if (totalCarrito) totalCarrito.textContent = "Total: $0";
    return;
  }
  const totalActual = carrito.reduce(
    (acc, prod) => acc + Number(prod.precio) * prod.cantidad,
    0
  ) ;
   totalCarrito.textContent = `Total: $${totalActual}`;
let sumaTotal = 0;
  carrito.forEach((item) => {
    const subtotal = Number(item.precio) * item.cantidad;
    sumaTotal += subtotal;
    const rutaImg = item.imagen.startsWith("../") || item.imagen.startsWith("/")
      ? item.imagen
      : `../${item.imagen}`;
    const card = document.createElement("article");
    card.classList.add("item-carrito");
    card.innerHTML = `
          <img src="${rutaImg}" alt="${item.titulo}">
          <div>
            <h3>${item.titulo}</h3>
            <p>Precio: $${item.precio}</p>
            <div class="controles-cantidad">
              <button type="button" class="btn-cantidad btn-restar" data-id="${item.id}">-</button>
              <span class="cantidad-item">Cantidad: ${item.cantidad}</span>
              <button type="button" class="btn-cantidad btn-sumar" data-id="${item.id}">+</button>
            </div>
            <p>Subtotal: $${subtotal}</p>
          </div>
          <button type="button" class="btn-eliminar" data-id="${item.id}">Quitar</button>`;

   
          contenedorCarrito.appendChild(card);
          });
  sumaTotal = carrito.reduce(
    (acc, item) => acc + Number(item.precio) * item.cantidad,
    0
  );
  if (totalCarrito) totalCarrito.textContent = `Total: $${sumaTotal}`;

    }

  if (contenedorCarrito) {
  contenedorCarrito.addEventListener("click", (evento) => {
    const btnSumar = evento.target.closest(".btn-sumar");
    const btnRestar = evento.target.closest(".btn-restar");
    if (btnSumar) {
      const id = btnSumar.dataset.id;
      const item = carrito.find((prod) => String(prod.id) === String(id));
      if (!item) return;

      item.cantidad += 1;
      guardarEnLocalStorage();
      renderizarCarrito();
      mostrarMensaje(`Cantidad de "${item.titulo}" actualizada.`);
      return;
    }

    if (btnRestar) {
      const id = btnRestar.dataset.id;
      const item = carrito.find((prod) => String(prod.id) === String(id));
      if (!item) return;

     
      if (item.cantidad > 1) {
        item.cantidad -= 1;
        guardarEnLocalStorage();
        renderizarCarrito();
        mostrarMensaje(`Cantidad de "${item.titulo}" actualizada.`);
        return;
        }
        else {
        carrito = carrito.filter((prod) => String(prod.id) !== String(id));
        guardarEnLocalStorage();
        renderizarCarrito();
        mostrarMensaje(`"${item.titulo}" se quitó del carrito.`);
        }
    }
    });
    }

if (contenedorProductos) {
  contenedorProductos.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-comprar");
    if (!btn) return;
    agregarAlCarrito(btn.dataset.id);
  });
}

if (contenedorCarrito) {
  contenedorCarrito.addEventListener("click", (e) => {
    const btnQuitar = e.target.closest(".btn-eliminar");
    if (!btnQuitar) return;

    const id = btnQuitar.dataset.id;
    carrito = carrito.filter((item) => String(item.id) !== String(id));
    guardarEnLocalStorage();
    renderizarCarrito();
    mostrarMensaje("Producto eliminado del carrito.");
  });
}

if (botonVaciar) {
  botonVaciar.addEventListener("click", () => {
    carrito = [];
    guardarEnLocalStorage();
    renderizarCarrito();
    mostrarMensaje("Carrito vaciado.");
  });
}


const formularioContacto = document.querySelector(".form-contacto");
const inputNombre = document.querySelector("#nombre");
const inputEmail = document.querySelector("#email");
const inputMensaje = document.querySelector("#mensaje");
const avisoFormulario = document.querySelector("#mensaje-formulario");

function mostrarAvisoFormulario(texto) {
  if (!avisoFormulario) return;
  avisoFormulario.textContent = texto;
}

function esCorreoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

if (formularioContacto) {
  formularioContacto.addEventListener("submit", (evento) => {
    const nombre = inputNombre ? inputNombre.value.trim() : "";
    const email = inputEmail ? inputEmail.value.trim() : "";
    const mensaje = inputMensaje ? inputMensaje.value.trim() : "";

    if (!nombre) {
      evento.preventDefault();
      mostrarAvisoFormulario("Por favor, ingresá tu nombre.");
      inputNombre?.focus();
      return;
    }

    if (!email || !esCorreoValido(email)) {
      evento.preventDefault();
      mostrarAvisoFormulario("Por favor, ingresá un correo electrónico válido.");
      inputEmail?.focus();
      return;
    }

    if (!mensaje) {
      evento.preventDefault();
      mostrarAvisoFormulario("Por favor, escribí un mensaje antes de enviar.");
      inputMensaje?.focus();
      return;
    }

    mostrarAvisoFormulario("Enviando consulta...");
  });
}
cargarProductos();
renderizarCarrito();