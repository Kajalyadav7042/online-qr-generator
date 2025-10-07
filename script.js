// let input = document.querySelector('input');
// let img = document.querySelector('.QRImg')
// let url = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=`;

// let button = document.querySelector('button')



// button.addEventListener("click",()=>{
//    img.src = url+input.value
//    img.className = 'qr-extra'
//    input.value = ''
// })
const input = document.querySelector('input');
const img = document.querySelector('.QRImg');
const generateBtn = document.querySelector('#generateBtn');
const downloadBtn = document.querySelector('#downloadBtn');
const errorMsg = document.querySelector('.error-msg');
const qrBox = document.querySelector('.qr');

const baseURL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=`;

generateBtn.addEventListener('click', () => {
  const text = input.value.trim();

  // Error Handling: Empty input
  if (text === "") {
    errorMsg.textContent = "⚠️ Please enter some text or URL!";
    qrBox.classList.add('hidden');
    return;
  }

  errorMsg.textContent = "";
  qrBox.classList.remove('hidden');
  img.src = ""; // reset image before loading
  img.alt = "Loading...";

  // Show loading state
  generateBtn.textContent = "Generating...";
  generateBtn.disabled = true;

  // Generate QR code
  setTimeout(() => {
    img.src = baseURL + encodeURIComponent(text);

    // ✅ Enable download button
    img.onload = () => {
      downloadBtn.classList.remove('hidden');
      downloadBtn.href = img.src;

      generateBtn.textContent = "Generate QR";
      generateBtn.disabled = false;
      input.value = "";
    };
  }, 500);
});

// 🎯 Optional: Press Enter to generate QR
input.addEventListener('keypress', (e) => {
  if (e.key === "Enter") {
    generateBtn.click();
  }
});
