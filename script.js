const passwordInput = document.getElementById("password")

passwordInput.addEventListener("input", analyzePassword)

function analyzePassword(){

let password = passwordInput.value
let length = password.length

let hasLower = /[a-z]/.test(password)
let hasUpper = /[A-Z]/.test(password)
let hasDigit = /[0-9]/.test(password)
let hasSymbol = /[^A-Za-z0-9]/.test(password)

let charset = 0

if(hasLower) charset += 26
if(hasUpper) charset += 26
if(hasDigit) charset += 10
if(hasSymbol) charset += 32

let entropy = 0

if(charset > 0){
entropy = length * Math.log2(charset)
}

document.getElementById("entropy").innerText =
"Entropy: " + entropy.toFixed(2) + " bits"

estimateCrackTime(entropy)
showStrength(entropy)
suggestImprovements(password, hasLower, hasUpper, hasDigit, hasSymbol)
}

function estimateCrackTime(entropy){

let guessesPerSecond = 1e10
let guesses = Math.pow(2, entropy)

let seconds = guesses / guessesPerSecond

let years = seconds / (60*60*24*365)

document.getElementById("crack-time").innerText =
"Estimated crack time: " + years.toFixed(2) + " years"
}

function showStrength(entropy){

let bar = document.getElementById("strength-bar")
let text = document.getElementById("strength-text")

if(entropy < 40){
bar.style.width="33%"
bar.style.background="red"
text.innerText="Strength: Weak"
}

else if(entropy < 60){
bar.style.width="66%"
bar.style.background="orange"
text.innerText="Strength: Medium"
}

else{
bar.style.width="100%"
bar.style.background="lime"
text.innerText="Strength: Strong"
}

}

function suggestImprovements(password, lower, upper, digit, symbol){

let list = document.getElementById("suggestions")
list.innerHTML = ""

if(password.length < 12)
list.innerHTML += "<li>Use at least 12 characters</li>"

if(!lower)
list.innerHTML += "<li>Add lowercase letters</li>"

if(!upper)
list.innerHTML += "<li>Add uppercase letters</li>"

if(!digit)
list.innerHTML += "<li>Add numbers</li>"

if(!symbol)
list.innerHTML += "<li>Add special characters</li>"
}

function generatePassword(){

let chars =
"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*"

let password = ""

for(let i=0;i<16;i++){
password += chars[Math.floor(Math.random()*chars.length)]
}

document.getElementById("generated").innerText =
"Generated password: " + password

}

