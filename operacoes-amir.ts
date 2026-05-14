const a:number = 10
const b:number = 5
const c:number = 6

console.log("a > b ", a > b)
console.log("c < a ",c < a)
console.log("b = c",b === c)

console.log("a > b and c < a:", a > b && c < a)
console.log("b = c and c < a:", b === c && c < a)
console.log("c > a and c < a:", c !== a &&  c < a)

console.log("a > b and c < a: ", a !== b && c < a)
console.log("a > b or c < a: ", a > b || c < a)
console.log("b = c or c < a:", b ===c || c < a)
