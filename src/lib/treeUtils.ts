
import type { TreeNode, TreeAction } from '../types/tree';
import { nanoid } from 'nanoid';

export function findNode(
  tree: TreeNode[],
  nodeId: string
): TreeNode | null {
  for (const node of tree) {
    if (node.id === nodeId) {
      return node;
    }
    const found = findNode(node.children, nodeId);
    if (found) {
      return found;
    }
  }
  return null;
}

export function removeNode(tree: TreeNode[], nodeId: string): TreeNode[] {
  return tree
    .filter((node) => node.id !== nodeId)
    .map((node) => ({
      ...node,
      children: removeNode(node.children, nodeId),
    }));
}

export function updateNode(
  tree: TreeNode[],
  nodeId: string,
  updates: Partial<TreeNode>
): TreeNode[] {
  return tree.map((node) => {
    if (node.id === nodeId) {
      return { ...node, ...updates };
    }
    return {
      ...node,
      children: updateNode(node.children, nodeId, updates),
    };
  });
}

export function addChildNode(
  tree: TreeNode[],
  parentId: string,
  nodeName: string
): TreeNode[] {
  const newNode: TreeNode = {
    id: nanoid(),
    name: nodeName,
    children: [],
    isExpanded: false,
    isLoading: false,
    isEditing: false,
    hasChildren: false,
  };

  return tree.map((node) => {
    if (node.id === parentId) {
      return {
        ...node,
        children: [...node.children, newNode],
      };
    }
    return {
      ...node,
      children: addChildNode(node.children, parentId, nodeName),
    };
  });
}

export function moveNode(
  tree: TreeNode[],
  sourceNodeId: string,
  targetParentId: string | null
): TreeNode[] {
  let nodeToMove: TreeNode | null = null;
  let updatedTree = tree.map((node) => {
    if (node.id === sourceNodeId) {
      nodeToMove = node;
      return null;
    }
    return {
      ...node,
      children: node.children.filter((child: TreeNode) => {
        if (child.id === sourceNodeId) {
          nodeToMove = child;
          return false;
        }
        return true;
      }),
    };
  }).filter((node) => node !== null) as TreeNode[];

  updatedTree = removeNode(updatedTree, sourceNodeId);

  if (!nodeToMove) {
    return tree;
  }

  if (targetParentId === null) {
    return [...updatedTree, nodeToMove];
  }

  return updatedTree.map((node) => {
    if (node.id === targetParentId) {
      return {
        ...node,
        children: [...node.children, nodeToMove!],
      };
    }
    return {
      ...node,
      children: moveNode(node.children, sourceNodeId, targetParentId),
    };
  });
}

export function treeReducer(tree: TreeNode[], action: TreeAction): TreeNode[] {
  switch (action.type) {
    case 'TOGGLE_EXPAND': {
      const node = findNode(tree, action.nodeId);
      if (!node) return tree;
      return updateNode(tree, action.nodeId, {
        isExpanded: !node.isExpanded,
      });
    }

    case 'ADD_NODE': {
      return addChildNode(tree, action.parentId, action.nodeName);
    }

    case 'REMOVE_NODE': {
      return removeNode(tree, action.nodeId);
    }

    case 'UPDATE_NODE_NAME': {
      return updateNode(tree, action.nodeId, { name: action.newName });
    }

    case 'START_EDITING': {
      return updateNode(tree, action.nodeId, { isEditing: true });
    }

    case 'STOP_EDITING': {
      return updateNode(tree, action.nodeId, { isEditing: false });
    }

    case 'SET_LOADING': {
      return updateNode(tree, action.nodeId, { isLoading: action.isLoading });
    }

    case 'MOVE_NODE': {
      return moveNode(tree, action.sourceNodeId, action.targetParentId);
    }

    case 'LOAD_CHILDREN': {
      return updateNode(tree, action.nodeId, {
        children: action.children,
        isLoading: false,
      });
    }

    default:
      return tree;
  }
}

export function generateMockChildren(parentName: string): TreeNode[] {
  const childCount = Math.floor(Math.random() * 3) + 1;
  const children: TreeNode[] = [];

  for (let i = 0; i < childCount; i++) {
    children.push({
      id: nanoid(),
      name: `${parentName} - Child ${i + 1}`,
      children: [],
      isExpanded: false,
      isLoading: false,
      isEditing: false,
      hasChildren: Math.random() > 0.6,
    });
  }

  return children;
}