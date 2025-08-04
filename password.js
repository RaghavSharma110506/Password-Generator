const characters = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
  "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n",
  "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7",
  "8", "9", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[",
  "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"
];

let passgen1 = document.getElementById("pass1");
let passgen2 = document.getElementById("pass2");

function passwordgen() {
  let password1 = "";
  let password2 = "";
  const passwordlen = 15;

  for (let i = 0; i < passwordlen; i++) {
    let randomchar1 = Math.floor(Math.random() * characters.length);
    let randomchar2 = Math.floor(Math.random() * characters.length);
    password1 += characters[randomchar1];
    password2 += characters[randomchar2];
  }

  passgen1.textContent = password1;
  passgen2.textContent = password2;
}

// Function to copy password to clipboard
function copyToClipboard(passwordElement) {
  const password = passwordElement.textContent; // Get the password text
  navigator.clipboard.writeText(password).then(() => {
    alert(`Copied: ${password}`); 
  }).catch(err => {
    alert("Failed to copy text!"); 
    console.error(err);
  });
}

passgen1.addEventListener("click", () => copyToClipboard(passgen1));
passgen2.addEventListener("click", () => copyToClipboard(passgen2));
