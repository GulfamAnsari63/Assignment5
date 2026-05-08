class Car {
    constructor(brand, model, price) {
        this.brand = brand;
        this.model = model;
        this.price = price;
    }

    displayCar() {
        console.log("Brand:", this.brand);
        console.log("Model:", this.model);
        console.log("Price:", this.price);
        console.log("------------------");
    }
}

const car1 = new Car("Toyota", "Fortuner", 4500000);
const car2 = new Car("Honda", "City", 1500000);
const car3 = new Car("Hyundai", "Creta", 1800000);

// Display Details
car1.displayCar();
car2.displayCar();
car3.displayCar();