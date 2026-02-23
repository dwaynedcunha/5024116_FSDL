const readline = require("readline");

// Create interface for terminal input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Ask the user for a password
rl.question("Enter your password: ", (password) => {

  if (password.length === 6) {
    console.log("Valid Password");
  } else {
    console.log("Invalid Password");
  }

  rl.close();
});