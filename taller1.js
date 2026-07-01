let usuario = ["Pedrito", "Ana"];

let carrito = ["Pizza", "Gaseosa"];

carrito.push("Postre");      // agrega al final

console.log(carrito);        // [ 'Pizza', 'Gaseosa', 'Postre' ]

carrito.pop();               // elimina el último

console.log(carrito);        // [ 'Pizza', 'Gaseosa' ]

carrito[0] = "Hamburguesa";  // cambia el de la posición 0

console.log(carrito);        // [ 'Hamburguesa', 'Gaseosa' ]

console.log(carrito.length);

// for
for (let i = 1; i <= 3; i++) {

  console.log("Empacando producto #" + i);

}
//subir cambios para que se vea bonito
//mas cambios jijijig