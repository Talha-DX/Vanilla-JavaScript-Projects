var num = document.getElementById("num")
var num1 = document.getElementById("num1")
var num2 = document.getElementById("num2")


var increment = document.getElementById("increment")
var decrement = document.getElementById("decrement")

var val = num.innerHTML
var val1 = num1.innerHTML
var val2 = num2.innerHTML


increment.addEventListener("click",()=>{
    val++
    num.innerHTML = val
    val1++
    num1.innerHTML = val1      
})

decrement.addEventListener("click",()=>{
      val--
      num.innerHTML = val
      val2++
      num2.innerHTML = val2
})