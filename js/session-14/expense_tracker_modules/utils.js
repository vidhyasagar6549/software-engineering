export function formatRupees(amount) {

    return "₹" + amount.toLocaleString("en-IN");

}

export function sumAmounts(amounts) {

    let total = 0;

    for (let i = 0; i < amounts.length; i++) {

        total = total + amounts[i];

    }

    return total;

}