"use strict";
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
const myCar = new Car("Toyota", "Corolla", 2024);
console.log(`Make: ${myCar.make}`);
console.log(`Model: ${myCar.model}`);
console.log(`Year: ${myCar.year}`);
myCar.start();
