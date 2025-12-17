type Tags = readonly string[];

function addTag(tags: Tags, tag: string): string[] {
    return [...tags, tag];
}

// Удаление тега
function removeTag(tags: Tags, tagToRemove: string): string[] {
    return tags.filter(tag => tag !== tagToRemove);
}

// Объединение тегов
function mergeTags(tags1: Tags, tags2: Tags): string[] {
    return Array.from(new Set([...tags1, ...tags2]));
}

// Пример использования
console.log('=== Задача 1: Иммутабельные операции ===');

const initialTags: readonly string[] = ['js', 'ts', 'html'];
console.log('Исходные теги:', initialTags);

const withNewTag = addTag(initialTags, 'css');
console.log('После добавления:', withNewTag);
console.log('Исходные не изменились:', initialTags);

const withoutJs = removeTag(initialTags, 'js');
console.log('После удаления "js":', withoutJs);

const merged = mergeTags(['a', 'b', 'c'], ['b', 'c', 'd']);
console.log('Объединенные теги:', merged);