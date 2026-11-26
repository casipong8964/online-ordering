function calculateTotal(items) {
    return items.reduce((sum, i) => sum + i.price, 0);
}
module.exports = { calculateTotal };
