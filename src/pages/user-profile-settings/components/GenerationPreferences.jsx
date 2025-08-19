import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const GenerationPreferences = ({ isExpanded, onToggle }) => {
  const [preferences, setPreferences] = useState({
    defaultGenre: 'electronic',
    defaultTempo: 'medium',
    defaultKey: 'c-major',
    defaultDuration: '3-min',
    audioQuality: 'high',
    autoSave: true,
    enableVariations: true,
    complexityLevel: 'intermediate'
  });

  const [favoriteInstruments, setFavoriteInstruments] = useState([
    'piano', 'guitar', 'synthesizer'
  ]);

  const genreOptions = [
    { value: 'classical', label: 'Classical' },
    { value: 'jazz', label: 'Jazz' },
    { value: 'rock', label: 'Rock' },
    { value: 'electronic', label: 'Electronic' },
    { value: 'ambient', label: 'Ambient' },
    { value: 'pop', label: 'Pop' },
    { value: 'blues', label: 'Blues' },
    { value: 'folk', label: 'Folk' }
  ];

  const tempoOptions = [
    { value: 'slow', label: 'Slow (60-80 BPM)' },
    { value: 'medium', label: 'Medium (80-120 BPM)' },
    { value: 'fast', label: 'Fast (120-160 BPM)' },
    { value: 'very-fast', label: 'Very Fast (160+ BPM)' }
  ];

  const keyOptions = [
    { value: 'c-major', label: 'C Major' },
    { value: 'g-major', label: 'G Major' },
    { value: 'd-major', label: 'D Major' },
    { value: 'a-major', label: 'A Major' },
    { value: 'e-major', label: 'E Major' },
    { value: 'a-minor', label: 'A Minor' },
    { value: 'e-minor', label: 'E Minor' },
    { value: 'b-minor', label: 'B Minor' }
  ];

  const durationOptions = [
    { value: '1-min', label: '1 Minute' },
    { value: '2-min', label: '2 Minutes' },
    { value: '3-min', label: '3 Minutes' },
    { value: '5-min', label: '5 Minutes' },
    { value: '10-min', label: '10 Minutes' }
  ];

  const qualityOptions = [
    { value: 'standard', label: 'Standard (128 kbps)' },
    { value: 'high', label: 'High (320 kbps)' },
    { value: 'lossless', label: 'Lossless (FLAC)' }
  ];

  const complexityOptions = [
    { value: 'simple', label: 'Simple' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'complex', label: 'Complex' },
    { value: 'experimental', label: 'Experimental' }
  ];

  const instrumentOptions = [
    { value: 'piano', label: 'Piano' },
    { value: 'guitar', label: 'Guitar' },
    { value: 'violin', label: 'Violin' },
    { value: 'drums', label: 'Drums' },
    { value: 'bass', label: 'Bass' },
    { value: 'synthesizer', label: 'Synthesizer' },
    { value: 'flute', label: 'Flute' },
    { value: 'saxophone', label: 'Saxophone' },
    { value: 'trumpet', label: 'Trumpet' },
    { value: 'cello', label: 'Cello' }
  ];

  const handlePreferenceChange = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInstrumentChange = (instruments) => {
    setFavoriteInstruments(instruments);
  };

  const handleSavePreferences = () => {
    console.log('Generation preferences saved:', preferences, favoriteInstruments);
  };

  const handleResetDefaults = () => {
    setPreferences({
      defaultGenre: 'electronic',
      defaultTempo: 'medium',
      defaultKey: 'c-major',
      defaultDuration: '3-min',
      audioQuality: 'high',
      autoSave: true,
      enableVariations: true,
      complexityLevel: 'intermediate'
    });
    setFavoriteInstruments(['piano', 'guitar', 'synthesizer']);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-small">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name="Wand2" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Generation Preferences</h3>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          color="var(--color-muted-foreground)" 
        />
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-border">
          <div className="space-y-6 mt-6">
            {/* Default Generation Settings */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Default Generation Settings</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Default Genre"
                  options={genreOptions}
                  value={preferences?.defaultGenre}
                  onChange={(value) => handlePreferenceChange('defaultGenre', value)}
                />

                <Select
                  label="Default Tempo"
                  options={tempoOptions}
                  value={preferences?.defaultTempo}
                  onChange={(value) => handlePreferenceChange('defaultTempo', value)}
                />

                <Select
                  label="Default Key"
                  options={keyOptions}
                  value={preferences?.defaultKey}
                  onChange={(value) => handlePreferenceChange('defaultKey', value)}
                />

                <Select
                  label="Default Duration"
                  options={durationOptions}
                  value={preferences?.defaultDuration}
                  onChange={(value) => handlePreferenceChange('defaultDuration', value)}
                />

                <Select
                  label="Complexity Level"
                  options={complexityOptions}
                  value={preferences?.complexityLevel}
                  onChange={(value) => handlePreferenceChange('complexityLevel', value)}
                  description="Controls the musical complexity of generated compositions"
                />

                <Select
                  label="Audio Quality"
                  options={qualityOptions}
                  value={preferences?.audioQuality}
                  onChange={(value) => handlePreferenceChange('audioQuality', value)}
                  description="Higher quality uses more storage space"
                />
              </div>
            </div>

            {/* Favorite Instruments */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Favorite Instruments</h4>
              <Select
                label="Select Instruments"
                description="Choose your preferred instruments for AI composition"
                options={instrumentOptions}
                value={favoriteInstruments}
                onChange={handleInstrumentChange}
                multiple
                searchable
                placeholder="Search and select instruments..."
              />
            </div>

            {/* Advanced Options */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Advanced Options</h4>
              <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                <Checkbox
                  label="Auto-save Generations"
                  description="Automatically save all generated compositions to your library"
                  checked={preferences?.autoSave}
                  onChange={(e) => handlePreferenceChange('autoSave', e?.target?.checked)}
                />

                <Checkbox
                  label="Enable Variations"
                  description="Allow AI to create multiple variations of each composition"
                  checked={preferences?.enableVariations}
                  onChange={(e) => handlePreferenceChange('enableVariations', e?.target?.checked)}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
              <Button
                variant="default"
                onClick={handleSavePreferences}
                iconName="Save"
                iconPosition="left"
              >
                Save Preferences
              </Button>
              <Button
                variant="outline"
                onClick={handleResetDefaults}
                iconName="RotateCcw"
                iconPosition="left"
              >
                Reset to Defaults
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GenerationPreferences;