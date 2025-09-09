document.getElementById("incrementBtn").addEventListener("click", incrementCounter)
document.getElementById("decrementBtn").addEventListener("click", decrementCounter)
document.getElementById("plus2").addEventListener("click", plus2Counter)
document.getElementById("plus10").addEventListener("click", plus10Counter)
document.getElementById("minus2").addEventListener("click", minus2Counter)
document.getElementById("resetBtn").addEventListener("click", resetCounter)

const counterDisplay = document.getElementById("counterDisplay")
let counterCount = 0

function updateDisplayCounter(){
    counterDisplay.textContent = counterCount
}

function incrementCounter(){

    counterCount++
    updateDisplayCounter()
}

function decrementCounter(){
    counterCount--
    updateDisplayCounter()
}

function plus2Counter(){
    counterCount+=2
    updateDisplayCounter()
}

function plus10Counter(){
    counterCount+=10
    updateDisplayCounter()
}

function minus2Counter(){
    counterCount-=2
    updateDisplayCounter()
}

function resetCounter(){
    counterCount = 0
    counterDisplay.textContent = 0
}