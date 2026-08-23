// =====================
// FIND
// =====================

let characters = [
  { name: "Gojo", power: 9900 },
  { name: "Sukuna", power: 9800 },
  { name: "Yuji", power: 8500 },
  { name: "Megumi", power: 8200 },
  { name: "Nobara", power: 7900 },
  { name: "Nanami", power: 8800 },
];

//Power above 8700
let power = characters.find((num)=>{
  return num.power>=8700
})
console.log(power);


//whose name is exactly "Megumi"
let megumi = characters.find((num)=>{
  return num.name === 'Megumi'
})
console.log(megumi);

//Find the first number greater than 10.
let numbers = [5, 12, 8, 130, 44];

let gt10 = numbers.find((num)=>{
  return num>10 
})
console.log(gt10);

//Find the first product that costs more than 20000.
let products = [
  { name: "Phone", price: 15000 },
  { name: "Laptop", price: 55000 },
  { name: "Tablet", price: 25000 },
  { name: "Watch", price: 8000 },
];

let mt20000 = products.find((num)=>{
  return num.price>20000
})
console.log(mt20000);

// Find the first character from "Tokyo" with power above 8000.
let jjkChars = [
  { name: "Gojo", power: 9900, village: "Tokyo" },
  { name: "Sukuna", power: 9800, village: "Sendai" },
  { name: "Yuji", power: 8500, village: "Tokyo" },
  { name: "Megumi", power: 8200, village: "Tokyo" },
  { name: "Nobara", power: 7900, village: "Morioka" },
];

let place = jjkChars.find((char)=>{
  return char.power>8000 && char.village === 'Tokyo'
})
console.log(place);


// =====================
// INCLUDES
// =====================

//Check if "Levi" is in the array and print "Found!" or "Not found!"
let students = ["Eren", "Levi", "Mikasa", "Erwin", "Thorfinn"];

if (students.includes('Levi')){
  console.log("Found");
}
else
  console.log('Not Found');
  
//Check if 8200 exists in the array and print "Power level found!" or "Power level not found!" 
let powers = [9900, 9800, 8500, 8200, 7900, 8800];

if (powers.includes(8200)){
  console.log("Power level found!");
}
else
  console.log("Power level not found!");
  
//Check if a user exists
let users = ["eren", "levi", "mikasa", "armin"];

if (users.includes('levi')){
  console.log("Found Levi");
}
if(users.includes('zoro')){
  console.log('Zoro Exist');
}
else console.log("Zoro Doesnt Exist");

//Food check
let orders = ["alfaham", "burger", "broast"];

if (orders.includes('broast')){
  console.log("Cooking Broast");
}
else console.log("Item Not Available");

//Case Sensitivity
let cart = ["cola", "fries", "burger"];

let lowerCart = cart.map((char)=>char.toLowerCase)

if (lowerCart.includes('FRIES')){
  console.log('FRIES');
}

//Mixed Ones
let items = ["cola", "burger", "pizza"];
let search = "PIZZA";

if (items.includes(search.toLowerCase())){
    console.log("Pizza Found");
}
else console.log("Not Found");

//
let numbers2 = [1, 2, 3, 4];
let three= "3"

if (numbers2.includes(Number(three))){
  console.log("Found 3");
}
else console.log("Not Found 3");

//
let prices = [100, 200, 300];
let input = "200";

if (prices.includes(Number(input))){
  console.log("Found 200");
}

//
let data = ["1", "2", "3"];
let input2 = 2;

if(data.includes(input2.toString())){
  console.log("Found 2 by changing to String");
}



let player = {
  name: "Levi",
  rank: "Captain",
  kills: 89
};

let key = "name";

console.log(player.key);    // ?
console.log(player[key]);   // ?
console.log(player["kills"]);
console.log(player.rank);
