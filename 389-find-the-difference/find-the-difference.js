var findTheDifference = function (s, t) {
    const sortedS = s.split('').sort();
    const sortedT = t.split('').sort();

    for (let i = 0; i < s.length; i++) {

        if (sortedS[i] !== sortedT[i]) {
            return sortedT[i];
        }
    }
    return sortedT[sortedT.length - 1];
};