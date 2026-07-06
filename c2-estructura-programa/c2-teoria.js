// CAPÍTULO 2

// Bucles for

for (let number = 0; number <= 12; number = number + 2) {
  console.log(number);
}

let result = 1;
for (let counter = 0; counter < 10; counter += 1) {
  result *= 2;
}

console.log(result);

// Salida de bucle (break) y (continue)

/**
 * Hacer que la condición de bucle produzca el valor false no es la única manera de terminar un bucle.
 * La instrucción break tiene el efecto de saltar inmediatamente fuera del bucle donde se encuentra.
 * Este programa muestra un ejemplo de la instrucción break. Encuentra el primer número que es mayor que o igual a 20 y
 * es divisible entre 7.
 * La construcción for en este ejemplo no tiene una parte que comprueba el final del bucle.
 */

for (let current = 20; ; current = current + 1) {
  if (current % 7 == 0) {
    console.log(current);
    break;
  }
}

/**
 * La palabra clave continuees similar a break ya que influye en el progreso de un bucle, sin embargo con continue dentro del
 * cuerpo de un bucle, el control sale del cuerpo y continúa con la siguiente iteración del bucle.
 */

// ACTUALIZAR VINCULACIONES

let contador = 0;

contador = contador + 1;

//Equivalente:

contador += 1;
contador *= 2;
contador++;
contador--;
console.log(contador);

for (let number = 0; number <= 12; number += 2) {
  console.log(number);
}

// SWITCH (puesto en texto ya que prompt solo se ve en navegador no en esta terminal con node.js)

/**switch (prompt("What is the weather like?")) {
  case "rainy":
    console.log("Remember to bring an umbrella.");
    break;
  case "sunny":
    console.log("Dress lightly");
    break;
  case "cloudy":
    console.log("Go outside");
    break;
  default:
    console.log("Unknown weather type!");
    break;
}
*/

/**
 * En este caso podemos ver switch, se crean casos que el usuario debe meter por input, en este caso
 * denominado promt, que al coincidir dan una respuesta. Es igual que en Java, pueden servir para hacer menús
 * de programas por consola.
 */

// RESUMEN

/**
 *  Un programa se construye a partir de instrucciones, que a veces continen más instrucciones. Estas tienden a contener
 * expresiones más pequeñas.
 *  Colocando instrucciones una detrás de otra se obtiene un programa que se ejecuta de arriba a abajo.Es posible introducir
 * alteraciones en el flujo de control utilizando condicionales (if, else, switch) y de bucle (while, do y for).
 *  Las vinculacioens se pueden utilizarpara archivar fragmentos de información bajo un nombre (variables y constantes), y
 * son útiles para el seguimiento del estado en su programa. El entorno es el conjunto de vinculaciones (variables y
 * constantes) estándar útiles en su entorno.
 *  Las funciones son valores especiales que encapsulan una partte del programa. Puede invocarlas escribiendo
 * nombreFuncion(argumento1, argumento2). Una llamada a una función de este tipo es una expresión y puede producir un valor.
 */
