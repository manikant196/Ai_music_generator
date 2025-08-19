import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import AudioPlayerBar from '../../components/ui/AudioPlayerBar';
import NotificationToast, { useNotifications } from '../../components/ui/NotificationToast';
import LoadingOverlay, { useLoadingOverlay } from '../../components/ui/LoadingOverlay';
import WaveformVisualization from './components/WaveformVisualization';
import TransportControls from './components/TransportControls';
import EditingToolbar from './components/EditingToolbar';
import RegenerationPanel from './components/RegenerationPanel';
import ExportModal from './components/ExportModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AudioPlaybackEditor = () => {
  const navigate = useNavigate();
  const { notifications, showSuccess, showError, showInfo, removeNotification } = useNotifications();
  const { loadingState, showGeneration, showProcessing, hideLoading } = useLoadingOverlay();

  // Audio state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(180);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);

  // Editing state
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(180);
  const [fadeInDuration, setFadeInDuration] = useState(0);
  const [fadeOutDuration, setFadeOutDuration] = useState(0);
  const [masterVolume, setMasterVolume] = useState(1);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  // UI state
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isRegenerating, setIsRegenerating] = useState(false);

  // Mock current track data
  const currentTrack = {
    id: "track_001",
    title: "Ethereal Ambient Journey",
    artist: "AI Music Studio",
    genre: "Ambient",
    duration: "3:00",
    createdAt: "2025-01-18T05:17:12.775Z",
    bpm: 85,
    key: "C Major"
  };

  // Simulate audio playback
  useEffect(() => {
    let interval;
    if (isPlaying && currentTime < duration) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = prev + playbackRate;
          if (newTime >= duration) {
            setIsPlaying(false);
            return isLooping ? 0 : duration;
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, duration, playbackRate, isLooping]);

  // Transport control handlers
  const handlePlay = () => {
    setIsPlaying(true);
    showInfo("Playback started");
  };

  const handlePause = () => {
    setIsPlaying(false);
    showInfo("Playback paused");
  };

  const handleStop = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    showInfo("Playback stopped");
  };

  const handleSeek = (time) => {
    setCurrentTime(Math.max(0, Math.min(time, duration)));
  };

  const handlePrevious = () => {
    setCurrentTime(Math.max(0, currentTime - 10));
  };

  const handleNext = () => {
    setCurrentTime(Math.min(duration, currentTime + 10));
  };

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Editing handlers
  const handleTrimChange = (start, end) => {
    setTrimStart(start);
    setTrimEnd(end);
    setHasUnsavedChanges(true);
    setCanUndo(true);
  };

  const handleFadeInChange = (duration) => {
    setFadeInDuration(duration);
    setHasUnsavedChanges(true);
    setCanUndo(true);
  };

  const handleFadeOutChange = (duration) => {
    setFadeOutDuration(duration);
    setHasUnsavedChanges(true);
    setCanUndo(true);
  };

  const handleMasterVolumeChange = (volume) => {
    setMasterVolume(volume);
    setHasUnsavedChanges(true);
    setCanUndo(true);
  };

  const handleUndo = () => {
    // Mock undo functionality
    showInfo("Changes undone");
    setCanRedo(true);
  };

  const handleRedo = () => {
    // Mock redo functionality
    showInfo("Changes redone");
    setCanRedo(false);
  };

  const handleClearEdits = () => {
    setTrimStart(0);
    setTrimEnd(duration);
    setFadeInDuration(0);
    setFadeOutDuration(0);
    setMasterVolume(1);
    setHasUnsavedChanges(false);
    setCanUndo(false);
    setCanRedo(false);
    showSuccess("All edits cleared");
  };

  // Regeneration handlers
  const handleCreateVariation = (settings) => {
    setIsRegenerating(true);
    showGeneration(`Creating ${settings?.type} variation...`);
    
    setTimeout(() => {
      hideLoading();
      setIsRegenerating(false);
      showSuccess("Variation created successfully!");
      setHasUnsavedChanges(true);
    }, 3000);
  };

  const handleRegenerateSection = (settings) => {
    setIsRegenerating(true);
    showGeneration(`Regenerating ${settings?.section} section...`);
    
    setTimeout(() => {
      hideLoading();
      setIsRegenerating(false);
      showSuccess("Section regenerated successfully!");
      setHasUnsavedChanges(true);
    }, 4000);
  };

  const handleApplyChanges = () => {
    showProcessing("Applying changes to track...");
    
    setTimeout(() => {
      hideLoading();
      setHasUnsavedChanges(false);
      showSuccess("Changes applied successfully!");
    }, 2000);
  };

  // Export handlers
  const handleExport = (settings) => {
    setIsExporting(true);
    setExportProgress(0);
    
    const progressInterval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsExporting(false);
          setIsExportModalOpen(false);
          setExportProgress(0);
          showSuccess(`Track exported as ${settings?.format?.toUpperCase()}`);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const handleSaveToLibrary = () => {
    showProcessing("Saving to library...");
    
    setTimeout(() => {
      hideLoading();
      showSuccess("Track saved to library");
      setHasUnsavedChanges(false);
    }, 1500);
  };

  const handleShareTrack = () => {
    navigator.clipboard?.writeText(window.location?.href);
    showSuccess("Share link copied to clipboard");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 pb-24">
        {/* Track Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {currentTrack?.title}
              </h1>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>by {currentTrack?.artist}</span>
                <span>•</span>
                <span>{currentTrack?.genre}</span>
                <span>•</span>
                <span>{currentTrack?.bpm} BPM</span>
                <span>•</span>
                <span>{currentTrack?.key}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleShareTrack}
              >
                <Icon name="Share" size={16} className="mr-2" />
                Share
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleSaveToLibrary}
              >
                <Icon name="Save" size={16} className="mr-2" />
                Save
              </Button>
              
              <Button
                variant="default"
                size="sm"
                onClick={() => setIsExportModalOpen(true)}
              >
                <Icon name="Download" size={16} className="mr-2" />
                Export
              </Button>
            </div>
          </div>
          
          {hasUnsavedChanges && (
            <div className="flex items-center space-x-2 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <Icon name="AlertCircle" size={16} color="var(--color-warning)" />
              <span className="text-sm text-warning-foreground">
                You have unsaved changes. Don't forget to apply them!
              </span>
            </div>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Left Column - Waveform and Controls */}
          <div className="xl:col-span-9 space-y-6">
            {/* Waveform Visualization */}
            <WaveformVisualization
              currentTime={currentTime}
              duration={duration}
              onSeek={handleSeek}
              isPlaying={isPlaying}
              onTrimChange={handleTrimChange}
              trimStart={trimStart}
              trimEnd={trimEnd}
            />

            {/* Transport Controls */}
            <TransportControls
              isPlaying={isPlaying}
              onPlay={handlePlay}
              onPause={handlePause}
              onStop={handleStop}
              onPrevious={handlePrevious}
              onNext={handleNext}
              isLooping={isLooping}
              onToggleLoop={() => setIsLooping(!isLooping)}
              volume={volume}
              onVolumeChange={handleVolumeChange}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
              playbackRate={playbackRate}
              onPlaybackRateChange={setPlaybackRate}
            />

            {/* Editing Toolbar */}
            <EditingToolbar
              fadeInDuration={fadeInDuration}
              fadeOutDuration={fadeOutDuration}
              onFadeInChange={handleFadeInChange}
              onFadeOutChange={handleFadeOutChange}
              masterVolume={masterVolume}
              onMasterVolumeChange={handleMasterVolumeChange}
              onUndo={handleUndo}
              onRedo={handleRedo}
              canUndo={canUndo}
              canRedo={canRedo}
              onClearEdits={handleClearEdits}
              hasEdits={hasUnsavedChanges}
            />
          </div>

          {/* Right Column - Regeneration Panel */}
          <div className="xl:col-span-3">
            <RegenerationPanel
              onCreateVariation={handleCreateVariation}
              onRegenerateSection={handleRegenerateSection}
              onApplyChanges={handleApplyChanges}
              hasChanges={hasUnsavedChanges}
              isProcessing={isRegenerating}
            />
          </div>
        </div>

        {/* Mobile-specific bottom spacing */}
        <div className="h-6 md:hidden" />
      </main>
      {/* Audio Player Bar */}
      <AudioPlayerBar isVisible={true} />
      {/* Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExport}
        trackTitle={currentTrack?.title}
        isExporting={isExporting}
        exportProgress={exportProgress}
      />
      {/* Loading Overlay */}
      <LoadingOverlay
        isVisible={loadingState?.isVisible}
        title={loadingState?.title}
        message={loadingState?.message}
        progress={loadingState?.progress}
        canCancel={loadingState?.canCancel}
        onCancel={() => {
          hideLoading();
          setIsRegenerating(false);
        }}
        type={loadingState?.type}
      />
      {/* Notifications */}
      <NotificationToast
        notifications={notifications}
        onDismiss={removeNotification}
        position="top-right"
      />
    </div>
  );
};

export default AudioPlaybackEditor;