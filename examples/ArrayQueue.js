class ArrayQueue {
  constructor() {
    this.queue = [];
    this.head = 0;
  }

  enqueue(value) {
    this.queue.push(value);
  }

  dequeue() {
    const dequeued = this.queue[this.head];
    if (dequeued) this.head++;

    return dequeued;
  }

  peek() {
    return this.queue[this.head];
  }
}
