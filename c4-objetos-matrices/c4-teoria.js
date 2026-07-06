// PROPIEDADES

/**
 * Para representar un conjunto de números 2, 3, 5, 7 y 11 usaremos un tipo de datos conocido como
 * matriz o array, que permite almacenar secuencias de valores:
 */

let listOfNumbers = [2, 3, 5, 7, 11];
console.log(listOfNumbers[2]);
// -> 5
console.log(listOfNumbers[0]);
// -> 2
console.log(listOfNumbers[2 - 1]);
// -> 3

/**
 * Recordemos que el primer índice de un array es el 0, no el 1.
 */

// PROPIEDADES

/**
 * Expresiones como myString.length (para obtener la longitud de una cadena) y Math.max (función del máximo)
 * que hemos visto anteriormente, acceden a una propiedad con un valor. En el primer caso accedemos a la propiedad
 * length del valor myString. En el segundo, accedemos a la propiedad max en el objeto Math (que es una recopilación
 * de constantes y funciones relacionadas con las matemáticas). Casi todos los valores de JS tienen propiedades,
 * con la excepción de null y undefined, por los cuáles si se intenta acceder a una propiedad en uno de ellos se
 * obtiene un error.
 */

// null.length;
// -> TypeError: null has no propierties

/**
 * Dos maneras de acceder a propiedades en JS: con un punto y con dos corchetes.
 * Tanto value.x como value[x] acceden a una propiedad de value, pero no necesariamente a la misma.
 * Value.x obtiene la propiedad de value llamada "x". Value[x] intenta evaluar la expresión x y utiliza el resultado,
 * convertido a cadena, como nombre de la propiedad.
 * Si sabes que la propiedad que te interesa se llama color escribes value.color. Sin embargo para hacerlo con corchetes
 * tendremos que escribir el nombre de la propiedad como cadena.
 * Por ejemplo, en la longitud de un array length, podemos poner array.length o array["length"], esta última es más larga
 * y compleja de escribir, por lo que usualmente se utiliza la primera.
 */

// MÉTODOS

/**
 * Además de la propiedad length, los objetos cadena y matriz contienen varias propiedades que albergan valores de función.
 */

let doh = "Doh";
console.log(typeof doh);
// -> string (nos dice que la variable doh es una cadena)
console.log(typeof doh.toUpperCase);
// -> function (nos dice que to UpperCase se trata de una función)
console.log(doh.toUpperCase());
// -> DOH (Vemos que la función convierte todas las letras en mayúscula)
console.log(doh.toLowerCase());
// -> doh (convierte las letras a minúscula)

/**
 * Cada cadena tiene una propiedad toUpperCase() que cuando es llamada nos devuelve una copia de la cadena donde todas las
 * letras se han convertido en mayúsculas o a mínuscula si usamos la propiedad toLowerCase(). Veremos en el capítulo 6
 * cómo funcionan los métodos, que son funciones que aunque no les pasemos argumentos toman el valor como Doh para
 * toUpperCase().
 * Las propiedades que contienen funciones se llaman métodos de valor al que pertenecen, como en el caso de "toUpperCase"
 * que se trata de un método de una cadena.
 *
 * Otros ejemplos de métodos para manipular matrices:
 */

let sequence = [1, 2, 3];
console.log(sequence);
// -> [1, 2, 3]
sequence.push(4); // El método push añade valores al final de una matriz
sequence.push(5);
console.log(sequence); // Vemos añadidos al final el 4 y el 5
// -> [1, 2, 3, 4, 5]
console.log(sequence.pop()); // El método pop elimina el último valor de una matriz y lo devuelve
// -> 5
console.log(sequence);
// -> [1, 2, 3, 4] // Vemos que el 5 ya no está en la matriz
sequence.push(5, 6); // Podemos añadir al final varios valores al mismo tiempo
console.log(sequence);
// -> [1, 2, 3, 4, 5, 6]
sequence.push(7, 8, 9);
console.log(sequence);
// -> [1, 2, 3, 4, 5, 6, 7, 8, 9]

// OBJETOS

/**
 * Los valores de tipo objeto son colecciones de propiedades arbitrarias. Los objetos se crean mediante el
 * uso de llaves como una expresión.
 */

let day1 = {
  // Así creamos el objeto
  squirrel: false,
  events: ["work", "touched tree", "pizza", "running"],
  // Las propiedades se definen con el nombre, dos puntos, su valor y una coma que las separe.
};

