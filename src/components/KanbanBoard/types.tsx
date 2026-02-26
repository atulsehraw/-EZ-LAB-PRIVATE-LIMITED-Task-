export interface Card {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
}

export interface ColumnType {
  id: string;
  title: string;
  color: 'blue' | 'orange' | 'green';
}