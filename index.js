/************************************
 Q20 – Closures Assignment
************************************/

/************* Question 1 *************/

// Closure-Based Counter
function createCounter() {
  let count = 0;  // private variable (not accessible outside)

  return {
    increment() {
      count++;
      console.log("Current count:", count);
    },
    decrement() {
      count--;
      console.log("Current count:", count);
    },
    show() {
      console.log("Current count:", count);
    }
  };
}

// Usage Example:
const counter1 = createCounter();
counter1.increment(); // 1
counter1.increment(); // 2
counter1.decrement(); // 1
counter1.show();      // 1

// Multiple counters example:
const counter2 = createCounter();
counter2.increment(); // 1 (separate counter)
counter2.show();      // 1
counter1.show();      // Still 1, because each closure has its own private count


/* EXPLANATION:
- The variable 'count' is inside the createCounter function.
- The returned object functions (increment, decrement, show) form a closure.
- They “remember” the environment where they were created.
- This keeps 'count' private and not accessible outside.
- When you call createCounter() multiple times, each call creates
  a NEW closure with its own private 'count'.
*/


/************* Question 2 *************/

// Bank Account Simulation using Closures
function createBankAccount() {
  let balance = 0;              // private variable
  let transactionHistory = [];  // private transaction log

  return {
    deposit(amount) {
      balance += amount;
      transactionHistory.push(`Deposited: ${amount}`);
      console.log(`Deposited: ${amount}`);
    },

    withdraw(amount) {
      if (amount > balance) {
        console.log("Insufficient balance");
        transactionHistory.push(`Failed Withdrawal: ${amount}`);
      } else {
        balance -= amount;
        transactionHistory.push(`Withdrawn: ${amount}`);
        console.log(`Withdrawn: ${amount}`);
      }
    },

    checkBalance() {
      console.log("Current Balance:", balance);
    },

    getHistory() {
      console.log("Transaction History:", transactionHistory);
    }
  };
}

// Usage Example:
const account = createBankAccount();
account.deposit(500);    // Deposited: 500
account.withdraw(200);   // Withdrawn: 200
account.withdraw(400);   // Insufficient balance
account.checkBalance();  // 300
account.getHistory();    // Shows all transactions
console.log(account.balance); // undefined (private)


/* EXPLANATION:
- 'balance' and 'transactionHistory' exist inside createBankAccount().
- They are NOT returned directly → cannot be accessed from outside.
- The returned methods (deposit, withdraw, checkBalance, getHistory) form closures.
- Closures allow these functions to “remember” and modify the private data.
- Even after createBankAccount() finishes running, the inner functions keep access
  to 'balance' and 'transactionHistory', making them private persistent variables.
*/

