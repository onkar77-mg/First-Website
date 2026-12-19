document .getElementById("loginform") .addEventListener("submit"),
function(event) {
    event.preventDefault();

    const username = document.getElementById("username") .value.trrim() ;
    const password =document.getElementById("password") .value.trim();
 
    
    const usernameerror = document.getElementById("usernameerror");
    const passworderror = document.getElementById("passworderror");

    usernameerror.textContent ="";
    passworderror.textContent ="";
    let isvalid = true;

    if (username === "") {
        usernameerror.textcontent = "Username is required.";
        isvalid = false;

    }
    else if (username.length <3){
        usernameerror.textcontent = "Username must be at least 3 character long.";
        isvalid = false;
    }
    else if (username.length > 15){
        usernameerror.textcontent = "Username must not exceed 15 characters.";
        isvalid
    }
}