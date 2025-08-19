import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const InstrumentSelector = ({ selectedInstruments, onInstrumentChange }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const instrumentCategories = {
    all: 'All Instruments',
    strings: 'Strings',
    brass: 'Brass',
    woodwinds: 'Woodwinds',
    percussion: 'Percussion',
    keyboards: 'Keyboards',
    electronic: 'Electronic'
  };

  const instruments = [
    // Strings
    { id: 'piano', name: 'Piano', category: 'keyboards', icon: 'Music2' },
    { id: 'guitar', name: 'Guitar', category: 'strings', icon: 'Guitar' },
    { id: 'violin', name: 'Violin', category: 'strings', icon: 'Music4' },
    { id: 'cello', name: 'Cello', category: 'strings', icon: 'Music4' },
    { id: 'bass', name: 'Bass', category: 'strings', icon: 'Music3' },
    
    // Brass
    { id: 'trumpet', name: 'Trumpet', category: 'brass', icon: 'Music' },
    { id: 'trombone', name: 'Trombone', category: 'brass', icon: 'Music' },
    { id: 'french-horn', name: 'French Horn', category: 'brass', icon: 'Music' },
    
    // Woodwinds
    { id: 'flute', name: 'Flute', category: 'woodwinds', icon: 'Wind' },
    { id: 'clarinet', name: 'Clarinet', category: 'woodwinds', icon: 'Wind' },
    { id: 'saxophone', name: 'Saxophone', category: 'woodwinds', icon: 'Wind' },
    
    // Percussion
    { id: 'drums', name: 'Drums', category: 'percussion', icon: 'Drum' },
    { id: 'timpani', name: 'Timpani', category: 'percussion', icon: 'Drum' },
    { id: 'xylophone', name: 'Xylophone', category: 'percussion', icon: 'Music' },
    
    // Electronic
    { id: 'synthesizer', name: 'Synthesizer', category: 'electronic', icon: 'Zap' },
    { id: 'electric-guitar', name: 'Electric Guitar', category: 'electronic', icon: 'Zap' },
    { id: 'electronic-drums', name: 'Electronic Drums', category: 'electronic', icon: 'Zap' }
  ];

  const filteredInstruments = activeCategory === 'all' 
    ? instruments 
    : instruments?.filter(instrument => instrument?.category === activeCategory);

  const handleInstrumentToggle = (instrumentId) => {
    const newSelection = selectedInstruments?.includes(instrumentId)
      ? selectedInstruments?.filter(id => id !== instrumentId)
      : [...selectedInstruments, instrumentId];
    onInstrumentChange(newSelection);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  const getInstrumentsByCategory = (category) => {
    return instruments?.filter(instrument => instrument?.category === category);
  };

  const getCategorySelectionCount = (category) => {
    const categoryInstruments = getInstrumentsByCategory(category);
    return categoryInstruments?.filter(instrument => 
      selectedInstruments?.includes(instrument?.id)
    )?.length;
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-medium p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Music" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Instrument Selection</h3>
            <p className="text-sm text-muted-foreground">
              {selectedInstruments?.length} instruments selected
            </p>
          </div>
        </div>
        <button
          onClick={() => onInstrumentChange([])}
          className="text-xs text-primary hover:text-primary/80 font-medium"
        >
          Clear all
        </button>
      </div>
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-1 mb-6 p-1 bg-muted/30 rounded-lg">
        {Object.entries(instrumentCategories)?.map(([key, label]) => {
          const selectionCount = key === 'all' 
            ? selectedInstruments?.length 
            : getCategorySelectionCount(key);
          
          return (
            <button
              key={key}
              onClick={() => handleCategoryChange(key)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeCategory === key
                  ? 'bg-background text-foreground shadow-small'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              }`}
            >
              <span>{label}</span>
              {selectionCount > 0 && (
                <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                  {selectionCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {/* Instrument Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {filteredInstruments?.map((instrument) => {
          const isSelected = selectedInstruments?.includes(instrument?.id);
          
          return (
            <button
              key={instrument?.id}
              onClick={() => handleInstrumentToggle(instrument?.id)}
              className={`flex flex-col items-center space-y-2 p-3 rounded-lg border transition-all duration-200 ${
                isSelected
                  ? 'border-primary bg-primary/10 text-primary shadow-small'
                  : 'border-border bg-background hover:border-primary/50 hover:bg-muted/30 text-foreground'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                <Icon name={instrument?.icon} size={20} />
              </div>
              <span className="text-xs font-medium text-center leading-tight">
                {instrument?.name}
              </span>
            </button>
          );
        })}
      </div>
      {/* Selection Summary */}
      {selectedInstruments?.length > 0 && (
        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              Selected Instruments ({selectedInstruments?.length})
            </span>
            <span className="text-xs text-muted-foreground">
              Recommended: 3-8 instruments
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {selectedInstruments?.map((instrumentId) => {
              const instrument = instruments?.find(i => i?.id === instrumentId);
              return (
                <span
                  key={instrumentId}
                  className="inline-flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                >
                  <Icon name={instrument?.icon || 'Music'} size={12} />
                  <span>{instrument?.name}</span>
                  <button
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleInstrumentToggle(instrumentId);
                    }}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={10} />
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default InstrumentSelector;