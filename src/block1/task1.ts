
function formatInput(input: number): string;
function formatInput(input: string): string;
function formatInput(input: Date): string;
function formatInput(input: number | string | Date): string {
    switch (typeof input) {
        case 'number':
            return `Число: ${input.toFixed(2)}`;
        case 'string':
            return `Строка: ${input.toUpperCase()}`;
        case 'object':
            if (input instanceof Date) {
                return `Дата: ${input.toISOString().split('T')[0]}`;
            }
            // Если добавится новый тип, TypeScript поможет найти ошибку
            const exhaustiveCheck: never = input;
            return exhaustiveCheck;
        default:
            const _exhaustiveCheck: never = input;
            return _exhaustiveCheck;
    }
}

console.log('=== Задача 1: Перегрузки функций ===');
console.log(formatInput(42));
console.log(formatInput("hello"));
console.log(formatInput(new Date()))