const MinHeap = require("./heap");

const heap = new MinHeap();
function processNotification(notification) {
  if (heap.size() < 10) {
    heap.push(notification);
  } else {
    if (new Date(notification.Timestamp) > new Date(heap.peek().Timestamp)) {
      heap.pop();
      heap.push(notification);
    }
  }
}
function getTop10() {
  return heap
    .getHeap()
    .sort((a, b) => new Date(b.Timestamp) - new Date(a.Timestamp));
}

module.exports = { processNotification, getTop10 };