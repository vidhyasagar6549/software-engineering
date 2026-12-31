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

let addBtn = document.getElementById("addBtn");

let removeLast = document.getElementById("removeBtn");

let deleteItem = document.getElementById("deleteBtn");

let removeName = document.getElementById("removeName");

let message = document.getElementById("message");

let stockForm = document.getElementById("stockForm");

let stockName = document.getElementById("stockName");

let newShelf = document.getElementById("newShelf");

let jsonView = document.getElementById("jsonView");

let resetBtn = document.getElementById("resetBtn");

let basket = document.getElementById("basket");

const saveItems = () => {

    localStorage.setItem("kiranaItems", JSON.stringify(items));

};

const buildCard = ({ name, unit, price, stock }) => {

    let card = document.createElement("div");

    card.className = "card";

    let tag = "";

    if (stock.shelf < 5) {
        tag = `<span class="badge bg-danger">Low stock</span>`;
    }

    card.innerHTML = `
        <h2>${name}</h2>
        <p>Unit: ${unit}</p>
        <p>Price: ₹${price}</p>
        <p>Shelf: ${stock.shelf}</p>
        <p>Godown: ${stock.godown}</p>
        ${tag}
    `;

    return card;

};

const basketTotal = (...prices) => {

    let total = 0;

    for (let price of prices) {
        total = total + price;
    }

    return total;

};

const showItems = () => {

    priceList.innerHTML = "";

    for (let item of items) {

        let card = buildCard(item);

        priceList.appendChild(card);

    }

    jsonView.textContent = JSON.stringify(items, null, 2);

    let prices = [];

    for (let i = 0; i < 3 && i < items.length; i++) {
        prices.push(items[i].price);
    }

    basket.textContent = `Basket total: ₹${basketTotal(...prices)}`;

};

const addItem = (name, price, unit = "1 kg", shelf = 10) => {

    let newItem = {
        name: name,
        unit: unit,
        price: price,
        stock: {
            shelf: shelf,
            godown: 50
        }
    };

    items = [...items, newItem];

    saveItems();

    showItems();

};

const updatePrice = (name, newPrice) => {

    let newItems = [];

    for (let item of items) {

        if (item.name.toLowerCase() === name.toLowerCase()) {

            newItems.push({
                ...item,
                price: newPrice
            });

        } else {

            newItems.push(item);

        }

    }

    items = newItems;

    saveItems();

    showItems();

};

if (savedItems === null) {

    addItem("Sugar", 48);

    addItem("Atta", 420, "5 kg", 3);

    updatePrice("Toor Dal", 170);

}

console.log(defaultItems);

console.log(items);

showItems();

addBtn.onclick = () => {

    addItem("Sunflower Oil", 155, "1 L");

    message.innerHTML = "";

};

removeLast.onclick = () => {

    if (items.length === 0) {

        message.innerHTML = "No items left";

        return;

    }

    items = items.slice(0, -1);

    message.innerHTML = "";

    saveItems();

    showItems();

};

deleteItem.onclick = () => {

    let name = removeName.value.trim().toLowerCase();

    let found = false;

    for (let i = 0; i < items.length; i++) {

        if (items[i].name.toLowerCase() === name) {

            items = items.filter((item, index) => index !== i);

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

stockForm.onsubmit = (event) => {

    event.preventDefault();

    let name = stockName.value.trim().toLowerCase();

    let quantity = Number(newShelf.value);

    let found = false;

    if (newShelf.value === "" || quantity < 0) {

        message.innerHTML = "Enter valid stock quantity";

        return;

    }

    let newItems = [];

    for (let item of items) {

        if (item.name.toLowerCase() === name) {

            newItems.push({
                ...item,
                stock: {
                    ...item.stock,
                    shelf: quantity
                }
            });

            found = true;

        } else {

            newItems.push(item);

        }

    }

    if (found === false) {

        message.innerHTML = "Item not found";

    } else {

        items = newItems;

        message.innerHTML = "Stock updated";

        saveItems();

    }

    stockName.value = "";

    newShelf.value = "";

    showItems();

};

resetBtn.onclick = () => {

    localStorage.removeItem("kiranaItems");

    items = JSON.parse(JSON.stringify(defaultItems));

    message.innerHTML = "";

    removeName.value = "";

    stockName.value = "";

    newShelf.value = "";

    showItems();

};