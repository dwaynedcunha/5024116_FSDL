const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Ask the first number
rl.question("Enter the first number: ", (input1) => {
  const num1 = Number(input1);

  if (isNaN(num1)) {
    console.log("Error: First input must be a valid number.");
    rl.close();
    return;
  }

  // Ask the second number
  rl.question("Enter the second number: ", (input2) => {
    const num2 = Number(input2);

    if (isNaN(num2)) {
      console.log("Error: Second input must be a valid number.");
      rl.close();
      return;
    }

    if (num2 === 0) {
      console.log("Error: Cannot divide by zero.");
      rl.close();
      return;
    }

    // Valid division
    console.log(`${num1} ÷ ${num2} = ${num1 / num2}`);
    rl.close();
  });
});