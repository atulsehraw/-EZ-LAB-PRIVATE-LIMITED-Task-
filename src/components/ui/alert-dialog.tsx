import React from 'react';

import ReactDOM from 'react-dom';

export const AlertDialog: React.FC<{ open: boolean; onOpenChange: (open: boolean) => void; children?: React.ReactNode }> = ({ open, children }) => {
  if (!open) return null;
  // render portal to body so tree blur does not affect dialog
  return ReactDOM.createPortal(
    <div className="ui-alert-backdrop">{children}</div>,
    document.body
  );
};

export const AlertDialogContent: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="ui-alert-content">{children}</div>
);

export const AlertDialogHeader: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="ui-alert-header">{children}</div>
);

export const AlertDialogTitle: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <h3 className="ui-alert-title">{children}</h3>
);

export const AlertDialogDescription: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <p className="ui-alert-description">{children}</p>
);

export const AlertDialogCancel: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, ...props }) => (
  <button {...props} className={`ui-button ui-button-sm ui-button-ghost ${props.className || ''}`.trim()}>
    {children}
  </button>
);

export const AlertDialogAction: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, ...props }) => (
  <button {...props} className={`ui-button ui-button-sm ${props.className || ''}`.trim()}>
    {children}
  </button>
);

export default AlertDialog;
