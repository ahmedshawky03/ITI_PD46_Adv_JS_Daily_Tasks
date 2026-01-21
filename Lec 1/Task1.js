//! TASK 1 - To-Do List Object
const todoList = {
  tasks: [], 

  addTask(task) {
    this.tasks.push(task);
    console.log(`Added: "${task}"`);
  },

  removeTask(taskName) {
    const index = this.tasks.indexOf(taskName);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      console.log(`Removed: "${taskName}"`);
    } else {
      console.log(`Task "${taskName}" not found.`);
    }
  },

  listTasks() {
    console.log("--- My To-Do List ---");
    if (this.tasks.length === 0) {
      console.log("(List is empty)");
    } else {
      this.tasks.forEach((task) => console.log(task));
    }
    console.log("---------------------");
  },
};

todoList.addTask("Learn JavaScript");
todoList.addTask("Go to the gym");
todoList.listTasks();

todoList.removeTask("Go to the gym");
todoList.listTasks();

//! Task 2 - Build user Profile Object


function createUser(name, age, street, city) {
  return {
    name: name,
    age: age,
    address: {
      street: street,
      city: city,
    },
    getFullAddress() {
      return `${this.address.street}, ${this.address.city}`;
    },
  };
}

const users = [
  createUser("Ahmed Shawky", 22, "17 Diab St", "Gleem"),
  createUser("Abdelrahim Ahmed", 21, "45 street", "Miami"),
  createUser("Islam Ashraf", 22, "2nd Abis", "Abis"),
  createUser("BODA", 35, "Sideibeshr", "Alex"),
  createUser("NOUR", 12, "Miami", "Alex"),
];

console.log("--- Original List ---");
console.log(users);

const sortedByName = [...users].sort((a, b) => a.name.localeCompare(b.name));
console.log("--- Sorted by Name ---");
console.log(sortedByName);

const sortedByAge = [...users].sort((a, b) => a.age - b.age);
console.log("--- Sorted by Age ---");
console.log(sortedByAge);


const usersOver24 = users.filter((user) => user.age > 24);
console.log("--- Filtered (Age > 24) ---");
console.log(usersOver24);


console.log("\nExample Address Check:");
console.log(`${users[0].name} lives at: ${users[0].getFullAddress()}`);