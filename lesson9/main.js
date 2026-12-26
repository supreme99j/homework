
const firstName = "Иван";
const lastName = "Иванов";
const isStudent = false;
const age = 52;
const currentYear = 2026;
const birthYear = currentYear - age;
console.log(`Год рождения - ${birthYear}`);
console.log(`Меня зовут ${firstName} ${lastName}, мне ${age} лет. Я ученик курса: ${isStudent}.`);


let a = '123';
let b = +'456';
let c = Number('789');
let d = Boolean(0); //false
let e = Boolean(' '); //true
let result = a + b + c + d + e;
//let result = '123' + +'456' + Number('789') + Boolean(0) + Boolean(' '); //123456789falsetrue
console.log(result);
