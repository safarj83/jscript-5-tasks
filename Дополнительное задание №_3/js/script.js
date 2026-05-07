/*дополнительное задание №_3 */

let clientOS = 0; // 0 — iOS, 1 — Android
let clientDeviceYear = 2015; // год выпуска устройства
const currentYear = new Date().getFullYear(); // текущий год

if (clientOS === 0 && clientDeviceYear >= 2015 && clientDeviceYear <= currentYear) {
  console.log('Установите версию приложения для iOS по ссылке');
} else if (clientOS === 0 && clientDeviceYear < 2015) {
  console.log('Установите облегчённую версию приложения для iOS по ссылке');
} else if (clientOS === 1 && clientDeviceYear >= 2015 && clientDeviceYear <= currentYear) {
  console.log('Установите версию приложения для Android по ссылке');
} else if (clientOS === 1 && clientDeviceYear < 2015) {
  console.log('Установите облегчённую версию приложения для Android по ссылке');
} else {
  console.log('Неизвестная операционная система или некорректный год выпуска');
}


