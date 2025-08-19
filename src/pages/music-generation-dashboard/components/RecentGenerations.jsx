import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentGenerations = ({ generations, onPlay, onDownload, onEdit, currentlyPlaying }) => {
  const [hoveredGeneration, setHoveredGeneration] = useState(null);

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })?.format(new Date(date));
  };

  const getGenreColor = (genre) => {
    const colors = {
      classical: 'var(--color-primary)',
      jazz: 'var(--color-secondary)',
      rock: 'var(--color-error)',
      electronic: 'var(--color-accent)',
      ambient: 'var(--color-success)',
      pop: 'var(--color-warning)'
    };
    return colors?.[genre] || 'var(--color-muted-foreground)';
  };

  if (!generations || generations?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-xl shadow-medium p-8 text-center">
        <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Music" size={32} color="var(--color-muted-foreground)" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Recent Generations</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Your generated music will appear here for quick access and management.
        </p>
        <Button variant="outline" size="sm">
          <Icon name="Plus" size={16} className="mr-2" />
          Generate Your First Track
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl shadow-medium p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Clock" size={20} color="var(--color-success)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Recent Generations</h3>
            <p className="text-sm text-muted-foreground">{generations?.length} tracks</p>
          </div>
        </div>
        <Button variant="ghost" size="sm">
          <Icon name="MoreHorizontal" size={16} />
        </Button>
      </div>
      <div className="space-y-3">
        {generations?.map((generation) => {
          const isPlaying = currentlyPlaying === generation?.id;
          const isHovered = hoveredGeneration === generation?.id;
          
          return (
            <div
              key={generation?.id}
              onMouseEnter={() => setHoveredGeneration(generation?.id)}
              onMouseLeave={() => setHoveredGeneration(null)}
              className="group p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/30 transition-all duration-200"
            >
              <div className="flex items-center space-x-4">
                {/* Waveform Visualization */}
                <div className="relative w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                  {isPlaying ? (
                    <div className="flex items-center space-x-0.5">
                      {[1, 2, 3, 4]?.map((i) => (
                        <div
                          key={i}
                          className="w-1 bg-primary rounded-full animate-pulse"
                          style={{
                            height: `${Math.random() * 16 + 8}px`,
                            animationDelay: `${i * 0.1}s`
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <Icon 
                      name="Music" 
                      size={20} 
                      color={getGenreColor(generation?.genre)} 
                    />
                  )}
                </div>

                {/* Track Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {generation?.title}
                    </h4>
                    <span 
                      className="px-2 py-0.5 text-xs font-medium rounded-full"
                      style={{ 
                        backgroundColor: `${getGenreColor(generation?.genre)}20`,
                        color: getGenreColor(generation?.genre)
                      }}
                    >
                      {generation?.genre}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                    <span>{formatDuration(generation?.duration)}</span>
                    <span>•</span>
                    <span>{generation?.tempo} BPM</span>
                    <span>•</span>
                    <span>{formatDate(generation?.createdAt)}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className={`flex items-center space-x-1 transition-opacity duration-200 ${
                  isHovered || isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onPlay(generation?.id)}
                    className="w-8 h-8 p-0"
                  >
                    <Icon 
                      name={isPlaying ? "Pause" : "Play"} 
                      size={14} 
                    />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(generation?.id)}
                    className="w-8 h-8 p-0"
                  >
                    <Icon name="Edit3" size={14} />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDownload(generation?.id)}
                    className="w-8 h-8 p-0"
                  >
                    <Icon name="Download" size={14} />
                  </Button>
                </div>
              </div>
              {/* Progress Bar for Playing Track */}
              {isPlaying && (
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-100"
                      style={{ width: `${generation?.progress || 0}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* View All Button */}
      <div className="mt-6 pt-4 border-t border-border">
        <Button variant="outline" fullWidth>
          <Icon name="Library" size={16} className="mr-2" />
          View All Generations
        </Button>
      </div>
    </div>
  );
};

export default RecentGenerations;