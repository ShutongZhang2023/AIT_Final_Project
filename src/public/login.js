document.addEventListener('DOMContentLoaded', main);

async function main() {
    document.querySelector("#loginBtn").addEventListener("click", loginHandler);
    document.querySelector("#registerBtn").addEventListener("click", registerHandler);
}

async function loginHandler(evt){
    evt.preventDefault();
    const userName = document.querySelector("#username").value;
    const passWord = document.querySelector("#password").value;
    if (userName.length < 1 || passWord.length < 1) {
        const warning = document.querySelector(".alert-warning");
        warning.style.display = "block";

        setTimeout(() => {
            warning.style.display = "none";
        }, 3000);
    } else {
        //判断登录
        const userData = {
            username: userName,
            password: passWord
        };

        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        };


        const res = await fetch('/api/login', options);
        const result = await res.json();
        if (result.message === "USER REGISTERED") {
            window.location.href = result.redirectUrl;
        } else {
            const danger = document.querySelector(".alert-danger");
            danger.style.display = "block";
            const content = document.createTextNode(result.message);
            danger.appendChild(content);
            setTimeout(() => {
                danger.style.display = "none";
            }, 3000);
        }
    }
}

async function registerHandler(evt) {
    evt.preventDefault();
    const userName = document.querySelector("#username").value;
    const passWord = document.querySelector("#password").value;
    //如果两个输入框任意一个没有内容
    if (userName.length < 1 || passWord.length < 1) {
        const warning = document.querySelector(".alert-warning");
        warning.style.display = "block";
        setTimeout(() => {
            warning.style.display = "none";
        }, 3000);
    } else {
        const userData = {
            username: userName,
            password: passWord
        };

        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        };


        const res = await fetch('/api/register', options);
        const result = await res.json();
        if (result.message === "USER REGISTERED") {
            window.location.href = result.redirectUrl;
        } else {
            const danger = document.querySelector(".alert-danger");
            danger.style.display = "block";
            const content = document.createTextNode(result.message);
            danger.appendChild(content);
            setTimeout(() => {
                danger.style.display = "none";
            }, 3000);
        }
    }
}

main();