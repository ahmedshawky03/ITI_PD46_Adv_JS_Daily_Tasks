import { Car } from './Car.js';

export class EV extends Car {
    #charge;

    constructor(name, speed, charge) {
        super(name, speed);
        this.#charge = charge;
    }

    chargeBattery(chargeTo) {
        this.#charge = chargeTo;
        console.log(`${this.name} battery charged to ${this.#charge}%`);
    }

    // Override Accelerate
    accelerate() {
        // Increase speed by 20 (using setter)
        this.speed = this.speed + 20;
        // Decrease charge by 1%
        this.#charge -= 1;
        
        console.log(`${this.name} going at ${this.speed} km/h, with a charge of ${this.#charge}%`);
    }
}