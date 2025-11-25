// Programa una función que cuente el número de caracteres de una cadena de texto, pe. miFuncion("Hola Mundo") devolverá 10.
/*
1 - a 
const contarCaracteres = function (cadena = "") {
  if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una cadena de texto");
  let cantidad = cadena.length
  console.log(cantidad)
}
contarCaracteres("Hola Mundo"); */

// Programa una función que te devuelva el texto recortado según el número de caracteres indicados,
// pe. miFuncion("Hola Mundo", 4) devolverá "Hola".
/* 
1 - b
const recortarTexto = function (cadena = "", longitud = null) {
  if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una cadena de texto");
  console.log(cadena)
  if (!longitud) return console.warn("No ingresaste una longitud");

  let cadenaNueva = cadena.slice(0, longitud)
  console.log(cadenaNueva)

}

recortarTexto("cadena de texto", 4);
 */

// Programa una función que dada una String te devuelva un Array de textos separados por cierto
// caracter, pe. miFuncion('hola que tal', ' ') devolverá ['hola', 'que', 'tal'].
/* 
1 - c
const deStringAArray = (cadena = "", separador = null) => {
  if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una cadena de texto");
  if (!separador) return console.warn("No ingresaste un separador");
  let array = cadena.split(separador)
  console.log(array)
}
 
deStringAArray("hola que tal", " ");
 */


// Programa una función que repita un texto X veces,
// pe. miFuncion('Hola Mundo', 3) devolverá Hola Mundo Hola Mundo Hola Mundo.
/* 
1 - d
const repetirTexto = (texto = "", veces = null) => {
  if (!texto || typeof texto !== "string") return console.warn("No ingresaste una cadena de texto");
  if (!veces) return console.warn("No ingresaste un numero de veces");
  let resultado = texto.repeat(veces)
  console.log(resultado)
}
repetirTexto("Hola Mundo ", 3);
 */

//////////////////////////////////////////////////////

// Programa una función que invierta las palabras de una cadena de texto,
// pe. miFuncion("Hola Mundo") devolverá "odnuM aloH".
// 2 - a
// const invertirCadena = (cadena = "") => {
//   if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una cadena de texto");
//   let prueba = cadena.split("").reverse().join("") // tambien funciona asi
//   console.log(prueba)
//   // let cadenaSeparada = cadena.split("")
//   // let cadenaArray = cadenaSeparada.reverse()
//   // let cadenaInvertida = cadenaArray.join("")
//   console.log(cadenaInvertida)
//  }

//  invertirCadena("algo raro, capo")

//Programa una función para contar el número de veces que se repite una palabra en un texto largo, 
// pe. miFuncion("hola mundo adios mundo", "mundo") devolverá 2.
//2 - b
// const contadorDePalabras = (cadena = "", patron = null) => {
//   if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una cadena de texto")
//   if (!patron) return console.warn("No ingresaste un patron")

//   let expReg = new RegExp(patron, "g")  // Busca el valor de la variable "patron"
//   //let expReg = /patron/g    // Busca literalmente "patron"

//   // No hay forma de insertar dinámicamente el valor de una variable en una expresión regular literal. 
//   // Por eso, si necesitas que el patrón sea dinámico, debes usar new RegExp().

//   let coinsidencias = cadena.match(expReg) // devuelve un array
//   console.log(coinsidencias.length)

// }

// contadorDePalabras("hola mundo adios mundo", "mundo")

// Programa una función que valide si una palabra o frase dada, 
// es un palíndromo (que se lee igual en un sentido que en otro), 
// pe. mifuncion("Salas") devolverá true.
// 2 - c
// const esUnPalindromo = (cadena = "") => {
//   if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una cadena de texto")

//   let invertirPalabra = cadena.split("").reverse().join("")
//   if (invertirPalabra === cadena) {
//     return true
//   } else {
//     return false
//   }
// }

// console.log(esUnPalindromo("salas"))

// Programa una función que elimine cierto patrón de caracteres de un texto dado, 
// pe. miFuncion("xyz1, xyz2, xyz3, xyz4 y xyz5", "xyz") devolverá  "1, 2, 3, 4 y 5".
// 2 - d
// const eliminarPatron = (cadena = "", patron = null) => {
//   if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una cadena de texto")

