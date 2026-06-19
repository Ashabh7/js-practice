let name = "Muhammed Ashabh KP"
let age = "23"
let city = "Kannur"
let country = "India"
console.log("i am "+name+","+age+" Years Old, Living In "+city+" From "+country);


let num1 =3
let num2 =7
console.log(num1,num2);
console.log("+ ",num1+num2);
console.log("- ",num1-num2);
console.log("* ",num1*num2);
console.log("/ ",num1/num2);
console.log("% ",(num1*100)/num2);


let price=299
console.log("The Price is ",price);
console.log("After The 18% Tax, The Amount is ",(price=price+(price*18)/100));


let firstName="Eren"
let lastName="Jeager"
console.log(firstName+" "+lastName);


let score=77
console.log(score,"After "+(score+10));


let a=3
let b=7
let temp=0
console.log("A="+a+" B="+b);
temp=a
a=b
b=temp
console.log("After Swapping");
console.log("A="+a+" B="+b);


const blah = {nname:"Eren"}
console.log(blah.nname);
console.log("After Changing the value");
blah.nname = "Levi"
console.log(blah.nname);


//comeback
let prices = [500, 1200, 800, 300, 1500];

let me = prices.reduce((sum,num)=>{
    return sum+num
})

console.log(me);



let characters = [
  { name: "Gojo", power: 9900 },
  { name: "Sukuna", power: 9800 },
  { name: "Yuji", power: 8500 },
  { name: "Megumi", power: 8200 },
  { name: "Nobara", power: 7900 },
];

let powers = characters.reduce((sum,num)=>{
    return sum + num.power
},0)

console.log(powers);



let orders = [250, 500, 150, 800, 300];

let total = orders.reduce((highest, num) => {
  if (num > highest) {
    return num;
  } else {
    return highest;
  }
}, 0);
console.log(total);



// Now try this — create an object for yourself with these properties:

// name
// age
// city
// job

// And console.log each property using dot notation 👇

let the = {name:"Ashabh", age:23,city:"Tly",job:"Manager"}

console.log(the.name);
console.log(the.age);
console.log(the.city);
console.log(the.job);

the.job = "Mern Developer"
console.log(the.job);
the.isLearning = true
console.log(the.isLearning);

console.log(the);

delete the.city


// create a JJK character object with:

// name
// power
// ability as a nested object with:
// primary — their main technique
// domain — their domain expansion name
// Console.log the domain property 👇

let jjkc = {name:"Gojo",power:9900,ability:{primary:"Limitless",domain:"Infinte Void"}}

console.log(jjkc);
console.log(jjkc.ability.domain);


// Now a coding challenge — given this array of objects:
// javascriptlet jjk = [
//   { name: "Gojo", power: 9900, grade: "Special" },
//   { name: "Sukuna", power: 9800, grade: "Special" },
//   { name: "Yuji", power: 8500, grade: "First" },
//   { name: "Megumi", power: 8200, grade: "First" },
//   { name: "Nobara", power: 7900, grade: "Second" },
// ];
// Do all three in one go:

// filter only "Special" grade characters
// map them to return "[name] is a Special Grade Sorcerer"
// Console.log the result

let jjk = [
  { name: "Gojo", power: 9900, grade: "Special" },
  { name: "Sukuna", power: 9800, grade: "Special" },
  { name: "Yuji", power: 8500, grade: "First" },
  { name: "Megumi", power: 8200, grade: "First" },
  { name: "Nobara", power: 7900, grade: "Second" },
];

let final = jjk.filter((spec)=>{
  return spec.grade === "Special"
})
.map((spec)=>{
   return spec.name + " is Special Grade"
})

console.log(final);



// Now you try — loop through this object and print both key AND value:

// javascript
// let sukuna = { name: "Sukuna", power: 9800, grade: "Special", fingers: 20 };
// Output should look like:

// name: Sukuna
// power: 9800
// grade: Special
// fingers: 20
// 👇

let sukuna = { name: "Sukuna", power: 9800, grade: "Special", fingers: 20 };
for(let key in sukuna){
    console.log(key+" : "+ sukuna[key]);
    
}

let gojo = { name: "Gojo", power: 9900, grade: "Special", fingers: 10,
  attack: function(){
    return "I am The Honoured One " + gojo.name + " and i Uses Hollow Purple,and my Power is "+gojo.power
  }
 };


 console.log(gojo);
  for (let kei in gojo){
  console.log(kei + " : "+gojo[kei]);
  
 }


 let btn = document.querySelector("#btn");
 btn.addEventListener("click", function(){
  let tit = document.querySelector("#title")
  tit.textContent = "Hello, Ashabh"
 })
 console.log(btn);
 