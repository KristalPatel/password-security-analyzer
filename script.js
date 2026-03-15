let passwordInput = document.getElementById("password");
let strengthText = document.getElementById("strength");
let suggestion = document.getElementById("suggestion");

passwordInput.addEventListener("input", checkStrength);

function checkStrength(){

let password = passwordInput.value;
let score = 0;

if(password.length >= 8) score++;
if(/[A-Z]/.test(password)) score++;
if(/[0-9]/.test(password)) score++;
if(/[!@#$%^&*]/.test(password)) score++;

if(score <=1){
strengthText.textContent="Weak";
strengthText.style.color="red";
suggestion.textContent="Use 8+ characters, numbers, uppercase and symbols";
}

else if(score==2 || score==3){
strengthText.textContent="Medium";
strengthText.style.color="orange";
suggestion.textContent="Add symbols or uppercase letters";
}

else{
strengthText.textContent="Strong";
strengthText.style.color="green";
suggestion.textContent="Great password!";
}

}
function generatePassword(){

let chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

let password="";

for(let i=0;i<12;i++){
password+=chars[Math.floor(Math.random()*chars.length)];
}

passwordInput.value=password;
checkStrength();

}
function toggleVisibility(){

let input = document.getElementById("password");

if(input.type === "password"){
input.type = "text";
}
else{
input.type = "password";
}

}