//   let expReg = new RegExp(patron, "g")

//   const cadenaSinPatron = cadena.replace(expReg, "")
//   console.log(cadenaSinPatron)
// }

// eliminarPatron("xyz1, xyz2, xyz3, xyz4 y xyz5", "xyz")

///////////////////////////////////////////////////////////////////////////////////

// Programa una función que obtenga un numero aleatorio entre 501 y 600.
// 3 - a

// const numeroAleatorio = () => {
//   let ramdomMath = Math.random()

//   let numero = Math.floor(ramdomMath * 100 + 501) 
//   // al multiplicar por 100 va a dar del 0 - 99
//   console.log(numero)
// }

// numeroAleatorio()

// Programa una función que reciba un número y evalúe si es capicúa o no 
// (que se lee igual en un sentido que en otro), 
// pe. miFuncion(2002) devolverá true.
// 3 - b

// const esCapicua = (numero = null) => {
//   if (!numero || typeof numero !== "number") return console.warn("No ingresaste un numero")

//   let cadenaNumero = numero.toString()
//   let invertirNumero = cadenaNumero.split("").reverse().join("")
//   if (cadenaNumero === invertirNumero) {
//     console.log(true)
//   } else {
//     console.log(false)
//   }
// }
// esCapicua(101)

// Programa una función que calcule el factorial de un número 
// (El factorial de un entero positivo n, se define como el producto de todos los 
// números enteros positivos desde 1 hasta n), pe. miFuncion(5) devolverá 120.
// 3 - c

// const factorialDeNumero = (numero = null) => {
//   if (!numero || typeof numero !== "number") return console.warn("No ingresaste un numero")

//   let arrayNumero = []
//   for (let i = 1; i <= numero ; i++) {
//     arrayNumero.push(i)
//   }
//   // importante entender el reduce
//   console.log(arrayNumero.reduce((acc, num) => acc * num, 1)) 
// }

// factorialDeNumero(5)

//     la forma facil
//   const factorial = 1
//   for (let i = numero; i >= numero ; i--) {
//     factorial *= i
//   } 
//   console.log(factorial)

///////////////////////////////////////////////////////////////////////////////////

//Programa una función que determine si un número es primo 
// (aquel que solo es divisible por sí mismo y 1) o no, 
// pe. miFuncion(7) devolverá true.
// 4 - a

// const esPrimo = (numero = null) => {

//   if (!numero || typeof numero !== "number") return console.warn("No ingresaste un numero")

//   let esPrimo = numero / 2

//   if (Number.isInteger(esPrimo)) {
//     console.log(true)
//   } else {
//     console.log(false)
//   }
// }

// esPrimo(511)

//Programa una función que determine si un número es impar 

// 4 - b

// const esImpar = (numero = null) => {

//   if (!numero || typeof numero !== "number") return console.warn("No ingresaste un numero")

//   let parImpar = numero % 2
  
//   if (parImpar === 0) {
//     console.log(true)
//   } else {
//     console.log(false)
//   }
// }

// esImpar(511)

// Programa una función para convertir grados Celsius a Fahrenheit y viceversa, 
// pe. miFuncion(0,"C") devolverá 32°F.
// 4 - c

// const celciusAfahrenheit = (numero = null, temp = "") => {

// if (typeof numero !== "number") {
//     return console.warn("No ingresaste un número");
//   }

// if (Number.isNaN(numero)) {
//    return console.warn("El valor no es un número válido");
//  }
// if (temp !== "c" && temp !== "f") return console.warn("ingresa f / c")
// if (temp === "c") {
//   let resultado = 9/5 * numero + 32 
//   console.log(resultado)
// }
// if (temp === "f") {
//   let resultado = 5/9 * numero - 32 
//   console.log(resultado)
// }
// }

// celciusAfahrenheit(0, "c")

///////////////////////////////////////////////////////////////////////////////////


// Programa una función para convertir números de base binaria a decimal y 
// viceversa, pe. miFuncion(100,2) devolverá 4 base 10.
// 5 - a

// const binarioAdecimal = (numero = null, base = null) => {
// if (typeof numero !== "number") {
//     return console.warn("No ingresaste un número");
//   }

