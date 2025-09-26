// Expt4.1: CLI Employee Management System using Node.js and Arrays

const readline = require("readline");

// Create interface for user input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Employee list (in-memory array)
let employees = [];

// Show menu options
function showMenu() {
  console.log("\n--- Employee Management System ---");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Remove Employee by ID");
  console.log("4. Exit");

  rl.question("Choose an option: ", (choice) => {
    switch (choice.trim()) {
      case "1":
        addEmployee();
        break;
      case "2":
        listEmployees();
        break;
      case "3":
        removeEmployee();
        break;
      case "4":
        console.log("Exiting... Goodbye!");
        rl.close();
        break;
      default:
        console.log("Invalid choice! Please try again.");
        showMenu();
    }
  });
}

// Add a new employee
function addEmployee() {
  rl.question("Enter Employee ID: ", (id) => {
    rl.question("Enter Employee Name: ", (name) => {
      employees.push({ id, name });
      console.log(`Employee added: ID=${id}, Name=${name}`);
      showMenu();
    });
  });
}

// List all employees
function listEmployees() {
  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    console.log("\nEmployee List:");
    employees.forEach((emp, index) => {
      console.log(`${index + 1}. ID=${emp.id}, Name=${emp.name}`);
    });
  }
  showMenu();
}

// Remove employee by ID
function removeEmployee() {
  rl.question("Enter Employee ID to remove: ", (id) => {
    const index = employees.findIndex((emp) => emp.id === id);
    if (index !== -1) {
      console.log(`Removed Employee: ID=${employees[index].id}, Name=${employees[index].name}`);
      employees.splice(index, 1);
    } else {
      console.log("Employee not found!");
    }
    showMenu();
  });
}

// Start program
showMenu();
