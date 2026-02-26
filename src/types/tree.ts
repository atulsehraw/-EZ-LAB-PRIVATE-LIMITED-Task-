
export interface TreeNode {
  id: string;
  name: string;
  children: TreeNode[];
  isExpanded: boolean;
  isLoading: boolean;
  isEditing: boolean;
  hasChildren: boolean;
}

export type TreeAction =
  | { type: 'TOGGLE_EXPAND'; nodeId: string }
  | { type: 'ADD_NODE'; parentId: string; nodeName: string }
  | { type: 'REMOVE_NODE'; nodeId: string }
  | { type: 'UPDATE_NODE_NAME'; nodeId: string; newName: string }
  | { type: 'START_EDITING'; nodeId: string }
  | { type: 'STOP_EDITING'; nodeId: string }
  | { type: 'SET_LOADING'; nodeId: string; isLoading: boolean }
  | { type: 'MOVE_NODE'; sourceNodeId: string; targetParentId: string | null }
  | { type: 'LOAD_CHILDREN'; nodeId: string; children: TreeNode[] };