const container = document.querySelector('.container');
const qrCodeBtn = document.querySelector("#qr-form button");
const qrCodeInput = document.querySelector("#qr-form input");
const qrCodeImage = document.querySelector("#qr-code img");


function generateQRCode() {
    const qrCodeValue = qrCodeInput.value;
    if(!qrCodeValue) {
        alert("Please enter a value to generate a QR code.");
        return;
    }
    qrCodeBtn.innerText = "Generating QR Code...";
   
    qrCodeImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeValue}`;
    qrCodeImage.addEventListener('load', () => {
        container.classList.add('active');
        qrCodeBtn.innerText = "Gerar QR Code";
 })}


qrCodeBtn.addEventListener('click', () => {
    generateQRCode();
})
qrCodeInput.addEventListener('keydown', () => {
    if(event.key === "Enter"){
        generateQRCode();
    }
    
})

qrCodeInput.addEventListener('keyup', () => {
    if(!qrCodeInput.value) {
        container.classList.remove('active');
        qrCodeBtn.innerText = "Gerar QR Code";
    }})