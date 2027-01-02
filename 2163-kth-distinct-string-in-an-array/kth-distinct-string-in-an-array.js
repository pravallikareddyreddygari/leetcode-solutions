var kthDistinct = function (arr, k) {
    let freqObj = {}
    for (let s of arr) {
        freqObj[s] = (freqObj[s] ?? 0) + 1
    }
    //cl = console.log
    //cl(freqObj)

    let res = []
    for (let [s, freq] of Object.entries(freqObj)) {
        if (freq === 1) {
            res.push(s)
        }
    }
    //cl({ res })
    return res[k - 1] ?? ''
};