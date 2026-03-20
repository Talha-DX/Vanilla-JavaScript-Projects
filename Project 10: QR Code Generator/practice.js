const QR = new QRCode(document.querySelector(".QR_code"))

QR.makeCode("What  is in your Mind?")


function Change() {
    
const inputText = document.getElementById("input")

if((inputText.value === "") || (inputText.value === " ")){
    alert("Input Field is Empty. Can't Generate Code.")
}
else{
    QR.makeCode(inputText.value)
}
}