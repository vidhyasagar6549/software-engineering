let count = 0;

let input = document.getElementById('newNotice');
let button = document.getElementById('addBtn');
let noticeList = document.getElementById('noticeList');
let noticeCount = document.getElementById('noticeCount');
let charCount = document.getElementById('charCount');
let select = document.getElementById('category');
let clearBtn = document.getElementById('clearBtn');
let heading = document.getElementById('heading');

function addNotice() {

    let noticeText = input.value.trim();

    if (noticeText === "") {
        alert("Write a notice first");
        return;
    }

    let li = document.createElement('li');

    li.innerText = noticeText;

    let value = select.value;

    if (value === "Maintenance") {
        li.style.borderLeft = "8px solid orange";
    }
    else if (value === "Event") {
        li.style.borderLeft = "8px solid green";
    }
    else if (value === "Security") {
        li.style.borderLeft = "8px solid red";
    }

    noticeList.appendChild(li);

    count++;

    noticeCount.innerText = count;

    if (count > 3) {
        heading.style.color = "red";
    }

    input.value = "";

    charCount.innerText = 0;
}

button.onclick = addNotice;

input.oninput = function () {
    charCount.innerText = input.value.length;
};

input.addEventListener('keydown', function (event) {

    if (event.key === "Enter") {
        addNotice();
    }

});

clearBtn.onclick = function () {

    noticeList.innerHTML = "";

    count = 0;

    noticeCount.innerText = count;

    input.value = "";

    charCount.innerText = 0;

    heading.style.color = "#222";
};