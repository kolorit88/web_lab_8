// Функция для последовательного применения функций
function applyPipeline<T>(value: T, ...fns: Array<(arg: any) => any>): unknown {
    return fns.reduce((acc, fn) => fn(acc), value);
}

// Примеры функций для пайплайна
const square = (n: number): number => n * n;
const toString = (n: number): string => n.toString();
const addPrefix = (str: string): string => `Результат: ${str}`;
const addSuffix = (str: string): string => `${str}!`;

// Пример использования с числами
console.log('\n=== Задача 2: Функции высшего порядка ===');

const result1 = applyPipeline(5, square, toString, addPrefix);
console.log('Пайплайн для числа:', result1);

const result2 = applyPipeline(3, square, toString, addPrefix, addSuffix);
console.log('Пайплайн с суффиксом:', result2);

// Более сложный пример с разными типами
const toUpperCase = (str: string): string => str.toUpperCase();
const repeat = (str: string): string => str.repeat(2);

const result3 = applyPipeline("hello", toUpperCase, repeat, addPrefix);
console.log('Пайплайн для строки:', result3);