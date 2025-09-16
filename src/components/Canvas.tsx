import React, { useState, useRef, useEffect } from 'react';
import { StickyNote } from './StickyNote';

interface CanvasNote {
  id: string;
  content: string;
  type: 'question' | 'answer' | 'insight';
  x: number;
  y: number;
  color: string;
  questionIndex?: number;
}

interface CanvasProps {
  notes: CanvasNote[];
  onPanToNote?: (noteId: string) => void;
}

export function Canvas({ notes, onPanToNote }: CanvasProps) {
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Auto-pan to the latest answer when a new note is added
  useEffect(() => {
    const answerNotes = notes.filter(note => note.type === 'answer');
    if (answerNotes.length > 0) {
      const latestAnswer = answerNotes[answerNotes.length - 1];
      panToNote(latestAnswer);
    }
  }, [notes.length]);

  const panToNote = (note: CanvasNote) => {
    if (!canvasRef.current) return;
    
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const canvasWidth = canvasRect.width;
    const canvasHeight = canvasRect.height;
    
    // Calculate the position to center the note in the viewport
    const targetX = -(note.x - canvasWidth / 2);
    const targetY = -(note.y - canvasHeight / 2);
    
    // Smooth animation to the target position
    const duration = 800;
    const startTime = Date.now();
    const startX = panX;
    const startY = panY;
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeInOutQuad = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      const easedProgress = easeInOutQuad(progress);
      
      const currentX = startX + (targetX - startX) * easedProgress;
      const currentY = startY + (targetY - startY) * easedProgress;
      
      setPanX(currentX);
      setPanY(currentY);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current || (e.target as HTMLElement).closest('.canvas-background')) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - panX, y: e.clientY - panY });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPanX(e.clientX - dragStart.x);
      setPanY(e.clientY - dragStart.y);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) {
      // Zoom functionality
      const scaleChange = e.deltaY > 0 ? 0.9 : 1.1;
      setScale(prev => Math.max(0.1, Math.min(3, prev * scaleChange)));
    } else {
      // Pan with mouse wheel
      setPanX(prev => prev - e.deltaX);
      setPanY(prev => prev - e.deltaY);
    }
  };

  // Reset to center view
  const resetView = () => {
    setPanX(0);
    setPanY(0);
    setScale(1);
  };

  return (
    <div 
      ref={canvasRef}
      className="relative w-full h-full bg-gray-50 overflow-hidden cursor-move"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* Grid Pattern */}
      <div 
        className="canvas-background absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: `${20 * scale}px ${20 * scale}px`,
          transform: `translate(${panX % (20 * scale)}px, ${panY % (20 * scale)}px)`
        }}
      />

      {/* Canvas Content */}
      <div 
        className="absolute inset-0"
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${scale})`,
          transformOrigin: '0 0'
        }}
      >
        {notes.map((note) => (
          <div
            key={note.id}
            className="absolute"
            style={{
              left: note.x,
              top: note.y,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <StickyNote
              content={note.content}
              color={note.color}
              type={note.type}
              isNew={note.type === 'answer' && note.id === notes.filter(n => n.type === 'answer').slice(-1)[0]?.id}
            />
          </div>
        ))}
      </div>

      {/* Canvas Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2 z-10">
        <button
          onClick={resetView}
          className="bg-white border border-gray-300 rounded px-3 py-2 text-sm hover:bg-gray-50 transition-colors shadow-sm"
        >
          Reset View
        </button>
        <div className="bg-white border border-gray-300 rounded px-3 py-2 text-xs text-gray-600 shadow-sm">
          Zoom: {Math.round(scale * 100)}%
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-600 max-w-xs">
        <p><strong>Canvas Controls:</strong></p>
        <p>• Drag to pan • Scroll to move • Ctrl+Scroll to zoom</p>
        <p>• Auto-follows your answers</p>
      </div>
    </div>
  );
}