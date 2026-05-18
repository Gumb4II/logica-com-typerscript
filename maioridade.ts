// maior idade
 
 import readline = require('readline-sync')

 console.clear()

 const nome:string = (readline.question('digite seu nome: '))

 const idade:number = Number(readline.question('digite sua idade: ' ))

 if (idade >= 18 )
	 console.log('voçê é maior de idade ')
 else 
	 console.log('voçê é menor de idade ')
