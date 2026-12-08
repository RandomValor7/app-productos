const formulario = document.getElementById('formulario');
const lista = document.getElementById('lista');

// esta es la logica para recuperar los productos guardados en el dispositivo
let productos = JSON.parse(localStorage.getItem('productos')) || [];
function guardar() {
    localStorage.setItem('productos', JSON.stringify(productos));
}

function mostrar() {
    lista.innerHTML = '';
    productos.forEach(function (p) {
        const item = document.createElement('li');
        item.textContent = p.nombre + ' - $' + p.precio + ' x ' + p.cantidad;
        lista.appendChild(item);
    });
}

formulario.addEventListener('submit', function (e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    if (!nombre) return;
    productos.push({
        nombre: nombre,
        precio: Number(document.getElementById('precio').value),
        cantidad: Number(document.getElementById('cantidad').value)
    });
    guardar();
    formulario.reset();
    mostrar();
});

mostrar();
