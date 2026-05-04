/* 
Task 1: Create the Order System
Create two arrays:
● The drinks array stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
● The pastry array stores three pastry orders (e.g., “Croissant”, “Muffin”,
“Bagel”).
*/

let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];

/*
Task 2: Log the number of drinks and number of pastries by using .length on each
row.
*/
console.log("The number of drinks are: " + drinks.length);
console.log("The number of pastries are: " + pastries.length);

/* 
Task 3: Access Orders Using Bracket Notation
Use bracket notation to log a specific drink and a specific pastry using
hardcoded numbers. For example, you might want to log the first drink and last
pastry. Do this for three combinations.
*/

console.log("Order 1: " + drinks[0] + " and " + pastries[1]);
console.log("Order 2: " + drinks[1] + " and " + pastries[0]);
console.log("Order 3: " + drinks[2] + " and " + pastries[2]);

/* 
Task 4: Access Orders Dynamically with Variables
*/

/* 
Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
dynamically adjusts to the number of items using .length.
*/

for (let i = 0; i < drinks.length; i++) {
    console.log (drinks[i]); // Logs each fruit in the array
}

/* 
Task 6: Add a New Order & Track Length
*/
drinks.push("Lemonade");
console.log(drinks.length);

pastries.push("Cupcakes");
console.log(pastries.length);