// Тип Invoice
type Invoice = {
    id: string;
    amount: number;
    status: "paid" | "free";
};

// Функция для суммирования по статусам
function sumByStatus(invoices: readonly Invoice[]): { paid: number; free: number } {
    return invoices.reduce(
        (acc, invoice) => {
            if (invoice.status === "paid") {
                acc.paid += invoice.amount;
            } else {
                acc.free += invoice.amount;
            }
            return acc;
        },
        { paid: 0, free: 0 }
    );
}

// Пример использования
console.log('\n=== Задача 3: Reduce ===');

const invoices: readonly Invoice[] = [
    { id: '1', amount: 100, status: 'paid' },
    { id: '2', amount: 50, status: 'free' },
    { id: '3', amount: 200, status: 'paid' },
    { id: '4', amount: 75, status: 'free' },
    { id: '5', amount: 150, status: 'paid' }
];

const sums = sumByStatus(invoices);
console.log('Суммы по статусам:', sums);
console.log('Paid:', sums.paid); // 450 (100 + 200 + 150)
console.log('Free:', sums.free); // 125 (50 + 75)