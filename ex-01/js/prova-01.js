let numero1 = Math.ceil(Math.random()*100);
let numero2 = Math.ceil(Math.random()*100);
let numero3 = Math.ceil(Math.random()*100);

console.log(numero1, numero2, numero3);

if ((numero1 > numero2) && (numero2 > numero3)) {
console.log( numero3, numero2, numero1) 
}
else if( (numero1 > numero3 ) && (numero3> numero2)){
    console.log( numero2, numero3, numero1) 
}
else if ((numero2 > numero3) && (numero3 > numero1)){
    console.log( numero1, numero3, numero2) 
}
else if ((numero2 > numero1) && (numero1 > numero3)){
    console.log( numero3, numero1, numero2) 
}
else if ((numero3 > numero2) && (numero2 > numero1)){
    console.log( numero1, numero2, numero3) 
}
else if (numero3 > numero1 > numero2){
    console.log( numero2, numero1, numero3) 
}

else{
    console.log(numero1, numero2, numero3)
    
}


