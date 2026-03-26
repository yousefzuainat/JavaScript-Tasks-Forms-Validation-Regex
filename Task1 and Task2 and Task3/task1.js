let form = document.querySelector("form");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    let firstName = document.querySelector("#firstName").value.trim();
    let lastName = document.querySelector("#lastName").value.trim();
    let email = document.querySelector("#email").value.trim();

    let firstNameError = document.querySelector("#firstNameError");
    let lastNameError = document.querySelector("#lastNameError");
    let emailError = document.querySelector("#emailError");

    let message = document.querySelector("#message");

    let isValid = true;

    firstNameError.style.display = "none";
    lastNameError.style.display = "none";
    emailError.style.display = "none";
    message.style.display = "none";

    let nameRegex = /^[A-Za-z]+$/;
let emailRegex = /^[a-zA-Z0-9._-]+@gmail\.com$/;
            if(firstName === ""){
        firstNameError.innerHTML = "Please enter your first name";
        firstNameError.style.display = "block";
        isValid = false;
    }else if(!nameRegex.test(firstName)){
        firstNameError.innerHTML = "Please enter  name just letters" ;
        firstNameError.style.display = "block";
        isValid = false;
    }

    if(lastName === ""){
        lastNameError.innerHTML = "Please enter your last name";
        lastNameError.style.display = "block";
        isValid = false;
    }else if(!nameRegex.test(lastName)){
        lastNameError.innerHTML = "Please enter  name just letters" ;
        lastNameError.style.display = "block";
        isValid = false;
    }

    if(email === ""){
        emailError.innerHTML = "Please enter your email";
        emailError.style.display = "block";
        isValid = false;
    }else if(!emailRegex.test(email)){
        emailError.innerHTML = "Please enter a email end with @gmail.com";
        emailError.style.display = "block";
        isValid = false;
    }

    if(!isValid){

        message.style.display = "block";
        message.innerHTML = "Please fix the errors above";
        message.style.backgroundColor = "red";

    } else {

        message.style.display = "block";
        message.innerHTML = `First Name: ${firstName}<br>Last Name: ${lastName}<br>Email: ${email}`;
        message.style.backgroundColor = "green";

    }

});