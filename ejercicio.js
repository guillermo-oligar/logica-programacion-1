let a = parseInt(prompt("Ingrese el primer numero"));
let b = parseInt(prompt("Ingrese el segundo numero"));
let c = parseInt(prompt("Ingrese el tercer numero"));
const numeros = [a, b, c];
console.log(numeros); /* para verificar que si estan siendo almacenados los numeros */
const asc = [...numeros].sort((a,b) => a - b)
console.log(asc); /* verificar numeros ascendentes */
const dsc = [...numeros].sort((a,b) => b - a)
console.log(dsc); /* verificar numeros descendentes */

if(a == b && b == c){
    console.log("Los 3 numeros son iguales");
}else if(a == b || a == c || b == c){
    console.log("Dos de tus numeros son iguales");
    
}else{
    console.log("Todos son diferentes");
    
}

