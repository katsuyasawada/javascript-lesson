//JavaScript Lesson Section 5
//JavaScriptを始めてみよう 基礎編（問題）


//Q1

let nickname = 'ごっしー';
let age = 28;
let greet = '私の名前は' + nickname + 'です。' + '年齢は' + age + '歳です。';

console.log(greet);


//Q2

let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
let favoriteLanguage = `私の好きな言語は${languages[0]}です。
次は${languages[3]}を勉強してみたいです。`;
console.log(favoriteLanguage);


//Q3

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);


//Q4

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
console.log(playerList[1].favorites[1]);


//Q5

let playerList_averageage = (playerList[0].age + playerList[1].age + playerList[2].age) / 3;
console.log(playerList_averageage);


//Q6

function sayHello() {
  console.log('Hello');
}
sayHello();

let sayWorld = function () {
  console.log('World');
}
sayWorld();


//Q7

user.birthday = '2000-09-27';
user.sayhello = function () {
  console.log('Hello');
}
console.log(user.birthday);
user.sayhello();


//Q8

let calc = {};

calc.add = function (a, b) {
  return a + b;
}
console.log(calc.add(1, 6));

calc.subtract = function (a, b) {
  return a - b;
}
console.log(calc.subtract(11, 1));

calc.multiply = function (a, b) {
  return a * b;
}
console.log(calc.multiply(7, 7));

calc.divide = function (a, b) {
  return a / b;
}
console.log(calc.divide(10, 2));


//Q9

function remainder(x, y) {
  return x % y;
}

let num_x = 5;
let num_y = 3;
let amari = remainder(num_x, num_y);

console.log(num_x + 'を' + num_y + 'で割った余りは' + amari + 'です。');


//Q10

//スコープが関数の中だけなので、関数の外から参照しようとしてもエラーが出る



//JavaScript Lesson Section 6
//JavaScriptを始めてみよう 応用編（問題）


//Q1

let random  = Math.floor(Math.random() * 10);
console.log(random);


//Q2-1

let greet1 = setTimeout(function () {
  console.log('Hello World');
}, 3000);


//Q2-2

function printName(firstName, formatter) {
  console.log(formatter(firstName));
}

const addIntro = (name) => '私の名前は' + name + 'です。';
printName('沢田', addIntro);


//Q3

let num = 0;
if (num > 0) {
  console.log('num is greater than 0');
}
if (num < 0) {
  console.log('num is less than 0');
}
if (num === 0) {
  console.log('num is 0');
}


//Q4

for (numbers = [];
  numbers.length < 100;
  numbers.push(numbers.length)
) {
  console.log(numbers.length);
}


//Q5

let mixed = [4, '2', 5, '8', '9', 0, 1];

for (let index = 0;
  index < 7;
  index++) {
    let num = mixed[index];
  if (typeof num === 'number') {
    if(num % 2 == 0) {
      console.log('even');
    }
    else {
      console.log('odd');
    }
  }
  else {
    console.log('not number');
}
  }