const fs = require("fs");

console.log("1. Starting to read file...");

const data = fs.readFileSync("example.txt", "utf8");

console.log("2. File contents:");
console.log(data);

console.log("3. Done!");
