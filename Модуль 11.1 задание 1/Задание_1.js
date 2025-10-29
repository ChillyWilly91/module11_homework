function arbitraryValues(arr) {
    let evenNumber = 0;
    let oddNumber = 0;
    let zeroNumber = 0;
    let otherValue = 0;

    for (let i = 0; i < arr.length; i++) {
        const element = arr[i];
        
        if (typeof element === 'number' && !isNaN(element)) {
            if (element === 0) {
                zeroNumber++;
            } else if (element % 2 === 0) {
                evenNumber++;
            } else {
                oddNumber++;
            }
        } else {
            otherValue++;
        }
    }

    console.log(`Чётные числа: ${evenNumber}`);
    console.log(`Нечётные числа: ${oddNumber}`);
    console.log(`Нули: ${zeroNumber}`);
    console.log(`Другое значение ${otherValue}`);
}


const randomValue = [0, 1, 4, 2, null, 'function', 'text', 0, 7, NaN, 12];
arbitraryValues(randomValue);