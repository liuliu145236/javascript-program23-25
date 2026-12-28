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

// The three extra services and their price. Each one is paid once.
const SERVICE_NAMES = ["GPS Navigation", "Child Seat", "Insurance"];
const SERVICE_PRICES = [10, 8, 15];

// Discount rule: $20 off when the car total is $300 or more.
const DISCOUNT_THRESHOLD = 300;
const DISCOUNT_AMOUNT = 20;

// Ask how many of each car, one question at a time.
function askVehicles(index, quantities, callback) {
  // All cars are asked, so we can go on with the answers.
  if (index === VEHICLE_NAMES.length) {
    callback(quantities);
    return;
  }
  rl
.question("How many " + VEHICLE_NAMES[index] + "s? ", function (answer) {
    quantities
.push(Number(answer));
    askVehicles(index + 1, quantities, callback);
  });
}

// Ask about each service. 1 means yes and 0 means no.
function askServices(index, chosen, callback) {
  // All services are asked.
  if (index === SERVICE_NAMES.length) {
    callback(chosen);
    return;
  }
  rl
.question("Do you want " + SERVICE_NAMES[index] + "? (1=Yes, 0=No): ", function (answer) {
    // Keep true when the answer is 1, so it is easy to use later.
    chosen
.push(Number(answer) === 1);
    askServices(index + 1, chosen, callback);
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
      rentalTotal 
= rentalTotal + lineCost;
    }

    // The money for the services starts at 0.
    const serviceCosts = [];
    let serviceTotal = 0;
    for (let i = 0; i < SERVICE_NAMES.length; i++) {
      serviceCosts
.push(0);
      serviceTotal 
= serviceTotal + 0;
    }

    // Give the discount only when the car total is big enough.
    let discount = 0;
    if (rentalTotal >= DISCOUNT_THRESHOLD) {
      discount 
= DISCOUNT_AMOUNT;
    }

    // Money to pay = cars + services - discount.
    const finalAmount = rentalTotal + serviceTotal - discount;

    // Show the receipt.
    console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");
    for (let i = 0; i < VEHICLE_NAMES.length; i++) {
      console.log(
        VEHICLE_NAMES[i] + ": " + quantities[i] + " x $" + VEHICLE_PRICES[i] +
        " x " + days + " days = $" + vehicleCosts[i]
      );
    }

    // One line for each service, even the ones not chosen.
    console.log("\nAdditional Services:");
    for (let i = 0; i < SERVICE_NAMES.length; i++) {
      console.log(SERVICE_NAMES[i] + ": $" + serviceCosts[i]);
    }

    console.log("\n-----------------------------------");
    console.log("Vehicle rental total: $" + rentalTotal);
    console.log("Additional services: $" + serviceTotal);
    console.log("Discount: $" + discount);
    console.log("Final amount: $" + finalAmount);
    console.log("-----------------------------------");

    // Ask for the money, then show the change.
    rl
.question("\nEnter payment amount: ", function (answer) {
      const payment = Number(answer);
      // Change = money paid - money to pay.
      const change = payment - finalAmount;

      console.log("Payment received: $" + payment);
      console.log("Change: $" + change);

      // Ask about the three services.
      askServices(0, [], function (serviceChosen) {
        let lateTotal = 0;
        for (let i = 0; i < SERVICE_NAMES.length; i++) {
          if (serviceChosen[i]) {
            lateTotal 
= lateTotal + SERVICE_PRICES[i];
          }
        }

        console.log("Additional services: $" + lateTotal);
        console.log("\nThank you for choosing CityDrive!");

        // Close readline so the program can stop.
        rl
.close();
      });
    });
  });
});