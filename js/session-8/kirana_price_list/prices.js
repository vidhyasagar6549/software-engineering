let defaultItems = [
    {
        name: "Rice",
        unit: "1 kg",
        price: 50,
        stock: {
            shelf: 20,
            godown: 100
        }
    },
    {
        name: "Toor Dal",
        unit: "1 kg",
        price: 165,
        stock: {
            shelf: 10,
            godown: 50
        }
    },
    {
        name: "Sugar",
        unit: "1 kg",
        price: 45,
        stock: {
            shelf: 3,
            godown: 40
        }
    },
    {
        name: "Wheat Flour",
        unit: "1 kg",
        price: 40,
        stock: {
            shelf: 15,
            godown: 60
        }
    },
    {
        name: "Salt",
        unit: "1 kg",
        price: 25,
        stock: {
            shelf: 2,
            godown: 30
        }
    },
    {
        name: "Tea",
        unit: "250 g",
        price: 120,
        stock: {
            shelf: 8,
            godown: 25
        }
    }
];

let savedItems = localStorage.getItem("kiranaItems");

let items;

if (savedItems === null) {
    items = JSON.parse(JSON.stringify(defaultItems));
} else {
    items = JSON.parse(savedItems);
}

let priceList = document.getElementById("priceList");

let addItem = document.getElementById("addBtn");

let removeLast = document.getElementById("removeBtn");

let deleteItem = document.getElementById("deleteBtn");

let removeName = document.getElementById("removeName");

let message = document.getElementById("message");

let stockForm = document.getElementById("stockForm");

let stockName = document.getElementById("stockName");

let newShelf = document.getElementById("newShelf");

let jsonView = document.getElementById("jsonView");

let resetBtn = document.getElementById("resetBtn");

function saveItems() {
    localStorage.setItem("kiranaItems", JSON.stringify(items));
}

function buildCard({ name, unit, price, stock }) {

    let tag = "";

    if (stock.shelf < 5) {
        tag = `<span class="badge bg-danger">Low stock</span>`;
    }

    return `
        <h2>${name}</h2>
        <p>Unit: ${unit}</p>
        <p>Price: ₹${price}</p>
        <p>Shelf: ${stock.shelf}</p>
        <p>Godown: ${stock.godown}</p>
        ${tag}
    `;
}

function showItems() {

    priceList.innerHTML = "";

    for (let item of items) {

        let card = document.createElement("div");

        card.className = "card";

        card.innerHTML = buildCard(item);

        priceList.appendChild(card);
    }

    jsonView.textContent = JSON.stringify(items, null, 2);
}

showItems();

addItem.onclick = function () {

    let newItem = {
        name: "Sunflower Oil",
        unit: "1 L",
        price: 155,
        stock: {
            shelf: 10,
            godown: 50
        }
    };

    items.push(newItem);

    message.innerHTML = "";

    saveItems();

    showItems();
};

removeLast.onclick = function () {

    if (items.length === 0) {
        message.innerHTML = "No items left";
        return;
    }

    items.pop();

    message.innerHTML = "";

    saveItems();

    showItems();
};

deleteItem.onclick = function () {

    let name = removeName.value.trim().toLowerCase();

    let found = false;

    for (let i = 0; i < items.length; i++) {

        if (items[i].name.toLowerCase() === name) {

            items.splice(i, 1);

            found = true;

            break;
        }
    }

    if (found === false) {
        message.innerHTML = "Item not found";
    } else {
        message.innerHTML = "";
        saveItems();
    }

    removeName.value = "";

    showItems();
};

stockForm.onsubmit = function (event) {

    event.preventDefault();

    let name = stockName.value.trim().toLowerCase();

    let quantity = Number(newShelf.value);

    let found = false;

    if (newShelf.value === "" || quantity < 0) {
        message.innerHTML = "Enter valid stock quantity";
        return;
    }

    for (let item of items) {

        if (item.name.toLowerCase() === name) {

            item.stock.shelf = quantity;

            found = true;

            break;
        }
    }

    if (found === false) {
        message.innerHTML = "Item not found";
    } else {
        message.innerHTML = "Stock updated";
        saveItems();
    }

    stockName.value = "";

    newShelf.value = "";

    showItems();
};

resetBtn.onclick = function () {

    localStorage.removeItem("kiranaItems");

    items = JSON.parse(JSON.stringify(defaultItems));

    message.innerHTML = "";

    removeName.value = "";

    stockName.value = "";

    newShelf.value = "";

    showItems();
};