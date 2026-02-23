const args = process.argv.slice(2);

try {
  if (args.length < 2) {
    throw new Error("Please provide two numbers.");
  }

  const num1 = Number(args[0]);
  const num2 = Number(args[1]);

  if (isNaN(num1) || isNaN(num2)) {
    throw new Error("Both inputs must be valid numbers.");
  }

  if (num2 === 0) {
    throw new Error("Cannot divide by zero.");
  }

  console.log("Result:", num1 / num2);

} catch (error) {
  console.error("Error:", error.message);
}