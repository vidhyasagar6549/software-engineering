let statusText = document.getElementById("status");

let orderBtn = document.getElementById("orderBtn");

let token = 42;

statusText.textContent = "Preparing your Masala Dosa...";

console.log("Order placed");

setTimeout(() => {
    statusText.textContent = "Token 42: Masala Dosa is ready";
}, 2000);

const prepareStage = (stageName, callback) => {
    setTimeout(() => {
        statusText.textContent = stageName;
        callback();
    }, 1000);
};

const callbackOrder = () => {
    prepareStage("Cooking", () => {
        prepareStage("Packing", () => {
            prepareStage("Ready", () => {
                console.log("Order ready");
            });
        });
    });
};

const wait = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

const promiseOrder = () => {
    wait(1000)
        .then(() => {
            statusText.textContent = "Cooking";
            return wait(1000);
        })
        .then(() => {
            statusText.textContent = "Packing";
            return wait(1000);
        })
        .then(() => {
            statusText.textContent = "Ready";
            console.log("Order ready");
        });
};

const runOrder = async () => {
    orderBtn.disabled = true;

    statusText.textContent = `Token ${token}: Preparing your Masala Dosa...`;

    console.log("Order placed");

    await wait(1000);

    statusText.textContent = `Token ${token}: Cooking`;

    await wait(1000);

    statusText.textContent = `Token ${token}: Packing`;

    await wait(1000);

    statusText.textContent = `Token ${token}: Masala Dosa is Ready`;

    console.log("Order ready");

    token++;

    orderBtn.disabled = false;
};

orderBtn.disabled = true;

setTimeout(() => {
    orderBtn.disabled = false;
}, 2000);

orderBtn.onclick = runOrder;