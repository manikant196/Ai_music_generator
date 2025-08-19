import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportSection = ({ isExpanded, onToggle }) => {
  const [exportSettings, setExportSettings] = useState({
    format: 'mp3',
    quality: 'high',
    includeMetadata: true,
    includeProjects: true,
    includeHistory: false,
    dateRange: 'all'
  });

  const [exportStatus, setExportStatus] = useState(null);
  const [exportProgress, setExportProgress] = useState(0);

  const formatOptions = [
    { value: 'mp3', label: 'MP3 - Universal compatibility' },
    { value: 'wav', label: 'WAV - Uncompressed audio' },
    { value: 'flac', label: 'FLAC - Lossless compression' },
    { value: 'midi', label: 'MIDI - Musical notation data' },
    { value: 'all', label: 'All formats (ZIP archive)' }
  ];

  const qualityOptions = [
    { value: 'standard', label: 'Standard (128 kbps)' },
    { value: 'high', label: 'High (320 kbps)' },
    { value: 'lossless', label: 'Lossless (Original quality)' }
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All time' },
    { value: 'last-month', label: 'Last month' },
    { value: 'last-3-months', label: 'Last 3 months' },
    { value: 'last-6-months', label: 'Last 6 months' },
    { value: 'last-year', label: 'Last year' }
  ];

  const mockCompositions = [
    { id: 1, title: "Ambient Dreams", genre: "Ambient", duration: "4:32", size: "8.2 MB" },
    { id: 2, title: "Jazz Fusion Experiment", genre: "Jazz", duration: "3:45", size: "6.8 MB" },
    { id: 3, title: "Electronic Pulse", genre: "Electronic", duration: "5:12", size: "9.4 MB" },
    { id: 4, title: "Classical Variations", genre: "Classical", duration: "6:28", size: "11.7 MB" },
    { id: 5, title: "Rock Anthem", genre: "Rock", duration: "4:03", size: "7.3 MB" }
  ];

  const handleSettingChange = (field, value) => {
    setExportSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleStartExport = () => {
    setExportStatus('preparing');
    setExportProgress(0);

    // Mock export process
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setExportStatus('ready');
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleDownloadExport = () => {
    console.log('Downloading export package...');
    setExportStatus(null);
    setExportProgress(0);
  };

  const handleCancelExport = () => {
    setExportStatus(null);
    setExportProgress(0);
  };

  const getTotalSize = () => {
    const totalMB = mockCompositions?.reduce((total, comp) => {
      return total + parseFloat(comp?.size?.replace(' MB', ''));
    }, 0);
    return totalMB > 1000 ? `${(totalMB / 1000)?.toFixed(1)} GB` : `${totalMB?.toFixed(1)} MB`;
  };

  const getEstimatedSize = () => {
    let multiplier = 1;
    if (exportSettings?.format === 'wav') multiplier = 3;
    else if (exportSettings?.format === 'flac') multiplier = 2;
    else if (exportSettings?.format === 'all') multiplier = 6;

    if (exportSettings?.quality === 'lossless') multiplier *= 1.5;

    const baseMB = mockCompositions?.reduce((total, comp) => {
      return total + parseFloat(comp?.size?.replace(' MB', ''));
    }, 0);

    const estimatedMB = baseMB * multiplier;
    return estimatedMB > 1000 ? `${(estimatedMB / 1000)?.toFixed(1)} GB` : `${estimatedMB?.toFixed(0)} MB`;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-small">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name="Download" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Export & Download</h3>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          color="var(--color-muted-foreground)" 
        />
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-border">
          <div className="space-y-8 mt-6">
            {/* Export Settings */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Export Settings</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Audio Format"
                  description="Choose the format for your exported music"
                  options={formatOptions}
                  value={exportSettings?.format}
                  onChange={(value) => handleSettingChange('format', value)}
                />

                <Select
                  label="Audio Quality"
                  description="Higher quality means larger file sizes"
                  options={qualityOptions}
                  value={exportSettings?.quality}
                  onChange={(value) => handleSettingChange('quality', value)}
                  disabled={exportSettings?.format === 'midi'}
                />

                <Select
                  label="Date Range"
                  description="Select which compositions to include"
                  options={dateRangeOptions}
                  value={exportSettings?.dateRange}
                  onChange={(value) => handleSettingChange('dateRange', value)}
                  className="md:col-span-2"
                />
              </div>

              <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                <Checkbox
                  label="Include Metadata"
                  description="Add title, genre, and creation date to exported files"
                  checked={exportSettings?.includeMetadata}
                  onChange={(e) => handleSettingChange('includeMetadata', e?.target?.checked)}
                />

                <Checkbox
                  label="Include Project Files"
                  description="Export editable project files along with audio"
                  checked={exportSettings?.includeProjects}
                  onChange={(e) => handleSettingChange('includeProjects', e?.target?.checked)}
                />

                <Checkbox
                  label="Include Generation History"
                  description="Add generation parameters and settings used"
                  checked={exportSettings?.includeHistory}
                  onChange={(e) => handleSettingChange('includeHistory', e?.target?.checked)}
                />
              </div>
            </div>

            {/* Composition Preview */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Compositions to Export</h4>
              <div className="p-4 bg-muted/30 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-muted-foreground">
                    {mockCompositions?.length} compositions • Current size: {getTotalSize()}
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    Estimated export size: {getEstimatedSize()}
                  </span>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {mockCompositions?.map((comp) => (
                    <div key={comp?.id} className="flex items-center justify-between p-2 bg-card rounded border border-border">
                      <div className="flex items-center space-x-3">
                        <Icon name="Music" size={16} color="var(--color-primary)" />
                        <div>
                          <p className="text-sm font-medium text-foreground">{comp?.title}</p>
                          <p className="text-xs text-muted-foreground">{comp?.genre} • {comp?.duration}</p>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">{comp?.size}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Export Status */}
            {exportStatus && (
              <div className="space-y-4">
                <h4 className="text-base font-medium text-foreground">Export Status</h4>
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                  {exportStatus === 'preparing' && (
                    <>
                      <div className="flex items-center space-x-3 mb-4">
                        <Icon name="Package" size={20} color="var(--color-primary)" />
                        <span className="text-sm font-medium text-foreground">Preparing your export...</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Progress</span>
                          <span>{exportProgress}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${exportProgress}%` }}
                          />
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancelExport}
                        className="mt-4"
                        iconName="X"
                        iconPosition="left"
                      >
                        Cancel Export
                      </Button>
                    </>
                  )}

                  {exportStatus === 'ready' && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Icon name="CheckCircle" size={20} color="var(--color-success)" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Export ready for download</p>
                          <p className="text-xs text-muted-foreground">Package expires in 24 hours</p>
                        </div>
                      </div>
                      <Button
                        variant="default"
                        onClick={handleDownloadExport}
                        iconName="Download"
                        iconPosition="left"
                      >
                        Download
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Export Actions */}
            {!exportStatus && (
              <div className="pt-4 border-t border-border">
                <Button
                  variant="default"
                  onClick={handleStartExport}
                  iconName="Package"
                  iconPosition="left"
                >
                  Start Export
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportSection;