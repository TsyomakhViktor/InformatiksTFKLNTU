function run() {
    var out = document.getElementById('out');
    var a = readNumber('a');
    var b = readNumber('b');
    var c = readNumber('c');

    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c)) {
        showResult(out, 'Введіть усі три числа.', 'error');
        return;
    }

    var min = a;
    if (b < min) min = b;
    if (c < min) min = c;

    var max = a;
    if (b > max) max = b;
    if (c > max) max = c;

    showResult(out, 'Найменше число: ' + fmt(min) + '\nНайбільше число: ' + fmt(max), 'ok');
}

document.getElementById('run').onclick = run;
submitOnEnter(document.getElementById('form'), run);
