//ar ou impa?

import readline = require('readline-sync')

console.clear()

const numero:number = Number(readline.question('digite seu numero: '))

if (numero % 2 === 0 )
	console.log('o numero '+ numero + ' é par ')
else 
	console.log('o numero '+ numero + ' é impar ' )
