console.log("Lets write javascript")

function loginmsg(){

    let email = document.querySelector('input[type="text"]').value;
    let password = document.querySelector('input[type="password"]').value;

    if(email === "codewithjashan01@gmail.com" && password === "1234"){
        alert("Login successfull")
    }
    else{
        alert("Invalid Email or password")
    }
}