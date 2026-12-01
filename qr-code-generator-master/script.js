const input = document.getElementById("input");
const generateBtn = document.getElementById("generate-btn");
const qrResult = document.getElementById("qr-result");
const qrCodeImage = document.getElementById("qr-code");
const controls = document.querySelector(".controls");
const downloadBtn = document.getElementById("download-btn");
const shareBtn = document.getElementById("share-btn");

generateBtn.addEventListener("click", generateQRCode);

downloadBtn.addEventListener("click", async () => {
    try {
        const response = await fetch(qrCodeImage.src);
        if (!response.ok) {
            throw new Error(`QR image request failed with status ${response.status}`);
        }

        const imageBlob = await response.blob();
        const downloadUrl = URL.createObjectURL(imageBlob);
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = "qr-code.png";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch (error) {
        console.error("Failed to download QR code:", error);
        alert("Unable to download the QR code. Please try again.");
    }
});

shareBtn.addEventListener("click", ()=>{
    const qrCodeUrl = qrCodeImage.src;
    if(navigator.share){
        navigator.share({
            title: "QR Code",
            text: "Check out this QR code!",
            url: qrCodeUrl
        });
    }
});

input.addEventListener("keydown", (event)=>{
    if(event.key === "Enter"){
        generateQRCode();
    }
});

function generateQRCode(){
    const url = input.value.trim();
    if(url === ""){
        alert("Please enter a valid URL");
        return;
    }
    else{
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(url)}&size=150x150`;
        qrCodeImage.src = qrCodeUrl;
        qrResult.hidden = false;
        controls.hidden = true;
    }
}
