class BankAccount {
    #balance = 0;

    deposit(amount) {
        this.#balance += amount;
        console.log(amount + " deposited successfully");
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            console.log("Insufficient Balance");
        } else {
            this.#balance -= amount;
            console.log(amount + " withdrawn successfully");
        }
    }

    getBalance() {
        console.log("Current Balance:", this.#balance);
    }
}

const account = new BankAccount();

account.deposit(5000);
account.withdraw(2000);
account.getBalance();
account.withdraw(4000);