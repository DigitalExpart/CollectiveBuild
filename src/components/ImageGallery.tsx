import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ImageGallery() {
  const images = [
    'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1522770179533-24471fcdba45?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1533827432537-70133748f5c8?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=300&h=200&fit=crop',
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {images.map((src, index) => (
        <div key={index} className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer">
          <ImageWithFallback
            src={src}
            alt={`Gallery image ${index + 1}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
      ))}
    </div>
  );
}