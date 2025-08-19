import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RegistrationHeader from './components/RegistrationHeader';
import SocialRegistration from './components/SocialRegistration';
import RegistrationForm from './components/RegistrationForm';
import WaveformBackground from './components/WaveformBackground';
import Icon from '../../components/AppIcon';

const UserRegistration = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [registrationStep, setRegistrationStep] = useState('form'); // 'form', 'verification', 'success'

  // Mock credentials for testing
  const mockCredentials = {
    testUser: {
      email: "test@aimusicstudio.com",
      password: "TestUser123!",
      displayName: "Test User"
    },
    demoUser: {
      email: "demo@aimusicstudio.com", 
      password: "DemoUser456!",
      displayName: "Demo User"
    }
  };

  const handleRegistration = async (formData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock registration logic
      console.log('Registration data:', formData);
      
      // Simulate successful registration
      setRegistrationStep('verification');
      
      // Auto redirect after showing verification message
      setTimeout(() => {
        setRegistrationStep('success');
        setTimeout(() => {
          navigate('/music-generation-dashboard');
        }, 2000);
      }, 3000);
      
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialRegistration = async (provider) => {
    setIsLoading(true);
    
    try {
      // Simulate social registration
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log(`Registering with ${provider}`);
      
      // Simulate successful social registration
      navigate('/music-generation-dashboard');
      
    } catch (error) {
      console.error(`${provider} registration failed:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderRegistrationStep = () => {
    switch (registrationStep) {
      case 'verification':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name="Mail" size={32} color="var(--color-primary)" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Check Your Email
              </h2>
              <p className="text-muted-foreground">
                We've sent a verification link to your email address.\nPlease check your inbox and click the link to activate your account.
              </p>
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Clock" size={16} />
              <span>Redirecting to dashboard...</span>
            </div>
          </div>
        );
      
      case 'success':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name="CheckCircle" size={32} color="var(--color-success)" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Welcome to AI Music Studio!
              </h2>
              <p className="text-muted-foreground">
                Your account has been created successfully.\nGet ready to create amazing music with AI.
              </p>
            </div>
          </div>
        );
      
      default:
        return (
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Create Your Account
              </h1>
              <p className="text-muted-foreground">
                Join thousands of creators making music with AI
              </p>
            </div>

            <SocialRegistration 
              onSocialRegister={handleSocialRegistration}
              isLoading={isLoading}
            />

            <RegistrationForm 
              onSubmit={handleRegistration}
              isLoading={isLoading}
            />

            {/* Mock Credentials Info */}
            <div className="mt-8 p-4 bg-muted/30 rounded-lg border border-border">
              <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center">
                <Icon name="Info" size={16} className="mr-2" />
                Demo Credentials
              </h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <p><strong>Test User:</strong> test@aimusicstudio.com / TestUser123!</p>
                <p><strong>Demo User:</strong> demo@aimusicstudio.com / DemoUser456!</p>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <WaveformBackground />
      <RegistrationHeader />
      
      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <div className="w-full max-w-md">
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl shadow-large p-8">
            {renderRegistrationStep()}
          </div>
          
          {registrationStep === 'form' && (
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                By creating an account, you agree to our{' '}
                <a href="/terms" className="text-primary hover:underline">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </a>
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default UserRegistration;