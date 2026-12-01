const fs = require("fs/promises");

async function run() {
  try {
    const data = await fs.readFile("example.txt", "utf8");
    console.log("File contents:", data);
  } catch (err) {
    console.log("Error:", err);
  }
}

run();
