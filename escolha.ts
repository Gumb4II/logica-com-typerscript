import {argv0} from 'node:process'
import readline = require('readline-sync')

console.clear()

let loop:boolean = true
let preco:number = 0
let comboslc:string[] = ['pet coca + bomba' , 'pet guarana + bomba','sorvete ', 'cafe com bolo']
let valores:number [] = []

while(loop){

console.log('COMBO PARA LANCHES ')



const opcoes = readline.question('\n1 - coca pet com bomba \n2 - guarana pet com bomba\n3 - bolo com cafe \n4 - sorvete') 






switch(opcoes) {
case '1':
	console.log ('o combo 1 custa R$ 10,00 ')
        preco = 10.50
	valores.push(preco)
break
case '2' :
	console.log('o combo 2 custa R$ 10,00')
        preco = 10.00
	valores.push(preco)
break
case '3' :
	 console.log('o combo 3  custa R$ 7,00')
         preco = 7.00
	 valores.push(preco)
break
case '4' : 
	 console.log('o combo 4  custa R$ 6,00')
         preco = 6.00
	 valores.push(preco)
break
  default : 
	 console.log('nao escolheu nem uma das opção')
break
}
const parar = readline.questionInt('deseja parar ? 1 -  sim:   2 - nao:   ') 
loop =  parar !== 2 ? true : false

let total = 0 
for (let i = 0 ; i < valores.length; i++)
           total += valores[i]


console.log(`voce selecionou ${valores.length} item(ns) seu total é de R$ ${total.toFixed(2)}` )
}
