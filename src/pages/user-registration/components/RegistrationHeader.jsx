import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RegistrationHeader = () => {
  return (
    <header className="sticky top-0 z-100 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo */}
        <Link to="/music-generation-dashboard" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="Music" size={20} color="white" />
          </div>
          <span className="text-xl font-bold text-foreground">AI Music Studio</span>
        </Link>

        {/* Login Link */}
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            Already have an account?
          </span>
          <Button
            variant="outline"
            size="sm"
            asChild
          >
            <Link to="/user-login">
              <Icon name="LogIn" size={16} className="mr-2" />
              Sign In
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default RegistrationHeader;