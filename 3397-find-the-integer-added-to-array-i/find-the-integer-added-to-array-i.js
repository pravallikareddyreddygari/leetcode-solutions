var addedInteger = function (nums1, nums2) {
    nums1.sort((a, b) => (a - b))
    nums2.sort((a, b) => (a - b))
    for (let i = 0; i < nums1.length; i++) {
        let res = nums2[i] - nums1[i]
        return res
    }
}
