
let count = 0;

// Select HTML elements
let input = document.getElementById("newNotice");
let button = document.getElementById("addBtn");
let noticeList = document.getElementById("noticeList");
let noticeCount = document.getElementById("noticeCount");
let heading = document.getElementById("heading");
let select = document.getElementById("category");
document.getElementById("newNotice").value = "";

// Update initial count
noticeCount.innerText = "Total notices: " + count;

// Add notice when button is clicked
button.onclick = function () {

    let noticeText = input.value;

    // Check if input is empty
    if (noticeText === "") {
        alert("Please enter a notice");
        return;
    }

    // Create a new list item
    let li = document.createElement("li");

    // Add notice text
    li.innerText = noticeText;

    // Get selected category
    let value = select.value;

    // Change left border according to category
    if (value === "Maintenance") {
        li.style.borderLeft = "8px solid orange";
    }
    else if (value === "Event") {
        li.style.borderLeft = "8px solid green";
    }
    else if (value === "Security") {
        li.style.borderLeft = "8px solid red";
    }

    // Add notice to the list
    noticeList.appendChild(li);

    // Increase count
    count++;

    // Display updated count
    noticeCount.innerText = "Total notices: " + count;

    // Change heading colour when count is above 3
    if (count > 3) {
        heading.style.color = "red";
    }

    // Clear input
    input.value = "";
};