// if (Number.isNaN(numero)) {
//    return console.warn("El valor no es un número válido");
//  }
// if (typeof base !== "number") {
//     return console.warn("No ingresaste una base");
//   }

// if (Number.isNaN(base)) {
//    return console.warn("El valor de la base no es un numero");
//  }
// if (base !== 2 && base !== 10) return console.warn("ingresa base 2 / 10")


//  // binario - decimal
// if (base === 2) {

//   const regexBinario = /^[01]+$/;
//   const cadenaNumero = numero.toString()

//   if (!regexBinario.test(cadenaNumero)) {
//     return console.warn("El número binario solo puede contener 0 y 1");
//   }
//     const arrayParBinario = cadenaNumero.split("").reverse();

//     const resultado = arrayParBinario.reduce((acc, num, i) => {
//       return acc + Number(num) * 2 ** i
//     }, 0);
    
//     console.log(resultado)
//   }
// // decimal - bnario
// if (base === 10) {

//     let arrayBinario = []
//     let division = numero

//     do {

//       let modulo = division % 2
//       arrayBinario.push(modulo)
        
//       division = Math.floor(division /= 2)
    
//     } while (division > 0);
    
//     let resultado = Number(arrayBinario.reverse().join(""))
//     console.log(resultado)
//   }
// }


// binarioAdecimal(10010110, 2)
// binarioAdecimal(1032, 10)

//Programa una función que devuelva el monto final después de aplicar un descuento a una 
// cantidad dada, pe. miFuncion(1000, 20) devolverá 800.
// 5 - b

// const descuento = (numero = null, descuento = null ) => {

// if (typeof numero !== "number" || typeof descuento !== "number") {
//     return console.warn("No ingresaste un número descuento");
//   }

// if (Number.isNaN(numero) || Number.isNaN(descuento)) {
//    return console.warn("El valor no es un número válido");
//  }

// const decimal = descuento / 100

// let totalArestar = numero * decimal

// console.log(numero - totalArestar)

// }

// descuento(1000, 20)

// Programa una función que dada una fecha válida determine cuantos años han pasado hasta el día de hoy, 
// pe. miFuncion(new Date(1984,4,23)) devolverá 35 años (en 2020).
// 5 - c

// const aniosPasados = (anio, mes, dia) => {
// if (typeof anio !== "number") {
//     return console.warn("No ingresaste un año");
//   }

// if (Number.isNaN(anio)) {
//    return console.warn("El valor año no es válido");
//  }

//   const fecha = new Date(`${mes} ${dia}, ${anio}`)
//   const fechaActual = new Date()

//   let aniosDiferencia = fechaActual.getFullYear() - fecha.getFullYear()

//   console.log(aniosDiferencia)

// }

// aniosPasados(1984,4,23)


// Programa una función que dada una cadena de texto cuente el número de vocales y consonantes, 
// pe. miFuncion("Hola Mundo") devuelva Vocales: 4, Consonantes: 5.
// 6 - a

// const vocalesYconsonantes = (cadena = null) => {

//   if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una cadena de texto")

//   let cadenaMinuscula = cadena.toLocaleLowerCase()
//   let arrayCadena = cadenaMinuscula.split("")

//   const respuesta = {
//     vocales: 0,
//     consonantes: 0
//   }

//   const reduce = arrayCadena.reduce((acc, letra) => {
//     switch (letra) {
//       case "a":
//         acc.vocales++
//       break

//       case "e":
//         acc.vocales++
//       break
//       case "i":
//         acc.vocales++
//       break

//       case "o":
//         acc.vocales++
//       break

//       case "u":
//         acc.vocales++

//       break

//       default:
//         acc.consonantes++
//       break
//     }
//     return acc
//   } ,respuesta)

//   console.log(respuesta)
// }

// vocalesYconsonantes("algo")


// Programa una función que valide que un texto sea un nombre válido, 
// pe. miFuncion("Jonathan MirCha") devolverá verdadero.
// 6 - b

// const nombreValido = (cadena = null) => {
//   if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una un nombre")
//   let er = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s'-\s]+$/ 
//   let resultado = er.test(cadena)
//   console.log(resultado)
// }

// nombreValido("alejandro motrel")

