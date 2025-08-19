import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const NotificationToast = ({ 
  notifications = [], 
  onDismiss = () => {},
  position = 'top-right',
  autoHideDuration = 5000 
}) => {
  const [visibleNotifications, setVisibleNotifications] = useState([]);

  useEffect(() => {
    setVisibleNotifications(notifications);
  }, [notifications]);

  useEffect(() => {
    if (autoHideDuration > 0) {
      visibleNotifications?.forEach((notification) => {
        if (!notification?.persistent) {
          setTimeout(() => {
            handleDismiss(notification?.id);
          }, autoHideDuration);
        }
      });
    }
  }, [visibleNotifications, autoHideDuration]);

  const handleDismiss = (id) => {
    setVisibleNotifications(prev => prev?.filter(n => n?.id !== id));
    onDismiss(id);
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'top-left':
        return 'top-4 left-4';
      case 'top-center':
        return 'top-4 left-1/2 transform -translate-x-1/2';
      case 'top-right':
        return 'top-4 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'bottom-center':
        return 'bottom-4 left-1/2 transform -translate-x-1/2';
      case 'bottom-right':
        return 'bottom-4 right-4';
      default:
        return 'top-4 right-4';
    }
  };

  const getTypeStyles = (type) => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-success/10 border-success/20',
          icon: 'CheckCircle',
          iconColor: 'var(--color-success)',
          textColor: 'text-success-foreground'
        };
      case 'error':
        return {
          bg: 'bg-error/10 border-error/20',
          icon: 'XCircle',
          iconColor: 'var(--color-error)',
          textColor: 'text-error-foreground'
        };
      case 'warning':
        return {
          bg: 'bg-warning/10 border-warning/20',
          icon: 'AlertTriangle',
          iconColor: 'var(--color-warning)',
          textColor: 'text-warning-foreground'
        };
      case 'info':
        return {
          bg: 'bg-primary/10 border-primary/20',
          icon: 'Info',
          iconColor: 'var(--color-primary)',
          textColor: 'text-primary-foreground'
        };
      case 'loading':
        return {
          bg: 'bg-muted/50 border-border',
          icon: 'Loader2',
          iconColor: 'var(--color-muted-foreground)',
          textColor: 'text-foreground'
        };
      default:
        return {
          bg: 'bg-card border-border',
          icon: 'Bell',
          iconColor: 'var(--color-foreground)',
          textColor: 'text-foreground'
        };
    }
  };

  if (visibleNotifications?.length === 0) return null;

  return (
    <div className={`fixed z-300 ${getPositionClasses()} space-y-2 max-w-sm w-full`}>
      {visibleNotifications?.map((notification) => {
        const styles = getTypeStyles(notification?.type);
        
        return (
          <div
            key={notification?.id}
            className={`${styles?.bg} backdrop-blur-sm border rounded-lg shadow-medium p-4 animate-fade-in`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                <Icon 
                  name={styles?.icon} 
                  size={20} 
                  color={styles?.iconColor}
                  className={notification?.type === 'loading' ? 'animate-spin' : ''}
                />
              </div>
              
              <div className="flex-1 min-w-0">
                {notification?.title && (
                  <h4 className={`text-sm font-semibold ${styles?.textColor} mb-1`}>
                    {notification?.title}
                  </h4>
                )}
                
                <p className={`text-sm ${styles?.textColor} opacity-90`}>
                  {notification?.message}
                </p>
                
                {notification?.progress !== undefined && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs opacity-75 mb-1">
                      <span>Progress</span>
                      <span>{Math.round(notification?.progress)}%</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-1.5">
                      <div 
                        className="bg-primary h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${notification?.progress}%` }}
                      />
                    </div>
                  </div>
                )}
                
                {notification?.actions && notification?.actions?.length > 0 && (
                  <div className="flex space-x-2 mt-3">
                    {notification?.actions?.map((action, index) => (
                      <Button
                        key={index}
                        variant={action?.variant || 'ghost'}
                        size="xs"
                        onClick={() => {
                          action?.onClick();
                          if (action?.dismissOnClick !== false) {
                            handleDismiss(notification?.id);
                          }
                        }}
                      >
                        {action?.label}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
              
              {!notification?.persistent && (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => handleDismiss(notification?.id)}
                  className="flex-shrink-0 opacity-70 hover:opacity-100"
                >
                  <Icon name="X" size={14} />
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Hook for managing notifications
export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const id = Date.now() + Math.random();
    const newNotification = {
      id,
      type: 'info',
      persistent: false,
      ...notification
    };
    
    setNotifications(prev => [...prev, newNotification]);
    return id;
  };

  const updateNotification = (id, updates) => {
    setNotifications(prev => 
      prev?.map(notification => 
        notification?.id === id 
          ? { ...notification, ...updates }
          : notification
      )
    );
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev?.filter(n => n?.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  // Convenience methods
  const showSuccess = (message, options = {}) => 
    addNotification({ type: 'success', message, ...options });

  const showError = (message, options = {}) => 
    addNotification({ type: 'error', message, ...options });

  const showWarning = (message, options = {}) => 
    addNotification({ type: 'warning', message, ...options });

  const showInfo = (message, options = {}) => 
    addNotification({ type: 'info', message, ...options });

  const showLoading = (message, options = {}) => 
    addNotification({ type: 'loading', message, persistent: true, ...options });

  return {
    notifications,
    addNotification,
    updateNotification,
    removeNotification,
    clearAll,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showLoading
  };
};

export default NotificationToast;