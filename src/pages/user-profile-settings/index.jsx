import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import AudioPlayerBar from '../../components/ui/AudioPlayerBar';
import ProfileSection from './components/ProfileSection';
import AccountSection from './components/AccountSection';
import GenerationPreferences from './components/GenerationPreferences';
import SubscriptionSection from './components/SubscriptionSection';
import PrivacySection from './components/PrivacySection';
import ExportSection from './components/ExportSection';
import Icon from '../../components/AppIcon';

const UserProfileSettings = () => {
  const [expandedSections, setExpandedSections] = useState({
    profile: true,
    account: false,
    preferences: false,
    subscription: false,
    privacy: false,
    export: false
  });

  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', label: 'Profile', icon: 'User', component: ProfileSection },
    { id: 'account', label: 'Account', icon: 'Settings', component: AccountSection },
    { id: 'preferences', label: 'Preferences', icon: 'Wand2', component: GenerationPreferences },
    { id: 'subscription', label: 'Subscription', icon: 'CreditCard', component: SubscriptionSection },
    { id: 'privacy', label: 'Privacy', icon: 'Shield', component: PrivacySection },
    { id: 'export', label: 'Export', icon: 'Download', component: ExportSection }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev?.[sectionId]
    }));
  };

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    // Auto-expand clicked section on mobile
    if (window.innerWidth < 1024) {
      setExpandedSections(prev => ({
        ...prev,
        [sectionId]: true
      }));
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Profile & Settings - AI Music Studio</title>
        <meta name="description" content="Manage your AI Music Studio profile, account settings, generation preferences, subscription, and privacy options." />
      </Helmet>
      <Header />
      <div className="container mx-auto px-4 py-8 pb-24">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Settings" size={24} color="var(--color-primary)" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Profile & Settings</h1>
              <p className="text-muted-foreground">
                Manage your account, preferences, and privacy settings
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar Navigation */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-2">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Settings
              </h3>
              {sections?.map((section) => (
                <button
                  key={section?.id}
                  onClick={() => {
                    handleSectionClick(section?.id);
                    scrollToSection(section?.id);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    activeSection === section?.id
                      ? 'bg-primary text-primary-foreground shadow-small'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={section?.icon} size={18} />
                  <span className="text-sm font-medium">{section?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            <div className="space-y-6">
              {sections?.map((section) => {
                const SectionComponent = section?.component;
                return (
                  <div key={section?.id} id={`section-${section?.id}`}>
                    <SectionComponent
                      isExpanded={expandedSections?.[section?.id]}
                      onToggle={() => toggleSection(section?.id)}
                    />
                  </div>
                );
              })}
            </div>

            {/* Mobile Quick Actions */}
            <div className="lg:hidden mt-8 p-4 bg-card border border-border rounded-lg">
              <h4 className="text-base font-medium text-foreground mb-4">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => scrollToSection('subscription')}
                  className="flex items-center justify-center space-x-2 p-3 bg-primary/10 border border-primary/20 rounded-lg text-primary hover:bg-primary/20 transition-colors duration-200"
                >
                  <Icon name="CreditCard" size={16} />
                  <span className="text-sm font-medium">Billing</span>
                </button>
                <button
                  onClick={() => scrollToSection('export')}
                  className="flex items-center justify-center space-x-2 p-3 bg-secondary/10 border border-secondary/20 rounded-lg text-secondary hover:bg-secondary/20 transition-colors duration-200"
                >
                  <Icon name="Download" size={16} />
                  <span className="text-sm font-medium">Export</span>
                </button>
              </div>
            </div>

            {/* Help Section */}
            <div className="mt-8 p-6 bg-muted/30 rounded-lg border border-border">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="HelpCircle" size={20} color="var(--color-accent)" />
                </div>
                <div className="flex-1">
                  <h4 className="text-base font-medium text-foreground mb-2">Need Help?</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    If you have questions about your account settings or need assistance with any features, 
                    our support team is here to help.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors duration-200">
                      <Icon name="MessageCircle" size={16} />
                      <span className="text-sm font-medium">Contact Support</span>
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-colors duration-200">
                      <Icon name="Book" size={16} />
                      <span className="text-sm font-medium">View Documentation</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AudioPlayerBar isVisible={true} />
    </div>
  );
};

export default UserProfileSettings;