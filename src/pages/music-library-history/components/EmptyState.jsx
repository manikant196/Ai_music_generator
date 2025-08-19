import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ hasFilters, onClearFilters }) => {
  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <Icon name="Search" size={32} color="var(--color-muted-foreground)" />
        </div>
        
        <h3 className="text-xl font-semibold text-foreground mb-2">
          No tracks match your filters
        </h3>
        
        <p className="text-muted-foreground text-center mb-6 max-w-md">
          Try adjusting your search criteria or clearing filters to see more results.
        </p>
        
        <Button variant="outline" onClick={onClearFilters}>
          <Icon name="X" size={16} className="mr-2" />
          Clear All Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <Icon name="Music" size={32} color="var(--color-primary)" />
      </div>
      
      <h3 className="text-xl font-semibold text-foreground mb-2">
        Your music library is empty
      </h3>
      
      <p className="text-muted-foreground text-center mb-6 max-w-md">
        Start creating amazing AI-generated music to build your personal library. Your compositions will appear here.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <Button asChild variant="default">
          <Link to="/music-generation-dashboard">
            <Icon name="Wand2" size={16} className="mr-2" />
            Generate Music
          </Link>
        </Button>
        
        <Button asChild variant="outline">
          <Link to="/audio-playback-editor">
            <Icon name="Upload" size={16} className="mr-2" />
            Import Audio
          </Link>
        </Button>
      </div>
      
      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl">
        <div className="text-center">
          <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Icon name="Sparkles" size={20} color="var(--color-secondary)" />
          </div>
          <h4 className="font-medium text-foreground mb-2">AI Generation</h4>
          <p className="text-sm text-muted-foreground">
            Create unique compositions with advanced AI algorithms
          </p>
        </div>
        
        <div className="text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Icon name="Edit3" size={20} color="var(--color-accent)" />
          </div>
          <h4 className="font-medium text-foreground mb-2">Easy Editing</h4>
          <p className="text-sm text-muted-foreground">
            Fine-tune your tracks with intuitive editing tools
          </p>
        </div>
        
        <div className="text-center">
          <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Icon name="Share" size={20} color="var(--color-success)" />
          </div>
          <h4 className="font-medium text-foreground mb-2">Share & Export</h4>
          <p className="text-sm text-muted-foreground">
            Export in multiple formats and share your creations
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;