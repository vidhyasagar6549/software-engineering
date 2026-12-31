let vehicleInput = document.getElementById("vehicleNo");

let parkBtn = document.getElementById("parkBtn");

let msg = document.getElementById("msg");

let attemptsText = document.getElementById("attempts");

let vehicleList = document.getElementById("vehicleList");

let occupied = document.getElementById("occupied");

let parkedVehicles = [];

let attempts = 0;

let maxSlots = 5;

function validateVehicleNo(no) {

    if (no.length !== 10 || !no.startsWith("GJ")) {

        throw new Error("Invalid vehicle number");

    }

    return true;

}

function parkVehicle(no) {

    for (let i = 0; i < parkedVehicles.length; i++) {

        if (parkedVehicles[i] === no) {

            const err = new Error("Vehicle already parked");

            err.name = "DuplicateError";

            throw err;

        }

    }

    if (parkedVehicles.length >= maxSlots) {

        const err = new Error("Parking full");

        err.name = "ParkingFullError";

        throw err;

    }

    parkedVehicles.push(no);

}

function showVehicles() {

    vehicleList.innerHTML = "";

    for (let i = 0; i < parkedVehicles.length; i++) {

        let li = document.createElement("li");

        li.className = "list-group-item";

        li.textContent = parkedVehicles[i];

        vehicleList.appendChild(li);

    }

    occupied.textContent = parkedVehicles.length;

}

parkBtn.onclick = function() {

    let no = vehicleInput.value.trim();

    try {

        validateVehicleNo(no);

        parkVehicle(no);

        msg.textContent = "Vehicle parked successfully";

        msg.style.color = "green";

        showVehicles();

    } catch (error) {

        if (error.name === "ParkingFullError") {

            msg.textContent = "Parking full";

        } else if (error.name === "DuplicateError") {

            msg.textContent = "Vehicle already parked";

        } else {

            msg.textContent = error.message;

        }

        msg.style.color = "red";

    } finally {

        vehicleInput.value = "";

        vehicleInput.focus();

        attempts++;

        attemptsText.textContent = attempts;

    }

};