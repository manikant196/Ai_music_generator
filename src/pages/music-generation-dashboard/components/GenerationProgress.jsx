import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GenerationProgress = ({ 
  isVisible, 
  progress, 
  stage, 
  estimatedTime, 
  onCancel,
  generationType = 'music'
}) => {
  if (!isVisible) return null;

  const stages = {
    initializing: {
      title: 'Initializing',
      description: 'Setting up AI parameters...',
      icon: 'Settings',
      color: 'var(--color-muted-foreground)'
    },
    analyzing: {
      title: 'Analyzing Parameters',
      description: 'Processing your musical preferences...',
      icon: 'Brain',
      color: 'var(--color-primary)'
    },
    composing: {
      title: 'Composing',
      description: 'AI is creating your unique composition...',
      icon: 'Wand2',
      color: 'var(--color-secondary)'
    },
    arranging: {
      title: 'Arranging',
      description: 'Adding instruments and harmonies...',
      icon: 'Music',
      color: 'var(--color-accent)'
    },
    mixing: {
      title: 'Mixing',
      description: 'Balancing audio levels and effects...',
      icon: 'Volume2',
      color: 'var(--color-success)'
    },
    finalizing: {
      title: 'Finalizing',
      description: 'Preparing your music for playback...',
      icon: 'CheckCircle',
      color: 'var(--color-success)'
    }
  };

  const currentStage = stages?.[stage] || stages?.initializing;
  const progressPercent = Math.min(Math.max(progress || 0, 0), 100);

  return (
    <div className="fixed inset-0 z-400 flex items-center justify-center bg-background/95 backdrop-blur-sm">
      <div className="max-w-md w-full mx-4 bg-card border border-border rounded-xl shadow-large p-8 text-center">
        {/* Animated Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center">
              <Icon 
                name={currentStage?.icon} 
                size={32} 
                color={currentStage?.color}
                className={currentStage?.icon === 'Settings' ? 'animate-spin' : 'animate-pulse'}
              />
            </div>
            
            {/* Animated Ring */}
            <div 
              className="absolute inset-0 rounded-full border-2 border-transparent animate-spin"
              style={{ 
                borderTopColor: currentStage?.color,
                borderRightColor: `${currentStage?.color}40`
              }}
            />
          </div>
        </div>

        {/* Stage Title */}
        <h3 className="text-xl font-semibold text-foreground mb-2">
          {currentStage?.title}
        </h3>

        {/* Stage Description */}
        <p className="text-sm text-muted-foreground mb-6">
          {currentStage?.description}
        </p>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            <span>Progress</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="h-2 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
              style={{ 
                width: `${progressPercent}%`,
                backgroundColor: currentStage?.color
              }}
            >
              {/* Animated shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
            </div>
          </div>
        </div>

        {/* Estimated Time */}
        {estimatedTime && (
          <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground mb-6">
            <Icon name="Clock" size={14} />
            <span>Estimated time remaining: {estimatedTime}</span>
          </div>
        )}

        {/* Stage Indicators */}
        <div className="flex justify-center space-x-2 mb-6">
          {Object.keys(stages)?.map((stageKey, index) => {
            const isActive = stageKey === stage;
            const isCompleted = Object.keys(stages)?.indexOf(stage) > index;
            
            return (
              <div
                key={stageKey}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-primary scale-125'
                    : isCompleted
                    ? 'bg-success' :'bg-muted'
                }`}
              />
            );
          })}
        </div>

        {/* Generation Tips */}
        <div className="p-4 bg-muted/30 rounded-lg mb-6">
          <div className="flex items-start space-x-2">
            <Icon name="Lightbulb" size={16} color="var(--color-accent)" className="mt-0.5" />
            <div className="text-xs text-muted-foreground text-left">
              <p className="mb-1 font-medium">Did you know?</p>
              <p>
                Our AI analyzes thousands of musical patterns to create compositions that match your preferences while maintaining musical coherence and creativity.
              </p>
            </div>
          </div>
        </div>

        {/* Cancel Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={onCancel}
          className="mt-4"
        >
          <Icon name="X" size={16} className="mr-2" />
          Cancel Generation
        </Button>

        {/* Animated Musical Notes */}
        <div className="absolute top-4 right-4 opacity-20">
          <div className="flex space-x-1">
            {[1, 2, 3]?.map((i) => (
              <Icon
                key={i}
                name="Music"
                size={12}
                color="var(--color-primary)"
                className="animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerationProgress;