const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter 5 array elements separated by space: ", (input) => {
  // Split input by spaces into an array
  const arr = input.trim().split(/\s+/); // handles multiple spaces

  // Check array length
  if (arr.length === 5) {
    console.log("Valid Array:", arr);
  } else {
    console.log("Invalid Array. You must enter exactly 5 elements.");
  }

  rl.close();
});