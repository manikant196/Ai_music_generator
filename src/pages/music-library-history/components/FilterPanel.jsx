import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFilterChange, 
  onClearFilters 
}) => {
  const genreOptions = [
    { value: 'all', label: 'All Genres' },
    { value: 'classical', label: 'Classical' },
    { value: 'jazz', label: 'Jazz' },
    { value: 'rock', label: 'Rock' },
    { value: 'electronic', label: 'Electronic' },
    { value: 'ambient', label: 'Ambient' },
    { value: 'pop', label: 'Pop' },
    { value: 'hip-hop', label: 'Hip Hop' },
    { value: 'folk', label: 'Folk' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'alphabetical', label: 'A-Z' },
    { value: 'duration-long', label: 'Longest First' },
    { value: 'duration-short', label: 'Shortest First' },
    { value: 'most-played', label: 'Most Played' }
  ];

  const durationOptions = [
    { value: 'all', label: 'Any Duration' },
    { value: 'short', label: 'Under 2 minutes' },
    { value: 'medium', label: '2-5 minutes' },
    { value: 'long', label: 'Over 5 minutes' }
  ];

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
        onClick={onClose}
      />
      {/* Filter Panel */}
      <div className={`
        fixed md:sticky top-0 left-0 h-full md:h-auto
        w-80 md:w-full bg-card border-r md:border-r-0 md:border-b border-border
        z-50 md:z-auto transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        overflow-y-auto
      `}>
        <div className="p-4 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Filters</h3>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                className="text-muted-foreground"
              >
                Clear All
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="md:hidden"
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>

          {/* Sort By */}
          <div>
            <Select
              label="Sort By"
              options={sortOptions}
              value={filters?.sortBy}
              onChange={(value) => onFilterChange('sortBy', value)}
            />
          </div>

          {/* Genre Filter */}
          <div>
            <Select
              label="Genre"
              options={genreOptions}
              value={filters?.genre}
              onChange={(value) => onFilterChange('genre', value)}
            />
          </div>

          {/* Duration Filter */}
          <div>
            <Select
              label="Duration"
              options={durationOptions}
              value={filters?.duration}
              onChange={(value) => onFilterChange('duration', value)}
            />
          </div>

          {/* Date Range */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Date Range</label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="date"
                label="From"
                value={filters?.dateFrom}
                onChange={(e) => onFilterChange('dateFrom', e?.target?.value)}
              />
              <Input
                type="date"
                label="To"
                value={filters?.dateTo}
                onChange={(e) => onFilterChange('dateTo', e?.target?.value)}
              />
            </div>
          </div>

          {/* Additional Filters */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Additional Filters</label>
            
            <Checkbox
              label="Favorites Only"
              checked={filters?.favoritesOnly}
              onChange={(e) => onFilterChange('favoritesOnly', e?.target?.checked)}
            />
            
            <Checkbox
              label="Downloaded"
              checked={filters?.downloaded}
              onChange={(e) => onFilterChange('downloaded', e?.target?.checked)}
            />
            
            <Checkbox
              label="Shared"
              checked={filters?.shared}
              onChange={(e) => onFilterChange('shared', e?.target?.checked)}
            />
            
            <Checkbox
              label="In Playlists"
              checked={filters?.inPlaylists}
              onChange={(e) => onFilterChange('inPlaylists', e?.target?.checked)}
            />
          </div>

          {/* Custom Tags */}
          <div>
            <Input
              label="Custom Tags"
              placeholder="Enter tags separated by commas"
              value={filters?.customTags}
              onChange={(e) => onFilterChange('customTags', e?.target?.value)}
              description="Filter by custom tags you've added to tracks"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;