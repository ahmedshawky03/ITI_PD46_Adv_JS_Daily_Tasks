import { Shape } from './Shape.js';

export class Rectangle extends Shape {

    #width;
    #height;
    

    static count = 0;

    constructor(width, height, color) {
        super(color);
        this.width = width;   
        this.height = height; 
        
 
        Rectangle.count++;
    }


    set width(value) {
        if (value <= 0) {
            console.log("Error: Width must be greater than 0");
            this.#width = 1; 
        } else {
            this.#width = value;
        }
    }

    get width() { return this.#width; }

    set height(value) {
        if (value <= 0) {
            console.log("Error: Height must be greater than 0");
            this.#height = 1; 
        } else {
            this.#height = value;
        }
    }

    get height() { return this.#height; }

    CalcArea() {
        return this.#width * this.#height;
    }

    CalcPerimeter() {
        return 2 * (this.#width + this.#height);
    }

    toString() {
        return `Rectangle [Width: ${this.#width}, Height: ${this.#height}, Area: ${this.CalcArea()}, Perimeter: ${this.CalcPerimeter()}, Color: ${this.color}]`;
    }

    static getCount() {
        return Rectangle.count;
    }
}