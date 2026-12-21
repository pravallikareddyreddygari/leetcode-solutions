var isBalanced = function (s) {
    let a = [...s]

    let se = 0
    let so = 0
    while (a.length > 0) {
        if (a.length > 0)
            se += +a.shift()
        if (a.length > 0)
            so += +a.shift()
    }
    return se === so
};