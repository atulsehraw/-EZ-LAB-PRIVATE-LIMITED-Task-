import React from 'react';

export const ChevronRight: React.FC<{ className?: string }> = ({ className }) => (
  <span className={className} aria-hidden>
    ▶
  </span>
);

export const Plus: React.FC<{ className?: string }> = ({ className }) => (
  <span className={className} aria-hidden>
    +
  </span>
);

export const Trash2: React.FC<{ className?: string }> = ({ className }) => (
  <span className={className} aria-hidden>
    🗑
  </span>
);

export const Edit2: React.FC<{ className?: string }> = ({ className }) => (
  <span className={className} aria-hidden>
    ✎
  </span>
);

export const Check: React.FC<{ className?: string }> = ({ className }) => (
  <span className={className} aria-hidden>
    ✓
  </span>
);

export const X: React.FC<{ className?: string }> = ({ className }) => (
  <span className={className} aria-hidden>
    ✕
  </span>
);

export const Loader2: React.FC<{ className?: string }> = ({ className }) => (
  <span className={className} aria-hidden>
    ⏳
  </span>
);

export const Minus: React.FC<{ className?: string }> = ({ className }) => (
  <span className={className} aria-hidden>
    −
  </span>
);

export default {};
