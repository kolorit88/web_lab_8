// Брэндированный тип для UserId
type UserId = string & { readonly brand: unique symbol };

// Сторож типа для валидации UUID
function isUserId(value: unknown): value is UserId {
    return typeof value === 'string' &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

// Функция для создания UserId
function createUserId(id: string): UserId {
    if (!isUserId(id)) {
        throw new Error(`Invalid UUID: ${id}`);
    }
    return id as UserId;
}

// Функция, требующая UserId
function getUserProfile(id: UserId): { id: UserId; name: string; email: string } {
    return {
        id,
        name: "Иван Иванов",
        email: "ivan@example.com"
    };
}

// Пример использования
console.log('\n=== Задача 3: Брэндированные типы ===');

const validUuid = '123e4567-e89b-12d3-a456-426614174000';
const invalidUuid = 'not-a-uuid';

try {
    const userId = createUserId(validUuid);
    const profile = getUserProfile(userId);
    console.log('Успешный вызов:', profile);
} catch (error) {
    console.log('Ошибка с валидным UUID:', error);
}

// Пример с проверкой через сторожа
function processUserId(value: unknown): void {
    if (isUserId(value)) {
        const profile = getUserProfile(value);
        console.log('Профиль получен:', profile);
    } else {
        console.log('Некорректный UUID');
    }
}

processUserId(validUuid);
processUserId(invalidUuid);