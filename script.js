let title = "projectName";
let screens = "Simple, Complex, Interactive";
let screenPrice = 3;
let rollback = 93;
let fullPrice = 576000;
let adaptive = true;

console.log(typeof title, typeof fullPrice, typeof adaptive);

console.log(screens.length);

console.log(
  "Стоимость верстки экранов " + screenPrice + " рублей/ долларов/гривен/юани"
);

console.log(
  "Стоимость разработки сайта " + fullPrice + " рублей/ долларов/гривен/юани"
);

console.log(screens.toLowerCase());
let lowerCasescreens = screens.toLowerCase();
let screenMas = lowerCasescreens.split(",");
console.log(screenMas);

console.log(
  "Процент отката посреднику за работу " + fullPrice * (rollback / 100)
);
