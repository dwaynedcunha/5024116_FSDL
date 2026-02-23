const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter array elements separated by space: ", (input) => {
  // Split input by spaces into an array
  const arr = input.trim().split(" ");

  // Check array length
  if (arr.length === 5) {
    console.log("Valid Array");
  } else {
    console.log("Invalid Array");
  }

  rl.close();
});