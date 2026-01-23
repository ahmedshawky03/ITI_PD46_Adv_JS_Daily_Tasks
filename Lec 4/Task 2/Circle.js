import { Shape } from './Shape.js';

export class Circle extends Shape {
    // Private fields
    #radius;
    #x;
    #y;

    constructor(radius, x, y, color) {
        super(color);
        this.#radius = radius;
        this.#x = x;
        this.#y = y;
    }

    // Getters and Setters
    get radius() { return this.#radius; }
    set radius(val) { this.#radius = val; }

    get x() { return this.#x; }
    set x(val) { this.#x = val; }

    get y() { return this.#y; }
    set y(val) { this.#y = val; }

    CalcArea() {
        return Math.PI * this.#radius * this.#radius;
    }

    toString() {
        return `Circle [Radius: ${this.#radius}, Center: (${this.#x}, ${this.#y}), Area: ${this.CalcArea().toFixed(2)}, Color: ${this.color}]`;
    }
}