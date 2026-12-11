function run() {
    var out = document.getElementById('out');
    var a = readNumber('a');
    var b = readNumber('b');
    var c = readNumber('c');

    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c)) {
        showResult(out, 'Введіть усі три числа.', 'error');
        return;
    }

    if (a >= 0) a = a * a;
    if (b >= 0) b = b * b;
    if (c >= 0) c = c * c;

    showResult(out, 'Результат: ' + fmt(a) + ', ' + fmt(b) + ', ' + fmt(c), 'ok');
}

document.getElementById('run').onclick = run;
submitOnEnter(document.getElementById('form'), run);
