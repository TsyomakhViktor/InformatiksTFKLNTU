function checkLogin() {
    var out = document.getElementById('out');
    var login = document.getElementById('login').value;
    var password = document.getElementById('password').value;

    var isValid =
        (login === 'ivan' && password === '334455') ||
        (login === 'alex' && password === '7777') ||
        (login === 'petro' && password === 'b5678');

    if (isValid) {
        showResult(out, 'Ласкаво просимо, ' + login + '!', 'ok');
    } else {
        showResult(out, 'Помилка введення: невірний логін або пароль.', 'error');
    }
}

document.getElementById('check').onclick = checkLogin;
submitOnEnter(document.getElementById('form'), checkLogin);
