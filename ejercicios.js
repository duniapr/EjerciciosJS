/* Ejercicio 1.1 */

let myFavoriteHero = "Hulk";
let x= 50;
let h= 5;
let y= 10;  
let z= h + y; 

/* Ejercicio 2.1 */

const character = {name: 'Jack Sparrow', age: 10};
character.age = 25;
console.log(character.age);

/* Ejercicio 2.2 */

firstName = 'Jon'; 
lastName = 'Snow'; 
age = 24;

console.log(`Soy ${firstName} ${lastName}, tengo ${age} años y me gustan los lobos`);

/* Ejercicio 2.3 */

const toy1 = {name: 'Buss myYear', price: 19};
const toy2 = {name: 'Rallo mcKing', price: 29};

console.log(toy1.price + toy2.price);


/* Ejercicio 2.4 */

let globalBasePrice = 10000;
const car1 = {name: 'BMW m&m', basePrice: 50000, finalPrice: 60000};
const car2 = {name: 'Chevrolet Corbina', basePrice: 70000, finalPrice: 80000};

globalBasePrice = 25000;
car1.finalPrice = globalBasePrice + car1.basePrice;
car2.finalPrice = globalBasePrice + car2.basePrice; 

console.log(car1.finalPrice);
console.log(car2.finalPrice);

/* Ejercicio 3.1 */

console.log(10*5); 

/* Ejercicio 3.2 */
console.log(10/2);

/* Ejercicio 3.3 */
console.log(15%9);

/* Ejercicio 3.4 */
var p=10;
var j=5;
var o= p+j;
console.log(o);

/* Ejercicio 3.5 */
var c=10;
var m=5;
var i= c*m;
console.log(i); 

/* Ejercicio 4.1 */

const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
console.log(avengers[0]);

/* Ejercicio 4.2 */

avengers[0] = "IRONMAN";
console.log(avengers);

/* Ejercicio 4.3 */

console.log(avengers.length);

/* Ejercicio 4.4 */
const rickAndMortyCharacters = ["Rick", "Beth", "Jerry"];
rickAndMortyCharacters.push("Morty", "Summer");
console.log(rickAndMortyCharacters);

/* Ejercicio 4.5 */

rickAndMortyCharacters.push("Lapiz Lopez"); /*como no puedo modificar la constante, añado el nuevo personaje con push para continuar el ejercicio */
console.log(rickAndMortyCharacters);

rickAndMortyCharacters.pop();
console.log(rickAndMortyCharacters[0]);
console.log(rickAndMortyCharacters[rickAndMortyCharacters.length - 1]);

/* Ejerccicio 4.6 */

rickAndMortyCharacters.push("Lapiz Lopez"); /* de nuevo añado el personaje para continuar el ejercicio */
rickAndMortyCharacters.splice(1, 1);
console.log(rickAndMortyCharacters);

/* Ejercicio 5 */

const number1 = 10;
const number2 = 20;
const number3 = 2;

if (number2 / number1 == 2) {
  console.log("number2 dividido entre number1 es igual a 2");
}

if (number1 !== number2) {
  console.log("number1 es estrictamente distinto a number2");
}

if (number3 != number1) {
  console.log("number3 es distinto number1");
}

if (number3 * 5 == number1) {
  console.log("number3 por 5 es igual a number1");
}

if (number3 * 5 == number1 && number1 * 2 == number2) {
  console.log("number3 por 5 es igual a number1 Y number1 por 2 es igual a number2");
}

if (number2 / 2== number1 ||number1 / 5 == number3) {
  console.log("number2 entre 2 es igual a number1 O number1 entre 5 es igual a number3");
}

/* Ejercicio 6.1 */

for (let i= 0; i<=9; i++){
    console.log(i);
}

/* Ejercicio 6.2 */

for (let i= 0; i<=9; i++) {
    if (i % 2 === 0) console.log(i);
}

/* Ejercicio 6.3*/

for (let i= 1; i<=10; i++) { 
   if (i <= 9 ) {console.log ("Intentando dormir")}
   else {console.log ("Dormido!")};
}

/* Ejercicio 7 */

function getMaxNumber(numberOne, numberTwo) {
  return Math.max(numberOne, numberTwo);
}

/* Ejercicio 8 */

const vengadores = ['Hulk', 'Thor', 'IronMan', 'Captain A.', 'Spiderman', 'Captain M.'];

function findLongestWord(param) {
  let longest = param[0];

  for (let i = 1; i < param.length; i++) {
    if (param[i].length > longest.length) {
      longest = param[i];
    }
  }

  return longest;
}

console.log(findLongestWord(vengadores));

/* Ejercicio 9 */

const numbers = [1, 2, 3, 5, 45, 37, 58];

function calcSum(a, b) {
  return a + b;
}

function sumAll(param) {
  let total = 0;

  for (let i = 0; i < param.length; i++) {
    total = calcSum(total, param[i]);
  }

  return total;
}

console.log(sumAll(numbers));

/* Ejercicio 10 */

const values = [12, 21, 38, 5, 45, 37, 6];

function average(param) {
  if (param.length === 0) return 0;

  let total = 0;

  for (let num of param) {
    total += num;
  }

  return total / param.length;
}

console.log(average(values));

/* Ejercicio 11 */

const mixedElements = [6, 1, 'Rayo', 1, 'vallecano', '10', 'upgrade', 8, 'hub'];

function averageWord(param) {
  let suma = 0;

  for (let i = 0; i < param.length; i++) {
    if (typeof param[i] === 'number') {
      suma += param[i];
    } else if (typeof param[i] === 'string') {
      suma += param[i].length;
    }
  }

  return suma / param.length;
}

