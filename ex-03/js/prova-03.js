


const numerosSorteados = [];
const numerosPares = [];
const numerosImpares = [];
for(let i = 0; i <= 1000; i++){
   let  numerosSorteados = (Math.ceil(Math.random()*200));
   if (numerosSorteados % 2 === 0){
   
   console.log(` ${numerosSorteados} = numerosPares`);
   
   }else{
    console.log(` ${numerosSorteados} = numerosImpares`);
   }
}

