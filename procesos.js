// archivo procesos.js (funciones asíncronas)
// Importa la funcion esepar y actualizarEstadoPedido desde `utils.js
import { esperar, actualizarEstadoPedido} from './utils.js';

//Funcion asíncrona que simula la realización del pedido con retraso aleatorio
export async function realizarPedido(pedido) {
    try {
        const retraso = Math.floor(Math.random() * 10) + 1; // de 1 a 10 segundos
        await esperar(retraso * 1000);
        console.log(`${pedido.nombre} realizado exitosamente en ${retraso} segundos.`);
    } catch (error) {
        console.error(`Error al realizar el pedido "${pedido.nombre}":` , error);
        throw error;
    }
}


//Funcion asíncrona que simula el seguimiento de estados de pedido
export async function seguirProcesoPedido(pedido) {
    try {
        await esperar(1000);
        actualizarEstadoPedido(pedido,`Recibido`);

        await esperar(3000);
        actualizarEstadoPedido(pedido,`Preparado`);

        await esperar(1000);
        actualizarEstadoPedido(pedido,`Finalizado`);

        await esperar(1000);
        actualizarEstadoPedido(pedido,`Entregado`);  
    } catch (error) {
        console.error(`Error durante el seguimiento del pedido "${pedido.nombre}":` , error);
        throw error;
    }
}
