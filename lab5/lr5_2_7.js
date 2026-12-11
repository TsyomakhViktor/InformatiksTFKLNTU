function run() {
    var out = document.getElementById('out');
    var a = readNumber('a');
    var b = readNumber('b');
    var c = readNumber('c');

    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c)) {
        showResult(out, 'Введіть усі три коефіцієнти.', 'error');
        return;
    }

    if (a === 0) {
        showResult(out, 'Це не квадратне рівняння (a не може дорівнювати 0).', 'error');
        return;
    }

    var d = b * b - 4 * a * c;

    if (d > 0) {
        var x1 = (-b - Math.sqrt(d)) / (2 * a);
        var x2 = (-b + Math.sqrt(d)) / (2 * a);
        showResult(out, 'Дискримінант D = ' + fmt(d) + '\nДва корені:\nx1 = ' + fmt(x1) + '\nx2 = ' + fmt(x2), 'ok');
    } else if (d === 0) {
        var x = -b / (2 * a);
        showResult(out, 'Дискримінант D = 0\nОдин корінь:\nx = ' + fmt(x), 'ok');
    } else {
        showResult(out, 'Дискримінант D = ' + fmt(d) + '\nДійсних коренів немає.', 'warn');
    }
}

document.getElementById('run').onclick = run;
submitOnEnter(document.getElementById('form'), run);
