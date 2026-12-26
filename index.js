
const form = document.getElementById("expense-form");
const nameinput = document.getElementById("expense-name");
const amountinput = document.getElementById("expense-amount");
const categoryinput = document.getElementById("expense-category");
const dateinput = document.getElementById("expense-date");

const array = [];

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameinput.value.trim();
    const amount = Number(amountinput.value.trim());
    const category = categoryinput.value;
    const date = dateinput.value;

    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category,
        date: date,
    };

    array.push(expense);

    saveExpenses(array);
    displayExpenses();
    updateSummary();

    form.reset();

    console.log(array);
});

const transaction = document.getElementById("transaction-list");

function displayExpenses() {
    transaction.innerHTML = "";

    array.forEach((expense) => {
        const li = document.createElement("li");

        const expenseDetails = document.createElement("span");
        expenseDetails.textContent =
            `${expense.name} - ₹${expense.amount}`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", () => {
            deleteExpense(expense.id);
        });

        li.appendChild(expenseDetails);
        li.appendChild(deleteButton);

        transaction.appendChild(li);
    });
}

const total_balance = document.getElementById("total-balance");
const total_expense = document.getElementById("total-expenses");

function updateSummary() {
    const total = array.reduce(
        (sum, expense) => sum + expense.amount, 0
    );

    const startingBalance = 10000;
    const balance = startingBalance - total;

    total_expense.textContent = `₹${total.toFixed(2)}`;
    total_balance.textContent = `₹${balance.toFixed(2)}`;
}

function deleteExpense(id) {
    const updatedExpense = array.filter(
        expense => expense.id != id
    );

    array.length = 0;
    array.push(...updatedExpense);

    saveExpenses(array);
    displayExpenses();
    updateSummary();
}

function saveExpenses(array) {
    localStorage.setItem("expenses", JSON.stringify(array));
}

function loadExpenses() {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses !== null) {
        const parsedExpense = JSON.parse(savedExpenses);
        array.push(...parsedExpense);
    }

    displayExpenses();
    updateSummary();
}

loadExpenses();
