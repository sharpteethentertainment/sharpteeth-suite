import { useState, useRef, useEffect } from 'react';

/**
 * Custom hook for smooth modal dragging with RAF throttling
 * @param {Object} initialPosition - Initial { x, y } position
 * @returns {Object} - { position, isDragging, handleMouseDown, isMinimized, isMaximized, handleMinimize, handleMaximize }
 */
export function useModalDrag(initialPosition = { x: 100, y: 100 }) {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const rafRef = useRef(null);
  const pendingPositionRef = useRef(null);

  const handleMouseDown = (e, controlButtonClass) => {
    if (!e.target.closest(`.${controlButtonClass}`)) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
    // Cancel drag if minimizing
    if (!isMinimized) {
      setIsDragging(false);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    }
  };

  const handleMaximize = () => {
    setIsMaximized(!isMaximized);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      // Store pending position
      pendingPositionRef.current = {
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y
      };

      // Use RAF for smooth 60fps updates
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          if (pendingPositionRef.current) {
            setPosition(pendingPositionRef.current);
            pendingPositionRef.current = null;
          }
          rafRef.current = null;
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      pendingPositionRef.current = null;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isDragging, dragOffset]);

  return {
    position,
    isDragging,
    handleMouseDown,
    isMinimized,
    isMaximized,
    handleMinimize,
    handleMaximize
  };
}
