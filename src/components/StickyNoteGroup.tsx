import React from 'react';
import { StickyNote } from './StickyNote';

interface StickyNoteData {
  id: string;
  text: string;
  color: 'purple' | 'pink' | 'green' | 'yellow' | 'orange';
}

interface StickyNoteGroupProps {
  notes: StickyNoteData[];
  title?: string;
  layout?: 'grid' | 'cluster';
}

export function StickyNoteGroup({ notes, title, layout = 'grid' }: StickyNoteGroupProps) {
  return (
    <div className="relative">
      {title && (
        <h4 className="mb-2 text-center font-medium">{title}</h4>
      )}
      <div className={`${layout === 'grid' ? 'grid grid-cols-4 gap-2' : 'flex flex-wrap gap-2 justify-center'}`}>
        {notes.map((note) => (
          <StickyNote
            key={note.id}
            color={note.color}
            text={note.text}
            size="medium"
          />
        ))}
      </div>
    </div>
  );
}