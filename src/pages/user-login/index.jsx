import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import LoginForm from './components/LoginForm';
import SocialLoginButtons from './components/SocialLoginButtons';
import SecurityBadge from './components/SecurityBadge';
import MusicVisualization from './components/MusicVisualization';

const UserLogin = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [attemptCount, setAttemptCount] = useState(0);

  // Mock credentials for testing
  const mockCredentials = {
    email: 'demo@aimusic.com',
    password: 'demo123'
  };

  const handleLogin = async (formData) => {
    setIsLoading(true);
    setError('');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Check mock credentials
      if (formData?.email === mockCredentials?.email && formData?.password === mockCredentials?.password) {
        // Simulate successful login
        localStorage.setItem('user', JSON.stringify({
          id: 1,
          name: 'Demo User',
          email: formData?.email,
          loginTime: new Date()?.toISOString()
        }));
        
        navigate('/music-generation-dashboard');
      } else {
        setAttemptCount(prev => prev + 1);
        setError(`Invalid email or password. Please try again. (Demo: ${mockCredentials?.email} / ${mockCredentials?.password})`);
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    setError('');

    try {
      // Simulate social login delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful social login
      localStorage.setItem('user', JSON.stringify({
        id: 2,
        name: `${provider} User`,
        email: `user@${provider}.com`,
        loginTime: new Date()?.toISOString(),
        provider: provider
      }));
      
      navigate('/music-generation-dashboard');
    } catch (err) {
      setError(`${provider} login failed. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <MusicVisualization />
      {/* Header */}
      <header className="relative z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between h-16 px-6">
          <Link to="/music-generation-dashboard" className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <Icon name="Music" size={20} color="white" />
            </div>
            <span className="text-xl font-bold text-foreground">AI Music Studio</span>
          </Link>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">New to AI Music Studio?</span>
            <Link
              to="/user-registration"
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)] px-6 py-12">
        <div className="w-full max-w-md">
          {/* Welcome Section */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4">
              <Icon name="LogIn" size={24} color="var(--color-primary)" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
            <p className="text-muted-foreground">
              Sign in to continue creating amazing music with AI
            </p>
          </div>

          {/* Rate Limiting Warning */}
          {attemptCount >= 3 && (
            <div className="mb-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="AlertTriangle" size={16} color="var(--color-warning)" />
                <p className="text-sm text-warning-foreground">
                  Multiple failed attempts detected. Please wait before trying again.
                </p>
              </div>
            </div>
          )}

          {/* Login Card */}
          <div className="bg-card border border-border rounded-xl shadow-medium p-6">
            {/* Social Login */}
            <SocialLoginButtons 
              onSocialLogin={handleSocialLogin}
              isLoading={isLoading}
            />

            {/* Login Form */}
            <div className="mt-6">
              <LoginForm
                onSubmit={handleLogin}
                isLoading={isLoading}
                error={error}
              />
            </div>

            {/* Security Badge */}
            <SecurityBadge />
          </div>

          {/* Additional Links */}
          <div className="mt-6 text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              By signing in, you agree to our{' '}
              <button className="text-primary hover:text-primary/80 transition-colors">
                Terms of Service
              </button>{' '}
              and{' '}
              <button className="text-primary hover:text-primary/80 transition-colors">
                Privacy Policy
              </button>
            </p>
            
            <div className="flex items-center justify-center space-x-4 pt-4">
              <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Help Center
              </button>
              <div className="w-px h-3 bg-border" />
              <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Contact Support
              </button>
              <div className="w-px h-3 bg-border" />
              <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                System Status
              </button>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="relative z-10 bg-background/95 backdrop-blur-sm border-t border-border py-6">
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date()?.getFullYear()} AI Music Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default UserLogin;