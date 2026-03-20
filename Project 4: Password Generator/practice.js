document.querySelector(".check1").checked = false
document.querySelector(".check2").checked = false
document.querySelector(".check3").checked = false
document.getElementById("length").value = ""
document.getElementById("ans").textContent = "The Password will appear here"

function pass(len, number, upper, special) {
  let UpperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  let LowerCase = "abcdefghijklmnopqrstuvwxyz"
  let numbers = "123456789012345689012345"
  let special_charachter = "!@#$%^&*():{}<>|\/;[]-_=+"
   
  let chara = LowerCase

  if(upper){
    chara += UpperCase
  }
  if(special){
    chara += special_charachter
  }
  if(number){
    chara += numbers
  }

  let password = ""
  for (let i = 0; i < len; i++) {
    let rand = Math.floor(Math.random()*chara.length)
    password += chara[rand]
  }
  return password
}

function generate() {
  let len = document.getElementById("length").value
  let number = document.querySelector(".check1").checked
  let upper = document.querySelector(".check2").checked
  let special = document.querySelector(".check3").checked

  let pas = pass(len, number, upper, special)
  document.getElementById("ans").textContent = pas
}

function reset() {
  document.querySelector(".check1").checked = false
  document.querySelector(".check2").checked = false
  document.querySelector(".check3").checked = false
  document.getElementById("length").value = ""
  document.getElementById("ans").textContent = "The Password will appear here" 
}
