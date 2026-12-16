let score = "33asd"
console.log(typeof(score))

let valueInNumber = Number(score)
console.log(typeof(valueInNumber))
console.log(valueInNumber)

// "33" => 33
// "33abs" => NaN
// true => 1; false => 0

let isLoggedIn = "false"
let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(typeof(booleanIsLoggedIn))
console.log(booleanIsLoggedIn)

// 1 => true; 0 => false
// "" => false
// "Vikas" => true ; "false" => true