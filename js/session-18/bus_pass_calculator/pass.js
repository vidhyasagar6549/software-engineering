const rates = {
    1: { price: 400 },
    2: { price: 550 },
    3: { price: 700 }
};

console.table(rates);

let passForm = document.getElementById("passForm");
let zone = document.getElementById("zone");
let student = document.getElementById("student");
let days = document.getElementById("days");
let result = document.getElementById("result");

passForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let selectedZone = Number(zone.value);
    let isStudent = student.checked;
    let travelDays = Number(days.value);

    console.log("Zone:", selectedZone);
    console.log("Student:", isStudent);
    console.log("Travel Days:", travelDays);

    if (!rates[selectedZone]) {
        console.error("Invalid zone");
        result.textContent = "Invalid zone";
        return;
    }

    if (travelDays < 10) {
        console.warn("Daily tickets may be cheaper");
    }

    const rate = rates[selectedZone].price;

    // Bug: rate * 25 gives 13750 instead of 137.50 for Zone 2.
    const discount = rate * 0.25;

    let finalPrice = rate;

    if (isStudent) {
        finalPrice = rate - discount;
    }

    result.textContent = `Monthly Pass Price: ₹${finalPrice.toFixed(2)}`;

    console.log("Rate:", rate);
    console.log("Final Price:", finalPrice);

});