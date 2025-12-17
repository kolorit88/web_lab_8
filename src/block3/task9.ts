// Рекурсивный DeepReadonly тип
type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object
        ? T[P] extends Function
            ? T[P]
            : DeepReadonly<T[P]>
        : T[P];
};

function deepFreeze<T extends object>(obj: T): DeepReadonly<T> {
    Object.freeze(obj);

    Object.getOwnPropertyNames(obj).forEach(prop => {
        const value = (obj as any)[prop];

        if (value && typeof value === 'object' && !Object.isFrozen(value)) {
            deepFreeze(value);
        }
    });

    return obj as DeepReadonly<T>;
}

// Пример использования
console.log('\n=== Задача 2: DeepReadonly ===');

const nestedObject = {
    id: 1,
    name: 'Test Object',
    data: {
        items: [1, 2, 3],
        config: {
            maxSize: 100,
            minSize: 10,
            nestedConfig: {
                isEnabled: true,
                values: [4, 5, 6]
            }
        }
    },
    methods: {
        getInfo: () => 'info',
        calculate: (x: number) => x * 2
    }
};

// Замораживаем объект
const frozenObject = deepFreeze(nestedObject);

try {
    console.log('Объект успешно заморожен');
} catch (error: any) {
    console.log('Ошибка при изменении:', error.message);
}

// Вывод структуры
console.log('ID:', frozenObject.id);
console.log('Items:', frozenObject.data.items);
console.log('Nested config:', frozenObject.data.config.nestedConfig);

const complexData = {
    users: [
        { id: 1, name: 'Alice', permissions: ['read', 'write'] },
        { id: 2, name: 'Bob', permissions: ['read'] }
    ],
    settings: {
        theme: 'dark',
        notifications: {
            email: true,
            push: false
        }
    }
};

const frozenComplex = deepFreeze(complexData);
console.log('\nЗамороженный сложный объект:');
console.log('Первый пользователь:', frozenComplex.users[0]);
console.log('Настройки:', frozenComplex.settings);