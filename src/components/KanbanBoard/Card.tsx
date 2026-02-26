import React, { useState } from 'react';
import type { Card as CardType } from './types';
import './Card.css';

interface CardProps {
  card: CardType;
  columnId: string;
  onDelete: (columnId: string, cardId: string) => void;
  onEdit: (columnId: string, cardId: string, newTitle: string) => void;
  onDragStart: (e: React.DragEvent, cardId: string, columnId: string) => void;
}

const Card: React.FC<CardProps> = ({
  card,
  columnId,
  onDelete,
  onEdit,
  onDragStart,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(card.title);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleEditSubmit = () => {
    if (editValue.trim()) {
      onEdit(columnId, card.id, editValue);
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditValue(card.title);
    }
  };

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  return (
    <div
      className="card"
      draggable
      onDragStart={(e) => onDragStart(e, card.id, columnId)}
    >
      <div className="card-header">
        <div className="card-priority" style={{ backgroundColor: getPriorityColor(card.priority) }}></div>
        {isEditing ? (
          <input
            type="text"
            className="card-edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyPress={handleKeyPress}
            onBlur={handleEditSubmit}
            autoFocus
          />
        ) : (
          <p className="card-title" onClick={handleEditClick}>
            {card.title}
          </p>
        )}
      </div>
      <button
        className="card-delete-btn"
        onClick={() => onDelete(columnId, card.id)}
        title="Delete card"
      >
        ✕
      </button>
    </div>
  );
};

export default Card;