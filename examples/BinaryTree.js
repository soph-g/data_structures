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
}
