var totalMoney = function (n) {
    let s = 0
    for (let mondayMoney = 1; ; mondayMoney++) {
        for (let dayMoney = 0; dayMoney < 7; dayMoney++) {
            let money = mondayMoney + dayMoney
            s += money
            n--
            if (n === 0) return s
        }
    }
};