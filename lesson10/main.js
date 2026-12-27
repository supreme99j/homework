// 1
const number = +prompt("Определить чётность для числа", "0");
if (isNaN(number)) {
  alert("Ошибка ввода");
} else if (number % 2 === 0) {
  alert("Чётное");
} else {
  alert("Не чётное");
}


// 2
const age = +prompt("Возраст", "18"); // проверка isNaN
const discount = (age > 65) ? 30 : ((age < 18) ? 10 : 20);
alert(`Скидка - ${discount}%`);

let discount2;
switch (true) {
  case age > 65:
    discount2 = 30;
    break;

  case age < 18:
    discount2 = 10;
    break;

  default:
    discount2 = 20;
}
alert(`Скидка2 - ${discount}%`);


// 3
const username = prompt("Логин", "user");
const password = prompt("Пароль", "");
if ((username == "admin" || username == "user") && password == "123456") {
  alert("Доступ разрешен!");
} else {
  alert("Доступ запрещен!");
}


// 4
const parcelWeight = +prompt("Вес посылки (в килограммах)", "0");
if (isNaN(parcelWeight) || parcelWeight <= 0) {
  alert("Некорректный вес посылки");
}

const deliveryType = prompt("Тип доставки (варианты: Стандарт, Экспресс, Премиум)", "0");
if (!(deliveryType == "Стандарт" || deliveryType == "Экспресс" || deliveryType == "Премиум")) {
  alert("Неверный тип доставки");
}

if (parcelWeight < 1) {
  baseCost = 5;
} else if (parcelWeight <= 5) {
  baseCost = 10;
} else {
  baseCost = 15;
}

switch (deliveryType) {
  case "Стандарт":
    coefficientByDeliveryType = 1;
    break;

  case "Экспресс":
    coefficientByDeliveryType = 1.5;
    break;

  case "Премиум":
    coefficientByDeliveryType = 2;
    break;
}

let totalCost = coefficientByDeliveryType * baseCost;
alert(`Итоговая стоимость - ${totalCost}$`);
