// Функция для разбиения массива на чанки
// @ts-ignore
function chunkArray<T>(items: readonly T[], chunkSize: number): T[][] {
    if (chunkSize <= 0) {
        throw new Error('chunkSize должен быть положительным числом');
    }

    if (!Number.isInteger(chunkSize)) {
        throw new Error('chunkSize должен быть целым числом');
    }

    const chunks: T[][] = [];

    for (let i = 0; i < items.length; i += chunkSize) {
        chunks.push(items.slice(i, i + chunkSize));
    }

    return chunks;
}

console.log('\n=== Задача 4: Разбиение массива ===');

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('Исходный массив:', numbers);

const chunks1 = chunkArray(numbers, 3);
console.log('Разбиение по 3:', chunks1);

const chunks2 = chunkArray(numbers, 4);
console.log('Разбиение по 4:', chunks2);

const strings = ['a', 'b', 'c', 'd', 'e'];
const stringChunks = chunkArray(strings, 2);
console.log('Строки по 2:', stringChunks);

// Проверка обработки ошибок
try {
    chunkArray(numbers, -1);
} catch (error: any) {
    console.log('Ошибка при chunkSize = -1:', error.message);
}

try {
    chunkArray(numbers, 2.5);
} catch (error: any) {
    console.log('Ошибка при chunkSize = 2.5:', error.message);
}