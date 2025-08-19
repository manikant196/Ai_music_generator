import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const PrivacySection = ({ isExpanded, onToggle }) => {
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showGenerationHistory: false,
    allowMusicSharing: true,
    enableCollaborations: true,
    showOnlineStatus: false,
    allowDataCollection: true,
    marketingConsent: false,
    thirdPartySharing: false
  });

  const [dataExportStatus, setDataExportStatus] = useState(null);

  const visibilityOptions = [
    { value: 'public', label: 'Public - Anyone can see your profile' },
    { value: 'friends', label: 'Friends Only - Only approved connections' },
    { value: 'private', label: 'Private - Only you can see your profile' }
  ];

  const handleSettingChange = (field, value) => {
    setPrivacySettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSavePrivacySettings = () => {
    console.log('Privacy settings saved:', privacySettings);
  };

  const handleExportData = () => {
    setDataExportStatus('processing');
    // Mock data export process
    setTimeout(() => {
      setDataExportStatus('ready');
    }, 3000);
  };

  const handleDownloadData = () => {
    console.log('Downloading user data...');
    setDataExportStatus(null);
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone and will permanently remove all your data, including generated music, preferences, and account information.'
    );
    if (confirmed) {
      console.log('Account deletion requested');
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-small">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name="Shield" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Privacy & Data</h3>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          color="var(--color-muted-foreground)" 
        />
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-border">
          <div className="space-y-8 mt-6">
            {/* Profile Privacy */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Profile Privacy</h4>
              <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                <Select
                  label="Profile Visibility"
                  description="Control who can see your profile and generated music"
                  options={visibilityOptions}
                  value={privacySettings?.profileVisibility}
                  onChange={(value) => handleSettingChange('profileVisibility', value)}
                />

                <Checkbox
                  label="Show Generation History"
                  description="Allow others to see your music generation activity"
                  checked={privacySettings?.showGenerationHistory}
                  onChange={(e) => handleSettingChange('showGenerationHistory', e?.target?.checked)}
                />

                <Checkbox
                  label="Enable Music Sharing"
                  description="Allow your generated music to be shared publicly"
                  checked={privacySettings?.allowMusicSharing}
                  onChange={(e) => handleSettingChange('allowMusicSharing', e?.target?.checked)}
                />

                <Checkbox
                  label="Enable Collaborations"
                  description="Allow other users to invite you to collaborative projects"
                  checked={privacySettings?.enableCollaborations}
                  onChange={(e) => handleSettingChange('enableCollaborations', e?.target?.checked)}
                />

                <Checkbox
                  label="Show Online Status"
                  description="Display when you're actively using the platform"
                  checked={privacySettings?.showOnlineStatus}
                  onChange={(e) => handleSettingChange('showOnlineStatus', e?.target?.checked)}
                />
              </div>
            </div>

            {/* Data & Analytics */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Data & Analytics</h4>
              <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                <Checkbox
                  label="Allow Data Collection"
                  description="Help improve our AI models by sharing anonymous usage data"
                  checked={privacySettings?.allowDataCollection}
                  onChange={(e) => handleSettingChange('allowDataCollection', e?.target?.checked)}
                />

                <Checkbox
                  label="Marketing Communications"
                  description="Receive personalized recommendations and feature updates"
                  checked={privacySettings?.marketingConsent}
                  onChange={(e) => handleSettingChange('marketingConsent', e?.target?.checked)}
                />

                <Checkbox
                  label="Third-Party Data Sharing"
                  description="Allow sharing anonymized data with research partners"
                  checked={privacySettings?.thirdPartySharing}
                  onChange={(e) => handleSettingChange('thirdPartySharing', e?.target?.checked)}
                />
              </div>
            </div>

            {/* Data Export */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Data Export</h4>
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-sm text-muted-foreground mb-4">
                  Download a copy of all your data including generated music, preferences, and account information.
                </p>
                
                {dataExportStatus === 'processing' && (
                  <div className="flex items-center space-x-3 p-3 bg-primary/10 border border-primary/20 rounded-lg mb-4">
                    <Icon name="Loader2" size={16} color="var(--color-primary)" className="animate-spin" />
                    <span className="text-sm text-foreground">Preparing your data export...</span>
                  </div>
                )}

                {dataExportStatus === 'ready' && (
                  <div className="flex items-center justify-between p-3 bg-success/10 border border-success/20 rounded-lg mb-4">
                    <div className="flex items-center space-x-3">
                      <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                      <span className="text-sm text-foreground">Your data export is ready for download</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleDownloadData}
                      iconName="Download"
                      iconPosition="left"
                    >
                      Download
                    </Button>
                  </div>
                )}

                <Button
                  variant="outline"
                  onClick={handleExportData}
                  disabled={dataExportStatus === 'processing'}
                  iconName="Package"
                  iconPosition="left"
                >
                  {dataExportStatus === 'processing' ? 'Processing...' : 'Request Data Export'}
                </Button>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-error">Danger Zone</h4>
              <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
                <div className="flex items-start space-x-3 mb-4">
                  <Icon name="AlertTriangle" size={20} color="var(--color-error)" className="mt-0.5" />
                  <div>
                    <h5 className="text-sm font-medium text-foreground mb-1">Delete Account</h5>
                    <p className="text-sm text-muted-foreground">
                      Permanently delete your account and all associated data. This action cannot be undone.
                    </p>
                  </div>
                </div>
                <Button
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  iconName="Trash2"
                  iconPosition="left"
                >
                  Delete Account
                </Button>
              </div>
            </div>

            {/* Save Privacy Settings */}
            <div className="pt-4 border-t border-border">
              <Button
                variant="default"
                onClick={handleSavePrivacySettings}
                iconName="Shield"
                iconPosition="left"
              >
                Save Privacy Settings
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrivacySection;