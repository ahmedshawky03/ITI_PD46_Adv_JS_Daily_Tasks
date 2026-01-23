import { Rectangle } from './Rectangle.js';

export class Square extends Rectangle {
    static count = 0;

    constructor(side, color) {
        super(side, side, color);
        Square.count++;
    }

    toString() {
        return `Square [Side: ${this.width}, Area: ${this.CalcArea()}, Perimeter: ${this.CalcPerimeter()}, Color: ${this.color}]`;
    }

    static getCount() {
        return Square.count;
    }
}