const producto = {
    nombre: 'Monitor 20 pulgadas',
    precio: 300,
    disponible: true
}

console.log(producto);

// Destructuring en objetos= sirve para extraer propiedades de un objeto y asignarlas a variables
const {nombre, precio, disponible} = producto;
console.log(nombre);
console.log(precio);
console.log(disponible);
