function checPass() {
   let btn = document.getElementById("btn")
   let inp = document.getElementById("inp")

   btn.addEventListener("click", function (){
      if(inp.type === "text"){
        inp.textContent = "Hide"
        inp.type = "password"
      }
      else{
         inp.textContent = "Show"
         inp.type = "text"
      }
   })
}

checPass()
