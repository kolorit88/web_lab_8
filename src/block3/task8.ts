// Базовый интерфейс Repository
interface Repository<T extends { id: string }> {
    create(item: Omit<T, 'id'>): T;
    findById(id: string): T | undefined;
    update(id: string, updates: Partial<T>): T | undefined;
    delete(id: string): boolean;
}

// Реализация MemoryRepository
class MemoryRepository<T extends { id: string }> implements Repository<T> {
    private items: Map<string, T> = new Map();

    create(item: Omit<T, 'id'>): T {
        const id = Math.random().toString(36).substr(2, 9);
        const newItem = { ...item, id } as T;
        this.items.set(id, newItem);
        return newItem;
    }

    findById(id: string): T | undefined {
        return this.items.get(id);
    }

    update(id: string, updates: Partial<T>): T | undefined {
        const existing = this.items.get(id);
        if (!existing) return undefined;

        const updated = { ...existing, ...updates } as T;
        this.items.set(id, updated);
        return updated;
    }

    delete(id: string): boolean {
        return this.items.delete(id);
    }

    getAll(): T[] {
        return Array.from(this.items.values());
    }
}

// Сущность Book
interface Book {
    id: string;
    title: string;
    author: string;
    year: number;
    isAvailable: boolean;
}

// Пример использования
console.log('=== Задача 1: Интерфейсы и репозитории ===');

const bookRepository = new MemoryRepository<Book>();

// Создание книг
const book1 = bookRepository.create({
    title: 'TypeScript Basics',
    author: 'Иван Петров',
    year: 2023,
    isAvailable: true
});

const book2 = bookRepository.create({
    title: 'Advanced TypeScript',
    author: 'Мария Сидорова',
    year: 2024,
    isAvailable: true
});

console.log('Созданные книги:', bookRepository.getAll());

// Поиск книги
const foundBook = bookRepository.findById(book1.id);
console.log('Найденная книга:', foundBook?.title);

// Обновление книги
const updatedBook = bookRepository.update(book2.id, { isAvailable: false });
console.log('Обновленная книга:', updatedBook);

// Удаление книги
const isDeleted = bookRepository.delete(book1.id);
console.log('Книга удалена:', isDeleted);
console.log('Остались книги:', bookRepository.getAll());