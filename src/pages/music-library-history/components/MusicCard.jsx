import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const MusicCard = ({ 
  track, 
  isSelected, 
  onSelect, 
  onPlay, 
  onDownload, 
  onShare, 
  onDelete,
  onAddToPlaylist,
  onToggleFavorite,
  viewMode = 'grid'
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleMenuToggle = (e) => {
    e?.stopPropagation();
    setIsMenuOpen(!isMenuOpen);
  };

  const handleAction = (action, e) => {
    e?.stopPropagation();
    setIsMenuOpen(false);
    
    switch (action) {
      case 'play':
        onPlay(track);
        break;
      case 'download':
        onDownload(track);
        break;
      case 'share':
        onShare(track);
        break;
      case 'delete':
        onDelete(track);
        break;
      case 'playlist':
        onAddToPlaylist(track);
        break;
      case 'favorite':
        onToggleFavorite(track);
        break;
    }
  };

  if (viewMode === 'list') {
    return (
      <div className={`
        flex items-center p-4 bg-card border border-border rounded-lg
        hover:shadow-small transition-all duration-200
        ${isSelected ? 'ring-2 ring-primary' : ''}
      `}>
        {/* Selection Checkbox */}
        <div className="mr-3">
          <Checkbox
            checked={isSelected}
            onChange={(e) => onSelect(track?.id, e?.target?.checked)}
          />
        </div>
        {/* Waveform Thumbnail */}
        <div className="w-16 h-10 bg-muted rounded flex items-center justify-center mr-4 flex-shrink-0">
          <Icon name="AudioWaveform" size={20} color="var(--color-primary)" />
        </div>
        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-medium text-foreground truncate">{track?.title}</h3>
            {track?.isFavorite && (
              <Icon name="Heart" size={14} color="var(--color-error)" />
            )}
          </div>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>{formatDate(track?.createdAt)}</span>
            <span>{formatDuration(track?.duration)}</span>
            <span className="px-2 py-1 bg-secondary/20 text-secondary rounded-full text-xs">
              {track?.genre}
            </span>
          </div>
        </div>
        {/* Actions */}
        <div className="flex items-center space-x-2 ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => handleAction('play', e)}
          >
            <Icon name={track?.isPlaying ? "Pause" : "Play"} size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => handleAction('download', e)}
          >
            <Icon name="Download" size={16} />
          </Button>

          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMenuToggle}
            >
              <Icon name="MoreVertical" size={16} />
            </Button>

            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-lg shadow-medium z-10">
                <div className="py-2">
                  <button
                    onClick={(e) => handleAction('favorite', e)}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    <Icon name={track?.isFavorite ? "HeartOff" : "Heart"} size={16} />
                    <span>{track?.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
                  </button>
                  <button
                    onClick={(e) => handleAction('playlist', e)}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    <Icon name="Plus" size={16} />
                    <span>Add to Playlist</span>
                  </button>
                  <button
                    onClick={(e) => handleAction('share', e)}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    <Icon name="Share" size={16} />
                    <span>Share</span>
                  </button>
                  <div className="border-t border-border my-1" />
                  <button
                    onClick={(e) => handleAction('delete', e)}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-error hover:bg-muted"
                  >
                    <Icon name="Trash2" size={16} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div className={`
      bg-card border border-border rounded-lg overflow-hidden
      hover:shadow-small transition-all duration-200 cursor-pointer
      ${isSelected ? 'ring-2 ring-primary' : ''}
    `}>
      {/* Selection Checkbox */}
      <div className="absolute top-3 left-3 z-10">
        <Checkbox
          checked={isSelected}
          onChange={(e) => {
            e?.stopPropagation();
            onSelect(track?.id, e?.target?.checked);
          }}
        />
      </div>
      {/* Favorite Icon */}
      {track?.isFavorite && (
        <div className="absolute top-3 right-3 z-10">
          <Icon name="Heart" size={16} color="var(--color-error)" />
        </div>
      )}
      {/* Waveform Visualization */}
      <div className="relative h-32 bg-muted flex items-center justify-center">
        <Icon name="AudioWaveform" size={32} color="var(--color-primary)" />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 bg-background/80 transition-opacity duration-200">
          <Button
            variant="default"
            size="lg"
            onClick={(e) => handleAction('play', e)}
            className="rounded-full"
          >
            <Icon name={track?.isPlaying ? "Pause" : "Play"} size={24} />
          </Button>
        </div>
      </div>
      {/* Track Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-medium text-foreground truncate pr-2">{track?.title}</h3>
          
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMenuToggle}
              className="flex-shrink-0"
            >
              <Icon name="MoreVertical" size={16} />
            </Button>

            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-lg shadow-medium z-20">
                <div className="py-2">
                  <button
                    onClick={(e) => handleAction('favorite', e)}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    <Icon name={track?.isFavorite ? "HeartOff" : "Heart"} size={16} />
                    <span>{track?.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
                  </button>
                  <button
                    onClick={(e) => handleAction('playlist', e)}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    <Icon name="Plus" size={16} />
                    <span>Add to Playlist</span>
                  </button>
                  <button
                    onClick={(e) => handleAction('share', e)}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    <Icon name="Share" size={16} />
                    <span>Share</span>
                  </button>
                  <div className="border-t border-border my-1" />
                  <button
                    onClick={(e) => handleAction('delete', e)}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-error hover:bg-muted"
                  >
                    <Icon name="Trash2" size={16} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{formatDate(track?.createdAt)}</span>
            <span>{formatDuration(track?.duration)}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="px-2 py-1 bg-secondary/20 text-secondary rounded-full text-xs">
              {track?.genre}
            </span>
            
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => handleAction('download', e)}
              >
                <Icon name="Download" size={14} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => handleAction('share', e)}
              >
                <Icon name="Share" size={14} />
              </Button>
            </div>
          </div>
        </div>

        {/* Tags */}
        {track?.tags && track?.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {track?.tags?.slice(0, 3)?.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs"
              >
                {tag}
              </span>
            ))}
            {track?.tags?.length > 3 && (
              <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                +{track?.tags?.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicCard;