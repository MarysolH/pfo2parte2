// Este código utiliza ECMAScript MOdules, 
// se usa import y export 

// Importa la clase Pedido desde el archivo "pedidos.js""
import Pedido from "./pedidos.js";

// Importa dos funciones utilitarias desde "utils.js":
// seleccionarAleatorio: elige un elemento aleatorio de un array
// esperar: pausa la ejecución por una cantidad de milisegundos
import { seleccionarAleatorio, esperar } from "./utils.js";

// Importa funciones que simulan pasos del proceso de pedidos desde "procesos.js"
// realizarPedido: simula el envio del pedido
// seguirProcesoPedido: continua con los pasos de compra
import { realizarPedido, seguirProcesoPedido } from "./procesos.js";

// Arrays para representar los datos de los pedidos
const nombres = [`Burguer Clásica`, 'Burger BBQ', 'Burger Veggie'];
const tipos = ['salsa especial', 'cebolla, tomate y lechuga', 'salsa 1000 islas'];
const precios = [8990, 10490, 9790]

// Función para generar un pedido aleatorio
function generarPedidoAleatorio(i) {
    const nombre = `Pedido ${i}`;
    const contenido = `${seleccionarAleatorio(nombres)} con ${seleccionarAleatorio(tipos)}`;
    const precio = seleccionarAleatorio(precios);
    return new Pedido(nombre, contenido, precio);
}

// Función asíncrona que maneja el flujo completo de un pedido
async function manejarPedido(pedido) {
    try {
        console.log(`\nNuevo pedido creado: ${pedido.nombre}: ${pedido.contenido}`);
        console.log(`Precio: $${pedido.precio}\n`);

        await realizarPedido(pedido);
        await seguirProcesoPedido(pedido);
    } catch (error) {
        console.error(`Error al manejar el pedido "${pedido.nombre}": `, error);
    }    
}

// Función princiapal que genera pedidos en forma continua y asincrona
async function generarPedidosContinuamente() {
    let i = 1;
    while (true) {                          // Bucle infinito
        try {
            const pedido = generarPedidoAleatorio(i);
            await manejarPedido(pedido);
            i++;
            const retraso = Math.floor(Math.random() * 10) +1;
            await esperar(retraso * 1000)
        } catch (error) {
            console.error(`Error inesperado en la generación de pedidos: `, error)
        }
    }  
}

// Llama a la función principal para iniciar el sistema de gestión de pedidos
generarPedidosContinuamente();