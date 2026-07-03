// =====================
// VARIABLES
// =====================
var a = 10;        // outdated, avoid
let b = 20;        // block scoped, reassignable
const c = 30;      // block scoped, constant

// =====================
// DATA TYPES
// =====================
let name = "Ashabh";       // string
let age = 22;              // number
let isStudent = true;      // boolean
let score;                 // undefined
let user = null;           // null
let person = { name: "Ashabh", age: 22 }; // object
let fruits = ["mango", "apple", "banana"]; // array

// =====================
// FUNCTIONS
// =====================
function sum(a, b) {
  return a + b;
}
console.log(sum(7, 3)); // 10

function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("Ashabh")); // Hello, Ashabh!

function oddEven(num) {
  if (num % 2 === 0) {
    return num + ' is Even';
  } else {
    return num + ' is Odd';
  }
}
console.log(oddEven(7));  // 7 is Odd
console.log(oddEven(10)); // 10 is Even

// =====================
// ARROW FUNCTIONS
// =====================
const square = num => num * num;
console.log(square(5)); // 25

const greetArrow = name => `Hello, ${name}!`;
console.log(greetArrow("Ashabh")); // Hello, Ashabh!

// =====================
// LOOPS
// =====================

// for loop — 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// even numbers 1 to 20
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// FizzBuzz
for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0) {
    if (i % 5 === 0) {
      console.log('FizzBuzz');
    } else {
      console.log('Fizz');
    }
  } else if (i % 5 === 0) {
    console.log('Buzz');
  } else {
    console.log(i);
  }
}

// =====================
// ARRAYS
// =====================
let foods = ['Alfaham', 'Biriyani', 'Mandhi'];
foods.push('GheeRice');   // add to end
foods.shift();            // remove from start
console.log(foods);       // ['Biriyani', 'Mandhi', 'GheeRice']

// =====================
// FOREACH
// =====================

// print each food with number
foods.forEach((food, index) => {
  console.log((index + 1) + '. ' + food);
});

// print numbers multiplied by 2
let numbers = [5, 10, 15, 20, 25];
numbers.forEach((num) => {
  console.log(num * 2);
});

// print names longer than 4 letters
let names = ["Ashabh", "Sajfar", "John", "Ali", "Sara"];
names.forEach((name) => {
  if (name.length > 4) {
    console.log(name);
  }
});

// print prices with affordable/expensive
let prices = [100, 250, 80, 320, 150];
prices.forEach((pr) => {
  if (pr > 200) {
    console.log('₹' + pr + ' - Expensive');
  } else {
    console.log('₹' + pr + ' - Affordable');
  }
});

// =====================
// MAP
// =====================

// divide by 2
let byTwo = numbers.map((num) => {
  return num / 2;
});
console.log(byTwo);

// full caps
let foodNames = ["biriyani", "mandhi", "gheerice", "alfaham"];
let fullCap = foodNames.map((pr) => {
  return pr.toUpperCase();
});
console.log(fullCap);

// capitalize first letter
let lowerNames = ["ashabh", "sajfar", "john", "ali"];
let capital = lowerNames.map((pr) => {
  return pr.charAt(0).toUpperCase() + pr.slice(1);
});
console.log(capital);

// GST 18%
let priceList = [100, 200, 300, 400, 500];
let gst = priceList.map((num) => {
  return num * 1.18;
});
console.log(gst);

// pass or fail
let students = [
  { name: "Eren", score: 45 },
  { name: "Levi", score: 72 },
  { name: "Mikasa", score: 58 },
  { name: "Erwin", score: 89 },
  { name: "Thorfinn", score: 30 },
];
let result = students.map((student) => {
  if (student.score >= 50) {
    return student.name + ' - Passed';
  } else {
    return student.name + ' - Failed';
  }
});
console.log(result);

// JJK power levels
let characters = [
  { name: "Gojo", power: 9900 },
  { name: "Sukuna", power: 9800 },
  { name: "Yuji", power: 8500 },
  { name: "Megumi", power: 8200 },
  { name: "Nobara", power: 7900 },
  { name: "Nanami", power: 8800 },
];
let ranked = characters.map((char) => {
  if (char.power >= 9000) {
    return char.name + ' - Captain';
  } else {
    return char.name + ' - Soldier';
  }
});
console.log(ranked);

// =====================
// FILTER
// =====================

// power above 9000
let domain = characters.filter((char) => {
  return char.power >= 9000;
});
console.log(domain);

// name longer than 4 letters AND power above 8000
let elite = characters.filter((char) => {
  return char.name.length > 4 && char.power >= 8000;
});
console.log(elite);

// name starts with 'N'
let nNames = characters.filter((char) => {
  return char.name.charAt(0) === 'N';
});
console.log(nNames);

//Revision
let studentss = [
  { name: "Eren", score: 45 },
  { name: "Levi", score: 72 },
  { name: "Mikasa", score: 58 },
  { name: "Erwin", score: 89 },
  { name: "Thorfinn", score: 30 },
];

let anime = studentss.filter((num)=>{
    return num.score>=50
})
.map((num)=>{
  return num.name.toUpperCase()
})
console.log(anime);
