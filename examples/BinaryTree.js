class BinaryTreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }

  setLeft(node) {
    this.left = node;
  }

  setRight(node) {
    this.right = node;
  }
}

class BinaryTree {
  constructor() {
    this.root = null;
  }

  findNodeWithSpace() {
    let toVisit = [this.root];
    let hasSpace = null;
    
    for (let i = 0; i < toVisit.length; i++) {
      const node = toVisit[i];

      if (node.left && node.right) {
        toVisit.push(node.left);
        toVisit.push(node.right);
      } else {
        hasSpace = node;
        break;
      }
    }

    return hasSpace;
  }

  add(value) {
    const node = new BinaryTreeNode(value);

    if (!this.root) {
      this.root = node;
      return;
    }

    const parentNode = this.findNodeWithSpace();
    
    if (parentNode.left) {
      parentNode.setRight(node);
    } else {
      parentNode.setLeft(node);
    }
  }

  find(value) {
    let toVisit = [this.root]
    let found = null;
    
    for (let i = 0; i < toVisit.length; i++) {
      const node = toVisit[i];

      if (node.value === value) {
        found = node;
        break;
      } 

      if (node.left) toVisit.push(node.left);
      if (node.right) toVisit.push(node.right);
    }

    return found;
  }

  delete(value) {
    let toDelete = null;
    let parentNode = null;
    let toVisit = [this.root];
     
    // find the parent of the node to be deleted
    // find the node to be deleted
    // remove the node from the parent
    // Traverse from the deleted node, taking each node's left and right, adding it to the queue and nullifying in the node
    // Work through the queue, adding them back onto the tree
    
    for (let i = 0; i < toVisit.length; i++) {
      let node = toVisit[i];
      
      if (node.left.value === value) {
        parentNode = node;
        toDelete = node.left;
        parentNode.setLeft(null);
        break;
      }
      
      if (node.right.value === value) {
        parentNode = node;
        toDelete = node.right;
        parentNode.setRight(null);
        break;
      }

      if (node.left) toVisit.push(node.left);
      if (node.right) toVisit.push(node.right);
    }

    toVisit = [toDelete];

    for (let i = 0; i < toVisit.length; i++) {
      let node = toVisit[i];
      if (node.left) {
        toVisit.push(node.left);
        node.setLeft(null);
      }
      if (node.right) {
        toVisit.push(node.right);
        node.setRight(null);
      }

      if (i > 0) {
        this.add(node.value);
      }
    }


  }
}
