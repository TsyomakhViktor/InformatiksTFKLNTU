function run() {
    var out = document.getElementById('out');
    var a = readNumber('a');
    var b = readNumber('b');

    if (Number.isNaN(a) || Number.isNaN(b)) {
        showResult(out, 'Введіть обидва числа.', 'error');
        return;
    }

    if (b > a) {
        b = 0;
    }

    showResult(out, 'Перше число: ' + fmt(a) + ', друге число: ' + fmt(b), 'ok');
}

document.getElementById('run').onclick = run;
submitOnEnter(document.getElementById('form'), run);
