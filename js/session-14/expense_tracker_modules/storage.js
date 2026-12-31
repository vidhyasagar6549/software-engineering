export function loadExpenses() {

    let data = localStorage.getItem("expenseTrackerData");

    if (data === null) {

        return null;

    }

    return JSON.parse(data);

}

export function saveExpenses(expenses) {

    localStorage.setItem(
        "expenseTrackerData",
        JSON.stringify(expenses)
    );

}