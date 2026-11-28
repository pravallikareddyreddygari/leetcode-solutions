var createCounter = function (n) {
    let currentCount = n;
    return function () {
        const result = currentCount;
        currentCount++;
        return result;
    };
};