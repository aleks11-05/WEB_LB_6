// 1. Возведение в степень
function pow(x, n) {
    let result = 1;
    for (let i = 0; i < n; i++) result *= x;
    return result;
}
document.getElementById('powBtn').addEventListener('click', () => {
    const x = parseInt(document.getElementById('powX').value);
    const n = parseInt(document.getElementById('powN').value);
    document.getElementById('powResult').textContent = pow(x, n);
});

// 2. НОД
function gcd(a, b) {
    while (b !== 0) [a, b] = [b, a % b];
    return a;
}
document.getElementById('gcdBtn').addEventListener('click', () => {
    const a = parseInt(document.getElementById('gcdA').value);
    const b = parseInt(document.getElementById('gcdB').value);
    document.getElementById('gcdResult').textContent = gcd(a, b);
});

// 3. Наименьшая цифра числа
function minDigit(x) {
    return Math.min(...String(x).split('').map(Number));
}
document.getElementById('minDigitBtn').addEventListener('click', () => {
    const x = parseInt(document.getElementById('minDigitX').value);
    document.getElementById('minDigitResult').textContent = minDigit(x);
});

// 4. Pluralization
function pluralizeRecords(n) {
    if (n < 0 || !Number.isInteger(n)) {
        return "Число должно быть неотрицательным целым";
    }

    let word, verb;
    const last = n % 10;
    const last2 = n % 100;

    if (last === 1 && last2 !== 11) {
        word = 'запись';
        verb = 'была найдена';
    } else if ([2,3,4].includes(last) && !(last2 >= 12 && last2 <= 14)) {
        word = 'записи';
        verb = 'были найдены';
    } else {
        word = 'записей';
        verb = 'было найдено';
    }

    return `В результате выполнения запроса ${verb} ${n} ${word}`;
}
document.getElementById('pluralBtn').addEventListener('click', () => {
    const n = parseInt(document.getElementById('pluralN').value);
    document.getElementById('pluralResult').textContent = pluralizeRecords(n);
});

// 5. Числа Фибоначчи
function fibb(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
    return b;
}
document.getElementById('fibBtn').addEventListener('click', () => {
    const n = parseInt(document.getElementById('fibN').value);
    const result = fibb(n);

    // Просто выводим число Фибоначчи
    document.getElementById('fibResult').textContent = result;
});
