var mostFrequent = function (nums, key) {
    let freq = {}
    let maxFreq = 0
    let res = 0
    for (let i = 0; i < nums.length - 1; i++) {

        if (key == nums[i]) {
            let target = nums[i + 1]
            freq[target] = (freq[target] || 0) + 1
            if (freq[target] > maxFreq) {
                maxFreq = freq[target]
                res = target
            }
        }
    }

    return res
};