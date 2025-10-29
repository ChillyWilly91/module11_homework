function numberSumm(number) {
    if (number > 1000) {
    return 'Данные не верны: число должно быть не больше 1000';
    }
    
    if (number < 2) {
    return `${number} - не является простым числом`;
    }
    
    for (let i = 2; i < number; i++) {
    if (number % i === 0) {
        return `${number} - не является простым числом`;
    }
    }
    return `${number} - простое число`;
}

console.log(numberSumm(1001));