var minLengthAfterRemovals = function (s) {
    let stack = [];
    for (let x of s) {
        if (stack.length && stack.at(-1) !== x) {
            stack.pop();
        } else {
            stack.push(x);
        }
    }
    return stack.length;
};