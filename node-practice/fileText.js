const fs = require('fs')

//Write to a file and craetes a file too
fs.writeFileSync('text.txt', 'Hello from Node.js\nSiuu')
console.log("File Written");

//Read From a File
const data = fs.readFileSync('text.txt', 'utf-8')
console.log(data);

