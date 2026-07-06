// Ejercicio 1: Escribir un bucle que hace siete llamadas console.log para imprimir el siguiente triángulo:

/**
 *  #
 *  ##
 *  ###
 *  ####
 *  #####
 *  ######
 *  #######
 */

for (let y = 1; y <= 7; y++) {
  let almohadilla = ""; // creamos una variable string como contador afuera del segundo bloque for
  for (let x = 1; x <= y; x++) {
    // queremos que el bucle for tenga una longitud máxima de vueltas igual a cada vuelta de y
    almohadilla += "#"; // le decimos que sume una almohadilla al string por cada vuelta
  }
  console.log(almohadilla); // Terminada cada vuelta imprimimos la variable almohadilla que concatena todas las almohadillas anteriores
}

/**
 * FizzBuzz: Escriba una programa que usa console.log para imprimir todos los números de 1 a 100, con dos excepciones.
 * Para números divisibles entre 3 imprima Fizz en lugar del número y, para números divisibles entre 5 (y no entre 3) imprima
 * Buzz. Cuando consiga que funcione, modifique su programa para imprimir FizzBuzz para los números que son divisibles entre
 * 3 y entre 5, e imprima Fizz o Buzz para los números que solo son divisibles entre uno de los dos.
 */

/** Primera parte
 * for (let num = 1; num <= 100; num++) {
  if (num % 3 == 0) {
    console.log("Fizz");
  } else if (num % 5 == 0) {
    console.log("Buzz");
  } else {
    console.log(num);
  }
}*/

// Segunda parte

for (let num = 1; num <= 100; num++) {
  if (num % 3 == 0 && num % 5 == 0) {
    console.log("FizzBuzz");
  } else if (num % 5 == 0) {
    console.log("Buzz");
  } else if (num % 3 == 0) {
    console.log("Fizz");
  } else {
    console.log(num);
  }
}

// TABLERO DE AJEDREZ

/**
 * Escriba un programa que crea una cadena que representa una cuadrícula de 8x8 usando caracterres de salto de línea para
 * serparar líneas. En cada posición de la cuadrícula hay un espacio o un carácter #. Los caracteres deberían formar un
 * tablero de ajedrez.
 * Al pasar esta cadena a console.log debería aparecer algo como esto:
 *
 *  # # # #
 * # # # #
 *  # # # #
 * # # # #
 *  # # # #
 * # # # #
 *  # # # #
 * # # # #
 */

for (let fila = 1; fila <= 8; fila++) {
  let cadena = "";
  for (let columna = 1; columna <= 8; columna++) {
    if (fila % 2 == 0 && columna % 2 !== 0) {
      cadena += "#";
    } else if (fila % 2 == 0 && columna % 2 == 0) {
      cadena += " ";
    } else if (fila % 2 !== 0 && columna % 2 == 0) {
      cadena += "#";
    } else {
      cadena += " ";
    }
  }
  console.log(cadena);
}
