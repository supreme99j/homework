
// 1
const person = {
  name: "Walter White",
  psevdonim: "Heisenberg",
  age: "50",
  occupation: "Сhemistry teacher",
  cook() {
    console.log("Blue product");
  },
};
console.log(person);
person.cook();


// 2
const car = {};
function isEmpty(object) {
  for (const key in object) return true;
  return false;
}
console.log(isEmpty(person));
console.log(isEmpty(car));


// 3
function cloneAndModify(object, modifications) {
  return { ...object, ...modifications };
}
const task = {
  title: "Сходить в магазин",
  description: "Купить хлеб, молоко, сало",
  isCompleted: false,
}
const newTask = { priority: "Низкий" }
const modifiedTask = cloneAndModify(task, newTask);
for (const key in modifiedTask) {
  console.log(modifiedTask[key]);
}


// 4
const callAllMethods = (object) => {
  for (const key in object) {
    if (typeof (object[key]) == "function") {
      console.log("Вызов метода");
      object[key]();
    }
  }
}
const myObject = {
  method1() {
    console.log('Метод 1 вызван');
  },
  method2() {
    console.log('Метод 2 вызван');
  },
  property: 'Это не метод'
};
callAllMethods(myObject);

