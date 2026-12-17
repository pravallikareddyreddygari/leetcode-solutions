var longestBalanced = function (s) {
    let n = s.length
    let maxBalLen = 0
    for (let i = 0; i < n; i++) {
        let f = new Map()
        let maxf = 0
        for (let j = i; j < n; j++) {
            let x = s[j]
            f.set(x, (f.get(x) ?? 0) + 1)
            maxf = Math.max(maxf, f.get(x))

            let len = j - i + 1

            if (f.size * maxf === len) {
                maxBalLen = Math.max(maxBalLen, len)
            }
        }
    }
    return maxBalLen
};