//Wait till HTML is loaded so elements exist
document.addEventListener("DOMContentLoaded", function() {

    //select the form and feedback div from the page
    const form = document.getElementById("registration-form");
    const feedbackDiv = document.getElementById("form-feedback");

    // add a submit event listener to the form
    form.addEventListener("submit", function (event){
        //stop the browser from sending the form to a server
        event.preventDefault();

        //read the values the user typed and remove extra spaces
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // prepare validation state and error messages container
        let isValid = true;
        let messages = [];

        //username validation: must be at least 3 characters
        if (username.length < 3) {
            isValid = false;
            messages.push("Username must be at least 3 characters long.");
        }

        //email validation: check presence of '@' and '.'
        if (!email.includes("a") || !email.includes(".")) {
            isValid = false;
            messages.push("Please enter a valid email address");
        }
            
        //password validation: must be at least 8 characters
        if (password.length < 8) {
            isValid = false;
            messages.push("Password must be at 8 characters long.");
        }

        //make feedback visible on page
        feedbackDiv.style.display = "block";

        //if all checks passed, show success, otherwise show errors
        if (isValid) {
            feedbackDiv.textContent = "Registration successful";
            feedbackDiv.style.color = "#28a745"; // green text
            feedbackDiv.style.background = "#d4edda" // light green bg
        } else {
            feedbackDiv.innerHTML = messages.join("<br>");
            feedbackDiv.style.color = "#dc3545"
            feedbackDiv.style.backgroundColor = "#ffbaba"
        }
    })
})