
class Employee {
    constructor(empId, empName, salary) {
        this.empId = empId;
        this.empName = empName;
        this.salary = salary;
    }

    displayEmployee() {
        console.log("Employee ID:", this.empId);
        console.log("Employee Name:", this.empName);
        console.log("Salary:", this.salary);
    }
}


class Manager extends Employee {
    constructor(empId, empName, salary, department) {
        super(empId, empName, salary);
        this.department = department;
    }

    displayManager() {
        this.displayEmployee();
        console.log("Department:", this.department);
    }
}

const manager1 = new Manager(201, "Rahul Sharma", 75000, "IT");

manager1.displayManager();