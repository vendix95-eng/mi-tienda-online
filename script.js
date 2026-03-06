// Carrito de compras
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let total = carrito.reduce((sum, item) => sum + item.precio, 0);

// Función para agregar producto al carrito
function agregarProducto(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;
    guardarCarrito();
    actualizarCarrito();
    mostrarNotificacion(`${nombre} agregado al carrito`);
}

// Función para vaciar el carrito
function vaciarCarrito() {
    carrito = [];
    total = 0;
    guardarCarrito();
    actualizarCarrito();
}

// Función para guardar en localStorage
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Función para actualizar la vista del carrito
function actualizarCarrito() {
    const listaCarrito = document.getElementById('lista-carrito');
    const contador = document.getElementById('contador');
    const totalSpan = document.getElementById('total');

    listaCarrito.innerHTML = '';
    carrito.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `${item.nombre} - ${item.precio}€`;
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'X';
        removeBtn.onclick = () => removerProducto(index);
        li.appendChild(removeBtn);
        listaCarrito.appendChild(li);
    });

    contador.textContent = carrito.length;
    totalSpan.textContent = total;
}

// Función para remover producto
function removerProducto(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    guardarCarrito();
    actualizarCarrito();
}

// Función para mostrar notificación
function mostrarNotificacion(mensaje) {
    const notif = document.createElement('div');
    notif.textContent = mensaje;
    notif.style.position = 'fixed';
    notif.style.top = '20px';
    notif.style.right = '20px';
    notif.style.background = '#4CAF50';
    notif.style.color = 'white';
    notif.style.padding = '10px 20px';
    notif.style.borderRadius = '5px';
    notif.style.zIndex = '1000';
    document.body.appendChild(notif);
    setTimeout(() => document.body.removeChild(notif), 3000);
}

// Función para aplicar filtros de categoría y búsqueda
function aplicarFiltros() {
    const cat = document.getElementById('filtro-categoria').value;
    const texto = document.querySelector('.buscador').value.toLowerCase();
    const productos = document.querySelectorAll('.contenedor-productos .producto');
    productos.forEach(prod => {
        const nombre = prod.querySelector('h3').textContent.toLowerCase();
        const categoria = prod.getAttribute('data-categoria');
        let mostrar = true;
        if (cat !== 'Todos' && categoria !== cat) mostrar = false;
        if (texto && !nombre.includes(texto)) mostrar = false;
        prod.style.display = mostrar ? 'flex' : 'none';
    });
}

// Inicializar carrito y filtros al cargar
document.addEventListener('DOMContentLoaded', () => {
    actualizarCarrito();
    const filtro = document.getElementById('filtro-categoria');
    if (filtro) filtro.addEventListener('change', aplicarFiltros);
    const buscador = document.querySelector('.buscador');
    if (buscador) buscador.addEventListener('input', aplicarFiltros);
});