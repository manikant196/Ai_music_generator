import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const ExportModal = ({ 
  isOpen = false, 
  onClose = () => {},
  onExport = () => {},
  trackTitle = "AI Generated Track #1",
  isExporting = false,
  exportProgress = 0
}) => {
  const [exportFormat, setExportFormat] = useState('mp3');
  const [quality, setQuality] = useState('high');
  const [fileName, setFileName] = useState(trackTitle);
  const [includeMetadata, setIncludeMetadata] = useState(true);
  const [trimToSelection, setTrimToSelection] = useState(false);

  const formatOptions = [
    { 
      value: 'mp3', 
      label: 'MP3', 
      description: 'Compressed audio, smaller file size' 
    },
    { 
      value: 'wav', 
      label: 'WAV', 
      description: 'Uncompressed audio, highest quality' 
    },
    { 
      value: 'flac', 
      label: 'FLAC', 
      description: 'Lossless compression, good quality' 
    },
    { 
      value: 'midi', 
      label: 'MIDI', 
      description: 'Musical notation data only' 
    }
  ];

  const qualityOptions = {
    mp3: [
      { value: 'low', label: '128 kbps', description: 'Smaller file size' },
      { value: 'medium', label: '192 kbps', description: 'Balanced quality' },
      { value: 'high', label: '320 kbps', description: 'High quality' }
    ],
    wav: [
      { value: 'cd', label: '44.1 kHz / 16-bit', description: 'CD Quality' },
      { value: 'high', label: '48 kHz / 24-bit', description: 'Studio Quality' },
      { value: 'ultra', label: '96 kHz / 24-bit', description: 'Ultra High Quality' }
    ],
    flac: [
      { value: 'cd', label: '44.1 kHz / 16-bit', description: 'CD Quality' },
      { value: 'high', label: '48 kHz / 24-bit', description: 'Studio Quality' }
    ],
    midi: [
      { value: 'standard', label: 'Standard MIDI', description: 'Compatible with all devices' }
    ]
  };

  const getEstimatedFileSize = () => {
    const duration = 180; // 3 minutes
    const sizes = {
      mp3: { low: 3.5, medium: 5.2, high: 8.6 },
      wav: { cd: 30.2, high: 51.8, ultra: 103.6 },
      flac: { cd: 18.1, high: 31.1 },
      midi: { standard: 0.05 }
    };
    
    const size = sizes?.[exportFormat]?.[quality] || 0;
    return size > 1 ? `${size?.toFixed(1)} MB` : `${(size * 1024)?.toFixed(0)} KB`;
  };

  const handleExport = () => {
    const exportSettings = {
      format: exportFormat,
      quality,
      fileName,
      includeMetadata,
      trimToSelection
    };
    onExport(exportSettings);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-300 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-lg mx-4 bg-card border border-border rounded-xl shadow-large">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Export Audio</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Choose format and quality settings
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* File Name */}
          <div className="space-y-2">
            <Input
              label="File Name"
              value={fileName}
              onChange={(e) => setFileName(e?.target?.value)}
              placeholder="Enter file name"
            />
          </div>

          {/* Format Selection */}
          <div className="space-y-2">
            <Select
              label="Export Format"
              options={formatOptions}
              value={exportFormat}
              onChange={(value) => {
                setExportFormat(value);
                setQuality(qualityOptions?.[value]?.[0]?.value || 'high');
              }}
            />
          </div>

          {/* Quality Selection */}
          <div className="space-y-2">
            <Select
              label="Quality Settings"
              options={qualityOptions?.[exportFormat] || []}
              value={quality}
              onChange={setQuality}
            />
          </div>

          {/* Export Options */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Export Options</h3>
            
            <div className="space-y-3">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeMetadata}
                  onChange={(e) => setIncludeMetadata(e?.target?.checked)}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary"
                />
                <div>
                  <span className="text-sm text-foreground">Include Metadata</span>
                  <p className="text-xs text-muted-foreground">
                    Add title, artist, and generation info to file
                  </p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={trimToSelection}
                  onChange={(e) => setTrimToSelection(e?.target?.checked)}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary"
                />
                <div>
                  <span className="text-sm text-foreground">Export Trimmed Version</span>
                  <p className="text-xs text-muted-foreground">
                    Export only the trimmed section
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* File Info */}
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Export Summary</span>
              <Icon name="Info" size={16} color="var(--color-primary)" />
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Format:</span>
                <span className="ml-2 text-foreground uppercase">{exportFormat}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Quality:</span>
                <span className="ml-2 text-foreground">
                  {qualityOptions?.[exportFormat]?.find(q => q?.value === quality)?.label}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Est. Size:</span>
                <span className="ml-2 text-foreground">{getEstimatedFileSize()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Duration:</span>
                <span className="ml-2 text-foreground">3:00</span>
              </div>
            </div>
          </div>

          {/* Export Progress */}
          {isExporting && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Exporting...</span>
                <span className="text-sm text-muted-foreground">{Math.round(exportProgress)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${exportProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button variant="ghost" onClick={onClose} disabled={isExporting}>
            Cancel
          </Button>
          <Button 
            variant="default" 
            onClick={handleExport}
            disabled={isExporting || !fileName?.trim()}
            loading={isExporting}
          >
            <Icon name="Download" size={16} className="mr-2" />
            {isExporting ? 'Exporting...' : 'Export'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;