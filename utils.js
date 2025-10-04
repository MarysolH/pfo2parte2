// Función que devuelve un elemento aleatorio de un array
export function seleccionarAleatorio(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Simula una espera en milisegundos usando una promesa
export function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Actualiza el estado de un pedido y lo muestra en consola
export function actualizarEstadoPedido(pedido, estado) {
    pedido.estado = estado;
    console.log(`${pedido.nombre}: ${estado}`);
}

