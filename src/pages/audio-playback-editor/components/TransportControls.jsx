import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TransportControls = ({
  isPlaying = false,
  onPlay = () => {},
  onPause = () => {},
  onStop = () => {},
  onPrevious = () => {},
  onNext = () => {},
  isLooping = false,
  onToggleLoop = () => {},
  volume = 0.7,
  onVolumeChange = () => {},
  isMuted = false,
  onToggleMute = () => {},
  playbackRate = 1,
  onPlaybackRateChange = () => {}
}) => {
  const playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 2];

  const handlePlayPause = () => {
    if (isPlaying) {
      onPause();
    } else {
      onPlay();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Main Transport Controls */}
      <div className="flex items-center justify-center space-x-4 mb-6">
        <Button
          variant="ghost"
          size="lg"
          onClick={onPrevious}
          className="w-12 h-12 rounded-full"
        >
          <Icon name="SkipBack" size={20} />
        </Button>

        <Button
          variant="ghost"
          size="lg"
          onClick={onStop}
          className="w-12 h-12 rounded-full"
        >
          <Icon name="Square" size={20} />
        </Button>

        <Button
          variant="default"
          size="xl"
          onClick={handlePlayPause}
          className="w-16 h-16 rounded-full glow-primary"
        >
          <Icon name={isPlaying ? "Pause" : "Play"} size={24} />
        </Button>

        <Button
          variant={isLooping ? "default" : "ghost"}
          size="lg"
          onClick={onToggleLoop}
          className="w-12 h-12 rounded-full"
        >
          <Icon name="Repeat" size={20} />
        </Button>

        <Button
          variant="ghost"
          size="lg"
          onClick={onNext}
          className="w-12 h-12 rounded-full"
        >
          <Icon name="SkipForward" size={20} />
        </Button>
      </div>
      {/* Secondary Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Volume Control */}
        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Volume</label>
            <span className="text-xs text-muted-foreground">
              {Math.round(volume * 100)}%
            </span>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleMute}
              className="flex-shrink-0"
            >
              <Icon 
                name={isMuted ? "VolumeX" : volume > 0.5 ? "Volume2" : "Volume1"} 
                size={16} 
              />
            </Button>
            
            <div className="flex-1 relative">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e?.target?.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>
        </div>

        {/* Playback Speed */}
        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Speed</label>
            <span className="text-xs text-muted-foreground">
              {playbackRate}x
            </span>
          </div>
          
          <div className="flex items-center space-x-1">
            {playbackRates?.map((rate) => (
              <Button
                key={rate}
                variant={playbackRate === rate ? "default" : "ghost"}
                size="xs"
                onClick={() => onPlaybackRateChange(rate)}
                className="text-xs"
              >
                {rate}x
              </Button>
            ))}
          </div>
        </div>

        {/* Additional Controls */}
        <div className="flex flex-col space-y-3">
          <label className="text-sm font-medium text-foreground">Options</label>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="flex-1"
            >
              <Icon name="Shuffle" size={16} className="mr-2" />
              Shuffle
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="flex-1"
            >
              <Icon name="RotateCcw" size={16} className="mr-2" />
              Reset
            </Button>
          </div>
        </div>
      </div>
      {/* Status Indicators */}
      <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-success animate-pulse' : 'bg-muted'}`} />
          <span className="text-xs text-muted-foreground">
            {isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>
        
        {isLooping && (
          <div className="flex items-center space-x-2">
            <Icon name="Repeat" size={12} color="var(--color-primary)" />
            <span className="text-xs text-muted-foreground">Loop Active</span>
          </div>
        )}
        
        {isMuted && (
          <div className="flex items-center space-x-2">
            <Icon name="VolumeX" size={12} color="var(--color-warning)" />
            <span className="text-xs text-muted-foreground">Muted</span>
          </div>
        )}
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

export default TransportControls;