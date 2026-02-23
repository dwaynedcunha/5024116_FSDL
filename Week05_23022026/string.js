const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a string: ", (input) => {

  if (input.length === 8) {
    console.log("Valid String");
  } else {
    console.log("Invalid String");
  }

  rl.close();
});