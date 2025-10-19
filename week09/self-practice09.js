const form = document.querySelector('form');
const message = document.querySelector('p');

function showError(mes) {
    message.textContent = mes;
    message.style.color = "red";
}
 
const createAccountb = document.querySelector('button')
createAccountb.addEventListener('click', (e) => {
    e.preventDefault()
    const username = form.elements["username"].value.trim();
    const email = form.elements["email"].value.trim();
    const password = form.elements["password"].value.trim();
    const confirmPassword = form.elements["confirm-password"].value.trim();
    if(password !== confirmPassword) {
        showError("password and confirm do not match check again");
        return;
    }
    if(!username || !email || !password || !confirmPassword) {
        showError("missing some values, please try again!");
        return;
    }
    else {
    message.textContent = "your data complete";
    message.style.color = "green";
    }
});

