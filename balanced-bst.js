export class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

export class Tree {
  constructor(arr) {
    this.root = buildTree(arr);
  }

  insert(value) {
    this.root = this._insertRec(this.root, value);
  }
  _insertRec(node, value) {
    if (!node) return new Node(value);
    if (value < node.data) node.left = this._insertRec(node.left, value);
    else if (value > node.data) node.right = this._insertRec(node.right, value);
    // ignore duplicates
    return node;
  }

  deleteItem(value) {
    this.root = this._deleteRec(this.root, value);
  }
  _deleteRec(node, value) {
    if (!node) return null;
    if (value < node.data) node.left = this._deleteRec(node.left, value);
    else if (value > node.data) node.right = this._deleteRec(node.right, value);
    else {
      // Node with only one child or no child
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      // Node with two children: get inorder successor
      let minLarger = node.right;
      while (minLarger.left) minLarger = minLarger.left;
      node.data = minLarger.data;
      node.right = this._deleteRec(node.right, minLarger.data);
    }
    return node;
  }

  find(value) {
    return this._findRec(this.root, value);
  }
  _findRec(node, value) {
    if (!node) return null;
    if (value === node.data) return node;
    if (value < node.data) return this._findRec(node.left, value);
    return this._findRec(node.right, value);
  }

  levelOrderForEach(callback) {
    if (typeof callback !== "function") throw new Error("Callback required");
    const queue = [];
    if (this.root) queue.push(this.root);
    while (queue.length) {
      const node = queue.shift();
      callback(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  inOrderForEach(callback) {
    if (typeof callback !== "function") throw new Error("Callback required");
    function traverse(node) {
      if (!node) return;
      traverse(node.left);
      callback(node);
      traverse(node.right);
    }
    traverse(this.root);
  }

  preOrderForEach(callback) {
    if (typeof callback !== "function") throw new Error("Callback required");
    function traverse(node) {
      if (!node) return;
      callback(node);
      traverse(node.left);
      traverse(node.right);
    }
    traverse(this.root);
  }

  postOrderForEach(callback) {
    if (typeof callback !== "function") throw new Error("Callback required");
    function traverse(node) {
      if (!node) return;
      traverse(node.left);
      traverse(node.right);
      callback(node);
    }
    traverse(this.root);
  }

  height(value) {
    const node = this.find(value);
    if (!node) return null;
    function getHeight(n) {
      if (!n) return -1;
      return 1 + Math.max(getHeight(n.left), getHeight(n.right));
    }
    return getHeight(node);
  }

  depth(value) {
    let depth = 0;
    let node = this.root;
    while (node) {
      if (value === node.data) return depth;
      node = value < node.data ? node.left : node.right;
      depth++;
    }
    return null;
  }

  isBalanced() {
    function check(node) {
      if (!node) return { balanced: true, height: -1 };
      const left = check(node.left);
      const right = check(node.right);
      const balanced =
        left.balanced &&
        right.balanced &&
        Math.abs(left.height - right.height) <= 1;
      return { balanced, height: 1 + Math.max(left.height, right.height) };
    }
    return check(this.root).balanced;
  }

  rebalance() {
    const values = [];
    this.inOrderForEach((node) => values.push(node.data));
    this.root = buildTree(values);
  }
}

export function buildTree(array) {
  if (!Array.isArray(array) || array.length === 0) return null;

  function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
  }

  function merge(left, right) {
    let result = [];
    let i = 0,
      j = 0;
    while (i < left.length && j < right.length) {
      if (left[i] < right[j]) {
        result.push(left[i++]);
      } else {
        result.push(right[j++]);
      }
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
  }

  const deduped = Array.from(new Set(array));
  const sorted = mergeSort(deduped);

  function buildRecursive(arr, start, end) {
    if (start > end) return null;
    const mid = Math.floor((start + end) / 2);
    const node = new Node(arr[mid]);
    node.left = buildRecursive(arr, start, mid - 1);
    node.right = buildRecursive(arr, mid + 1, end);
    return node;
  }

  return buildRecursive(sorted, 0, sorted.length - 1);
}
