// 📚 Ejercicios de JavaScript: Strings
// Objetivo: aprender a manipular cadenas de texto, concatenar, utilizar template literals y trabajar con métodos de strings.

// 🟢 Nivel 1: básico
// Ejercicio 1: Presentación personal
// Declara una constante nombre con tu nombre.
const nombre = 'damian nicolas'
// Declara una constante apellido con tu apellido.
const apellido = 'alderete'
// Une ambos valores en una variable nombreCompleto.
let nombreCompleto = apellido + nombre;
// Muestra el nombre completo en consola utilizando console.log().
console.log(apellido + ' ' + nombre);

// Ejercicio 2: Concatenación de strings
// Crea una variable lenguaje con el valor "JavaScript".
let lenguaje = 'javascript';
// Crea una variable mensaje con el valor "Estoy aprendiendo".
const mensaje = 'estoy aprendiendo';
// Une ambas variables utilizando el operador +.
let h= mensaje + lenguaje;
// Muestra el resultado en consola.
console.log(h);
// Ejercicio 3: Template literals
// Declara las variables nombre, edad y ciudad.
let nom = 'dami';
let edad = 18;
let ciudad = 'burzaco';
// Utiliza backticks y ${} para crear una frase.
console.log(`hola, soy ${nom}, y tengo ${edad} y vivo en la ciudad de ${ciudad}`)
// Muestra un mensaje como: "Hola, soy Adam, tengo 23 años y vivo en Ministro Rivadavia".

// Ejercicio 4: Longitud de un string
// Declara una constante frase con el valor "Estoy aprendiendo JavaScript moderno".
let frase = "Estoy aprendiendo JavaScript moderno"

// Utiliza .length para obtener la cantidad de caracteres.
console.log(frase.length);  
// Muestra el resultado en consola.

// 🟡 Nivel 2: intermedio
// Ejercicio 5: Mayúsculas y minúsculas
// Declara una constante texto con el valor "JavaScript Es Genial".
const texto = "JavaScript Es Genial"
// Convierte todo el texto a mayúsculas utilizando .toUpperCase().
console.log(texto.toUpperCase())
// Convierte todo el texto a minúsculas utilizando .toLowerCase().
console.log(texto.toLowerCase())
// Muestra ambos resultados en consola.
console.log(`el texto en mayusculas es ${texto.toUpperCase()} y el texto en minusculas es ${texto.toLowerCase()}`)
// Ejercicio 6: Eliminar espacios
// Declara una constante usuario con el valor "   Adam Gonzalez   ".
const usuario = "   Adam Gonzalez   ";

// Elimina los espacios al principio y al final utilizando .trim().
let usuarioCorregido = usuario.trim();
// Muestra el texto original y el texto corregido.
console.log(`el texto original es ${usuario} y el texto corregido es ${usuarioCorregido}`);

// Ejercicio 7: Buscar palabras
// Declara una constante frase con el valor "Estoy estudiando JavaScript moderno".
const frase1 = "Estoy estudiando JavaScript moderno"
// Comprueba si contiene la palabra "JavaScript" utilizando .includes().
console.log(frase1.includes("JavaScript"));
// Comprueba si contiene la palabra "Python".
console.log(frase1.includes("Python"));

// Muestra ambos resultados en consola.
console.log(`la frase contiene la palabra javascript? ${frase1.includes("JavaScript")} y la frase contiene la palabra python? ${frase1.includes("Python")}`);

// Ejercicio 8: Reemplazar palabras
// Declara una constante mensaje con el valor "Me gusta aprender Python".
const mensaje1 = "Me gusta aprender Python";
// Utiliza .replace() para cambiar "Python" por "JavaScript".
console.log(mensaje1.replace("Python", "JavaScript"));
// Muestra el mensaje original y el modificado.
console.log(`el mensaje original es ${mensaje1} y el mensaje modificado es ${mensaje1.replace("Python", "JavaScript")}`);

// 🔴 Nivel 3: desafíos
// Ejercicio 9: Extraer partes de un string
// Declara una constante lenguaje con el valor "JavaScript".
const lenguaje1 = "JavaScript";
// Extrae los primeros cuatro caracteres utilizando .slice().
console.log(lenguaje1.slice(0, 4));
// Extrae los últimos seis caracteres.
console.log(lenguaje1.slice(-6));
// Muestra ambos resultados en consola.
console.log(`los primeros cuatro caracteres son ${lenguaje1.slice(0, 4)} y los ultimos seis caracteres son ${lenguaje1.slice(-6)}`);

// Ejercicio 10: Obtener caracteres
// Declara una constante palabra con el valor "Programacion".
const palabra = "Programacion";
// Obtén el primer carácter utilizando [0].
console.log(palabra[0]);
// Obtén el último carácter utilizando .length.
console.log(palabra[palabra.length - 1]);
// Muestra ambos caracteres en consola.
console.log(`primer caracter de la palabra ${palabra[0]}., ultima palabra es ${palabra[palabra.length -1]}`);

// Ejercicio 11: Comprobar el inicio y el final
// Declara una constante archivo con el valor "apuntes.js".
const archivo = "apuntes.js";
// Comprueba si comienza por "apuntes" utilizando .startsWith().
const start = archivo.startsWith('apuntes');
// Comprueba si termina en ".js" utilizando .endsWith().
const end = archivo.endsWith('.js');

// Muestra ambos resultados en consola.
console.log(archivo.startsWith('apuntes'));
console.log(archivo.endsWith('.js'));

// Ejercicio 12: Desafío final: perfil de usuario
// Crea un pequeño programa que:

// Declare una constante nombre con el valor "   adam gonzalez   ".
const name =  "   adam gonzalez   ";
// Elimine los espacios sobrantes.
const nameString = name.trim();
// Convierta el nombre a mayúsculas 
const nameMayuscula = nameString.toUpperCase();
// Calcule la cantidad de caracteres del nombre sin los espacios exteriores.
const longitud = nameString.length;
// Compruebe si contiene el apellido "gonzalez".
const verificarApellido = nameString.includes('gonzalez')
// Muestre toda la información utilizando template literals.
console.log(`hola ${nameString} este es tu nombre con mayuscula ${nameMayuscula}, tu nombre tiene cantidad de caracteres : ${longitud}., tu nombre tiene el apellido gonzalez? ${verificarApellido}`);
