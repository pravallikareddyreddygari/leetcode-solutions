var fib = function (n) {
    let f = 0
    let s = 1

    if (n === 0) return f
    if (n === 1) return s

    // 2
    n--

    let t;
    while (n) {
        t = f + s

        f = s
        s = t
        n--
    }

    return t
};