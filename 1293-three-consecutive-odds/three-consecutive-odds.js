const cl = console.log
var threeConsecutiveOdds = function (arr) {
    let consecutiveCount = 0
    for (let i = 0; i < arr.length - 2; i++) {
        if (arr[i] % 2 !== 0 &&
            arr[i + 1] % 2 !== 0 &&
            arr[i + 2] % 2 !== 0) {
            return true;
        }
    }
    return false
};