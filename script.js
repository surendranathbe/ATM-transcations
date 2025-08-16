
let balance = 500;

function checkBalance() {
    document.getElementById("message").style.color = "blue";
    document.getElementById("message").innerText = `Your balance is ₹${balance}`;
}

function depositMoney() {
    let amount = prompt("Enter amount to deposit:");
    amount = Number(amount);

    if (amount > 0) {
        balance += amount;
        document.getElementById("balance").innerText = balance;
        document.getElementById("message").style.color = "green";
        document.getElementById("message").innerText = `Deposited ₹${amount} successfully!`;
    } else {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerText = "Invalid deposit amount!";
    }
}

function withdrawMoney() {
    let amount = prompt("Enter amount to withdraw:");
    amount = Number(amount);

    if (amount > 0 && amount <= balance) {
        balance -= amount;
        document.getElementById("balance").innerText = balance;
        document.getElementById("message").style.color = "green";
        document.getElementById("message").innerText = `Withdrawn ₹${amount} successfully!`;
    } else if (amount > balance) {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerText = "Insufficient balance!";
    } else {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerText = "Invalid withdrawal amount!";
    }
}

function exitATM() {
    balance = 0;
    document.getElementById("balance").innerText = balance;
    document.getElementById("message").style.color = "black";
    document.getElementById("message").innerText = "Session ended. Please start again.";
}
