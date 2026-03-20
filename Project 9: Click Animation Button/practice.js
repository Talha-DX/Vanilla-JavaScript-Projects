function perform() {
    const btx = document.querySelector(".btx")
    btx.classList.add("byt")

    setTimeout(() => {
        btx.classList.remove("byt")
        btx.style.backgroundColor = "#A155B9"
    }, 3000);
}