import React, { useState } from 'react';
import Card from './Card';
import type { Card as CardType, ColumnType } from './types';
import './Column.css';

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
  onAddCard: (columnId: string, title: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onEditCard: (columnId: string, cardId: string, newTitle: string) => void;
  onDragStart: (e: React.DragEvent, cardId: string, columnId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
}

const Column: React.FC<ColumnProps> = ({
  column,
  cards,
  onAddCard,
  onDeleteCard,
  onEditCard,
  onDragStart,
  onDragOver,
  onDrop,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleAddClick = () => {
    setIsAdding(true);
  };

  const handleAddSubmit = () => {
    if (inputValue.trim()) {
      onAddCard(column.id, inputValue);
      setInputValue('');
      setIsAdding(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddSubmit();
    } else if (e.key === 'Escape') {
      setIsAdding(false);
      setInputValue('');
    }
  };

  return (
    <div
      className={`column column-${column.color}`}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, column.id)}
    >
      <div className="column-header">
        <h2 className="column-title">{column.title}</h2>
        <span className="card-count">{cards.length}</span>
      </div>

      <div className="cards-container">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            columnId={column.id}
            onDelete={onDeleteCard}
            onEdit={onEditCard}
            onDragStart={onDragStart}
          />
        ))}
      </div>

      <div className="add-card-section">
        {isAdding ? (
          <div className="add-card-input">
            <input
              type="text"
              placeholder="Enter card title..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              autoFocus
            />
            <div className="add-card-actions">
              <button onClick={handleAddSubmit} className="btn-confirm">
                Add
              </button>
              <button
                onClick={() => {
                  setIsAdding(false);
                  setInputValue('');
                }}
                className="btn-cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button onClick={handleAddClick} className="add-card-btn">
            + Add Card
          </button>
        )}
      </div>
    </div>
  );
};

export default Column;