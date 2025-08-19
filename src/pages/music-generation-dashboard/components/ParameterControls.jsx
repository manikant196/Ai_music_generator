import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ParameterControls = ({ parameters, onParameterChange, isExpanded, onToggleExpanded }) => {
  const keySignatures = [
    { value: 'C', label: 'C Major' },
    { value: 'G', label: 'G Major' },
    { value: 'D', label: 'D Major' },
    { value: 'A', label: 'A Major' },
    { value: 'E', label: 'E Major' },
    { value: 'B', label: 'B Major' },
    { value: 'F#', label: 'F# Major' },
    { value: 'Db', label: 'Db Major' },
    { value: 'Ab', label: 'Ab Major' },
    { value: 'Eb', label: 'Eb Major' },
    { value: 'Bb', label: 'Bb Major' },
    { value: 'F', label: 'F Major' },
    { value: 'Am', label: 'A Minor' },
    { value: 'Em', label: 'E Minor' },
    { value: 'Bm', label: 'B Minor' },
    { value: 'F#m', label: 'F# Minor' },
    { value: 'C#m', label: 'C# Minor' },
    { value: 'G#m', label: 'G# Minor' },
    { value: 'D#m', label: 'D# Minor' },
    { value: 'Bbm', label: 'Bb Minor' },
    { value: 'Fm', label: 'F Minor' },
    { value: 'Cm', label: 'C Minor' },
    { value: 'Gm', label: 'G Minor' },
    { value: 'Dm', label: 'D Minor' }
  ];

  const moodTags = [
    'Energetic', 'Calm', 'Mysterious', 'Uplifting', 'Melancholic', 
    'Dramatic', 'Playful', 'Romantic', 'Epic', 'Minimalist'
  ];

  const complexityLevels = [
    { value: 'simple', label: 'Simple - Basic melody and rhythm' },
    { value: 'moderate', label: 'Moderate - Layered instruments' },
    { value: 'complex', label: 'Complex - Rich harmonies and arrangements' }
  ];

  const handleParameterUpdate = (key, value) => {
    onParameterChange({ ...parameters, [key]: value });
  };

  const handleMoodToggle = (mood) => {
    const currentMoods = parameters?.moods || [];
    const newMoods = currentMoods?.includes(mood)
      ? currentMoods?.filter(m => m !== mood)
      : [...currentMoods, mood];
    handleParameterUpdate('moods', newMoods);
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-medium p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Generation Parameters</h3>
            <p className="text-sm text-muted-foreground">Customize your music composition</p>
          </div>
        </div>
        <button
          onClick={onToggleExpanded}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={20} 
            color="var(--color-muted-foreground)" 
          />
        </button>
      </div>
      {/* Basic Controls - Always Visible */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Tempo: {parameters?.tempo} BPM
          </label>
          <input
            type="range"
            min="60"
            max="180"
            value={parameters?.tempo}
            onChange={(e) => handleParameterUpdate('tempo', parseInt(e?.target?.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Slow (60)</span>
            <span>Fast (180)</span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Duration: {formatDuration(parameters?.duration)}
          </label>
          <input
            type="range"
            min="30"
            max="600"
            step="30"
            value={parameters?.duration}
            onChange={(e) => handleParameterUpdate('duration', parseInt(e?.target?.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>30s</span>
            <span>10m</span>
          </div>
        </div>
      </div>
      {/* Advanced Controls - Expandable */}
      {isExpanded && (
        <div className="space-y-6 border-t border-border pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Key Signature"
              options={keySignatures}
              value={parameters?.keySignature}
              onChange={(value) => handleParameterUpdate('keySignature', value)}
              placeholder="Select key signature"
            />

            <Select
              label="Complexity Level"
              options={complexityLevels}
              value={parameters?.complexity}
              onChange={(value) => handleParameterUpdate('complexity', value)}
              placeholder="Select complexity"
            />
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Mood Tags</h4>
            <div className="flex flex-wrap gap-2">
              {moodTags?.map((mood) => {
                const isSelected = (parameters?.moods || [])?.includes(mood);
                return (
                  <button
                    key={mood}
                    onClick={() => handleMoodToggle(mood)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                      isSelected
                        ? 'bg-accent text-accent-foreground shadow-small'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Structure Options</h4>
              <div className="space-y-2">
                <Checkbox
                  label="Include intro/outro"
                  checked={parameters?.includeIntroOutro || false}
                  onChange={(e) => handleParameterUpdate('includeIntroOutro', e?.target?.checked)}
                />
                <Checkbox
                  label="Add bridge section"
                  checked={parameters?.includeBridge || false}
                  onChange={(e) => handleParameterUpdate('includeBridge', e?.target?.checked)}
                />
                <Checkbox
                  label="Dynamic tempo changes"
                  checked={parameters?.dynamicTempo || false}
                  onChange={(e) => handleParameterUpdate('dynamicTempo', e?.target?.checked)}
                />
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Audio Quality</h4>
              <div className="space-y-2">
                <Checkbox
                  label="High quality (longer generation)"
                  checked={parameters?.highQuality || false}
                  onChange={(e) => handleParameterUpdate('highQuality', e?.target?.checked)}
                />
                <Checkbox
                  label="Stereo output"
                  checked={parameters?.stereoOutput !== false}
                  onChange={(e) => handleParameterUpdate('stereoOutput', e?.target?.checked)}
                />
              </div>
            </div>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={16} color="var(--color-primary)" className="mt-0.5" />
              <div className="text-xs text-muted-foreground">
                <p className="mb-1">
                  <strong>Estimated generation time:</strong> {parameters?.highQuality ? '2-4 minutes' : '30-90 seconds'}
                </p>
                <p>
                  Complex arrangements and high quality settings will take longer to process.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
};

export default ParameterControls;