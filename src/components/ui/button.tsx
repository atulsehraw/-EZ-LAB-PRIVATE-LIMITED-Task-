import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'default' | 'destructive';
}

export const Button: React.FC<ButtonProps> = ({ size = 'md', variant = 'default', className = '', children, ...props }) => {
  const classes = `ui-button ui-button-${size} ui-button-${variant} ${className}`.trim();
  return (
    <button {...props} className={classes}>
      {children}
    </button>
  );
};

export default Button;
