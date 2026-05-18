//fatorial
 
import readline = require('readline-sync')

console.log()
const numero: number= Number(readline.question('digite um numero para callcular fatorial: '))

let resultado = 1 

for (let i = numero; i > 1; i--){
       resultado *= i

console.log(`o fatorial de ${numero} (${numero}!) e: ${resultado}`)

}

