import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const LoadingOverlay = ({ 
  isVisible = false,
  title = "Processing...",
  message = "Please wait while we process your request.",
  progress = null,
  canCancel = false,
  onCancel = () => {},
  type = 'default',
  size = 'default'
}) => {
  if (!isVisible) return null;

  const getTypeStyles = () => {
    switch (type) {
      case 'generation':
        return {
          bg: 'bg-background/95',
          icon: 'Wand2',
          iconColor: 'var(--color-primary)',
          accentColor: 'var(--color-primary)'
        };
      case 'processing':
        return {
          bg: 'bg-background/95',
          icon: 'Cog',
          iconColor: 'var(--color-secondary)',
          accentColor: 'var(--color-secondary)'
        };
      case 'upload':
        return {
          bg: 'bg-background/95',
          icon: 'Upload',
          iconColor: 'var(--color-accent)',
          accentColor: 'var(--color-accent)'
        };
      case 'download':
        return {
          bg: 'bg-background/95',
          icon: 'Download',
          iconColor: 'var(--color-success)',
          accentColor: 'var(--color-success)'
        };
      default:
        return {
          bg: 'bg-background/95',
          icon: 'Loader2',
          iconColor: 'var(--color-foreground)',
          accentColor: 'var(--color-primary)'
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return {
          container: 'max-w-sm',
          icon: 32,
          title: 'text-lg',
          message: 'text-sm'
        };
      case 'lg':
        return {
          container: 'max-w-lg',
          icon: 48,
          title: 'text-2xl',
          message: 'text-base'
        };
      default:
        return {
          container: 'max-w-md',
          icon: 40,
          title: 'text-xl',
          message: 'text-sm'
        };
    }
  };

  const typeStyles = getTypeStyles();
  const sizeStyles = getSizeStyles();

  return (
    <div className={`fixed inset-0 z-400 flex items-center justify-center ${typeStyles?.bg} backdrop-blur-sm`}>
      <div className={`${sizeStyles?.container} w-full mx-4 bg-card border border-border rounded-xl shadow-large p-8 text-center`}>
        {/* Loading Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Icon 
              name={typeStyles?.icon} 
              size={sizeStyles?.icon} 
              color={typeStyles?.iconColor}
              className={typeStyles?.icon === 'Loader2' || typeStyles?.icon === 'Cog' ? 'animate-spin' : 'animate-pulse'}
            />
            
            {/* Animated Ring */}
            <div 
              className="absolute inset-0 rounded-full border-2 border-transparent animate-spin"
              style={{ 
                borderTopColor: typeStyles?.accentColor,
                borderRightColor: `${typeStyles?.accentColor}40`
              }}
            />
          </div>
        </div>

        {/* Title */}
        <h3 className={`${sizeStyles?.title} font-semibold text-foreground mb-2`}>
          {title}
        </h3>

        {/* Message */}
        <p className={`${sizeStyles?.message} text-muted-foreground mb-6`}>
          {message}
        </p>

        {/* Progress Bar */}
        {progress !== null && (
          <div className="mb-6">
            <div className="flex justify-between text-xs text-muted-foreground mb-2">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="h-2 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
                style={{ 
                  width: `${progress}%`,
                  backgroundColor: typeStyles?.accentColor
                }}
              >
                {/* Animated shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
              </div>
            </div>
          </div>
        )}

        {/* Animated Dots */}
        <div className="flex justify-center space-x-1 mb-6">
          {[0, 1, 2]?.map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ 
                backgroundColor: typeStyles?.accentColor,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '1s'
              }}
            />
          ))}
        </div>

        {/* Cancel Button */}
        {canCancel && (
          <Button
            variant="outline"
            size="sm"
            onClick={onCancel}
            className="mt-4"
          >
            <Icon name="X" size={16} className="mr-2" />
            Cancel
          </Button>
        )}

        {/* Generation-specific elements */}
        {type === 'generation' && (
          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
              <Icon name="Sparkles" size={14} />
              <span>AI is crafting your unique music...</span>
            </div>
          </div>
        )}

        {/* Processing-specific elements */}
        {type === 'processing' && (
          <div className="mt-6 grid grid-cols-3 gap-2">
            {[1, 2, 3]?.map((i) => (
              <div
                key={i}
                className="h-1 bg-muted rounded-full overflow-hidden"
              >
                <div 
                  className="h-full bg-secondary rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Hook for managing loading states
export const useLoadingOverlay = () => {
  const [loadingState, setLoadingState] = React.useState({
    isVisible: false,
    title: '',
    message: '',
    progress: null,
    canCancel: false,
    type: 'default'
  });

  const showLoading = (options = {}) => {
    setLoadingState({
      isVisible: true,
      title: 'Processing...',
      message: 'Please wait while we process your request.',
      progress: null,
      canCancel: false,
      type: 'default',
      ...options
    });
  };

  const updateLoading = (updates) => {
    setLoadingState(prev => ({ ...prev, ...updates }));
  };

  const hideLoading = () => {
    setLoadingState(prev => ({ ...prev, isVisible: false }));
  };

  // Convenience methods
  const showGeneration = (message = "Generating your AI music...", options = {}) => {
    showLoading({
      type: 'generation',
      title: 'Creating Music',
      message,
      canCancel: true,
      ...options
    });
  };

  const showProcessing = (message = "Processing audio...", options = {}) => {
    showLoading({
      type: 'processing',
      title: 'Processing',
      message,
      ...options
    });
  };

  const showUpload = (message = "Uploading files...", options = {}) => {
    showLoading({
      type: 'upload',
      title: 'Uploading',
      message,
      canCancel: true,
      ...options
    });
  };

  const showDownload = (message = "Preparing download...", options = {}) => {
    showLoading({
      type: 'download',
      title: 'Download',
      message,
      ...options
    });
  };

  return {
    loadingState,
    showLoading,
    updateLoading,
    hideLoading,
    showGeneration,
    showProcessing,
    showUpload,
    showDownload
  };
};

export default LoadingOverlay;