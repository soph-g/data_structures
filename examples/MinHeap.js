class MinHeap {
  constructor() {
    this.heap = [];
  }

  insert(value) {
    this.heap.push(value);

    let i = this.heap.length - 1;
    
    while (i >= 0) {
      let p = Math.floor((i - 1) / 2);

      if (this.heap[p] > value) {
        this.heap[i] = this.heap[p]
        this.heap[p] = value;
        i = p;
      } else {
        break;
      }
    }    
  }

  removeMin() {
    const min = this.heap[0];
    
    this.heap = this.heap.slice(1, this.heap.length);

    if (this.heap[0] > this.heap[1]) {
      const swp = this.heap[0];
      this.heap[0] = this.heap[1];
      this.heap[1] = swp;
    }

    return min;
  }

  getMin() {
    return this.heap[0];
  }
}
