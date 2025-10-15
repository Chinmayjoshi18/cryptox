import { GripVertical, GripHorizontal } from 'lucide-react';

interface ResizeHandleProps {
  direction: 'horizontal' | 'vertical';
  onResize: (delta: number) => void;
}

export default function ResizeHandle({ direction, onResize }: ResizeHandleProps) {
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const startPos = direction === 'horizontal' ? e.clientX : e.clientY;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const currentPos = direction === 'horizontal' ? moveEvent.clientX : moveEvent.clientY;
      const delta = currentPos - startPos;
      onResize(delta);
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = direction === 'horizontal' ? 'col-resize' : 'row-resize';
    document.body.style.userSelect = 'none';
  };

  return (
    <div
      onMouseDown={handleMouseDown}
      className={`
        group flex items-center justify-center bg-dark-border hover:bg-primary/50 transition-colors cursor-${
          direction === 'horizontal' ? 'col' : 'row'
        }-resize
        ${direction === 'horizontal' ? 'w-1 h-full' : 'h-1 w-full'}
      `}
      title={`Drag to resize ${direction === 'horizontal' ? 'width' : 'height'}`}
    >
      {direction === 'horizontal' ? (
        <GripVertical className="w-3 h-3 text-dark-textSecondary group-hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
      ) : (
        <GripHorizontal className="w-3 h-3 text-dark-textSecondary group-hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
    </div>
  );
}

