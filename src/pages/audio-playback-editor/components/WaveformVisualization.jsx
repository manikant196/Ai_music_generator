import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WaveformVisualization = ({ 
  audioData = null, 
  currentTime = 0, 
  duration = 180, 
  onSeek = () => {},
  isPlaying = false,
  onTrimChange = () => {},
  trimStart = 0,
  trimEnd = 180
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragType, setDragType] = useState(null); // 'seek', 'trimStart', 'trimEnd'
  const waveformRef = useRef(null);
  const canvasRef = useRef(null);

  // Mock waveform data generation
  const generateWaveformData = () => {
    const samples = 1000;
    const data = [];
    for (let i = 0; i < samples; i++) {
      const amplitude = Math.sin(i * 0.02) * Math.random() * 0.8 + 0.2;
      data?.push(amplitude);
    }
    return data;
  };

  const waveformData = audioData || generateWaveformData();

  useEffect(() => {
    drawWaveform();
  }, [waveformData, currentTime, duration, zoomLevel, trimStart, trimEnd]);

  const drawWaveform = () => {
    const canvas = canvasRef?.current;
    if (!canvas) return;

    const ctx = canvas?.getContext('2d');
    const { width, height } = canvas;
    
    // Clear canvas
    ctx?.clearRect(0, 0, width, height);
    
    // Draw background
    ctx.fillStyle = 'var(--color-muted)';
    ctx?.fillRect(0, 0, width, height);
    
    // Draw waveform
    const barWidth = (width / waveformData?.length) * zoomLevel;
    const centerY = height / 2;
    
    waveformData?.forEach((amplitude, index) => {
      const x = index * barWidth;
      const barHeight = amplitude * centerY;
      
      // Color based on position
      const progress = index / waveformData?.length;
      const timePosition = progress * duration;
      
      if (timePosition < trimStart || timePosition > trimEnd) {
        ctx.fillStyle = 'var(--color-muted-foreground)';
        ctx.globalAlpha = 0.3;
      } else if (timePosition <= currentTime) {
        ctx.fillStyle = 'var(--color-primary)';
        ctx.globalAlpha = 0.8;
      } else {
        ctx.fillStyle = 'var(--color-secondary)';
        ctx.globalAlpha = 0.6;
      }
      
      ctx?.fillRect(x, centerY - barHeight / 2, Math.max(barWidth - 1, 1), barHeight);
    });
    
    ctx.globalAlpha = 1;
    
    // Draw playhead
    const playheadX = (currentTime / duration) * width;
    ctx.strokeStyle = 'var(--color-accent)';
    ctx.lineWidth = 2;
    ctx?.beginPath();
    ctx?.moveTo(playheadX, 0);
    ctx?.lineTo(playheadX, height);
    ctx?.stroke();
    
    // Draw trim handles
    const trimStartX = (trimStart / duration) * width;
    const trimEndX = (trimEnd / duration) * width;
    
    // Trim start handle
    ctx.fillStyle = 'var(--color-warning)';
    ctx?.fillRect(trimStartX - 2, 0, 4, height);
    
    // Trim end handle
    ctx?.fillRect(trimEndX - 2, 0, 4, height);
  };

  const handleMouseDown = (e) => {
    const canvas = canvasRef?.current;
    if (!canvas) return;

    const rect = canvas?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const timePosition = (x / canvas?.width) * duration;
    
    const trimStartX = (trimStart / duration) * canvas?.width;
    const trimEndX = (trimEnd / duration) * canvas?.width;
    
    // Check if clicking on trim handles
    if (Math.abs(x - trimStartX) < 10) {
      setDragType('trimStart');
    } else if (Math.abs(x - trimEndX) < 10) {
      setDragType('trimEnd');
    } else {
      setDragType('seek');
      onSeek(timePosition);
    }
    
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const canvas = canvasRef?.current;
    if (!canvas) return;

    const rect = canvas?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const timePosition = Math.max(0, Math.min(duration, (x / canvas?.width) * duration));
    
    if (dragType === 'seek') {
      onSeek(timePosition);
    } else if (dragType === 'trimStart') {
      onTrimChange(Math.min(timePosition, trimEnd - 1), trimEnd);
    } else if (dragType === 'trimEnd') {
      onTrimChange(trimStart, Math.max(timePosition, trimStart + 1));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDragType(null);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev * 1.5, 5));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev / 1.5, 0.5));
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      {/* Waveform Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <h3 className="text-lg font-semibold text-foreground">Waveform</h3>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>/</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={handleZoomOut}>
            <Icon name="ZoomOut" size={16} />
          </Button>
          <span className="text-sm text-muted-foreground px-2">
            {Math.round(zoomLevel * 100)}%
          </span>
          <Button variant="ghost" size="sm" onClick={handleZoomIn}>
            <Icon name="ZoomIn" size={16} />
          </Button>
        </div>
      </div>

      {/* Waveform Canvas */}
      <div 
        ref={waveformRef}
        className="relative w-full h-32 bg-muted rounded-lg overflow-hidden cursor-pointer"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <canvas
          ref={canvasRef}
          width={800}
          height={128}
          className="w-full h-full"
        />
        
        {/* Time markers */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-background/80 border-b border-border">
          <div className="relative h-full">
            {Array.from({ length: Math.floor(duration / 30) + 1 }, (_, i) => (
              <div
                key={i}
                className="absolute top-0 h-full flex items-center text-xs text-muted-foreground"
                style={{ left: `${(i * 30 / duration) * 100}%` }}
              >
                <div className="w-px h-2 bg-border mr-1" />
                {formatTime(i * 30)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trim Information */}
      <div className="flex items-center justify-between mt-4 text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-sm" />
            <span className="text-muted-foreground">Trim Start: {formatTime(trimStart)}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-sm" />
            <span className="text-muted-foreground">Trim End: {formatTime(trimEnd)}</span>
          </div>
        </div>
        
        <div className="text-muted-foreground">
          Duration: {formatTime(trimEnd - trimStart)}
        </div>
      </div>

      {/* Mobile Touch Instructions */}
      <div className="md:hidden mt-4 p-3 bg-muted/30 rounded-lg">
        <p className="text-xs text-muted-foreground text-center">
          Tap to seek • Drag yellow handles to trim • Pinch to zoom
        </p>
      </div>
    </div>
  );
};

export default WaveformVisualization;