// En este caso podemos ver que una propiedad del objeto es un booleano y que la otra es un array de strings de 4 posiciones.

console.log(day1.squirrel); // Imprimimos la propiedad squirrel del objeto day1:
// -> false (¿Es el día1 una ardilla, no. Hemos definido la propiedad squirrel con el valor falso)
console.log(day1.wolf); // Imprimimos una propiedad wolf no definida dentro del objeto:
// -> undefined (Es un lobo, no. No hemos definido una propiedad wolf, por lo que es undefined)
day1.wolf = false; // Añadimos al objeto la propiedad wolf con el valor false:
console.log(day1.wolf); // Imprimimos la propiedad wolf que ya sí que pertenece al objeto day1
// -> false (se muestra la propiedad wolf con el valor false)

/**
 * Operador delete: Es un operador unario que, cuando se aplica a una propiedad de objeto, elimina del objeto la
 * propiedad nombrada. No es algo que se haga habitualmente, pero es posible:
 */

let anObject = { left: 1, right: 2 };
console.log(anObject.left);
// -> 1
delete anObject.left; // Eliminamos la propiedad left del objeto anObject
console.log(anObject.left);
// -> undefined (la hemos eliminado)

/**
 * Operador in: Cuando el operador binario in se aplica a una cadena o a un objeto, nos dice si ese objeto
 * tiene una propiedad con ese nombre.
 */

console.log("left" in anObject); // ¿Está left en el objeto anObject? Nos dará false, ya que lo eliminamos anteriormente
// -> false
console.log("right" in anObject);
// -> true porque sí está, la definimos al principio y no la hemos eliminado

/**
 * La diferencia entre configurar una propiedad como undefined y borrarla es que, en el primer caso, el objeto
 * sigue teniendo la propiedad pero no cuenta con un valor, mientras que en el segundo caso (caso anterior) ya no está
 * presenta e in devolverá false:
 */

anObject.left = undefined; // Añadimos la propiedad left con valor no definido
console.log(anObject.left);
// -> undefined. Comprobamos que nos devuelve el valor no definido.
console.log("left" in anObject);
// -> true. En este caso sí devuelve true, porque aunque no tiene valor definido como tal, sí que es una propiedad del objeto

/**
 * Función Object.keys: Permite saber qué propiedades tiene un objeto. Se le da un objeto y devuelve una matriz de cadenas que
 * no son más que los nombres de las propiedades de un objeto.
 */

console.log(Object.keys({ x: 0, y: 0, z: 2 })); // Podemos pasar el objeto sin definir con sus propiedades
// -> ["x", "y" "z"] // Como se ve devuelve sus propiedades pero no los valores de las propiedades

console.log(Object.keys(anObject)); // Podemos pasar un objeto definido previamente
// -> ["rigth", "left"] // Devuelve las propiedades pero sin sus valores

/**
 * Función Object.assign: Esta función copia todas las propiedades de un objeto a otro:
 */

let objectA = { a: 1, b: 2 };
console.log(objectA);
// -> {a: 1, b: 2}

Object.assign(objectA, { b: 3, c: 4 });
console.log(objectA);
// -> {a: 1, b: 3, c: 4} Podemos ver como se copian a objectA las propiedades b: 3, y c: 4.
// En este caso se sustituye "b" porque tiene el mismo nombre que la anterior "b"

Object.assign(objectA, anObject);
console.log(objectA);
// -> {a: 1, b: 3, c: 4, right: 2, left: undefined} podemos ver que se han copiado las propiedades
// del objeto anObject al objeto objectA

// CONCLUSIONES

/**
 * Debemos entender, tras ver los objetos, que las matrices o arrays solo son un tipo de objeto especializado
 * para almacenar secuencias de elementos. Si evaluamos typeof [], produce object.
 */

console.log(typeof []);
// -> object (array es un objeto)

// Vamos a representar un diario como una matriz de objetos:

let journal = [
  {
    events: ["work", "touched tree", "pizza", "running", "television"],
    squirrel: false,
  },
  {
    events: [
      "work",
      "ice cream",
      "cauliflower",
      "lasagna",
      "touched tree",
      "brushed teeth",
    ],
    squirrel: false,
  },
  {
    events: ["weekend", "cycling", "break", "peanuts", "beer"],
    squirrel: true,
  },
  /* y así sucesivamente... */
];
