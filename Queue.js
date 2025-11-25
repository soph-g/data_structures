class QueueNode {
  constructor(value) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }

  setPrev(node) {
    this.prev = node;
  }

  setNext(node) {
    this.next = node;
  }
}

class Queue {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  enqueue(value) {
    const node = new QueueNode(value);
    this.head = this.head || node;

    if (this.tail) {
      node.setPrev(this.tail);
      this.tail.setNext(node);
    }

    this.tail = node;
  }

  dequeue() {
    const dequeued = this.head;

    if (dequeued) {
      this.head = dequeued.next;
      dequeued.setNext(null);

      if (this.head) {
        this.head.setPrev(null);
      }
    }

    return dequeued;
  }

  peek() {
    return this.head;
  }
}
