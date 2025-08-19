import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const GenreSelector = ({ selectedGenres, onGenreChange }) => {
  const genres = [
    { id: 'classical', name: 'Classical', icon: 'Music2', color: 'var(--color-primary)' },
    { id: 'jazz', name: 'Jazz', icon: 'Music4', color: 'var(--color-secondary)' },
    { id: 'rock', name: 'Rock', icon: 'Guitar', color: 'var(--color-error)' },
    { id: 'electronic', name: 'Electronic', icon: 'Zap', color: 'var(--color-accent)' },
    { id: 'ambient', name: 'Ambient', icon: 'Cloud', color: 'var(--color-success)' },
    { id: 'pop', name: 'Pop', icon: 'Heart', color: 'var(--color-warning)' },
    { id: 'hip-hop', name: 'Hip Hop', icon: 'Mic', color: 'var(--color-destructive)' },
    { id: 'folk', name: 'Folk', icon: 'TreePine', color: 'var(--color-muted-foreground)' }
  ];

  const handleGenreToggle = (genreId) => {
    const newSelection = selectedGenres?.includes(genreId)
      ? selectedGenres?.filter(id => id !== genreId)
      : [...selectedGenres, genreId];
    onGenreChange(newSelection);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-foreground">Genre Selection</h3>
        <span className="text-xs text-muted-foreground">
          {selectedGenres?.length} selected
        </span>
      </div>
      <div className="flex flex-wrap gap-2 md:grid md:grid-cols-4 md:gap-3">
        {genres?.map((genre) => {
          const isSelected = selectedGenres?.includes(genre?.id);
          
          return (
            <button
              key={genre?.id}
              onClick={() => handleGenreToggle(genre?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-all duration-200 min-w-0 ${
                isSelected
                  ? 'border-primary bg-primary/10 text-primary shadow-small'
                  : 'border-border bg-background hover:border-primary/50 hover:bg-muted/30 text-foreground'
              }`}
            >
              <Icon 
                name={genre?.icon} 
                size={16} 
                color={isSelected ? genre?.color : 'var(--color-muted-foreground)'} 
              />
              <span className="text-sm font-medium truncate">{genre?.name}</span>
            </button>
          );
        })}
      </div>
      {selectedGenres?.length > 0 && (
        <div className="p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Selected genres will be blended in the composition
            </span>
            <button
              onClick={() => onGenreChange([])}
              className="text-xs text-primary hover:text-primary/80 font-medium"
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GenreSelector;