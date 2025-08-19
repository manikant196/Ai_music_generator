import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const LibraryHeader = ({ 
  searchQuery, 
  onSearchChange, 
  onFilterToggle, 
  isFilterOpen,
  totalTracks,
  selectedCount,
  onBulkAction,
  viewMode,
  onViewModeChange 
}) => {
  return (
    <div className="bg-card border-b border-border p-4 space-y-4">
      {/* Title and Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Music Library</h1>
          <p className="text-sm text-muted-foreground">
            {totalTracks} tracks {selectedCount > 0 && `• ${selectedCount} selected`}
          </p>
        </div>
        
        {/* View Mode Toggle - Desktop Only */}
        <div className="hidden md:flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('grid')}
          >
            <Icon name="Grid3X3" size={16} />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('list')}
          >
            <Icon name="List" size={16} />
          </Button>
        </div>
      </div>
      {/* Search and Filter Controls */}
      <div className="flex items-center space-x-3">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search your music library..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full"
          />
        </div>
        
        <Button
          variant={isFilterOpen ? 'default' : 'outline'}
          size="default"
          onClick={onFilterToggle}
          className="flex-shrink-0"
        >
          <Icon name="Filter" size={16} className="mr-2" />
          Filter
        </Button>
      </div>
      {/* Bulk Actions - Show when items selected */}
      {selectedCount > 0 && (
        <div className="flex items-center justify-between p-3 bg-primary/10 border border-primary/20 rounded-lg">
          <span className="text-sm font-medium text-foreground">
            {selectedCount} track{selectedCount > 1 ? 's' : ''} selected
          </span>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onBulkAction('download')}
            >
              <Icon name="Download" size={16} className="mr-1" />
              Download
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onBulkAction('playlist')}
            >
              <Icon name="Plus" size={16} className="mr-1" />
              Playlist
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onBulkAction('delete')}
              className="text-error hover:text-error"
            >
              <Icon name="Trash2" size={16} className="mr-1" />
              Delete
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LibraryHeader;