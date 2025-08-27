import { Tree } from "./balanced-bst.js";

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};

function randomArray(size, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max));
}

const arr = randomArray(15);
const tree = new Tree(arr);
console.log("Initial tree:");
prettyPrint(tree.root);

console.log("Is balanced?", tree.isBalanced());

console.log("Level order:");
tree.levelOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPreorder:");
tree.preOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPostorder:");
tree.postOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nInorder:");
tree.inOrderForEach((node) => process.stdout.write(node.data + " "));
console.log();

tree.insert(150);
tree.insert(200);
tree.insert(250);
console.log("Tree after adding >100 values:");
prettyPrint(tree.root);

console.log("Is balanced?", tree.isBalanced());

tree.rebalance();
console.log("Tree after rebalancing:");
prettyPrint(tree.root);

console.log("Is balanced?", tree.isBalanced());

console.log("Level order:");
tree.levelOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPreorder:");
tree.preOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPostorder:");
tree.postOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nInorder:");
tree.inOrderForEach((node) => process.stdout.write(node.data + " "));
console.log();
