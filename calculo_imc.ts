import readline = require('readline-sync')

console.clear()

let loop:boolean = true
while(loop)

const nome:string  = readline.question('digite seu nome: ')

const peso:number = Number (readline.question('informe seu peso: '))
const altura:number = Number(readline.question('iforme sua altura: '))

let cc:string = ''

const imc = peso / (altura ** 2 )

if (imc < 18.5 ){
	cc = 'baixo peso'
}
else if(imc >= 18.5 && imc <= 24.9 ){
       cc = 'peso normal'
}
else if (imc >= 25.0 && imc <= 29.9 ){
       cc = 'excesso de peso'    
}
else if (imc >= 30.0 && imc <= 34.9){
        cc = 'obesidade de classe 1 '
}
else if (imc >=35.0 && imc <= 39.9){
        cc = 'obesidade de classe 2'
}
else{
	cc = 'obesidade de classe 3 '
}

console.log(`ola ${nome} seu imc é de ${ imc.toFixed(2) } e voçê esta ${cc }!`)

const continuar = readline.question('deseja continuar ?')
