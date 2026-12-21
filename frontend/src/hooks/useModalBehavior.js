import { useEffect } from 'react';

/**
 * Locks body scroll and binds Escape (plus optional key handlers) while a modal or drawer is open.
 */
export function useModalBehavior(isOpen, onClose, onExtraKeyDown) {
  useEffect(() => {
    if (!isOpen) return undefined;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (onExtraKeyDown) {
        onExtraKeyDown(event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onExtraKeyDown]);
}
