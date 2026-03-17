// JavaScript Closures

function outer() {
    let count = 0;

    return function inner() {
        count++;

        console.log(count);
        
    }
}

const counter = outer();

counter()
counter()
counter()
counter()

console.log(counter);


// #################

function createBankAccount(init) {
    let balance = init;

    return {
        getBalance() {
            return balance;
        },
        deposit(amount) {
            balance += amount;
        },
        withdraw(amount) {
            if (balance > amount) {
                balance -= amount;
            }
        }
    }
}

const acc = createBankAccount(1000);

console.log(acc.getBalance()); // 1000

acc.deposit(100);
console.log(acc.getBalance()); // 1100

acc.withdraw(100)
console.log(acc.getBalance()); // 1000