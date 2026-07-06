// 1. MINIMO

/**
 * En el capítulo 2 se presentó la función estándar Math.min, que devuelve su argumento más pequeño. Ahora es posible
 * construir algo similar. Escriba una función min que toma dos argumentos y devuelve su mínimo.
 */

function min(a, b) {
  if (a < b) return a;
  return b;
}

console.log(min(1, 2));
console.log(min(2, 1));
console.log(min(1, 1));

// 2. RECURSIVIDAD

/**
 * Hemos visto que % (el operador resto) se puede usar para probar si un número es par o impar
 * usando %2 para ver si es divisible entre 2. Aquí tenemos otra manera de definir si un número entero positivo
 * es par o impar:
 * - Cero es par.
 * - Uno es impar.
 * - Para cualquier otro número N, su propiedad de par o impar es la misma que N-2.
 *
 * Defina una función recursiva isEven correspondiente a esta descripción. La función debería aceptar un parámetro
 * individual (un número entero positivo) y devolver un booleano.
 *
 * Pruébela con 50 y 75. Vea cómo se comporta con -1. ¿Por qué? ¿Se le ocurre una manera de solucionarlo?
 */

function isEven(N) {
  if (N < 0) return isEven(-N); // Cláusulas de guarda (Guard Clauses)

  if (N === 0) return true;

  if (N === 1) return false;

  return isEven(N - 2);
}

console.log(isEven(5)); // -> false
console.log(isEven(50)); // -> true
console.log(isEven(75)); // -> false
console.log(isEven(-3)); // -> false

/**
 * Como hemos podido ver al usar return en cada condición conseguimos que cada una sea necesario, por ello no
 * usamos else if ni else, porque al dar con una condición se sale de la función directamente. Lo que usamos son
 * cláusulas de guarda, cada condición con su if devuelve un valor y se sale de la función. Cada condición es independiente
 * de la anterior, por ello se pone así.
 */

// 3. CONTAR JUDÍAS

/**
 * Puede obetener el carácter o letra enésima de una cadena escribiendo "string"[N]. El valor devuelto será una cadena que
 * solo contiene un carácter (por ejemplo: "b"). El primer carácter tiene la posición 0, lo que hace que el último esté en
 * la posición string.length - 1. Es decir, una cadena de dos caracteres tiene longitud 2, y sus caracteres tienen
 * las posiciones 0 y 1.
 * Escriba una función countBs que toma una cadena como su único argumento y devuelve un número que indica cuántos
 * caracteres en mayúsculas <<B>> hay en la cadena.
 * A continuación, escriba una función llamada countChar que se comporta como countBs, excepto porque toma un segundo
 * argumento que indica el carácter que se va a contar (en lugar de contar solo caracteres <<B>> en mayúscula). Vuelva
 * a escribir countBs para usar esta función nueva.
 */

function countBs(cadena) {
  let total = 0;
  for (let vuelta = 0; vuelta < cadena.length; vuelta++) {
    const caracter = cadena[vuelta];
    if (caracter == "B") total += 1;
  }
  return total;
}

console.log(countBs("BarBacBa")); // -> 3

function countChar(cadena, letra) {
  let total = 0;
  for (let vuelta = 0; vuelta < cadena.length; vuelta++) {
    const caracter = cadena[vuelta];
    if (caracter == letra) total += 1;
  }
  return total;
}

console.log(countChar("Casita", "a")); // -> 2

function countBs(cadena) {
  return countChar(cadena, "B");
}

console.log(countBs("BetaBolitos"));