// Programa una función que valide que un texto sea un email válido, 
// pe. miFuncion("jonmircha@gmail.com") devolverá verdadero.
// 6 - c

// const emailValido = (cadena = null) => {
//   if (!cadena || typeof cadena !== "string") return console.warn("No ingresaste una un texto")
  
//   let er = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ 
//   let resultado = er.test(cadena)
//   console.log(resultado)
// }

// emailValido("jonmircha@gmail.com")

///////////////////////////////////////////////////////////////////////////////////////////////////////

// Programa una función que dado un array numérico devuelve otro array con los números elevados al cuadrado, 
// pe. mi_funcion([1, 4, 5]) devolverá [1, 16, 25].
// 7 - a

// const elevarAlCuadrado = (arrayNumerico = null) => {
//   if (!Array.isArray(arrayNumerico)) return console.warn("No ingresaste un array")

//   for (const element of arrayNumerico) {
//     if (typeof element !== "number") {
//       return console.warn("Los elementos del array tienen que ser números");
//     }
//   }

//   const resultado = arrayNumerico.map((num) => {
//     return num ** 2
//   })

//   console.log(resultado)
// }

// elevarAlCuadrado([1, 4, 5])


// Programa una función que dado un array devuelva el número mas alto y el más bajo de dicho array, 
// pe. miFuncion([1, 4, 5, 99, -60]) devolverá [99, -60].
// 7 - b

// const altoYbajo = (array = null) => {
//   if (array === null) return console.warn("No ingresaste nada, ingrese un array")
//   if (!(array instanceof Array)) return console.warn("No ingresaste un array")

//   let acumulador = {
//     mayor: 0,
//     menor: 0
//   }

//   for (const elem of array) {
//     if (typeof elem !== "number") return console.warn("Los elementos del array tienen que ser números");
//   }

//   const resultado = array.reduce((acc, num) => {
//     if (num > acc.mayor) {
//       acc.mayor = num
//     }
//     if (num < acc.menor) {
//       acc.menor = num
//     }
//     return acc
//   },acumulador)

//   console.log(resultado)
// }

// altoYbajo([1, 4, 5, 99, -60])

//Programa una función que dado un array de números devuelva un objeto con 2 arreglos en el primero almacena los números pares y 
// en el segundo los impares, pe. miFuncion([1,2,3,4,5,6,7,8,9,0]) devolverá {pares: [2,4,6,8,0], impares: [1,3,5,7,9]}.
// 7 - c

// const paresImpares = (array = null) => {
//   if (array === null) return console.warn("No ingresaste nada, ingrese un array")
//   if (!(array instanceof Array)) return console.warn("No ingresaste un array")
//   for (const elem of array) {
//     if (typeof elem !== "number") return console.warn("Los elementos del array tienen que ser números");
//   }

//   let acumulador = {
//     par: [],
//     impar: []
//   }

//   const resultado = array.reduce((acc, num) => {

//     let parImpar = num % 2

//     if (parImpar === 0) {
//       acc.par.push(num)
//     } else {
//       acc.impar.push(num)
//     }

//     return acc

//   },acumulador)

//   console.log(resultado)

// }

// paresImpares([1,2,3,4,5,6,7,8,9,0])


////////////////////////////////////////////////////////////////////////////////////////////////////////

// Programa una función que dado un arreglo de números devuelva un objeto con dos arreglos, 
// el primero tendrá los numeros ordenados en forma ascendente y el segundo de forma descendiente, 
// pe. miFuncion([7, 5,7,8,6]) devolverá { asc: [5,6,7,7,8], desc: [8,7,7,6,5] }.
//8 - a 

// const sortArray = (array = null) => {

//   if (array === null) return console.warn("No ingresaste nada, ingrese un array")
//   if (!(array instanceof Array)) return console.warn("No ingresaste un array")
//   for (const elem of array) {
//     if (typeof elem !== "number") return console.warn("Los elementos del array tienen que ser números");
//   }

//   const compareAscendente = (a, b) => a - b;
//   const compareDescendente = (a, b) => b - a;
  
//     const asc = [...array].sort(compareAscendente); // copia y ordena asc
//   const desc = [...array].sort(compareDescendente); // copia y ordena desc

