//! Part 1 

//? Create Person Object Contains the following Properties: ID:1, Name : ”Empty”  
const Person = {
    ID: 1,
    Name: "Empty"
};

//? - Create  Employee object which contains Salary property  with set and get using  defineProperty  and set  this value with bouns  20%  and make it’s prototype Person Object  
const Employee = Object.create(Person);

Object.defineProperty(Employee, "Salary", {
    get: function() {
        return this._salary;
    },
    set: function(val) {
        this._salary = val * 1.20; 
    },
    configurable: true,
    enumerable: true
});
Employee.Salary = 1000;

//? Create HREmployee object which contains location Property and make it’s Prototype Employee object: 

const HREmployee = Object.create(Employee);
HREmployee.location = "Alex";

//?  Test prototype chain in console for HREmployee and Employee objects 
console.log("HREmployee Salary :", HREmployee.Salary); 
console.log("HREmployee ID :", HREmployee.ID);         
console.log("HREmployee Name :", HREmployee.Name);     

//? Try to access person ID and Person Name using HREmployee object

HREmployee.ID = 101;
HREmployee.Name = "Sarah";

console.log("HREmployee ID :", HREmployee.ID);      
console.log("HREmployee Name:", HREmployee.Name);  

//? Define Name And ID Properties with values For HREmployee Object then test if it accessible with person object 
console.log("Person ID :", Person.ID);       
console.log("Person Name :", Person.Name); 

//? Define Age Property with Person Object and test if it accessible with HREmployee Object 
Person.Age = 45;
console.log("HREmployee Age (Inherited):", HREmployee.Age); 

//? -After Try previous ,try create the previous objects again but using defineProperties to create each object proporty


const Person2 = {};
Object.defineProperties(Person2, {
    ID: { value: 1, writable: true, enumerable: true },
    Name: { value: "Empty", writable: true, enumerable: true }
});


const Employee2 = Object.create(Person2);
Object.defineProperties(Employee2, {
    Salary: {
        get: function() { return this._salary; },
        set: function(val) { this._salary = val * 1.20; },
        configurable: true,
        enumerable: true
    },
    _salary: { value: 0, writable: true, enumerable: false } 
});

Employee2.Salary = 5000; 

console.log("Employee2 Salary :", Employee2.Salary); 


const HREmployee2 = Object.create(Employee2);
Object.defineProperties(HREmployee2, {
    location: { value: "Giza", writable: true, enumerable: true }
});


console.log("HREmployee2 Location:", HREmployee2.location);
console.log("HREmployee2 Salary:", HREmployee2.Salary); 
console.log("HREmployee2 ID:", HREmployee2.ID);         

//! Part 2

const createEmployee = (name, age, department, salary) => {
    let _privateSalary = salary; 

    return {
        name,
        age,
        department,
        get salary() {
            return _privateSalary;
        },
        set salary(newVal) {
            _privateSalary = newVal;
        },
        toString() {
            return `[Emp] Name: ${this.name}, Dept: ${this.department}, Salary: ${this.salary}`;
        }
    };
};

const employees = [
    createEmployee("Ahmed", 30, "IT", 5000),
    createEmployee("Abdelrahim", 45, "HR", 4000),
    createEmployee("Islam", 25, "IT", 6000),
    createEmployee("Nour", 35, "Sales", 7000)
];


employees.forEach(e => console.log(e.toString()));


// Q1
const nameExtractor = () => (emp) => emp.name;
const getName = nameExtractor();
console.log(`Q1: ${getName(employees[0])}`);

// Q2
const makeCounter = () => {
    let c = 0;
    return () => ++c;
};
const count = makeCounter();
console.log(`Q2: ${count()}, ${count()}, ${count()}`); 

// Q3
const clickTracker = () => {
    let clicks = 0;
    return () => `Clicked ${++clicks} times.`;
};
const btnClick = clickTracker();
console.log(`Q3: ${btnClick()}`);

// Q4 
const addFixed = (fixed) => (num) => fixed + num;
const addTen = addFixed(10);
console.log(`Q4: 5 + 10 = ${addTen(5)}`);

// Q5
const empTracker = () => {
    let total = 0;
    return () => ++total;
};
const track = empTracker();
track(); track(); track();
console.log(`Q5: Added Emp. Total: ${track()}`);

// Q6
const bonusApplicator = (x) => (emp) => emp.salary * (1 + x/100);
const calcBonus = bonusApplicator(50); 
console.log(`Q6: Ahmed with 50% bonus: ${calcBonus(employees[0])}`);

// Q7
const deptGreeter = (dept) => () => `Hello ${dept} Team!`;
const itGreet = deptGreeter("IT");
console.log(`Q7: ${itGreet()}`);

// Q8
const empNames = employees.map(e => e.name);
console.log(`Q8: Names: ${empNames.join(", ")}`);

// Q9
const highEarners = employees.filter(e => e.salary > 4500);
console.log(`Q9: >4500: ${highEarners.map(e => e.name).join(", ")}`);

// Q10
const totalSal = employees.reduce((acc, curr) => acc + curr.salary, 0);
console.log(`Q10: Total Salaries: ${totalSal}`);

// Q11
const pureRaise = (emp) => ({ ...emp, salary: emp.salary * 1.10 });
console.log(`Q11: Pure Raise: ${pureRaise(employees[0]).salary} vs Original: ${employees[0].salary}`);

// Q12
const newEmp = createEmployee("Eve", 22, "Intern", 2000);
const newEmpList = [...employees, newEmp];
console.log(`Q12: Old List Size: ${employees.length}, New List Size: ${newEmpList.length}`);

// Q13
const applyBonusHOF = (fn, arr) => arr.map(e => ({ name: e.name, bonusSalary: fn(e.salary) }));
console.log("Q13: Applied Bonus:", applyBonusHOF(s => s + 100, employees)[0]);

// Q14
const filterDept = (dept) => (emp) => emp.department === dept;
const itOnly = employees.filter(filterDept("IT"));
console.log(`Q14: IT Dept Only: ${itOnly.map(e => e.name)}`);

// Q15
const raisedEmployees = employees.map(e => ({
    ...e,
    salary: e.salary * 1.05
}));
console.log(`Q15: Original Salary: ${employees[0].salary}, Mapped Salary: ${raisedEmployees[0].salary}`);
