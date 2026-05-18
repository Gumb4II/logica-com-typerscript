//soma dos intervalos entre dois numeros

import readline = require('readline-sync')

console.log()
const numero1:number = Number(readline.question('digite o primeiro numero: ') )

const numero2:number =Number(readline.question('digite o segundo numero: ' ))

let maior = 0 
let menor = 0

if (numero1 < numero2 ){
	menor = numero1
	maior = numero2 
}else {
       menor = numero2
       maior = numero1       
}

let soma: number = 0 
for (let i = menor; i  <= maior; i++){
               soma += i
}	
			
console.log(`${menor}  + ${maior} = ${soma} `)

