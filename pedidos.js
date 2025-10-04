/* clase Pedido que representa un pedido con las siguientes propiedades:
nombre: nombre del pedido.
contenido: descripción del contenido del pedido.
precio: precio del pedido. 
estado: estado inicial del pedido*/

class Pedido {
    constructor(nombre, contenido,precio) {
        this.nombre = nombre;           // Nombre del pedido ("Pedido 1")
        this.contenido = contenido;     // Descripción del contenido ("Burger Veggie")
        this.precio = precio;           // Precio del pedido ("8.990")
        this.estado = `Creado`;      // Estado inicial

    }
}
// Exporta la clase Pedido para usarla en otros archivos
export default Pedido;