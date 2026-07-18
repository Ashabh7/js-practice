// let scores = [95, 82, 74, 61, 88];
// // destructure first 3 scores into variables: first, second, third
// let gojo = { name: "Gojo", power: 9900, domain: "Infinite Void" };
// // destructure name and domain only

// let [first,second,third] = scores
// let {name,domain} = gojo
// console.log(first,second,third,name,domain);

// Quick challenge — write a function called introduce that takes a character object and uses destructuring in the parameters to print:
// "I am Gojo and my power is 9900"
// 👇
function introduce({name,power}){
    console.log("I am "+name+" and my Power is "+power);   
}

introduce({name:"Gojo",power:9900})


//spread Operator
let season1 = ["Eren", "Mikasa", "Armin"];
let season2 = ["Levi", "Erwin", "Hange"];

let allChars = [...season1,...season2]
console.log(allChars);

//?
let basic = { name: "Gojo", age: 28 };
let combat = { power: 9900, domain: "Infinite Void" };

let fullGojo = {...basic,...combat}
console.log(fullGojo);


//Rest Operator : the exact oppposite of Spread

function addAll(...nums){
    return nums.reduce((sum,num) =>  sum +num,0)
    
}
console.log(addAll(3,7));

addAll(3,7)



// Challenge 1 — Destructuring:
// javascript
let characters = [
  { name: "Gojo", power: 9900, grade: "Special" },
  { name: "Sukuna", power: 9800, grade: "Special" },
  { name: "Yuji", power: 8500, grade: "First" },
];
// Destructure the second character and print only name and grade

let [one,two,three] = characters
let {name,grade} = two
console.log(name,grade);


// Challenge 2 — Spread:
// javascript
let jjk = ["Gojo", "Sukuna", "Yuji"];
let aot = ["Eren", "Levi", "Mikasa"];
// Combine both into one array called animeChars but add "Thorfinn" from Vinland Saga in between them
let anime = [...jjk,"Thorfinn",...aot]
console.log(anime);



// Challenge 3 — Rest:
// Write a function called findMax that takes any number of arguments and returns the highest number
// Hint: use rest + reduce like we did with addAll but find max instead of sum
// Take them one at a time 👇
function findMax(...nums){
    console.log(nums.reduce((a,b) => a>b?a:b ));   
}

findMax(3,7,5,8,9)



// Challenge 1 — Destructuring:
// javascript
let villain = { title: "King of Curses", fingers: 20, domain: "Malevolent Shrine" };
// Destructure title and domain and print them
let {title,domain} = villain
console.log(title,domain);



// Challenge 2 — Spread:
// javascript
let part1 = [10, 20, 30];
let part2 = [40, 50, 60];
let extra = [70, 80, 90];
// Combine all three into one array called allNums using spread
let allNums = [...part1,...part2,...extra]
console.log(allNums);



// Quick challenge — rewrite this using a ternary:
// // javascript
// function checkPower(power) {
//   if (power >= 9000) {
//     return "Special Grade";
//   } else {
//     return "Normal";
//   }
// }
const checkPower = power => power>=9000 ? "is Special Grade" : "Normal"
console.log(checkPower(9001));



// Now try this — rewrite this .then()/.catch() code using async/await:
// javascript
let getFood = new Promise((resolve, reject) => {
  setTimeout(() => {
    let foodReady = true;
    if (foodReady) {
      resolve("Biriyani delivered!");
    } else {
      reject("Order cancelled!");
    }
  }, 2000);
});

// // Convert this to async/await:
// orderFood
//   .then(result => console.log(result))
//   .catch(error => console.log(error));
async function orderFood(){
    try{
        let result = await getFood
        console.log(result);
    }
    catch(error){
        console.log(error);
        
    }
}
orderFood()


// Challenge 1 — Easy:
// Create a promise called getScore that resolves after 1 second with "Your score is 95!" and handle it with async/await.
let getScore = new Promise((resolve,reject)=>{
  setTimeout(()=>resolve("Your Score is 95"),2000)
})

async function score() {
  try{
    let theScore = await getScore
    console.log(theScore);
  }
  catch(error){
    console.log(error);
    
  }
}

score()



// Challenge 2 — Medium:
// Create a promise called loginUser that:

// Takes 2 seconds
// If isValid = true → resolves with "Welcome Ashabh!"
// If isValid = false → rejects with "Invalid credentials!"

// Handle with async/await. Test both true and false.
let loginUser = new Promise((resolve,reject)=>{
  setTimeout(() => {
    let isValid = false
    if (isValid) {
      resolve("Welcome Ashabh")
    }
    else{
      reject("Invalid Credentials")
    }
  }, 2000);
})

async function login() {
  try {
    let user = await loginUser
    console.log(user);
    
  } catch (error) {
    console.log(error);
    
  }
}

login()


// Challenge 3 — Hard:
// Create two promises:

// getUser — resolves after 1 second with "User: Gojo"
// getScore — resolves after 2 seconds with "Score: 9900"

// Write ONE async function that awaits both and prints:
// User: Gojo
// Score: 9900
// Done!
let getUser = new Promise((resolve,reject)=>{
  setTimeout(()=>resolve("User: Gojo"),5000)
})

let getUserScore = new Promise((resolve,reject)=>{
  setTimeout(()=>resolve("Score: 9900"),8000)
})

async function task3() {
  try{
    let aUser = await getUser
    let aScore = await getUserScore
    console.log(aUser);
    console.log(aScore);
    console.log("Done!");
  }
  catch(error){
    console.log(error); 
  }
}

task3()