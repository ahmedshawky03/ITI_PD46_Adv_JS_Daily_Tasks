export class Shape {
    #color;

    constructor(color) {
        if (new.target === Shape) {
            throw new Error("Cannot instantiate abstract class Shape");
        }
        this.#color = color;
    }


    get color() {
        return this.#color;
    }

    set color(value) {
        this.#color = value;
    }

    PrintColor() {
        console.log(`Color: ${this.#color}`);
    }


    CalcArea() {
        return 0;
    }

    CalcPerimeter() {
        return 0;
    }

    toString() {
        return `Shape [Color: ${this.#color}]`;
    }
}