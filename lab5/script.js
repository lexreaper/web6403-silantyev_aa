class User {
    constructor(login, password, agree) {
        this.login = login;
        this.password = password;
        this.agree = agree;
    }

    printInfo() {
        console.log("Данные пользователя:");
        console.log(`Логин: ${this.login}`);
        console.log(`Согласие: ${this.agree}`);
        console.log("Пароль: [скрыт]");
    }
}


const form = document.getElementById("register-form");

const login = document.getElementById("login");
const password = document.getElementById("password");
const agree = document.getElementById("agree");

const loginHint = document.getElementById("login-hint");
const passwordHint = document.getElementById("password-hint");
const agreeHint = document.getElementById("agree-hint");

function showHint(element, valid, message) {
    element.textContent = message;

    element.classList.toggle("registration__hint--success", valid);
    element.classList.toggle("registration__hint--error", !valid);
}

function validateLogin() {
    const valid = login.value.trim().length >= 3;

    showHint(loginHint, valid, valid
        ? "Логин корректен"
        : "Минимум 3 символа");

    return valid;
}

function validatePassword() {
    const valid = password.value.length >= 6;

    showHint(passwordHint, valid, valid
        ? "Пароль корректен"
        : "Минимум 6 символов");

    return valid;
}

function validateAgree() {
    const valid = agree.checked;

    showHint(agreeHint, valid, valid
        ? "Согласие получено"
        : "Необходимо дать согласие");

    return valid;
}

login.addEventListener("input", validateLogin);
password.addEventListener("input", validatePassword);
agree.addEventListener("change", validateAgree);

const formMessage = document.getElementById("form-message");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const loginValid = validateLogin();
    const passwordValid = validatePassword();
    const agreeValid = validateAgree();

    formMessage.textContent = "";

    if (!loginValid || !passwordValid || !agreeValid) {
        return;
    }

    const user = new User(
        login.value,
        password.value,
        agree.checked
    );

    user.printInfo();

    try {
        const response = await fetch("http://localhost:8000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        if (!response.ok) {
            throw new Error("Ошибка отправки");
        }

        showHint(formMessage, true, "Данные успешно отправлены");
        
        form.reset();

        loginHint.textContent = "";
        passwordHint.textContent = "";
        agreeHint.textContent = "";

    } catch (error) {
        showHint(formMessage, false, "Не удалось отправить данные");
        console.error(error);
    }
});