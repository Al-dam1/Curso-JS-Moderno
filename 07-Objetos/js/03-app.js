const producto = {
    nombre: 'Monitor 20 pulgadas',
    precio: 300,
    disponible: true
}
console.log(producto);

// eliminar propiedades del objeto
delete producto.disponible;

// agregar propiedades al objeto
producto.categoria = 'Computadoras';
console.log(producto);
