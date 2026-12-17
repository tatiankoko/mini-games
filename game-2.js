/* Текстовая шапка игры */
const introGame2 = `Игра ПРОСТАЯ АРИФМЕТИКА
Решай простые арифметические задачи`;

/* Арифметические операции */
const arithmeticOperations = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => a / b
};

let randomInt = (max) => {
    return Math.floor(Math.random() * max);
}

/**
 * Случайное целое число, которое делится на {@link divisor} без остатка и не превышает {@link max}
 * @param divisor делитель
 * @param max максимальное значение числа
 * @returns {number} случайное число, которое делится на {@link divisor} без остатка и не превышает {@link max}
 */
let randomDivisibleNumber = (divisor, max) => {
    // Находим максимальное число, которое делится на divisor и не превышает max
    const maxMultiplier = Math.floor(max / divisor);

    // Генерируем случайный множитель от 0 до maxMultiplier
    const multiplier = Math.floor(Math.random() * (maxMultiplier + 1));

    // Умножаем делитель на случайный множитель
    return multiplier * divisor;
}

/**
 * Генератор арифметической задачи.<br>
 * Возвращает арифметическую операцию в формате строки и правильный результат ее решения
 * @returns {{task: string, answer: number}} задача и правильный ответ
 */
let generateTask = () => {
    let operation = randomInt(4);
    let a = 0;
    let b = 0;

    if (operation === 0) {
        a = randomInt(50);
        b = randomInt(50);
        operation = '+';
    } else if (operation === 1) {
        a = randomInt(50);
        b = randomInt(50);
        operation = '-';
    } else if (operation === 2) {
        a = randomInt(10);
        b = randomInt(10);
        operation = '*';
    } else if (operation === 3) {
        do {
            b = randomInt(40);
        } while (b === 0)

        a = randomDivisibleNumber(b, 100);
        operation = '/';
    }

    const answer = arithmeticOperations[operation](a, b);

    return {
        task: `${a} ${operation} ${b} `,
        answer
    };
}

/**
 * Старт игры
 */
let game2 = () => {
    let text = 'Начнем!';

    let userResult = undefined;

    while (userResult !== null) {
        let { task, answer } = generateTask();

        userResult = prompt(`${introGame2}\n\n${text}\n\n${task} = `);

        if (userResult !== ''
            && !isNaN(Number(userResult))
            && Number(userResult) === answer) {
            text = `${task} = ${userResult}  Верно!`;
        } else {
            text = `${task} = ${userResult}  Не верно :(\nПравильный ответ ${answer}`;
        }
    }
}