var specialTriplets = function (a) {
    let n = a.length
    const MOD = 10 ** 9 + 7

    let nextMap = new Map()
    for (let i = 0; i < n; i++) {
        nextMap.set(a[i], (nextMap.get(a[i]) || 0) + 1)
    }

    let res = 0
    let prevMap = new Map()
    for (let j = 0; j < n; j++) {
        nextMap.set(a[j], (nextMap.get(a[j]) || 0) - 1)

        if (
            prevMap.has(2 * a[j]) &&
            nextMap.has(2 * a[j])
        ) {
            res += (
                prevMap.get(2 * a[j]) *
                nextMap.get(2 * a[j])
            )
            res = res % MOD
        }

        prevMap.set(a[j], (prevMap.get(a[j]) || 0) + 1)
    }

    return res % MOD
}