//   const resultado = {
//     asc,
//     desc
//   }

//   console.log(resultado)
// }

// sortArray([7, 5,7,8,6])

// Programa una función que dado un arreglo de elementos, elimine los duplicados, 
// pe. miFuncion(["x", 10, "x", 2, "10", 10, true, true]) devolverá ["x", 10, 2, "10", true].
// 8 - b

// era mas facil usar un SET, esto es de practica.
// const elinimarDuplicados = (array = null) => {

//   if (array === null) return console.warn("No ingresaste nada, ingrese un array")
//   if (!(array instanceof Array)) return console.warn("No ingresaste un array")

//   const arraySinDuplicados = []

//   array.forEach(element => {
//     if (!arraySinDuplicados.includes(element)) {
//       arraySinDuplicados.push(element);
//     }
//   })

//   console.log(arraySinDuplicados)
// }

// elinimarDuplicados(["x", 10, "x", 2, "10", 10, true, true])


// Programa una función que dado un arreglo de números obtenga el promedio, 
// pe. promedio([9,8,7,6,5,4,3,2,1,0]) devolverá 4.5.
// 8 - c

// const promedio = (array = null) => {

//   if (array === null) return console.warn("No ingresaste nada, ingrese un array")
//   if (!(array instanceof Array)) return console.warn("No ingresaste un array")
//   for (const elem of array) {
//     if (typeof elem !== "number") return console.warn("Los elementos del array tienen que ser números");
//   }

//   const acumulador = {
//     count: 0,
//     total: 0
//   }

//   const objeto = array.reduce((acc, num) => {
//     acc.count ++
//     acc.total += num
//     return acc
//   },acumulador)

//   console.log(objeto)

//   const resultadoPromedio = objeto.total / objeto.count

//   console.log(resultadoPromedio)
// }

// promedio([9,8,7,6,5,4,3,2,1,0])

//////////////////////////////////////////////////////////////////////////////////////////////////////


// 27) Programa una clase llamada Pelicula. (9)

// La clase recibirá un objeto al momento de instanciarse con los siguentes datos: id de la película en IMDB, titulo, director, año de estreno, país o países de origen, géneros y calificación en IMBD.

//     Todos los datos del objeto son obligatorios.
//     Valida que el id IMDB tenga 9 caracteres, los primeros 2 sean letras y los 
//      7 restantes números.

//     Valida que el título no rebase los 100 caracteres.
//     Valida que el director no rebase los 50 caracteres.
//     Valida que el año de estreno sea un número entero de 4 dígitos.
//     Valida que el país o paises sea introducidos en forma de arreglo.
//     Valida que los géneros sean introducidos en forma de arreglo.
//     Valida que los géneros introducidos esten dentro de los géneros 
//      aceptados*.

//     Crea un método estático que devuelva los géneros aceptados*.
//     Valida que la calificación sea un número entre 0 y 10 pudiendo ser 
//     decimal de una posición.
//     Crea un método que devuelva toda la ficha técnica de la película.
//     Apartir de un arreglo con la información de 3 películas genera 3 
//     instancias de la clase de forma automatizada e imprime la ficha técnica 
//     de cada película.

//     Géneros Aceptados: Action, Adult, Adventure, Animation, Biography, Comedy, Crime, Documentary ,Drama, Family, Fantasy, Film Noir, Game-Show, History, Horror, Musical, Music, Mystery, News, Reality-TV, Romance, Sci-Fi, Short, Sport, Talk-Show, Thriller, War, Western.

const OBJETO_PARAMETROS_1 = {
  id: "tt0111161",
  titulo: "Sueño de fuga", 
  director: "Frank Darabont",
  fecha_estreno: 1994,
  paises_origen: ["EEUU"],
  generos: ["Drama"],
  calificacion: 8
}
const OBJETO_PARAMETROS_2 = {
  id: "tt0111161",
  titulo: "Sueño de fuga", 
  director: "Frank Darabont",
  fecha_estreno: 1994,
  paises_origen: ["EEUU"],
  generos: ["Drama"],
  calificacion: 8
}
const OBJETO_PARAMETROS_3 = {
  id: "tt0111161",
  titulo: "Sueño de fuga", 
  director: "Frank Darabont",
  fecha_estreno: 1994,
  paises_origen: ["EEUU"],
  generos: ["Drama"],
  calificacion: 8
}
const ARRAY_PARAMETROS = [
  OBJETO_PARAMETROS_1,
  OBJETO_PARAMETROS_2,
  OBJETO_PARAMETROS_3
]

