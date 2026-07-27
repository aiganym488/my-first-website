// Функция для безопасного преобразования входных данных в числа
function convertToNumber(input) {
    // Проверяем, является ли значение пустым, массивом или объектом
    if (input === null || input === undefined || typeof input === 'object') {
        console.warn("Предупреждение: Некорректный тип данных. Возвращено 0.");
        return 0;
    }
    
    // Преобразуем строку или булево значение в число
    const parsedValue = Number(input);
    
    // Проверяем, не получилось ли в результате значение NaN (not a number)
    if (isNaN(parsedValue)) {
        console.error("Ошибка типа: Входное значение не может быть преобразовано в число. Возвращено 0.");
        return 0;
    }
    
    return parsedValue;
}
