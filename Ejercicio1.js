/*1)Crear una función que reciba dos parámetros y retorne un valor.*/
function hablar (nombre,edad){
return "Hola soy " + nombre + " y tengo " + edad
}
console.log(hablar("Estefanía",25))
/*2) Crear una función que se llame calcularAreaCuadrado que reciba un parámetro que sea el
lado del cuadrado, calcule el área y la retorne.*/
function calcularAreaCuadrado (ladoCuadrado){
    return ladoCuadrado * ladoCuadrado
}
console.log(calcularAreaCuadrado(4))
/*3) Crear una función por declaración, puede hacer lo que quieras.*/
function saludar(){
    return "buenas noches!"
}
console.log(saludar())
/*4) Crear una función lambda por expresión que se llame autosuma, recibe un parámetro que
es un array de números y retorna la suma del total de los números (utilizar foreach para
recorrer el array)*/
const arrayconvalores=[21,32,65,8]
const autosuma =function (arrayconvalores){
let suma = 0
arrayconvalores.forEach(element => {
    suma += element
});
return suma
}
console.log(autosuma(arrayconvalores))

/*5) Crear una función flecha (arrow function) que reciba un nombre, el año de nacimiento, y
retorne un string que diga: “Hola -nombre- este año tenes o cumplis -numero- años”*/
const flecha = (nombre,añoNacimiento) =>{
    const añoActual=2026
    const edad =añoActual - añoNacimiento
    return "Hola " + nombre + " este año tenes o cumplís "+ edad +" años";
}
console.log(flecha("Estefania",2001))
/*6) crear una función lambda que se llame inscribirAlumno, que reciba un array de alumnos y
un nombre, que agregue al alumno en la ultima posición del array.*/
const arrayAlumnos= new Array(1,2,3,4,5,6,7,8,9)

const inscribirAlumno = function (arrayAlumnos,nombre){
arrayAlumnos.push(nombre);
return arrayAlumnos
}
console.log(inscribirAlumno(arrayAlumnos,"Estefanía"))
/*7) Crear una función que se llame buscador, que reciba un array con nombres de alumnos y un
nobre a buscar, y diga si encuentra el nombre en la lista.*/
const arrayNombres = new Array("Gimena","Pablo","Marco")
const buscador= function(arrayNombres,nombreABuscar){
let encontrado = false
arrayNombres.forEach(nombre => {
    if(nombre === nombreABuscar){
        encontrado =true
    }

})
    if (encontrado){
        return "El alumno está en la lista"
    }
    else{
        return "El alumno no está en la lista"
    }
    }
console.log(buscador(arrayNombres,"Pablo"))