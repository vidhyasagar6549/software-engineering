function calcNetFee(months, monthlyFee, discountPercent) {
    let totalfee = months * monthlyFee;
    let discount = totalfee * discountPercent / 100;
    let netfee = totalfee - discount;

    return netfee;
}

console.log(calcNetFee(6, 1800, 10));
console.log(calcNetFee(3, 2200, 0));


console.log("Late Fee Calculator");

const lateFee = function (days) {
    let fee = 0;

    if (days <= 5) {
        fee = days * 50;
    } else {
        fee = 250 + (days - 5) * 100;
    }

    return fee;
};

console.log("Late Fee for 3 days: " + lateFee(3));
console.log("Late Fee for 5 days: " + lateFee(5));
console.log("Late Fee for 8 days: " + lateFee(8));


console.log("Rupees Formatter");

const formatRupees = amount => {
    return "₹" + amount.toLocaleString("en-IN");
};

console.log(formatRupees(950));
console.log(formatRupees(9720));
console.log(formatRupees(125000));

function buildReceipt(name, months, monthlyFee, discountPercent, lateDays){
    let fee = calcNetFee(months , monthlyFee , discountPercent);
    let late = lateFee(lateDays);
    let total = fee + lateDays ;
     
   return name + "|fee"+formatRupees(fee)+ "|late" + formatRupees(late)+ "|total"+ formatRupees(total);
}

console.log(buildReceipt("Aarav",6,1800,10,3));
