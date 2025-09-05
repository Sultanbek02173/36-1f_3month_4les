// массив это не примитивный тип данных

// примитивный - str, number, boolean
let mas = [
    'Helsvift 12', 12, undefined, true, [1, 2, 3]
];

let st = 'as 12'

console.log(mas);
console.log(mas[1] * 2);
console.log(st * 2);

let obj = {
    name: 'Helcart',
    age: 12,
    print: function(a){
        return a ** 2; 
    }
}

console.log(obj);
console.log(obj.print(45));

let mas1 = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const plusCount = (num) => {
    return num + 10;
} 

console.log(plusCount(mas1[0]));
console.log(plusCount(mas1[1]));
console.log(plusCount(mas1[2]));
console.log(plusCount(mas1[3]));
console.log(plusCount(mas1[4]));
console.log(plusCount(mas1[5]));
console.log(mas1[6] + 10);

// метод forEach
mas1.forEach((num, index) => {
    if(index < 5){
        console.log(`${index}:`, num + 10);
    }
});

let n = [11, 12, 13]
// метод map - создает массив и закладывает все обработанные элементы
console.log(
    mas1.map((num, index) => {
        if(index < 5){
            return `${index}: ${num + 10}`
        }
    })
);

// метод filter - создает новый массив и закладывает те элементы что совподаю по условию
console.log(
    mas1.filter((num, index) => {
        if(index < 5){
            return num;
        }
    }).map((num) => {
        return `${num + 10}`
    })
);

// метод find - возврашает 1ый соовпадаюший элемент по условию
console.log(
    mas1.find((num, index) => {
        return num > 4
    })
);

// метод some - возврашает boolean значение если хотя бы одно значение совпадает по условию
console.log(
    mas1.some((num, index) => {
        return num > 14
    })
);

// метод every - возврашает boolean значение если все значение совпадает по условию
console.log(
    mas1.every((num, index) => {
        return num > 0
    })
);

console.log(
    mas1.reduce((acc, num) => acc + num, 0)
);


const tasks = ['HTML', 'CSS', 'JavaScript'];


console.log(
    tasks.map((text) => {
        return text.toUpperCase();
    })
);
