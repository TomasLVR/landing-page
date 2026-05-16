let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarCarrito(nombre, precio){

    carrito.push({
        nombre,
        precio
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Producto agregado al carrito");
}

function mostrarCarrito(){

    const lista = document.getElementById("lista-carrito");
    const total = document.getElementById("total");

    if(!lista) return;

    lista.innerHTML = "";

    let totalCompra = 0;

    carrito.forEach((producto, index) => {

        totalCompra += producto.precio;

        lista.innerHTML += `
        
        <div class="card">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>

            <button onclick="eliminarProducto(${index})">
                Eliminar
            </button>
        </div>

        `;
    });

    total.innerText = "Total: $" + totalCompra;
}

function eliminarProducto(index){

    carrito.splice(index, 1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
}

mostrarCarrito();

function comprar(){

    if(carrito.length === 0){

        alert("Tu carrito está vacío");

        return;
    }

    alert("¡Gracias por comprar en BURGAS! 🍔");

    carrito = [];

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
}