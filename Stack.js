/*
 * Should have the following methods:
 *   - push (adds an item to the top of the stack)
 *   - pop (pops off the item at the top of the stack)
 *   - peek (returns the element at the top of the stack, but leaves it in place)
 */

class StackNode {
  constructor(value) {
    this.value = value;
    this.prev = null;
  }

  setPrev(node) {
   this.prev = node;
  }
}

class Stack {
  constructor() {
    this.tail = null;
  }

  push(value) {
    const node = new StackNode(value);
    
    if (this.tail) {
      node.setPrev(this.tail);
    }

    this.tail = node;
  }

  peek() {
    return this.tail;
  }

  pop() {
    const popped = this.tail;
    
    if (popped) {
      this.tail = popped.prev;
      popped.setPrev(null);
    }


    return popped;
  }
}
