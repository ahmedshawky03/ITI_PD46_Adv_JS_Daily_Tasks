export class Car {
    // Private fields
    #serial;
    #name;
    #speed;

    static count = 0;

    constructor(name, speed) {
        this.#name = name;
        this.#speed = speed;
        // Generate Unique Random Serial
        this.#serial = Math.floor(Math.random() * 1000000) + 1;
        
        Car.count++;
    }

    // Getters needed for child classes or external reading
    get name() { return this.#name; }
    
    get speed() { return this.#speed; }
    set speed(val) { this.#speed = val; }

    get serial() { return this.#serial; }

    accelerate() {
        this.#speed += 10;
        console.log(`${this.#name} is going at ${this.#speed} km/h`);
    }

    brake() {
        this.#speed -= 5;
        console.log(`${this.#name} is going at ${this.#speed} km/h`);
    }

    // Static method to print total cars
    static printStats() {
        console.log(`Total Cars Created: ${Car.count}`);
    }
}