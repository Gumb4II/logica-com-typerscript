// login 
import readline = require('readline-sync')

console.clear()

const senha:number = Number(readline.question('digite a senha: ' ))
			    
if (senha ===  123456)
	console.log(' senha correta !')
else 
	console.log('senha incorreta!' )
					      
