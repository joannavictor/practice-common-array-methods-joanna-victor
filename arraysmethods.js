
/*
Task 1: Create the Order System
Create a multi-dimensional array called orders with two rows:
● The first row stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
● The second row stores three pastry orders (e.g., “Croissant”, “Muffin”, “Bagel”).
*/

const orders = [
  ["Latte", "Tea", "Espresso"],   // Drink orders
  ["Croissant", "Muffin", "Bagel"] // Pastry orders
];

// Log the entire orders array
console.log("Orders:", orders);

//Task 2: Log the number of drinks and number of pastries by using .length on each row.
console.log("Number of Drink Orders:", orders[0].length);
console.log("Number of Pastry Orders:", orders[1].length);

/*
Task 3: Access Orders Using Bracket Notation
Use bracket notation to log a specific drink and a specific pastry using
hardcoded numbers. For example, you might want to log the first drink and last
pastry. Do this for three combinations.
*/
console.log("First Drink:", orders[0][0]);       // Latte
console.log("Last Pastry:", orders[1][2]);      // Bagel
console.log("Second Drink:", orders[0][1]);     // Tea
console.log("Second Pastry:", orders[1][1]);    // Muffin
console.log("Third Drink:", orders[0][2]);      // Espresso
console.log("First Pastry:", orders[1][0]);     // Croissant            

/*
Task 4 
Task 4: Access Orders Dynamically with Variables
*/      
const drinkRow = 0;      // Row index for drinks
const pastryRow = 1;     // Row index for pastries
const firstItem = 0;     // Index for first item
const secondItem = 1;    // Index for second item
const thirdItem = 2;     // Index for third item

console.log("Dynamic First Drink:", orders[drinkRow][firstItem]);       // Latte
console.log("Dynamic Second Pastry:", orders[pastryRow][secondItem]);   // Muffin
console.log("Dynamic Third Drink:", orders[drinkRow][thirdItem]);       // Espresso


/*
Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
dynamically adjusts to the number of items using .length.
*/
for (let i = 0; i < orders[0].length; i++) {
  console.log("Drink Item:", orders[0][i]);
}
/*

/*
Task 6: Add a New Order & Track Length
Suppose a new order has been placed: a customer ordered a flat white. Add “flat
white” to the drinks category dynamically. Log the updated number of drinks after
the addition.
Declare two variables and use them with bracket notation to log the selected order
dynamically.

*/
orders[0].push("Flat White");
console.log("Updated Number of Drink Orders:", orders[0].length);

const drinkIndex = 3; // Index for "Flat White"
const pastryIndex = 0; // Index for "Croissant"

console.log("Selected Drink Order:", orders[0][drinkIndex]);
console.log("Selected Pastry Order:", orders[1][pastryIndex]);

