function countAndDevide(num, divisor = 1) {
    if (divisor === 0) {
        throw new Error("Cannot divide by zero");
    }
    let arr = [];
    for (let i = 0; i <= num; i++) {
        arr.push(i);
    }
    const totalAmount = arr.reduce((acc, curr) => {
        return acc + curr;
    }, 0);
    console.log(totalAmount);
    return totalAmount / divisor;
}
console.log(countAndDevide(5, 3));
