function preOrderTraversal(node, result = []) {
  /*
   * Visit the node first, then left then right
   */

  if (!node) return;

  result.push(node.value);
 
  preOrderTraversal(node.left, result);
  preOrderTraversal(node.right, result);

  return result;
}

function postOrderTraversal(node, result = []) {
  /*
   * Visit the left tree, then the right tree and then the node
   */

  if (!node) return;

  postOrderTraversal(node.left, result);
  postOrderTraversal(node.right, result);

  result.push(node.value);

  return result;
}

function inOrderTraversal(node, result = []) {
  /*
   * Visit the left tree, then the node and then right tree
   */

  if (!node) return;

  inOrderTraversal(node.left, result);
  
  result.push(node.value);

  inOrderTraversal(node.right, result);

  return result;
}
