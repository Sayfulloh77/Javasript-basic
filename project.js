//document.getElementById('count-el').innerText = 5

//let myAge = 18
//console.log(myAge)

//function countdown() {
//console.log(1)
//console.log(2)
//console.log(3)
// console.log(4)
//console.log(5)
//}
//countdown()
//countdown()
//function firstfunction() {
//console.log(42)
//}
//firstfunction()
//let lap1 = 35
//let lap2 = 40
//let lap3 = 45

//function firstfunction() {
// let totaltime = lap1 + lap2 + lap3
// console.log(totaltime)
//}
//firstfunction()
//firstfunction()

/*let lapsCompleted = 0
function incrementLaps() {
  lapsCompleted = lapsCompleted + 1
}
incrementLaps()
incrementLaps()
incrementLaps()

console.log(lapsCompleted)
*/
let countEL = document.getElementById('count-el')
let saveEl = document.getElementById('save-el')

let count = 0
function increment() {
  //count = count + 1
  count++
  countEL.innerText = count
}

function uncrement() {
  count = 0
  countEL.innerText = count
}

function save() {
  let Codark = count + '-'
  saveEl.innerText += Codark
}
