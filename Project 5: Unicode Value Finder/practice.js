    let input = document.getElementById("inp");
    let btn = document.getElementById("btn");
    let value = document.getElementById("value");


    btn.addEventListener("click",()=>{
        const code = parseInt(input.value, 10);
        
        if(Number.isNaN(code)){
            value.textContent = "Enter valid Number";
            return;
        }
        const che = String.fromCodePoint(code)
        value.textContent = "The UniCode of "+ code +" is "+ che;       
        
        input.value = ""
    });
