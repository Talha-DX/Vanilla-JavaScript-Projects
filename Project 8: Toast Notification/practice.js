function show(message) {
    // if(show){
    //     show(message)
    // }
    const sign = document.querySelector(".sign")
    sign.style.display = "flex" 
    
    if (message.includes("Failed")){
        sign.classList.add("red")
    }

    sign.innerHTML = `<p class="text">${message}</p>`

    setTimeout(() => {
        sign.style.display = "none"
    }, 4000);
}