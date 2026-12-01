const fs = require("fs");

console.log("1. Starting to read file...");

fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) {
    return console.log("Error:", err);
  }

  console.log("2. File contents:");
  console.log(data);
});

console.log("3. Done!");
