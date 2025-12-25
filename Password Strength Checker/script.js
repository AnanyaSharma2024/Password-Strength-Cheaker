// Get input field
var pass = document.getElementById("password");

// Get message paragraph
var msg = document.getElementById("message");

// Get strength span
var str = document.getElementById("strength");

// Get eye icon
var eye = document.getElementById("eyeIcon");

/* Toggle password visibility */
eye.onclick = function(){
    if(pass.type === "password"){
        pass.type = "text";              // show password
        eye.src = "eye-open.png";        // change icon
    } else {
        pass.type = "password";          // hide password
        eye.src = "eye-close.png";       // change icon
    }
};

/* Check password strength while typing */
pass.addEventListener("input", function(){

    // Show message if input is not empty
    if(pass.value.length > 0){
        msg.style.display = "block";
    } else {
        msg.style.display = "none";
        pass.style.borderColor = "#ccc"; // back to default
        msg.style.color = "#fff";
        str.innerHTML = "";
    return;
    }

    // Weak password
    if(pass.value.length < 4){
        str.innerHTML = "Weak";
        pass.style.borderColor = "red";
        msg.style.color = "red";
    }

    // Medium password
    else if(pass.value.length >= 4 && pass.value.length < 8){
        str.innerHTML = "Medium";
        pass.style.borderColor = "yellow";
        msg.style.color = "yellow";
    }

    // Strong password
    else{
        str.innerHTML = "Strong";
        pass.style.borderColor = "green";
        msg.style.color = "green";
    }
});
