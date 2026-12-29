

// 1
function calculateFinalPrice(baseCost, discountPercentage, taxRate) {
  return baseCost * (1 - discountPercentage * 0.01) * (1 + taxRate);
}

console.log(calculateFinalPrice(100, 10, 0.2)); // 108
console.log(calculateFinalPrice(100, 10, 0)); // 90
console.log(calculateFinalPrice(1000, 15, 0.22)); // 90


// 2
function checkAccess(username, password) {
  return (username == "admin" && password == "123456") ? "Доступ разрешен" : "Доступ запрещен";
}

console.log(checkAccess("admin", "123456"));
console.log(checkAccess("admi", "123456"));


// 3 
function getTimeOfDay(hour) {
  switch (true) {
    case hour >= 0 && hour < 6:
      return "Ночь";

    case hour >= 6 && hour < 12:
      return "Утро";

    case hour >= 12 && hour < 18:
      return "День";

    case hour >= 18 && hour < 24:
      return "Вечер";

    default:
      return "Некорректное время";
  }
}

for (let i = -3; i < 27; i ++) {
  console.log("i =", i, getTimeOfDay(i));
}


// 4 
function findFirstEven(start, end) {
  for(start; start <= end; start++) {
    if (start % 2 == 0) {
      return start;
    }
  }
  return "Чётных чисел нет";
}
console.log(findFirstEven(1, 10)); // 2
console.log(findFirstEven(9, 9)); // "Чётных чисел нет"
console.log(findFirstEven(109, 999)); 