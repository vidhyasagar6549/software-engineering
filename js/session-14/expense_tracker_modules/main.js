import { formatRupees, sumAmounts } from "./utils.js";

import categories, { CATEGORY_COLORS } from "./categories.js";

import { loadExpenses, saveExpenses } from "./storage.js";

import { checkBudget } from "./budget.js";

let expenseForm = document.getElementById("expenseForm");

let titleInput = document.getElementById("title");

let amountInput = document.getElementById("amount");

let categoryInput = document.getElementById("category");

let expenseList = document.getElementById("expenseList");

let totalText = document.getElementById("total");

let budgetStatus = document.getElementById("budgetStatus");

let budgetLimit = 10000;

let sampleExpenses = [

    {
        title: "Tea",
        amount: 40,
        category: "Food"
    },

    {
        title: "Bus Ticket",
        amount: 100,
        category: "Travel"
    },

    {
        title: "Mobile Recharge",
        amount: 299,
        category: "Recharge"
    },

    {
        title: "Groceries",
        amount: 1500,
        category: "Food"
    },

    {
        title: "Shopping",
        amount: 2500,
        category: "Other"
    },

    {
        title: "Room Rent",
        amount: 5000,
        category: "Rent"
    }

];

let expenses = loadExpenses();

if (expenses === null) {

    expenses = sampleExpenses;

    saveExpenses(expenses);

}

function loadCategories() {

    for (let i = 0; i < categories.length; i++) {

        let option = document.createElement("option");

        option.value = categories[i];

        option.textContent = categories[i];

        option.style.color = CATEGORY_COLORS[categories[i]];

        categoryInput.appendChild(option);

    }

}

function showExpenses() {

    expenseList.innerHTML = "";

    let amounts = [];

    for (let i = 0; i < expenses.length; i++) {

        let expense = expenses[i];

        let li = document.createElement("li");

        li.className = "list-group-item expense-row";

        let details = document.createElement("span");

        details.textContent =
            expense.title + " - " + expense.category;

        details.style.color = CATEGORY_COLORS[expense.category];

        let price = document.createElement("span");

        price.textContent = formatRupees(expense.amount);

        li.appendChild(details);

        li.appendChild(price);

        expenseList.appendChild(li);

        amounts.push(expense.amount);

    }

    let total = sumAmounts(amounts);

    totalText.textContent = "Total: " + formatRupees(total);

    let budgetMessage = checkBudget(total, budgetLimit);

    budgetStatus.textContent = budgetMessage;

    if (budgetMessage === "Within budget") {

        budgetStatus.style.color = "green";

    } else {

        budgetStatus.style.color = "red";

    }

}

expenseForm.onsubmit = function(event) {

    event.preventDefault();

    let title = titleInput.value.trim();

    let amount = Number(amountInput.value);

    let category = categoryInput.value;

    if (title === "" || amount <= 0) {

        return;

    }

    let newExpense = {

        title: title,

        amount: amount,

        category: category

    };

    expenses.push(newExpense);

    saveExpenses(expenses);

    showExpenses();

    expenseForm.reset();

    titleInput.focus();

};

loadCategories();

showExpenses();