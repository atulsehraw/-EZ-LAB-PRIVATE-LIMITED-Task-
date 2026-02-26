import React, { useState } from 'react';
import Column from './Column';
import type { Card, ColumnType } from './types';
import './KanbanBoard.css';

interface BoardState {
  [key: string]: Card[];
}

const KanbanBoard: React.FC = () => {
  const [board, setBoard] = useState<BoardState>({
    todo: [
      { id: '1', title: 'Create initial project plan', priority: 'high' },
      { id: '2', title: 'Design landing page', priority: 'high' },
      { id: '3', title: 'Review codebase structure', priority: 'medium' },
    ],
    inProgress: [
      { id: '4', title: 'Implement authentication', priority: 'high' },
      { id: '5', title: 'Set up database schema', priority: 'high' },
      { id: '6', title: 'Fix navbar bugs', priority: 'medium' },
    ],
    done: [
      { id: '7', title: 'Organize project repository', priority: 'medium' },
      { id: '8', title: 'Write API documentation', priority: 'low' },
    ],
  });

  const columns: ColumnType[] = [
    { id: 'todo', title: 'Todo', color: 'blue' },
    { id: 'inProgress', title: 'In Progress', color: 'orange' },
    { id: 'done', title: 'Done', color: 'green' },
  ];

  const handleAddCard = (columnId: string, title: string) => {
    const newCard: Card = {
      id: Date.now().toString(),
      title,
      priority: 'medium',
    };
    setBoard((prev) => ({
      ...prev,
      [columnId]: [...prev[columnId], newCard],
    }));
  };

  const handleDeleteCard = (columnId: string, cardId: string) => {
    setBoard((prev) => ({
      ...prev,
      [columnId]: prev[columnId].filter((card) => card.id !== cardId),
    }));
  };

  const handleEditCard = (columnId: string, cardId: string, newTitle: string) => {
    setBoard((prev) => ({
      ...prev,
      [columnId]: prev[columnId].map((card) =>
        card.id === cardId ? { ...card, title: newTitle } : card
      ),
    }));
  };

  const handleDragStart = (e: React.DragEvent, cardId: string, sourceColumnId: string) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('cardId', cardId);
    e.dataTransfer.setData('sourceColumnId', sourceColumnId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('cardId');
    const sourceColumnId = e.dataTransfer.getData('sourceColumnId');

    if (sourceColumnId !== targetColumnId) {
      const card = board[sourceColumnId].find((c) => c.id === cardId);
      if (card) {
        setBoard((prev) => ({
          ...prev,
          [sourceColumnId]: prev[sourceColumnId].filter((c) => c.id !== cardId),
          [targetColumnId]: [...prev[targetColumnId], card],
        }));
      }
    }
  };

  return (
    <div className="kanban-board">
      <div className="kanban-container">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            cards={board[column.id]}
            onAddCard={handleAddCard}
            onDeleteCard={handleDeleteCard}
            onEditCard={handleEditCard}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;