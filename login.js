function checkLogin() {
    let user=document.getElementById("username").value;
    let pass=document.getElementById("password").value; 

    if(user === "hackathon2025" && pass === "bupcse4") {
        alert("Login Successful!!!");
        window.location.href="dashboard.html"; ///after login
    }
    else {
        alert("Invalid Password or Username")
    }
    return false;
}

///showPass

document.getElementById(showPass).addEventListener("change",function() {
    let passField = document.getElementById("password");
    if(this.checked) {
        passField.type="text";
    }
    else {
        passField.type="password"
    }
});