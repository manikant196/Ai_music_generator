import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const EditingToolbar = ({
  fadeInDuration = 0,
  fadeOutDuration = 0,
  onFadeInChange = () => {},
  onFadeOutChange = () => {},
  masterVolume = 1,
  onMasterVolumeChange = () => {},
  onUndo = () => {},
  onRedo = () => {},
  canUndo = false,
  canRedo = false,
  onClearEdits = () => {},
  hasEdits = false
}) => {
  const [activeTab, setActiveTab] = useState('fade');

  const tabs = [
    { id: 'fade', label: 'Fade', icon: 'Volume2' },
    { id: 'volume', label: 'Volume', icon: 'VolumeX' },
    { id: 'effects', label: 'Effects', icon: 'Zap' },
    { id: 'normalize', label: 'Normalize', icon: 'BarChart3' }
  ];

  const renderFadeControls = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground">Fade In</label>
        <div className="flex items-center space-x-3">
          <Input
            type="number"
            value={fadeInDuration}
            onChange={(e) => onFadeInChange(parseFloat(e?.target?.value) || 0)}
            placeholder="0.0"
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground">seconds</span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          step="0.1"
          value={fadeInDuration}
          onChange={(e) => onFadeInChange(parseFloat(e?.target?.value))}
          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground">Fade Out</label>
        <div className="flex items-center space-x-3">
          <Input
            type="number"
            value={fadeOutDuration}
            onChange={(e) => onFadeOutChange(parseFloat(e?.target?.value) || 0)}
            placeholder="0.0"
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground">seconds</span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          step="0.1"
          value={fadeOutDuration}
          onChange={(e) => onFadeOutChange(parseFloat(e?.target?.value))}
          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
        />
      </div>
    </div>
  );

  const renderVolumeControls = () => (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">Master Volume</label>
          <span className="text-xs text-muted-foreground">
            {Math.round(masterVolume * 100)}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="2"
          step="0.1"
          value={masterVolume}
          onChange={(e) => onMasterVolumeChange(parseFloat(e?.target?.value))}
          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onMasterVolumeChange(0.5)}
        >
          50%
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onMasterVolumeChange(0.75)}
        >
          75%
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onMasterVolumeChange(1)}
        >
          100%
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onMasterVolumeChange(1.5)}
        >
          150%
        </Button>
      </div>
    </div>
  );

  const renderEffectsControls = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <Button variant="outline" size="sm" className="flex flex-col items-center p-4">
          <Icon name="Zap" size={20} className="mb-2" />
          <span className="text-xs">Reverb</span>
        </Button>
        <Button variant="outline" size="sm" className="flex flex-col items-center p-4">
          <Icon name="Radio" size={20} className="mb-2" />
          <span className="text-xs">Echo</span>
        </Button>
        <Button variant="outline" size="sm" className="flex flex-col items-center p-4">
          <Icon name="Waves" size={20} className="mb-2" />
          <span className="text-xs">Chorus</span>
        </Button>
        <Button variant="outline" size="sm" className="flex flex-col items-center p-4">
          <Icon name="Filter" size={20} className="mb-2" />
          <span className="text-xs">Filter</span>
        </Button>
        <Button variant="outline" size="sm" className="flex flex-col items-center p-4">
          <Icon name="Gauge" size={20} className="mb-2" />
          <span className="text-xs">Compressor</span>
        </Button>
        <Button variant="outline" size="sm" className="flex flex-col items-center p-4">
          <Icon name="Sliders" size={20} className="mb-2" />
          <span className="text-xs">EQ</span>
        </Button>
      </div>
      
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Select an effect to configure its parameters
        </p>
      </div>
    </div>
  );

  const renderNormalizeControls = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button variant="outline" className="flex flex-col items-center p-6">
          <Icon name="BarChart3" size={24} className="mb-2" />
          <span className="font-medium">Normalize Peak</span>
          <span className="text-xs text-muted-foreground mt-1">
            Adjust to 0dB peak level
          </span>
        </Button>
        
        <Button variant="outline" className="flex flex-col items-center p-6">
          <Icon name="Activity" size={24} className="mb-2" />
          <span className="font-medium">Normalize RMS</span>
          <span className="text-xs text-muted-foreground mt-1">
            Adjust average loudness
          </span>
        </Button>
      </div>
      
      <div className="p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="Info" size={16} color="var(--color-primary)" />
          <span className="text-sm font-medium text-foreground">Audio Analysis</span>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Peak Level:</span>
            <span className="ml-2 text-foreground">-3.2 dB</span>
          </div>
          <div>
            <span className="text-muted-foreground">RMS Level:</span>
            <span className="ml-2 text-foreground">-18.5 dB</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'fade':
        return renderFadeControls();
      case 'volume':
        return renderVolumeControls();
      case 'effects':
        return renderEffectsControls();
      case 'normalize':
        return renderNormalizeControls();
      default:
        return renderFadeControls();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header with Undo/Redo */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Editing Tools</h3>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onUndo}
            disabled={!canUndo}
          >
            <Icon name="Undo2" size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onRedo}
            disabled={!canRedo}
          >
            <Icon name="Redo2" size={16} />
          </Button>
          
          {hasEdits && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearEdits}
              className="text-warning hover:text-warning"
            >
              <Icon name="RotateCcw" size={16} className="mr-1" />
              Clear
            </Button>
          )}
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="flex border-b border-border">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span className="hidden sm:inline">{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="p-4">
        {renderTabContent()}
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

export default EditingToolbar;