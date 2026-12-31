let rsvpForm = document.getElementById("rsvpForm");

let guestName = document.getElementById("guestName");

let seats = document.getElementById("seats");

let guestList = document.getElementById("guestList");

let counts = document.getElementById("counts");

let eventLog = document.getElementById("eventLog");

let clearLog = document.getElementById("clearLog");

function updateCounts() {

    let going = guestList.querySelectorAll(
        '[data-status="Going"]'
    ).length;

    let maybe = guestList.querySelectorAll(
        '[data-status="Maybe"]'
    ).length;

    counts.textContent = `Going: ${going} | Maybe: ${maybe}`;

}

rsvpForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = guestName.value.trim();

    let seatCount = seats.value;

    if (name === "") {
        alert("Enter guest name");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span class="guest-info"></span>
        <button type="button" class="status-btn"
            data-status="Maybe">Maybe</button>
        <button type="button" class="remove-btn">X</button>
    `;

    li.querySelector(".guest-info").textContent =
        `${name} - ${seatCount} Seat(s)`;

    guestList.appendChild(li);

    updateCounts();

    guestName.value = "";

    seats.value = "1";

});

function addLog(message) {

    let p = document.createElement("p");

    p.textContent = message;

    eventLog.appendChild(p);

    eventLog.scrollTop = eventLog.scrollHeight;

}

document.body.addEventListener("click", function(event) {

    addLog("capture: body");

}, true);

guestList.addEventListener("click", function(event) {

    addLog("bubble: list");

    if (event.target.classList.contains("remove-btn")) {

        event.target.closest("li").remove();

        updateCounts();

    }

    if (event.target.classList.contains("status-btn")) {

        if (event.target.dataset.status === "Maybe") {

            event.target.dataset.status = "Going";

            event.target.textContent = "Going";

        } else {

            event.target.dataset.status = "Maybe";

            event.target.textContent = "Maybe";

        }

        updateCounts();

    }

});

clearLog.addEventListener("click", function() {

    eventLog.innerHTML = "";

});