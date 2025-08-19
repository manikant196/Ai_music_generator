import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadge = () => {
  return (
    <div className="flex items-center justify-center space-x-4 py-6 border-t border-border">
      <div className="flex items-center space-x-2">
        <Icon name="Shield" size={16} color="var(--color-success)" />
        <span className="text-xs text-muted-foreground">SSL Secured</span>
      </div>
      
      <div className="w-px h-4 bg-border" />
      
      <div className="flex items-center space-x-2">
        <Icon name="Lock" size={16} color="var(--color-success)" />
        <span className="text-xs text-muted-foreground">256-bit Encryption</span>
      </div>
      
      <div className="w-px h-4 bg-border" />
      
      <div className="flex items-center space-x-2">
        <Icon name="CheckCircle" size={16} color="var(--color-success)" />
        <span className="text-xs text-muted-foreground">Trusted Platform</span>
      </div>
    </div>
  );
};

export default SecurityBadge;