function calculateTotal(prices){
    let total = 0;
    for (let i = 0; i < prices.length; i++) {
        total += prices[i];
    }
    return total;
}

function applyDiscount(price, percent){
    let porcentaje = percent / 100
    return price - (price * porcentaje);
}

module.exports = {calculateTotal, applyDiscount}