import readline = require('readline-sync')
const {somar, sub, mult, dividir} = require ('./calculadora.ts')
const a = 5
const b = 5

console.log('somar:', somar (a, b))
console.log('subtrair:' ,sub (a, b))
console.log('mutiplicar:', mult (a, b))
console.log('dividir:', dividir (a, b))


