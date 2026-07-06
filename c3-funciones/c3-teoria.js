// DEFINIR UNA FUNCIÓN

// Definimos una función cuadrado (square) que calcula el cuadrado de un número dado.

const square = function (x) {
  return x * x;
};

console.log(square(5));

/**
 * La palabra function define la función, la x es un parámetro, y como en todas las funciones
 * puede tener más de un parámetro o ninguno. En el caso anterior solo tenemos uno. 5 sería el argumento que pasamos a
 * la función. Ahora vemos una función con ningún parámetro y con varios:
 */

// LLamada a función sin parámetros, esta función produce un efecto (mostrar un string por la consola)

const makeNoise = function () {
  console.log("Pling!");
};

makeNoise(); // Llamada a función sin argumentos

// Definición de función con dos parámetros, esta función produce un valor que devuleve

const power = function (base, exponent) {
  let result = 1;
  for (let count = 0; count < exponent; count++) {
    result *= base;
  }
  return result;
};

console.log(power(2, 10)); // Llamada a función con argumentos

// Si ponemos return sin nada que devolver, la función devolverá la palabra undefined

// ÁMBITO / SCOPE (ámbito léxico)

/**
 * Las variables (let) y constantes (const) definidas dentro de funciones o bloques de código tendrán ÁMBITO LOCAL.
 * Las variables (let) y constantes (const) definidas fuera tendrán ÁMBITO GLOBAL.
 * Las variables (var) son visibles en la función donde han sido definidas o en todo el programa en ámbito global
 * si no han sido definidas en una función. También tienen ámbito global cuando se definen dentro de un bloque de
 * código tipo if o for o while. Solo tiene ámbito local en las funciones.
 */

let x = 10;
if (true) {
  let y = 20;
  var z = 30;
  console.log(x + y + z);
  // -> 60
}
// y no es visible aquí

console.log(x + z);

// -> 40

/**
 *
 * Ámbito anidado: Ya sabemos que podemos anidar bloques y funciones dentro de otros bloques y funciones, lo que
 * producirá múltiples niveles de local.
 */

const hummus = function (factor) {
  const ingredient = function (amount, unit, name) {
    let ingredientAmount = amount * factor;
    if (ingredientAmount > 1) {
      unit += "s";
    }
    console.log(`${ingredientAmount} ${unit} ${name}`);
  };
  ingredient(1, "can", "chickpeas");
  ingredient(0.25, "cup", "tahini");
  ingredient(0.25, "cup", "lemon juice");
  ingredient(1, "clove", "garlic");
  ingredient(2, "tablespoon", "olive oil");
  ingredient(0.5, "teaspoon", "cumin");
};

/**
 * El código de la función ingredient puede ver la vinculación factor desde la función exterior. Sin embargo, sus
 * vinculaciones locales como unit o ingredientAmount no son visibles en la función exterior.
 * El conjunto de vinculaciones visibles dentro de un bloque está determinado por el lugar que ocupa ese bloque en el texto
 * del programa.
 */

// NOTACIÓN DE DECLARACIÓN

/**
 * Se trata de una manera más breve de crear una vinculación de función. Al poner la palabra clave function al principio
 * de la instrucción, trabaja de manera distinta. La instrucción define la vinculación square y la apunta a la función
 * dada. Es una notación más fácil de escribir y no requiere punto y coma después de la función.
 *
 * Existe un matiz con esta forma de definición de función:
 */

console.log("The future says:", future());

function future() {
  return "You'll never have flying cars";
}

/**
 * Las declaraciones de función no son parte del flujo de control normal de arriba a abajo. Conceptualmente
 * se mueven hacia la parte superior de su ámbito y puede usarlas todo el código dentro de ese ámbito.
 * Es útil ya que permite ordenar el código de manera significativa sin necesidad de definir todas las funciones
 * antes de usarlas.
 */

// FUNCIONES FLECHA

/**
 * Tercer tipo de notación para funciones, en lugar de usar la palabra clave function se usa una flecha (=>)
 * compuesta por un signo de igual y un carácter mayor que.
 * La flecha se coloca después de la lista de parámetros y va seguida por el cuerpo de la función. Expresa algo así como
 * <<esta entrada (los parámetros) produce este resultado (el cuerpo)>>.
 */

const power2 = (base, exponent) => {
  let result = 1;
  for (let count = 0; count < exponent; count++) {
    result *= base;
  }
  return result;
};

/**
 * Cuando solo hay un nombre de parámetro, es posible omitir el paréntesis alrededor de la lista de parámetros. Si
 * el cuerpo es una expresión independiente, en lugar de un bloque entre llaves, esa expresión se devolverá desde la función.
 * Estas dos definiciones hacen lo mismo:
 */

const square1 = (x) => {
  return x * x;
};

const square2 = (x) => x * x;

/**
 * Cuando una función flecha no tiene ningún parámetro, su lista de parámetros solo es un conjunto vacío de paréntesis:
 */

const horn = () => {
  console.log("Toot");
};

// ARGUMENTOS OPCIONALES

function square3(x) {
  return x * x;
}

console.log(square3(4, true, "hedgehog"));

/**
 * La función square3 tiene un único parámetro, sin embargo le pasamos 3. JavaScript permite que suceda esto
 * sin que se rompa el programa,lo que hace es ignorar los argumentos sobrantes y elevar el primero al cuadrado.
 * Con JS si se pasan demasiados argumentos a una función, los sobrantes se ignoran. Si se pasan menos argumentos
 * que parámetros tiene la función, a los parámetros que faltan se les asigna el valor undefined.
 *
 * La ventaja de esto (aunque como inconveniente si pasamos una cantidad errónea de argumentos nadie nos avisa)
 * es que se puede usar para permitir que se llame a una función con distintas cantidades de argumentos, para establecer
 * valores por defecto:
 */

