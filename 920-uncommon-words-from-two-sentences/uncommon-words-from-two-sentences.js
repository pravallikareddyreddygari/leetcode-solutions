var uncommonFromSentences = function (s1, s2) {
    let words1 = s1.split(" ")
    let words2 = s2.split(" ")

    let allwords = [...words1, ...words2]

    let freqObj = {}
    for (let w of allwords) {
        freqObj[w] = (freqObj[w] ?? 0) + 1
    }

    let res = []
    for (let [w, count] of Object.entries(freqObj)) {
        if (count === 1) {
            res.push(w)
        }
    }

    return res
};