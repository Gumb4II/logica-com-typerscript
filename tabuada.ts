//tabuada
 
import readline = require('readline-sync')

console.log()

const numero:number = Number(readline.question('digite um numero: '))

console.log(`tabuada do ${numero}: `)



for ( let i = 1 ; i <= 10 ;  i++) {
	console.log(`${numero} x ${i} = ${numero * i }`)

}
