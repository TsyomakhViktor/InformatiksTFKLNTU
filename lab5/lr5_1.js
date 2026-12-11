function findEntrance() {
    var out = document.getElementById('out');
    var flat = readNumber('flat');

    if (Number.isNaN(flat)) {
        showResult(out, 'Введіть номер квартири числом.', 'error');
    } else if (flat >= 1 && flat <= 20) {
        showResult(out, 'Перший під’їзд', 'ok');
    } else if (flat >= 21 && flat <= 48) {
        showResult(out, 'Другий під’їзд', 'ok');
    } else if (flat >= 49 && flat <= 90) {
        showResult(out, 'Третій під’їзд', 'ok');
    } else if (flat >= 91 && flat <= 500) {
        showResult(out, 'Немає таких квартир', 'warn');
    } else {
        showResult(out, 'Ну ти смішний, надіюсь помилка, тиж не всерйоз вибрав такий номер квартири', 'warn');
    }
}

document.getElementById('calc').onclick = findEntrance;
submitOnEnter(document.getElementById('form'), findEntrance);
