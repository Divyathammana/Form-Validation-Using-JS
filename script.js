import { users } from './data.js'

const checkFormData = (username, password) => 
    users.find(
        (user) => user.email === username && user.passkey === password
    );

const showPassword = (event) => {
    let isChecked = event.target.checked
    let password = document.getElementById("password")
    password.type = isChecked ? "text" : "password"
}
document.getElementById("showpass").addEventListener("change", showPassword)

const validateForm  = (event) => {
    event.preventDefault()

    let uname = event.target.uname.value
    let pass = event.target.password.value

    let username = document.getElementById("uname")
    let password = document.getElementById("password")

    let msg = document.getElementById("message")
    let isSuccess = true

    if(uname === "" && pass === "") {
        msg.innerText = "Please Enter username and password"
        username.style.borderColor = "red"
        password.style.borderColor = "red"
        isSuccess = false
    }
    else if(uname === "") {
        msg.innerText = "Please enter username"
        username.style.borderColor = "red"
        password.style.borderColor = "lightgray"
        isSuccess = false
    }
    else if(pass === "") {
        msg.innerText = "Please enter password"
        username.style.borderColor = "lightgray"
        password.style.borderColor = "red"
        isSuccess = false
    }
    else {
        if (checkFormData(uname, pass)) {
            msg.innerHTML = "Login successful"
            window.location.href = "dashboard.html"
            isSuccess = true
        } else {
            msg.innerHTML = "Invalid username or password"
            isSuccess = false
        }
    }

    msg.classList.remove("success", "error")
    msg.classList.add(isSuccess ? "success" : "error")
}

document.getElementById("form").addEventListener("submit", validateForm)