
import React, { useReducer, useState, useCallback } from 'react';
import type { TreeNode, TreeAction } from '../types/tree';
import { TreeNodeItem } from './TreeNodeItem';
import { treeReducer, generateMockChildren } from '../lib/treeUtils';

interface TreeViewProps {
  initialData?: TreeNode[];
}

export const TreeView: React.FC<TreeViewProps> = ({ initialData = [] }) => {
  const [tree, dispatch] = useReducer(treeReducer, initialData);
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [draggedOverNodeId, setDraggedOverNodeId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleLazyLoad = useCallback(
    async (nodeId: string): Promise<TreeNode[]> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const node = findNodeInTree(tree, nodeId);
          if (node) {
            const children = generateMockChildren(node.name);
            resolve(children);
          } else {
            resolve([]);
          }
        }, 500);
      });
    },
    [tree]
  );

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, nodeId: string) => {
    setDraggingNodeId(nodeId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, nodeId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDraggedOverNodeId(nodeId);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDraggedOverNodeId(null);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetParentId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggingNodeId && draggingNodeId !== targetParentId) {
      dispatch({
        type: 'MOVE_NODE',
        sourceNodeId: draggingNodeId,
        targetParentId,
      });
    }

    setDraggingNodeId(null);
    setDraggedOverNodeId(null);
  };

  const handleRootDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggingNodeId) {
      dispatch({
        type: 'MOVE_NODE',
        sourceNodeId: draggingNodeId,
        targetParentId: null,
      });
    }

    setDraggingNodeId(null);
    setDraggedOverNodeId(null);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
      }}
      onDrop={handleRootDrop}
      className="w-full p-6 rounded-lg border border-border bg-card shadow-sm flex justify-center"
    >
      {tree.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <p>No nodes yet. Add one to get started!</p>
        </div>
      ) : (
        <div className={`tree-root space-y-2 ${modalOpen ? 'blurred' : ''}`}>
          {tree.map((node) => (
            <TreeNodeRenderer
              key={node.id}
              node={node}
              depth={0}
              dispatch={dispatch}
              onLazyLoad={handleLazyLoad}
              draggingNodeId={draggingNodeId}
              draggedOverNodeId={draggedOverNodeId}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onModalChange={setModalOpen}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface TreeNodeRendererProps {
  node: TreeNode;
  depth: number;
  dispatch: React.Dispatch<TreeAction>;
  onLazyLoad: (nodeId: string) => Promise<TreeNode[]>;
  draggingNodeId: string | null;
  draggedOverNodeId: string | null;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, nodeId: string) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>, nodeId: string) => void;
  onDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, targetParentId: string) => void;
  onModalChange: (open: boolean) => void;
}

const TreeNodeRenderer: React.FC<TreeNodeRendererProps> = ({
  node,
  depth,
  dispatch,
  onLazyLoad,
  draggingNodeId,
  draggedOverNodeId,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onModalChange,
}) => {
  return (
    <div>
      <TreeNodeItem
        node={node}
        depth={depth}
        onDispatch={dispatch}
        onLazyLoad={onLazyLoad}
        draggingNodeId={draggingNodeId}
        draggedOverNodeId={draggedOverNodeId}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onModalChange={onModalChange}
      />
      {node.isExpanded && node.children.length > 0 && (
        <div className="space-y-2">
          {node.children.map((child: TreeNode) => (
            <TreeNodeRenderer
              key={child.id}
              node={child}
              depth={depth + 1}
              dispatch={dispatch}
              onLazyLoad={onLazyLoad}
              draggingNodeId={draggingNodeId}
              draggedOverNodeId={draggedOverNodeId}
              onDragStart={onDragStart}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onModalChange={onModalChange}
            />
          ))}
        </div>
      )}
    </div>
  );
};

function findNodeInTree(tree: TreeNode[], nodeId: string): TreeNode | null {
  for (const node of tree) {
    if (node.id === nodeId) return node;
    const found = findNodeInTree(node.children, nodeId);
    if (found) return found;
  }
  return null;
}