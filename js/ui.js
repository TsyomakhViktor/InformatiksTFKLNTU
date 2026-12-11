// Спільні функції: вивід результату на сторінці замість вікон alert/prompt.

/** Показує повідомлення в елементі-результаті. type: 'ok' | 'warn' | 'error' */
function showResult(el, text, type) {
    el.textContent = text;
    el.className = 'result' + (type ? ' ' + type : '');
}

/** Читає число з поля. Повертає NaN, якщо поле порожнє або не число. */
function readNumber(id) {
    var raw = document.getElementById(id).value.trim().replace(',', '.');
    return raw === '' ? NaN : Number(raw);
}

/** Виконує fn при натисканні Enter у будь-якому полі всередині контейнера. */
function submitOnEnter(container, fn) {
    container.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); fn(); }
    });
}

/** Прибирає зайві нулі після округлення: 2.500000 -> 2.5 */
function fmt(n) {
    return String(parseFloat(n.toFixed(6)));
}