console.log(averageWord(mixedElements));

/* Ejercicio 12 */

const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];

function removeDuplicates(param) {
  const result = [];

  for (let i = 0; i < param.length; i++) {
    if (!result.includes(param[i])) {
      result.push(param[i]);
    }
  }

  return result;
}

console.log(removeDuplicates(duplicates));

/* Ejercicio 13 */

const nameFinder = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function finderName(param, name) {
  const index = param.indexOf(name);

  if (index !== -1) {
    return { found: true, position: index };
  } else {
    return { found: false };
  }
}

console.log(finderName(nameFinder,"Logan"));

/* Ejercicio 14 */

const counterWords = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'upgrade',
  'code'
];

function repeatCounter(param) {
  const result = {};

  for (let i = 0; i < param.length; i++) {
    const word = param[i];

    if (result[word]) {
      result[word]++;
    } else {
      result[word] = 1;
    }
  }

  return result;
}

/* Ejercicio 15 */

const products = ['Camiseta de Pokemon', 'Pantalón coquinero', 'Gorra de gansta', 'Camiseta de Basket', 'Cinrurón de Orión', 'AC/DC Camiseta']

for (let i = 0; i< products.length; i++){
  if (products[i].includes ("Camiseta")) {
    console.log (products[i])
  }
}

/* Ejercicio 16 */

const placesToTravel = ['Japon', 'Venecia', 'Murcia', 'Santander', 'Filipinas', 'Madagascar']

for (place of placesToTravel) {
  console.log(place)
}

/* Ejercicio 17 */

const alien = {
    name: 'Wormuck',
    race: 'Cucusumusu',
    planet: 'Eden',
    weight: '259kg'
}

for (let clave in alien) {
  console.log (alien[clave]);
}

/* Ejercicio 18 */

/*camio places a placeToTravel para poder usar la const, esta repetida en el documento*/ 

const placeToTravel = [{id: 5, name: 'Japan'}, {id: 11, name: 'Venecia'}, {id: 23, name: 'Murcia'}, {id: 40, name: 'Santander'}, {id: 44, name: 'Filipinas'}, {id: 59, name: 'Madagascar'}]

for (let i = placeToTravel.length -1; i >=0; i--) {
  if (placeToTravel[i].id === 11 ||placeToTravel[i].id === 40){
    placeToTravel.splice(i, 1);
  }
}

console.log(placeToTravel);

/* Ejercicio 19 */

const toys = [
{id: 5, name: 'Buzz MyYear'}, 
{id: 11, name: 'Action Woman'}, 
{id: 23, name: 'Barbie Man'}, 
{id: 40, name: 'El gato con Guantes'},
{id: 40, name: 'El gato felix'}
]

for (let i= toys.length -1; i >= 0; i--){
  if (toys[i].name.includes ("gato")) {
    toys.splice (i, 1);
  }
}

console.log(toys);

/* Ejercicio 20 */

const popularJuguetes = [];
const juguetes = [
	{id: 5, name: 'Buzz MyYear', sellCount: 10}, 
	{id: 11, name: 'Action Woman', sellCount: 24}, 
	{id: 23, name: 'Barbie Man', sellCount: 15}, 
	{id: 40, name: 'El gato con Guantes', sellCount: 8},
	{id: 40, name: 'El gato felix', sellCount: 35}
]

for (let juguete of juguetes) {
  if (juguete.sellCount > 15) {
    popularJuguetes.push(juguete);
  }
}

console.log(popularJuguetes);

/* Ejercicio 21 */

const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];

let menores = [];
let mayores = [];

for (let user of users) {
  if (user.years < 18) {
    menores.push(user.name);
  } else {
    mayores.push(user.name);
  }
}

console.log("Usuarios menores de edad:");
for (let nombre of menores) {
  console.log(nombre);
}

console.log("Usuarios mayores de edad:");
for (let nombre of mayores) {
  console.log(nombre);
}

/* Ejercicio 22 */

const fruits = ["Strawberry", "Banana", "Orange", "Apple"];
const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

let fruitIndex = 0;
for (let i= 1; i< foodSchedule.length; i++){
if (!foodSchedule[i].isVegan) {
    foodSchedule[i] = {
      name: fruits[fruitIndex],
      isVegan: true
    };
    fruitIndex++;
  }
}

console.log(foodSchedule);

/* Ejercicio 23 */

const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
];

let smallMovies = [];
let mediumMovies = [];
let largeMovies = [];

for (let movie of movies){
  if (movie.durationInMinutes < 100) {
    smallMovies.push(movie);
  }else if (movie.durationInMinutes >100 && movie.durationInMinutes <200){
    mediumMovies.push(movie);
 } else if (movie.durationInMinutes >200) {
   largeMovies.push(movie);
 }
}

console.log("Películas pequeñas:", smallMovies);
console.log("Películas medianas:", mediumMovies);
console.log("Películas grandes:", largeMovies);

/* Ejercicio 24 */ 

const productos= [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];

let total= 0;
for (let producto of productos){
 total += producto.sellCount;
}

console.log ("Total de ventas:" + total);

/* Ejercicio 25 */

let media = total / productos.length;

console.log("Media de ventas:", media);

/* Ejercicio 26*/

 /* no lo vuelvo a declarar ya que esta más arriba
 const productos=[
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];
*/

const goodProducts = [];
const badProducts = [];

for (let producto of productos){
  if(producto.sellCount >=20){
    goodProducts.push(producto);
  } else if (producto.sellCount < 20){
    badProducts.push(producto);
  }
}

console.log("Good Products:", goodProducts);
console.log ("Bad Products:", badProducts);