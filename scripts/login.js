let token;

window.onload=function(){
document.querySelector("#loginBtn").addEventListener("click",function(){
    const username = document.querySelector("#username").value
    const password = document.querySelector("#password").value
    login(username,password)

})}
async function login(username, password) {
    const login_cred = {
        username,
        password
    }
    //send the login post request to the backend
    const response = await fetch("https://backend-module7.onrender.com/api/auth", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(login_cred)
    })
    if (response.ok) {
    //take the token and save it to storage
        const tokenValue = tokenResponse.token;
    const unameValue = tokenResponse.username2;
    const authValue = tokenResponse.auth;

    localStorage.setItem("token", tokenValue);
    localStorage.setItem("uname", unameValue);
    localStorage.setItem("auth", authValue);

        window.location.replace("index.html")
    }
    else{
        document.querySelector("#errorMsg").innerHTML="Bad username and password"
    }

}