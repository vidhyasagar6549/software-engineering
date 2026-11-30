function calcNetFee(months, monthlyFee, discountPercent){
    let totalfee= months * monthlyFee;
    let discount = totalfee * discountPercent / 100;
    let netfee = totalfee - discount;
    return netfee;
    
}
console.log(calcNetFee(6,1800,10));
console.log(calcNetFee(3,2200,0));

const lateFee = function (days) { 
    
}