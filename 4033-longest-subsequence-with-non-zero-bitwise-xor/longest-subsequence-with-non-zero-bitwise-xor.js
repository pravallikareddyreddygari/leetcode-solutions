var longestSubsequence = function (a) {
    let n = a.length

    let totalXor = a.reduce((xor, x) => xor ^ x, 0)
    if (totalXor) return n

    if (a.findIndex((x) => x !== 0) !== -1) return n - 1

    return 0
};