import { Rectangle } from './Rectangle.js';
import { Square } from './Square.js';
import { Circle } from './Circle.js';
import { Car } from './Car.js';
import { EV } from './EV.js';

console.log("PART ONE: SHAPES");
const shapes = [
    new Rectangle(10, 20, "Red"),
    new Square(5, "Blue"),
    new Rectangle(4, 6, "Green"),
    new Square(10, "Yellow"),
    new Circle(7, 0, 0, "Purple")
];

console.log("--- Shape Details ---");
shapes.forEach(shape => {
    console.log(shape.toString());
});

console.log("\n--- Static Counters ---");
console.log(`Number of Rectangle objects: ${Rectangle.getCount()}`);
console.log(`Number of Square objects: ${Square.getCount()}`);


console.log("\nPART TWO: CARS");

const car1 = new Car("BMW", 120);
const car2 = new Car("Mercedes", 95);

console.log(`Created ${car1.name} with Serial: ${car1.serial}`);
console.log(`Created ${car2.name} with Serial: ${car2.serial}`);

console.log("\n--- Car 1 Actions ---");
car1.accelerate(); 
car1.brake();      

console.log("\n--- Car 2 Actions ---");
car2.accelerate(); 
car2.accelerate(); 
car2.brake();     

console.log("\n--- Static Car Stats ---");
Car.printStats();


console.log("\nPART THREE: EV");


const tesla = new EV("Tesla", 120, 23);

console.log("\n--- EV Actions ---");
tesla.accelerate();       
tesla.accelerate();       
tesla.brake();           
tesla.chargeBattery(90);  
tesla.accelerate();       