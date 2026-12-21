const cl = console.log
var lastStoneWeight = function (stones) {
    const maxHeap = new MaxPriorityQueue()

    for (let stone of stones) {
        maxHeap.enqueue(stone)
    }
    while (maxHeap.size() > 1) {
        let y = maxHeap.dequeue()
        let x = maxHeap.dequeue()

        if (y !== x) {
            maxHeap.enqueue(y - x)
        }
    }
    return maxHeap.isEmpty() ? 0 : maxHeap.dequeue()
}