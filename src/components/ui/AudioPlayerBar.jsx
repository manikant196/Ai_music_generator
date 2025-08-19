import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const AudioPlayerBar = ({ isVisible = true }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef(null);

  const currentTrack = {
    title: "AI Generated Track #1",
    artist: "AI Music Studio",
    duration: "3:24"
  };

  useEffect(() => {
    const audio = audioRef?.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio?.currentTime);
    const updateDuration = () => setDuration(audio?.duration);

    audio?.addEventListener('timeupdate', updateTime);
    audio?.addEventListener('loadedmetadata', updateDuration);
    audio?.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      audio?.removeEventListener('timeupdate', updateTime);
      audio?.removeEventListener('loadedmetadata', updateDuration);
      audio?.removeEventListener('ended', () => setIsPlaying(false));
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef?.current;
    if (!audio) return;

    if (isPlaying) {
      audio?.pause();
    } else {
      audio?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef?.current;
    if (!audio) return;

    const rect = e?.currentTarget?.getBoundingClientRect();
    const percent = (e?.clientX - rect?.left) / rect?.width;
    const newTime = percent * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e?.target?.value);
    setVolume(newVolume);
    if (audioRef?.current) {
      audioRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const audio = audioRef?.current;
    if (!audio) return;

    if (isMuted) {
      audio.volume = volume;
      setIsMuted(false);
    } else {
      audio.volume = 0;
      setIsMuted(true);
    }
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-150 bg-card/95 backdrop-blur-sm border-t border-border">
      <audio ref={audioRef} preload="metadata" />
      {/* Progress Bar */}
      <div 
        className="w-full h-1 bg-muted cursor-pointer hover:h-2 transition-all duration-200"
        onClick={handleSeek}
      >
        <div 
          className="h-full bg-primary transition-all duration-100"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Track Info */}
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="Music" size={20} color="var(--color-primary)" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-medium text-foreground truncate">
                {currentTrack?.title}
              </h4>
              <p className="text-xs text-muted-foreground truncate">
                {currentTrack?.artist}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2 mx-4">
            <Button variant="ghost" size="sm">
              <Icon name="SkipBack" size={16} />
            </Button>
            
            <Button 
              variant="default" 
              size="sm"
              onClick={togglePlay}
              className="w-10 h-10 rounded-full"
            >
              <Icon name={isPlaying ? "Pause" : "Play"} size={16} />
            </Button>
            
            <Button variant="ghost" size="sm">
              <Icon name="SkipForward" size={16} />
            </Button>
          </div>

          {/* Volume & Time */}
          <div className="hidden md:flex items-center space-x-3 min-w-0 flex-1 justify-end">
            <span className="text-xs text-muted-foreground font-mono">
              {formatTime(currentTime)}
            </span>
            <span className="text-xs text-muted-foreground">/</span>
            <span className="text-xs text-muted-foreground font-mono">
              {formatTime(duration)}
            </span>
            
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={toggleMute}>
                <Icon 
                  name={isMuted ? "VolumeX" : volume > 0.5 ? "Volume2" : "Volume1"} 
                  size={16} 
                />
              </Button>
              
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-20 h-1 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <Icon name={isExpanded ? "ChevronDown" : "ChevronUp"} size={16} />
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center space-x-2">
            <span className="text-xs text-muted-foreground font-mono">
              {formatTime(currentTime)}
            </span>
            <Button variant="ghost" size="sm" onClick={toggleMute}>
              <Icon 
                name={isMuted ? "VolumeX" : "Volume2"} 
                size={16} 
              />
            </Button>
          </div>
        </div>

        {/* Expanded Controls (Desktop) */}
        {isExpanded && (
          <div className="hidden md:block mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm">
                  <Icon name="Shuffle" size={16} />
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="Repeat" size={16} />
                </Button>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm">
                  <Icon name="Heart" size={16} />
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="Download" size={16} />
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="Share" size={16} />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
        }
        
        .slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
};

export default AudioPlayerBar;