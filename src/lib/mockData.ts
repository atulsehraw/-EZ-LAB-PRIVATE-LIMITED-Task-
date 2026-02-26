
import type { TreeNode } from '../types/tree';
import { nanoid } from 'nanoid';

export const mockTreeData: TreeNode[] = [
  {
    id: nanoid(),
    name: 'Root A',
    children: [
      {
        id: nanoid(),
        name: 'Child A-1',
        children: [
          {
            id: nanoid(),
            name: 'Grandchild A-1-1',
            children: [],
            isExpanded: false,
            isLoading: false,
            isEditing: false,
            hasChildren: true,
          },
          {
            id: nanoid(),
            name: 'Grandchild A-1-2',
            children: [],
            isExpanded: false,
            isLoading: false,
            isEditing: false,
            hasChildren: false,
          },
        ],
        isExpanded: true,
        isLoading: false,
        isEditing: false,
        hasChildren: true,
      },
      {
        id: nanoid(),
        name: 'Child A-2',
        children: [],
        isExpanded: false,
        isLoading: false,
        isEditing: false,
        hasChildren: true,
      },
      {
        id: nanoid(),
        name: 'Child A-3',
        children: [],
        isExpanded: false,
        isLoading: false,
        isEditing: false,
        hasChildren: false,
      },
    ],
    isExpanded: true,
    isLoading: false,
    isEditing: false,
    hasChildren: true,
  },
  {
    id: nanoid(),
    name: 'Root B',
    children: [
      {
        id: nanoid(),
        name: 'Child B-1',
        children: [],
        isExpanded: false,
        isLoading: false,
        isEditing: false,
        hasChildren: true,
      },
      {
        id: nanoid(),
        name: 'Child B-2',
        children: [],
        isExpanded: false,
        isLoading: false,
        isEditing: false,
        hasChildren: false,
      },
    ],
    isExpanded: false,
    isLoading: false,
    isEditing: false,
    hasChildren: true,
  },
  {
    id: nanoid(),
    name: 'Root C',
    children: [],
    isExpanded: false,
    isLoading: false,
    isEditing: false,
    hasChildren: true,
  },
];