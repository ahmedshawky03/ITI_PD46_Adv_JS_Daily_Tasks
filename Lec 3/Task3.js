//! Part 1 


function Shape(color) {
    if (this.constructor === Shape) {
        throw new Error("Cannot instantiate abstract class Shape");
    }
    this.color = color;
}


Shape.prototype.PrintColor = function() {
    console.log("Color: " + this.color);
};

Shape.prototype.CalcArea = function() {
    return 0;
};

Shape.prototype.CalcPerimeter = function() {
    return 0;
};

Shape.prototype.toString = function() {
    return "Shape [Color: " + this.color + "]";
};


function Rect(width, height, color) {
    Shape.call(this, color);
    
    this.width = width;
    this.height = height;

    Rect.count++;
}


Rect.prototype = Object.create(Shape.prototype);
Rect.prototype.constructor = Rect;


Rect.count = 0;

Rect.getCount = function() {
    return Rect.count;
};


Rect.prototype.CalcArea = function() {
    return this.width * this.height;
};

Rect.prototype.CalcPerimeter = function() {
    return 2 * (this.width + this.height);
};

Rect.prototype.toString = function() {
    return "Rect [Width: " + this.width + ", Height: " + this.height + 
           ", Area: " + this.CalcArea() + ", Perimeter: " + this.CalcPerimeter() + 
           ", Color: " + this.color + "]";
};




function Square(side, color) {

    Rect.call(this, side, side, color);
    

    Square.count++;
}


Square.prototype = Object.create(Rect.prototype);
Square.prototype.constructor = Square;

Square.count = 0;
Square.getCount = function() {
    return Square.count;
};

Square.prototype.toString = function() {
    return "Square [Side: " + this.width + 
           ", Area: " + this.CalcArea() + ", Perimeter: " + this.CalcPerimeter() + 
           ", Color: " + this.color + "]";
};


var shapes = [
    new Rect(10, 20, "Red"),
    new Square(5, "Blue"),
    new Rect(4, 6, "Green"),
    new Square(10, "Yellow")
];

shapes.forEach(function(shape) {
    console.log(shape.toString());
});

console.log("Number of Rect objects created: " + Rect.getCount()); 
console.log("Number of Square objects created: " + Square.getCount());



//! Part 2


function Car(name, speed) {
    this.name = name;
    this.speed = speed;
}


Car.prototype.accelerate = function() {
    this.speed += 10;
    console.log('`' + this.name + '`' + " is going at " + this.speed + " km/h");
};


Car.prototype.brake = function() {
    this.speed -= 5;
    console.log('`' + this.name + '`' + " is going at " + this.speed + " km/h");
};


var car1 = new Car("BMW", 120);
var car2 = new Car("Mercedes", 95);

car1.accelerate(); 
car1.brake();      
car2.accelerate(); 
car2.accelerate(); 
car2.brake();      


//! Part 3

function EV(name, speed, charge) {
    Car.call(this, name, speed);
    this.charge = charge;
}

EV.prototype = Object.create(Car.prototype);
EV.prototype.constructor = EV;

EV.prototype.chargeBattery = function(chargeTo) {
    this.charge = chargeTo;
    console.log('`' + this.name + '`'+ " battery charged to " + this.charge + "%");
};


EV.prototype.accelerate = function() {
    this.speed += 20;
    this.charge -= 1;
    console.log('`' + this.name + '`'+ " going at " + this.speed + " km/h, with a charge of " + this.charge + "%");
};



var tesla = new EV("Tesla", 120, 23);

tesla.accelerate();     
tesla.accelerate();      
tesla.brake();           
tesla.chargeBattery(90); 
tesla.accelerate();      