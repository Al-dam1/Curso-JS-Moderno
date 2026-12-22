// const  producto = 'tablet'

// no se puede reasignar en CONST 
// producto = 'monitor'
// console.log(producto);

// 🟢 Nivel 1: básico

// Ejercicio 1: Presentación personal
// Declara una variable nombre usando const.
const nom = 'Adam';
// Declara una variable edad usando let.
let edad = 23;
// Declara una variable ciudad usando const.
const ciudad = 'Ministro Rivadavia';
// Muestra los tres valores en consola.
console.log(`${nom} vives en la ciudad de ${ciudad} y tienes ${edad} años.`);

// Ejercicio 2: Cumpleaños
// Crea una variable edad con let y asígnale 18.
let edades = 18;
// Aumenta su valor en 1.
edades += 1;
// Muestra la edad inicial y la nueva edad en consola.
console.log(`La edad Inicial es ${edades -1} y tendro de un año tendras ${edades}`);

// Ejercicio 3: Datos de un producto
// Declara producto con const y el valor "Teclado".
const producto = 'teclado';
// Declara precio con let y el valor 15000.
let precio = 15000;
// Cambia el precio a 18000.
precio = 18000;
// Muestra el producto y su precio actualizado.
console.log(`Producto ${producto} , tiene un precio de $${precio}`);

// 🟡 Nivel 2: intermedio
// Ejercicio 4: Detecta los errores
// Analiza el siguiente código, identifica los errores y corrígelos utilizando let y const correctamente.

// const pais = "Argentina";
// pais = "Chile";
let pais = "Argentina";
pais = "Chile";
 
// let puntos = 10;
// puntos = 20;
 
// const nivel = 1;
// nivel = 2;
let nivel = 1;
nivel = 2;

// Ejercicio 5: Saldo de una cuenta

// Declara un saldo inicial de 10000.
let saldo = 10000;
// Suma un depósito de 5000.
let suma = 5000;
// Resta un gasto de 3000.
let resta = 3000;
// Muestra el saldo final.
const saldoFinal = saldo + suma - resta;
console.log(`El saldo final es de $${saldoFinal}`);
// Utiliza const para los importes que no cambian.

// Ejercicio 6: Carrito de compras
// Crea constantes para el precio de una camiseta (12000) y un pantalón (25000).
const precioCamiseta = 12000;
const precioPantalon = 25000;
// Crea una variable total.
let total;
// Calcula el total de ambos productos.
total = precioCamiseta + precioPantalon;
// Aplica un descuento fijo de 5000.
const descuento = 5000;
total -= descuento;
// Muestra el total antes y después del descuento.
console.log(`Total antes del descuento: $${precioCamiseta + precioPantalon}`);
console.log(`Total después del descuento: $${total}`);

// 🔴 Nivel 3: desafíos
// Ejercicio 7: Puntuación de videojuego
// Declara el nombre del jugador utilizando const.
const nombrejugador = "microchill";
// Crea una puntuación inicial de 0 utilizando let.
let puntuacion = 0;
// Suma 100 puntos, después 50 y resta 30.
puntuacion += 100;
puntuacion += 50;
puntuacion -= 30;
// Muestra la puntuación final.
console.log(`puntuacion final ${puntuacion}`);

// Intenta resolverlo también utilizando los operadores += y -=.

// Ejercicio 8: Elige let o const
// Crea variables para:

// Nombre de usuario.
const nombres = 'Adam Gonzalez';
// Número de intentos.
let intentos = 3;
// Puntuación máxima.
const puntuacionMaxima = 1000;
// Estado de conexión.
let estadoconexion = true;
// Decide cuáles necesitan let y cuáles const.

// Modifica el número de intentos y el estado de conexión.
intentos = 2;
estadoconexion = false;
// Explica por qué elegiste cada declaración.
// Eleji nombre con CONST  porq  no se puede cambiar de nombre , se puede por dni pero no es muy comun , osea no todos cambian el nombre , por eso const.
// inetntos && estadoconexion en LET porque varian , cambian a cada intento o conexion.
// puntuacionMaxima con CONST porq no varia, queda fija.