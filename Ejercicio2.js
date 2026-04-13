/*1) Definir una función que se llame Calculadora, que reciba un array de números, y
una callback.*/
const arrayNumeros = new Array (1,2,3,4,5,6)
function calculadora(arrayNumeros,callback){
    return callback(arrayNumeros)
}
/*A) Pasarle por argumento una función arrow que realice la suma de los elemtos
del array.*/
const suma =(arrayNumeros)=>{
    let total=0
    arrayNumeros.forEach(num => {
        total += num
    });
    return total
}
console.log(calculadora(arrayNumeros, suma))

/*B) Pasarle por argumento una función arrow que realice la resta de los elementos
del array.*/
const resta = (arrayNumeros) =>{
    let total = arrayNumeros [0]
    arrayNumeros.forEach((num,i) => {
if (i !== 0){
    total -= num
}

})
return total
}
console.log(calculadora(arrayNumeros,resta))

/*C) Pasarle por argumento una función arrow que realice la multiplicación de los
elementos.*/
const multiplicacion=(arrayNumeros) =>{
    let total = 1
    arrayNumeros.forEach(num=>
    {
total *= num
    })
    return total
}
console.log(calculadora(arrayNumeros,multiplicacion))
/*2) Definir una función llamada agregarSiEstaEntreCeroYDiez, que reciba un número,
y un array, la función debe validar si el número es mayor o igual a cero y menor o
igual a 10, en caso favorable, debe agregarlo en la primera posición del array, caso
contrario debe arrojar un error informando que el número es mayor o menor a lo
establecido. Debe retornar el array con el resultado.*/
const arrayMasNumeros = new Array (5,6,7,8,9)
function agregarSiEstaEntreCeroYDiez(numero,arrayMasNumeros){
if(numero >= 0 && numero <= 10){
arrayMasNumeros.unshift(numero)
return arrayMasNumeros
}
else {
    return "Error, el numero es mayor o menor a lo establecido"
}
}
console.log(agregarSiEstaEntreCeroYDiez(3,arrayMasNumeros))
/*3) Definir una función similar a la del punto 2, pero que en vez de un número reciba
un array con números y valide si cada uno de los elementos cumple con la
condición de estar entre cero y diez, debe retornar un array con los números que
cumplan la función.*/
const arrayConNumeros = new Array (1,2,3,4,5,20)
console.log(arrayConNumeros)
function validar  (arrayConNumeros){
return   arrayConNumeros.filter(num => num >= 0 && num <= 10)
}
console.log(validar(arrayConNumeros))
/*4) Momento de creatividad! – Definir una función que reciba tres parámetros, algo, y
dos callbacks, que internamente las ejecute y realice algún procedimiento.*/
function miau (nombre,callback1,callback2){
    const c1= callback1(nombre)
    const c2 =callback2(nombre)

return c1 + c2
}
const crearGatito = nombre => nombre
const crearDescripcion =() => " es muy mimosa"
console.log(miau("Dulce", crearGatito,crearDescripcion))
/*5) Realizar una función que se llame validarIngreso, que reciba una edad, y una
callback. Esta función debe validar por medio de un operador ternario si puede
intregar o no (la condición es que sea mayor a 18 años). El resultado del operador
ternario de debe pasar como argumento a la ejecución de la callback. (Podes
elegir que hacer con la función callback que le vas a pasar por agumento a la
función validarIngreso)*/
function validarIngreso (edad,callback){
    let resultado = edad >18 ? "puede integrar" : "no puede integrar"
return callback (edad, resultado)
}
const validacion =(edad, mensaje ) => "Con su edad de : "+ edad + " el resultado es: " + mensaje  
console.log(validarIngreso(15,validacion))