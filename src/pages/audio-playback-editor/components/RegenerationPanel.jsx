import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const RegenerationPanel = ({
  onCreateVariation = () => {},
  onRegenerateSection = () => {},
  onApplyChanges = () => {},
  hasChanges = false,
  isProcessing = false
}) => {
  const [selectedSection, setSelectedSection] = useState('full');
  const [variationType, setVariationType] = useState('style');
  const [regenerationStrength, setRegenerationStrength] = useState(0.5);

  const sectionOptions = [
    { value: 'full', label: 'Full Track' },
    { value: 'intro', label: 'Intro (0:00 - 0:30)' },
    { value: 'verse', label: 'Verse (0:30 - 1:00)' },
    { value: 'chorus', label: 'Chorus (1:00 - 1:30)' },
    { value: 'bridge', label: 'Bridge (1:30 - 2:00)' },
    { value: 'outro', label: 'Outro (2:00 - 3:00)' },
    { value: 'custom', label: 'Custom Selection' }
  ];

  const variationOptions = [
    { value: 'style', label: 'Style Variation', description: 'Change musical style while keeping structure' },
    { value: 'tempo', label: 'Tempo Variation', description: 'Adjust speed and rhythm patterns' },
    { value: 'instrument', label: 'Instrument Variation', description: 'Change instrumentation and arrangement' },
    { value: 'mood', label: 'Mood Variation', description: 'Alter emotional tone and atmosphere' },
    { value: 'complexity', label: 'Complexity Variation', description: 'Simplify or add complexity to arrangement' }
  ];

  const strengthLevels = [
    { value: 0.2, label: 'Subtle', description: 'Minor adjustments' },
    { value: 0.5, label: 'Moderate', description: 'Balanced changes' },
    { value: 0.8, label: 'Strong', description: 'Significant alterations' },
    { value: 1.0, label: 'Complete', description: 'Full regeneration' }
  ];

  const handleCreateVariation = () => {
    onCreateVariation({
      type: variationType,
      strength: regenerationStrength,
      section: selectedSection
    });
  };

  const handleRegenerateSection = () => {
    onRegenerateSection({
      section: selectedSection,
      strength: regenerationStrength
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">AI Regeneration</h3>
          {hasChanges && (
            <div className="flex items-center space-x-2 text-warning">
              <Icon name="AlertCircle" size={16} />
              <span className="text-sm">Unsaved changes</span>
            </div>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Create variations or regenerate sections of your track
        </p>
      </div>
      <div className="p-4 space-y-6">
        {/* Section Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Target Section</label>
          <Select
            options={sectionOptions}
            value={selectedSection}
            onChange={setSelectedSection}
            placeholder="Select section to modify"
          />
        </div>

        {/* Variation Type */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Variation Type</label>
          <Select
            options={variationOptions}
            value={variationType}
            onChange={setVariationType}
            placeholder="Choose variation type"
          />
        </div>

        {/* Regeneration Strength */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Regeneration Strength</label>
            <span className="text-xs text-muted-foreground">
              {Math.round(regenerationStrength * 100)}%
            </span>
          </div>
          
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={regenerationStrength}
            onChange={(e) => setRegenerationStrength(parseFloat(e?.target?.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {strengthLevels?.map((level) => (
              <Button
                key={level?.value}
                variant={regenerationStrength === level?.value ? "default" : "ghost"}
                size="xs"
                onClick={() => setRegenerationStrength(level?.value)}
                className="flex flex-col items-center p-2"
              >
                <span className="text-xs font-medium">{level?.label}</span>
                <span className="text-xs text-muted-foreground">{level?.description}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Preview Settings */}
        <div className="p-4 bg-muted/30 rounded-lg space-y-3">
          <div className="flex items-center space-x-2">
            <Icon name="Settings" size={16} color="var(--color-primary)" />
            <span className="text-sm font-medium text-foreground">Generation Preview</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Section:</span>
              <span className="ml-2 text-foreground">
                {sectionOptions?.find(s => s?.value === selectedSection)?.label}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Type:</span>
              <span className="ml-2 text-foreground">
                {variationOptions?.find(v => v?.value === variationType)?.label}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Strength:</span>
              <span className="ml-2 text-foreground">
                {strengthLevels?.find(s => s?.value === regenerationStrength)?.label}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Est. Time:</span>
              <span className="ml-2 text-foreground">30-60s</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={handleCreateVariation}
              disabled={isProcessing}
              loading={isProcessing}
              className="flex items-center justify-center"
            >
              <Icon name="Wand2" size={16} className="mr-2" />
              Create Variation
            </Button>
            
            <Button
              variant="outline"
              onClick={handleRegenerateSection}
              disabled={isProcessing}
              loading={isProcessing}
              className="flex items-center justify-center"
            >
              <Icon name="RotateCw" size={16} className="mr-2" />
              Regenerate Section
            </Button>
          </div>
          
          <Button
            variant="default"
            onClick={onApplyChanges}
            disabled={!hasChanges || isProcessing}
            fullWidth
            className="glow-primary"
          >
            <Icon name="Check" size={16} className="mr-2" />
            Apply Changes
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground">Quick Actions</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setVariationType('tempo');
                setRegenerationStrength(0.3);
              }}
              className="flex flex-col items-center p-3"
            >
              <Icon name="Zap" size={16} className="mb-1" />
              <span className="text-xs">Speed Up</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setVariationType('mood');
                setRegenerationStrength(0.5);
              }}
              className="flex flex-col items-center p-3"
            >
              <Icon name="Heart" size={16} className="mb-1" />
              <span className="text-xs">More Upbeat</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setVariationType('instrument');
                setRegenerationStrength(0.4);
              }}
              className="flex flex-col items-center p-3"
            >
              <Icon name="Music" size={16} className="mb-1" />
              <span className="text-xs">Add Instruments</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setVariationType('complexity');
                setRegenerationStrength(0.6);
              }}
              className="flex flex-col items-center p-3"
            >
              <Icon name="Plus" size={16} className="mb-1" />
              <span className="text-xs">More Complex</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setVariationType('style');
                setRegenerationStrength(0.7);
              }}
              className="flex flex-col items-center p-3"
            >
              <Icon name="Shuffle" size={16} className="mb-1" />
              <span className="text-xs">Change Style</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedSection('full');
                setRegenerationStrength(1.0);
              }}
              className="flex flex-col items-center p-3"
            >
              <Icon name="RefreshCw" size={16} className="mb-1" />
              <span className="text-xs">Full Regen</span>
            </Button>
          </div>
        </div>
      </div>
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
          border: 2px solid var(--color-background);
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
          border: 2px solid var(--color-background);
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        .slider::-webkit-slider-track {
          background: var(--color-muted);
          border-radius: 4px;
        }
        
        .slider::-moz-range-track {
          background: var(--color-muted);
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default RegenerationPanel;