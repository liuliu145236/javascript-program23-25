// Use readline so we can ask questions and read the answers.
const readline = require("readline");

// Connect the input (keyboard) and the output (screen).
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// The five car names and the price of each car for one day.
const VEHICLE_NAMES = ["Small Car", "Sedan", "SUV", "Luxury Car", "Van"];
const VEHICLE_PRICES = [45, 60, 85, 120, 100];

// Ask how many of each car, one question at a time.
function askVehicles(index, quantities, callback) {
  // All cars are asked, so we can go on with the answers.
  if (index === VEHICLE_NAMES.length) {
    callback(quantities);
    return;
  }
  rl
.question("How many " + VEHICLE_NAMES[index] + "s? ", function (answer) {
    // Number() changes the text answer into a number.
    quantities
.push(Number(answer));
    // Then ask about the next car.
    askVehicles(index + 1, quantities, callback);
  });
}

// ---------------------------------------------------- main part
console.log("Welcome to CityDrive Car Rental!\n");

askVehicles(0, [], function (quantities) {
  // Ask how many days the customer wants the cars.
  rl
.question("How many days do you want to rent? ", function (answer) {
    const days = Number(answer);

    // Cost of one car type = how many x price for one day x days.
    const vehicleCosts = [];
    let rentalTotal = 0;
    for (let i = 0; i < VEHICLE_NAMES.length; i++) {
      const lineCost = quantities[i] * VEHICLE_PRICES[i] * days;
      vehicleCosts
.push(lineCost);
      // Add this car cost to the total.
      rentalTotal 
= rentalTotal + lineCost;
    }

    // Show the receipt, one line for each car.
    console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");
    for (let i = 0; i < VEHICLE_NAMES.length; i++) {
      console.log(
        VEHICLE_NAMES[i] + ": " + quantities[i] + " x $" + VEHICLE_PRICES[i] +
        " x " + days + " days = $" + vehicleCosts[i]
      );
    }
    console.log("Vehicle rental total: $" + rentalTotal);

    // Ask for the money, then show the change.
    rl
.question("\nEnter payment amount: ", function (answer) {
      const payment = Number(answer);
      // Change = money paid - money to pay.
      const change = payment - rentalTotal;

      console.log("Payment received: $" + payment);
      console.log("Change: $" + change);
      console.log("\nThank you for choosing CityDrive!");

      // Close readline so the program can stop.
      rl
.close();
    });
  });
});