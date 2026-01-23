//! Part 1 
let numbers = [12, 75, 3, 99, 45, 60, 8];

let ascending = [...numbers].sort((a, b) => a - b);
console.log("Ascending:", ascending);

let descending = [...numbers].sort((a, b) => b - a);
console.log("Descending:", descending);

let filtered = numbers.filter(num => num > 50);
console.log("Numbers > 50:", filtered);

let maxNum = Math.max(...numbers);
let minNum = Math.min(...numbers);
console.log(`Max: ${maxNum}, Min: ${minNum}`);

//! Part 2

function calculate(operator, ...nums) {
    let result;

    switch (operator) {
        case "sum":
            result = nums.reduce((acc, val) => acc + val, 0);
            break;
        case "multiply":
            result = nums.reduce((acc, val) => acc * val, 1);
            break;
        case "subtract":
            result = nums.reduce((acc, val) => acc - val);
            break;
        case "divide":
            result = nums.reduce((acc, val) => acc / val);
            break;
        default:
            console.log("Invalid operator");
            return;
    }

    console.log(`result of ${operator} operation for ${nums} is ${result}`);
}

calculate("sum", 3, 1, 6, 3); 
calculate("multiply", 3, 1, 6, 3);
calculate("subtract", 3, 1, 6, 3);
calculate("divide", 3, 1, 6, 3);


//! Part 3

// Taking values (for demo, hardcoded — in real case, could be from prompt or form)
const project = {
    projectId: 101,
    projectName: "PD 9 Months Program",
    duration: "9 months",
    printData: function () {
        console.log(`Project ID: ${this.projectId}, Name: ${this.projectName}, Duration: ${this.duration}`);
    }
};

project.printData();





















