
function meth(){
let a = document.getElementById("inp");
let btn = document.getElementById("btn");
let dis = document.getElementById("num");
a.value = ""

btn.addEventListener("click",()=>{
   if(parseInt(a.value) % 2 === 0){
    dis.innerHTML = a.value + " is Even Number."
   }
   else if(parseInt(a.value) % 2 === 0) {
    dis.innerHTML = a.value + " is Odd Number."
   }
})
}

meth()