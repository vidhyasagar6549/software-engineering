(function() {

    const rates = {
        1: { price: 400 },
        2: { price: 550 },
        3: { price: 700 }
    };

    function getRate(zone) {

        if (!rates[zone]) {
            return 0;
        }

        return rates[zone].price;
    }

    function applyDiscount(zone) {
        return getRate(zone) * 0.75;
    }

    function calculate(zone) {
        return applyDiscount(zone);
    }

    console.log("Trace Demo:", calculate(5));

})();