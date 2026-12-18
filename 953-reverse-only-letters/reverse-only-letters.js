var reverseOnlyLetters = function (s) {
    let letters = []
    for (let ch of s) {
        if (/[a-zA-Z]/.test(ch)) {
            letters.push(ch)
        }
    }

    letters.reverse()

    let t = ''
    for (let ch of s) {
        if (/[a-zA-Z]/.test(ch)) {
            t += letters.shift()
        } else {
            t += ch
        }
    }

    return t
};