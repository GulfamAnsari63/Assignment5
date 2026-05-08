function validateForm() {

    // Input Values
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let age = document.getElementById("age").value.trim();
    let username = document.getElementById("username").value.trim();

    // Error Elements
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let mobileError = document.getElementById("mobileError");
    let ageError = document.getElementById("ageError");
    let usernameError = document.getElementById("usernameError");

    let successMessage =
        document.getElementById("successMessage");

    // Clear Previous Errors
    emailError.innerHTML = "";
    passwordError.innerHTML = "";
    mobileError.innerHTML = "";
    ageError.innerHTML = "";
    usernameError.innerHTML = "";
    successMessage.innerHTML = "";

    let isValid = true;

    // Email Validation
    let emailPattern =
        /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

    if (email === "") {
        emailError.innerHTML = "Email is required";
        isValid = false;
    }
    else if (!emailPattern.test(email)) {
        emailError.innerHTML = "Invalid email address";
        isValid = false;
    }

    // Password Validation
    let passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (password === "") {
        passwordError.innerHTML = "Password is required";
        isValid = false;
    }
    else if (!passwordPattern.test(password)) {
        passwordError.innerHTML =
            "Password must contain uppercase, lowercase, number & special character";
        isValid = false;
    }

    // Mobile Validation
    let mobilePattern = /^[6-9]\d{9}$/;

    if (mobile === "") {
        mobileError.innerHTML = "Mobile number is required";
        isValid = false;
    }
    else if (!mobilePattern.test(mobile)) {
        mobileError.innerHTML =
            "Invalid mobile number";
        isValid = false;
    }

    // Age Validation
    if (age === "") {
        ageError.innerHTML = "Age is required";
        isValid = false;
    }
    else if (age < 18) {
        ageError.innerHTML =
            "You must be at least 18 years old";
        isValid = false;
    }

    // Username Validation
    if (username === "") {
        usernameError.innerHTML = "Username is required";
        isValid = false;
    }
    else if (username.length < 5) {
        usernameError.innerHTML =
            "Username must be at least 5 characters";
        isValid = false;
    }

    // Success
    if (isValid) {
        successMessage.innerHTML =
            "Form submitted successfully";
    }

}