class Pelicula {
  static EXP_REG_ID = /^[A-Za-z]{2}\d{7}$/
  static EXP_REG_PAISES = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s'-\s]+$/
  static EXP_REG_CALIFICACION = /^(?:\d(?:\.\d)?|10(?:\.0)?)$/
  static GENEROS = ["Action", "Adult", "Adventure", "Animation", "Biography", "Comedy", "Documentary", "Drama", "Family", "Fantasy", "Film Noir", "Game-Show", "History", "Horror", "Musical", "Music", "Mystery", "News", "Reality-TV", "Romance", "Sci-Fi", "Short", "Sport", "Talk-Show", "Thriller", "War", "Western"]
  constructor({id, titulo, director, fecha_estreno, paises_origen, generos, calificacion}){
    // VALIDACIONES

    // ID
    if (!id) return console.warn("ID vacio")
    if (typeof id !== "string") return console.warn("No ingresaste un string")
    if (!Pelicula.EXP_REG_ID.test(id)) return console.warn("Patron incorrecto")
    // TITULO
    if (!titulo) return console.warn("No ingresaste un titulo")
    if (typeof titulo !== "string") return console.warn("No ingresaste un string")
    if (titulo.length >= 100) return console.warn("No puede exeder los 100 caracteres")
    // DIRECTOR
    if (!director) return console.warn("No ingresaste un director")
    if (typeof director !== "string") return console.warn("No ingresaste un string")
    if (director.length >= 50) return console.warn("No puede exeder los 50 caracteres")
    // FECHA
    if (!Number.isInteger(fecha_estreno) || fecha_estreno.toString().length !== 4) return console.warn("Fecha debe un numero entero de 4 digitos") 
    // PAISES DE ORIGEN
    if (paises_origen === null) return console.warn("No se ingreso nada, ingrese un array")
    if (!(paises_origen instanceof Array)) return console.warn("No ingresaste un array")
    for (const elem of paises_origen) {
      if (!Pelicula.EXP_REG_PAISES.test(elem)) return console.warn("Solo nombres de paises, sin numeros")
      if (typeof elem !== "string") return console.warn("Los elementos del array tienen que ser de tipo STRING")
    }
    // GENEROS
    if (generos === null) return console.warn("No se ingreso nada, ingrese un array")
    if (!(generos instanceof Array)) return console.warn("No ingresaste un array")
    for (const elem of generos) {
      if (typeof elem !== "string") return console.warn("Los elementos del array tienen que ser de tipo STRING")
      if (!Pelicula.GENEROS.includes(elem)) return console.warn("Ingrese un genero que coincida con IMDB")
    }
    // CALIFICACION
    if (!Pelicula.EXP_REG_CALIFICACION.test(String(calificacion))) return console.warn("La calificación debe tener formato número con un decimal (ej: 8.0) y estar entre 0 / 10")

    this.id = id
    this.titulo = titulo
    this.director = director
    this.fecha_estreno = fecha_estreno
    this.paises_origen = paises_origen
    this.generos = generos
    this.calificacion = calificacion.toFixed(1)
  }

  static get getGeneros () {
    return Pelicula.GENEROS
  }
}

const cargarPeliculas = (array = null) => {

  if (array === null) return console.warn("No ingresaste nada, ingrese un array")
  if (!(array instanceof Array)) return console.warn("No ingresaste un array")
  for (const elem of array) {
    if (typeof elem !== "object") return console.warn("Los elementos del array tienen que ser objetos");
  }
  // UN ARRAY DE INSTANCIAS
  const instancias = array.map(peli => new Pelicula(peli))
  return instancias
}

console.log(Pelicula.getGeneros)
const pelicula = new Pelicula(OBJETO_PARAMETROS_1)
console.log(pelicula)
const MIS_PELICULAS = cargarPeliculas(ARRAY_PARAMETROS)
console.log(MIS_PELICULAS)