function minus(a, b) {
  if (b === undefined) return -a;
  else return a - b;
}

console.log(minus(10));
// -> -10

console.log(minus(10, 5));
// -> 5

/**
 * Si se escribe un operador = después de un parámetro, seguido por un expresión, el valor de esa
 * expresión se sustituirá al argumento cuando falte.
 */

function power3(base, exponent = 2) {
  // el 2 actua como valor por defecto si no añadimos un argumento al segundo parámetro
  let result = 1;
  for (let count = 0; count < exponent; count++) {
    result *= base;
  }
  return result;
}

console.log(power3(4));
// -> 16

console.log(power3(2, 6));
// -> 64

// CIERRE

function multiplier(factor) {
  return (number) => number * factor;
}

let twice = multiplier(2);

console.log(twice(5));
// -> 10

/**
 * En este caso, se llama a multiplier y crea un entorno en el que su parámetro factor está vinculado a 2.
 * El valor función que devuleve, que se almacena en twice, recuerda este entorno. Por ello, cuando se llama
 * a esta función, se multiplica su argumento por 2.
 *
 * En otras palabras, cuando definimos la función multiplier vemos que tenemos un parámetro factor (puede ser cualquier
 * número que queramos poner) y vemos que devuelve otra función (valor de una función) que tiene un parámetro number.
 * Vemos que la función que devuleve es el parámetro number por el parámetro factor de la primera función.
 *
 * Cuando llamamos a la función multiplier, en este caso la vinculamos a la variable twice y le pasamos el argumento 2,
 * como multiplier nos devuleve otra función (la que hemos dicho antes con parámetro number) twice se convierte en
 * otra función, por eso cuando imprimimos por console.log twice le tenemos que pasar el argumento equivalente al parámetro
 * number, porque ahora twice es la función segunda de la que hablamos antes.
 */

// RECURSIVIDAD

/**
 * Una función se puede llamar a sí misma tantas veces mientras no desborde la pila. Las funciones que se
 * llaman a así mismas reciben el nombre de FUNCIONES RECURSIVAS.
 * Ejemplo:
 */

function power4(base, exponent) {
  if (exponent == 0) {
    return 1;
  } else {
    return base * power4(base, exponent - 1); // la función se llama a sí misma varias veces, RECURSIVIDAD
  }
}

console.log(power4(2, 3));
// -> 8

/**
 * Esta función define con más claridad el concepto de exponenciación de los matemáticos que la variante
 * con bucle. La función se llama a sí misma varias veces con exponentes siempre más pequeños para conseguir
 * la multiplicación repetida.
 * La realidad es que esta versión es 3 veces más lenta que la versión con bucle para implementaciones típicas
 * de JS. Ejecutar un bucle simple suele ser menos costoso que llamar a una función varias veces, es decir,
 * los bucles son menos costosos que la recursividad.
 *
 * El dilema de elegir entre una versión u otra es la de decidir si lo que vamos a hacer es dar facilidad de uso
 * al ser humano (compresión) o facilidad de uso a la máquina (velocidad). Se debe encontrar el equilibrio adecuado.
 * La fución power con bucles (poco elegante) sigue siendo sencilla y fácil de leer. No tiene sentido sustituirla por
 * la versión recursiva. Sin embargo, en un programa que se ocupe de conceptos muy complejos es útil renunciar a la
 * eficiencia para hacer el programa más sencillo.
 *
 * Ejemplo: partiendo del número 1 y sumando repetidamente por 5 o multiplicando por 3, se puede producir un conjunto
 * infinito de números. ¿Cómo escribiría una función que, dado un número, intentara encontrar una secuencia de sumas
 * y multiplicaciones que diera como resultado ese número?
 *
 * Por ejemplo, el número 13 podría obtenerse multiplicando primero por 3 y luego sumando 5 por dos veces, mientras que
 * es imposible obtener el número 15.
 *
 * Aquí está la solución recursiva:
 */

function findSolution(target) {
  function find(current, history) {
    if (current == target) {
      return history;
    } else if (current > target) {
      return null;
    } else {
      return (
        find(current + 5, `(${history} + 5)`) ||
        find(current * 3, `(${history} * 3)`)
      );
    }
  }
  return find(1, "1");
}

console.log(findSolution(24));
// -> (((1 * 3) + 5) * 3)

console.log(findSolution(13));
// -> (((1 * 3) + 5) + 5)

/**
 * Lo que vemos aquí es una función findSolution que dentro alberga una definción de otra función "find" y una llamada
 * a la propia función find con valores iniciales (1, "1") que hace que la función find se ponga en funcionamiento.
 * La función find parece una simple función con 3 condiciones, sin embargo, como se puede apreciar en la condición
 * tercera se trata de una función RECURSIVA, ya que se vuelve a llamar a sí misma con distintos valores, para buscar la
 * combinación de operaciones que deben dar con el valor target. Aunque parece un bucle, en realidad es un árbol de
 * exploración donde cada rama es una posible solución.
 * Find está encapsulada en findSolution, por lo que desde afuera no es corrompible, es decir, es una función anidada
 * cuyo ámbito (scope) está limitado a la ejecución de findSolution"
 */
