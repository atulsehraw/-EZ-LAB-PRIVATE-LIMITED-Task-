
import React, { useState, useRef, useEffect } from 'react';
import type { TreeNode, TreeAction } from '../types/tree';

import { Button } from './ui/button';
import Input from './ui/input';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import {
  Plus,
  Minus,
  Trash2,
  Edit2,
  Check,
  X,
  Loader2,
} from './ui/icons';

interface TreeNodeItemProps {
  node: TreeNode;
  depth: number;
  onDispatch: (action: TreeAction) => void;
  onLazyLoad: (nodeId: string) => Promise<TreeNode[]>;
  draggingNodeId: string | null;
  draggedOverNodeId: string | null;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, nodeId: string) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>, nodeId: string) => void;
  onDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, targetParentId: string) => void;
  onModalChange: (open: boolean) => void;
}

export const TreeNodeItem: React.FC<TreeNodeItemProps> = ({
  node,
  depth,
  onDispatch,
  onLazyLoad,
  draggingNodeId,
  draggedOverNodeId,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onModalChange,
}) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newNodeName, setNewNodeName] = useState('');
  const [editName, setEditName] = useState(node.name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (node.isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [node.isEditing]);

  const handleToggleExpand = async () => {
    if (node.isExpanded) {
      onDispatch({ type: 'TOGGLE_EXPAND', nodeId: node.id });
    } else {
      if (node.hasChildren && node.children.length === 0) {
        onDispatch({ type: 'SET_LOADING', nodeId: node.id, isLoading: true });
        try {
          const children = await onLazyLoad(node.id);
          onDispatch({
            type: 'LOAD_CHILDREN',
            nodeId: node.id,
            children,
          });
        } catch (error) {
          console.error('Failed to load children:', error);
          onDispatch({
            type: 'SET_LOADING',
            nodeId: node.id,
            isLoading: false,
          });
        }
      }
      onDispatch({ type: 'TOGGLE_EXPAND', nodeId: node.id });
    }
  };

  const handleAddNode = () => {
    if (newNodeName.trim()) {
      onDispatch({
        type: 'ADD_NODE',
        parentId: node.id,
        nodeName: newNodeName.trim(),
      });
      setNewNodeName('');
      setShowAddDialog(false);
      onModalChange(false);
    }
  };

  const handleDeleteNode = () => {
    onDispatch({ type: 'REMOVE_NODE', nodeId: node.id });
    setShowDeleteDialog(false);
  };

  const handleStartEdit = () => {
    setEditName(node.name);
    onDispatch({ type: 'START_EDITING', nodeId: node.id });
  };

  const handleSaveEdit = () => {
    if (editName.trim()) {
      onDispatch({
        type: 'UPDATE_NODE_NAME',
        nodeId: node.id,
        newName: editName.trim(),
      });
    }
    onDispatch({ type: 'STOP_EDITING', nodeId: node.id });
  };

  const handleCancelEdit = () => {
    onDispatch({ type: 'STOP_EDITING', nodeId: node.id });
  };

  const hasChildren = node.children.length > 0 || node.hasChildren;
  const isDragging = draggingNodeId === node.id;
  const isDraggedOver = draggedOverNodeId === node.id;

  return (
    <div className="select-none group" data-depth={depth}>
      <div
        draggable
        onDragStart={(e) => onDragStart(e, node.id)}
        onDragOver={(e) => onDragOver(e, node.id)}
        onDragLeave={onDragLeave}
        onDrop={(e) => onDrop(e, node.id)}
        className={`tree-node flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
          isDragging ? 'opacity-40 bg-muted scale-95' : ''
        } ${isDraggedOver ? 'bg-blue-100 dark:bg-blue-900/40 ring-2 ring-blue-400 dark:ring-blue-500' : 'group-hover:bg-muted/50'}`}
        style={{ marginLeft: `${depth * 24}px` }}
      >
        {hasChildren ? (
          <button
            onClick={handleToggleExpand}
            className="toggle-button flex-shrink-0 p-2 hover:bg-primary/10 rounded-md transition-all duration-200 text-primary text-xl"
            disabled={node.isLoading}
            aria-label={node.isExpanded ? 'Collapse node' : 'Expand node'}
          >
            {node.isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            ) : node.isExpanded ? (
              <Minus className="w-6 h-6" />
            ) : (
              <Plus className="w-6 h-6" />
            )}
          </button>
        ) : (
          <div className="w-8" />
        )}

        <div className="avatar flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-bold shadow-md">
          {node.name.charAt(0).toUpperCase()}
        </div>

        {node.isEditing ? (
          <div className="flex items-center gap-2 flex-1">
              <Input
              ref={inputRef}
              value={editName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditName(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === 'Enter') {
                  handleSaveEdit();
                } else if (e.key === 'Escape') {
                  handleCancelEdit();
                }
              }}
              className="node-input h-9 text-sm font-medium"
              placeholder="Node name"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={handleSaveEdit}
              className="h-9 w-9 p-0 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30"
            >
              <Check className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleCancelEdit}
              className="h-9 w-9 p-0 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <span
            onDoubleClick={handleStartEdit}
            className="node-label flex-1 text-sm font-medium text-foreground cursor-text hover:bg-primary/5 px-3 py-1.5 rounded-md transition-colors duration-150"
          >
            {node.name}
          </span>
        )}

        {!node.isEditing && (
<div className="node-actions ml-auto flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button
              size="sm"
              variant="ghost"
              onClick={handleStartEdit}
              className="h-10 w-10 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-lg"
              title="Edit node name"
            >
              <Edit2 className="w-5 h-5" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowAddDialog(true)}
              className={`h-12 w-12 p-0 ${showAddDialog ? 'bg-gray-200' : 'hover:bg-green-100 dark:hover:bg-green-900/30'} text-green-600 dark:text-green-400 text-2xl`}
              title="Add child node"
            >
              <Plus className="w-6 h-6" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowDeleteDialog(true)}
              className="h-10 w-10 p-0 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 text-lg"
              title="Delete node"
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        )}
      </div>

      <AlertDialog open={showAddDialog} onOpenChange={(open) => { setShowAddDialog(open); onModalChange(open); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Add Child Node</AlertDialogTitle>
            <AlertDialogDescription>
              Enter a name for the new child node under "{node.name}"
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Input
            value={newNodeName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewNodeName(e.target.value)}
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
              if (e.key === 'Enter') {
                handleAddNode();
              }
            }}
            placeholder="Node name"
            autoFocus
          />
          <div className="flex gap-2 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleAddNode}>
              Add Node
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Node</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{node.name}" and all its child
              nodes? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-2 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteNode}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};