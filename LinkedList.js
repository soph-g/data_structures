class Node {
  constructor(value) {
    this.value = value;
    this.nextNode = null;
  }

  value() {
    return this.value;
  }

  nextNode() {
    return this.nextNode;
  }

  setNextNode(node) {
    this.nextNode = node;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  append(value) {
    const node = new Node(value);
    this.head = this.head || node;
    if (this.tail) {
      this.tail.setNextNode(node);
    }

    this.tail = node;
  }

  prepend(value) {
    const node = new Node(value);
    node.setNextNode(this.head);
    this.head = node;
  }

  head() {
    return this.head;
  }

  tail() {
    return this.tail;
  }

  delete(value) {
    if (this.head.value === value) {
       const oldHead = this.head;
       this.head = oldHead.nextNode;
       oldHead.nextNode = null;
       return oldHead;
    }

    let current = this.head;
    let deleted = null;

    while (current.nextNode) {
      if (current.nextNode.value === value) {
        deleted = current.nextNode;
        current.nextNode = deleted.nextNode;
        toDelete.nextNode = null;
        break;
      }

      current = current.nextNode;
    }

    return deleted;
  }
}


