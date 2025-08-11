const phoneInput = document.getElementById('Phone').value;
const errorElement = document.getElementById('error');
const phonePattern = /^\+255\d{9}$/;
if (!phonePattern.test(phoneInput)){
    errorElement.textContent = "Phone number must stsrt with +255 and have 9 digits.";
}
 