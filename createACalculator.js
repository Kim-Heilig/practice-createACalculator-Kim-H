/** @format */

// /** @format */

// Step-by-Step Tasks: 1. Write a function for each operation listed above using the Math module.
// 2. Test each function with sample inputs to ensure it works as intended.
// 3. Combine the individual functions into a single "calculator" program where the user can select an operation and input the required values.
// 4. Test the calculator by performing the following:
// ● Find the absolute value of -45.67.
// ● Raise 5 to the power of 3.
// ● Calculate the square root of 144.
// ● Determine the largest and smallest values from [3, 78, -12, 0.5, 27].
// ● Generate a random number between 1 and 50.

// Scenario: You are building a calculator for an online math game. The
// calculator must include functionality to perform the following:
// ● Absolute Value Calculation: Given any number, return its absolute
// value.

function absoluteValueCalculation(num) {
  return Math.abs(num);
}
console.log("Absolute Calculator Example: ");
console.log(absoluteValueCalculation(4.87)); // expected 4.87, Math.abs takes any number and indicates the absolute value of that number.
console.log(absoluteValueCalculation(0));
console.log(absoluteValueCalculation(-45.67));

// ● Power Calculation: Calculate and return the value of a base raised to a specific power.

function powerCalculation(num, num2) {
  return Math.pow(num, num2);
}

console.log("Power Calculator Example: ");
console.log(powerCalculation(4, 10)); // Math.pow raises a number to a specified power
console.log(powerCalculation(1, 2));
console.log(powerCalculation(0, 1));
console.log(powerCalculation(5, 3));

// ● Square Root Finder: Calculate the square root of a number.

function squareRootCalculator(num) {
  return Math.sqrt(num);
}

console.log("Square Root Calculator Example: ");
console.log(squareRootCalculator(4));
console.log(squareRootCalculator(10));
console.log(squareRootCalculator(144));

// ● Maximum and Minimum Finder: From a given set of numbers, determine the largest and smallest values.

// I created a function that takes an array (the instructions called for a set of numbers).  The return did the following:  Identified the smallest value by using Math.min and searching each element in the array by using the spread operator.  It then did hte same for the largest value using Math.max and the spread operator.  I called the function and printed it to the console, providing a random array of numbers.

function MaxAndMin(numArray) {
  return `Smallest value: ${Math.min(...numArray)} \nLargest value: ${Math.max(
    ...numArray)}`;
}

console.log("Maximum and Minimum Finder Example: ");
console.log(MaxAndMin([13, 4, 1, 8, 200]));
console.log(MaxAndMin([13, 4, 1, 8, -200, 18.37]));


// ● Random Number Generator: Generate a random integer within a specified range.
// I created a random number generator between two numbers.  The Math.random() function will generate a float (number with a decimal) between 0 to .999999.  I started by multiplying this random float below 1 by the difference between the two numbers (so I can have the range of numbers between the two) and I added one.  I added one so that the number would be above one.  I then added the minimum number so that the range would start at the base (instead of at 1).  This will yield a number with a decimal.  It could even be over the maximum number depending on what the random generated number was (it could be decimals over the maximum number).  Math.floor will make the randomly generated number that was altered back to an integer, thereby eliminating the overage but staying inclusive to maxNum.

function randomNumber(minNum, maxNum){
  return Math.floor(Math.random() * (maxNum - minNum + 1) + minNum);
}

console.log("Random Number Generator: ");
console.log(randomNumber(8, 20));
console.log(randomNumber(1, 50));


// ● Custom Rounding: Round a number to a specified number of decimal places.
A function that takes the original number and the number of decimal places desired. 
// This rounds the number to the specified decimal places by: shifting the decimal right by the desired number of places, rounding to eliminate excess digits, then shifting the decimal back to its original position.

function roundPastDecimal(originalNum, decimalPlace){
   originalNum = originalNum * Math.pow(10, decimalPlace);
   originalNum = Math.round(originalNum);
   originalNum = originalNum / Math.pow(10, decimalPlace);
  return originalNum;
};

console.log (roundPastDecimal(329.1234905, 2));
console.log(roundPastDecimal(329.1234905, 3));
console.log(roundPastDecimal(329.1234905, 4));
console.log(roundPastDecimal(23.67891, 2));


