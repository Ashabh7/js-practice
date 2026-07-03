// =====================
// REDUCE
// =====================

//Find Total
let nums = [5, 5, 5];
let total = nums.reduce((a,b)=>{
    return a+b
},0)
console.log(total);

//Multiply All
let nums2 = [2, 3, 4];
let multi = nums2.reduce((a,b)=>{
    return a*b
},1)
console.log(multi);

//Total Pricing
let cart = [
  { item: "burger", price: 100 },
  { item: "cola", price: 50 },
  { item: "fries", price: 80 }
];

let price1 = cart.reduce((a,b)=>{
    return a + b.price
},0)
console.log("Total = " + price1);


//Total above 100
let cart2 = [
  { item: "burger", price: 100 },
  { item: "cola", price: 50 },
  { item: "steak", price: 300 }
];

let abv100 = cart2.reduce((a,b)=>{
    if (b.price>100){
        return a+b.price
    }
    else return a
    
},0)
console.log("Above 100 = " + abv100);


//Count Burger
let orders = ["cola","burger", "cola", "burger", "fries", "burger"];

let count = orders.reduce((a,b)=>{
    if (b === "burger"){
    return a + 1
    }
    else return a
},0)
console.log(count);


//Replace filter + map using reduce
//above 100
let products = [
  { name: "burger", price: 100 },
  { name: "cola", price: 50 },
  { name: "steak", price: 300 }
];

let replace = products.reduce((a, b) => {
  if (b.price > 100) {
    a.push(b);
  }
  return a;
}, []);

console.log(replace);


//Replace filter + map using reduce
//above 100

let products2 = [
  { name: "burger", price: 100 },
  { name: "cola", price: 50 },
  { name: "steak", price: 300 },
  { name: "pizza", price: 200 }
];

let abv2 = products2.reduce((a,b)=>{
    if (b.price>100){
       a.push(b.name)
    }
    return a
},[])
console.log(abv2);


//no.of things each
let orders1 = ["burger", "cola", "burger", "fries", "cola", "burger"];
 let each = orders1.reduce((a,b)=>{
  if (b === 'burger' || b === 'cola' || b === "fries"){
    return b + " :"+ 1
  }
  else return a
 },{})
 console.log(each);
 
