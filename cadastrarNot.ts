import readline = require("readline-sync")

console.clear()

const nome:string = readline.question("digite seu nome : ")

const n1:number = Number (readline.question ( "informe sua primeira nota: "))
const n2:number = Number (readline.question ("informe sua segunda nota: "))
const n3:number = Number (readline.question ("informe sua terceira nota: "))
const n4:number = Number (readline.question ("informe sua quarta nota: "))
const nR:number = Number (readline.question ("informe a quantidade de faltas :"))

let situacao:string = ''

const media = ((n1 + n2 + n3 + n4)/4)  

if(media < 5 && nR <= 3 ){
	situacao = 'recuperação'
}
else if (media >=5 && nR <= 3 ){
        situacao =' reprovado'
}else{
	situacao = 'aprovado'
}

console.log(`Aló, ${nome}! Sua media e de ${media} e sua situação e de ${situacao} e suas faltas sao ${nR} `)
