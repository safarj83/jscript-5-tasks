/*Дополнительное задание №_1 */


let userInput = prompt('Пожалуйста, введите любое число');
let number = Number(userInput);

if (isNaN(number)) {
  alert('Это не число!');
} else if (number % 2 === 0) {
  alert('Число четное');
} else {
  alert('Число нечетное');
}