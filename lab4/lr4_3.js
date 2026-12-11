// ---------- Блок 1. Годинник ----------
function checkTime(i) {
    return i < 10 ? '0' + i : String(i);
}

function updateClock() {
    var t = new Date();
    document.getElementById('clock').textContent =
        checkTime(t.getHours()) + '.' + checkTime(t.getMinutes()) + '.' + checkTime(t.getSeconds());
}
updateClock();
setInterval(updateClock, 1000);

// ---------- Блок 2. Посилання ----------
document.getElementById('warnLink').onclick = function (e) {
    e.preventDefault();
    showResult(document.getElementById('out2'), 'Увага!!!', 'warn');
};

// ---------- Блок 3. Форма ----------
document.getElementById('fillForm').onsubmit = function (e) {
    e.preventDefault();
    document.getElementById('fillField').value = 'Нажали кнопку: Заповнити';
};

// ---------- Блок 4. Кнопка ----------
document.getElementById('plainBtn').onclick = function () {
    showResult(document.getElementById('out4'), 'Ви нажали кнопку', 'ok');
};

// ---------- Блок 5. «Ні» тікає від курсора ----------
var flag = 1;
var noLink = document.getElementById('noLink');
var positions = { 1: '70%', 2: '40%', 3: '55%' }; // відсотки ширини поля

function runAway() {
    noLink.style.left = positions[flag];
    flag = flag + 1;
    if (flag === 4) flag = 1;
}

noLink.onmouseover = runAway;
noLink.onfocus = runAway;               // для керування з клавіатури
noLink.onclick = function (e) {         // для сенсорних екранів
    e.preventDefault();
    runAway();
};

document.getElementById('yesLink').onclick = function (e) {
    e.preventDefault();
    showResult(document.getElementById('out5'), 'Інакше ніяк не було б!', 'ok');
};

// ---------- Блок 6. Вік ----------
function checkAge() {
    var out = document.getElementById('out6');
    var age = readNumber('age');

    if (Number.isNaN(age) || age < 0) {
        showResult(out, 'Введіть вік — невід’ємне число.', 'error');
    } else if (age > 14) {
        showResult(out, 'Вам більше 14', 'ok');
    } else if (age === 14) {
        showResult(out, 'Вам рівно 14', 'ok');
    } else {
        showResult(out, 'Вам менше 14', 'ok');
    }
}
document.getElementById('ageBtn').onclick = checkAge;
submitOnEnter(document.getElementById('age').parentNode, checkAge);
