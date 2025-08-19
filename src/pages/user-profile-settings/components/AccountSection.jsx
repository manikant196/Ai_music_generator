import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AccountSection = ({ isExpanded, onToggle }) => {
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    marketingEmails: true,
    generationComplete: true,
    weeklyDigest: false
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationChange = (field, checked) => {
    setNotifications(prev => ({
      ...prev,
      [field]: checked
    }));
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev?.[field]
    }));
  };

  const handlePasswordSubmit = () => {
    if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    // Mock password change
    console.log('Password change submitted');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setIsChangingPassword(false);
  };

  const handleNotificationSave = () => {
    console.log('Notification preferences saved:', notifications);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-small">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name="Settings" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Account Settings</h3>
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
            {/* Password Change Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-medium text-foreground">Password & Security</h4>
                {!isChangingPassword && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsChangingPassword(true)}
                    iconName="Key"
                    iconPosition="left"
                  >
                    Change Password
                  </Button>
                )}
              </div>

              {isChangingPassword && (
                <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                  <div className="relative">
                    <Input
                      label="Current Password"
                      type={showPasswords?.current ? "text" : "password"}
                      value={passwordData?.currentPassword}
                      onChange={(e) => handlePasswordChange('currentPassword', e?.target?.value)}
                      placeholder="Enter current password"
                      required
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => togglePasswordVisibility('current')}
                      className="absolute right-2 top-8"
                    >
                      <Icon name={showPasswords?.current ? "EyeOff" : "Eye"} size={16} />
                    </Button>
                  </div>

                  <div className="relative">
                    <Input
                      label="New Password"
                      type={showPasswords?.new ? "text" : "password"}
                      value={passwordData?.newPassword}
                      onChange={(e) => handlePasswordChange('newPassword', e?.target?.value)}
                      placeholder="Enter new password"
                      description="Must be at least 8 characters with numbers and symbols"
                      required
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => togglePasswordVisibility('new')}
                      className="absolute right-2 top-8"
                    >
                      <Icon name={showPasswords?.new ? "EyeOff" : "Eye"} size={16} />
                    </Button>
                  </div>

                  <div className="relative">
                    <Input
                      label="Confirm New Password"
                      type={showPasswords?.confirm ? "text" : "password"}
                      value={passwordData?.confirmPassword}
                      onChange={(e) => handlePasswordChange('confirmPassword', e?.target?.value)}
                      placeholder="Confirm new password"
                      required
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => togglePasswordVisibility('confirm')}
                      className="absolute right-2 top-8"
                    >
                      <Icon name={showPasswords?.confirm ? "EyeOff" : "Eye"} size={16} />
                    </Button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Button
                      variant="default"
                      onClick={handlePasswordSubmit}
                      iconName="Check"
                      iconPosition="left"
                    >
                      Update Password
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsChangingPassword(false);
                        setPasswordData({
                          currentPassword: '',
                          newPassword: '',
                          confirmPassword: ''
                        });
                      }}
                      iconName="X"
                      iconPosition="left"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Notification Preferences */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Notification Preferences</h4>
              <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                <Checkbox
                  label="Email Notifications"
                  description="Receive important account updates via email"
                  checked={notifications?.emailNotifications}
                  onChange={(e) => handleNotificationChange('emailNotifications', e?.target?.checked)}
                />

                <Checkbox
                  label="Push Notifications"
                  description="Get real-time notifications in your browser"
                  checked={notifications?.pushNotifications}
                  onChange={(e) => handleNotificationChange('pushNotifications', e?.target?.checked)}
                />

                <Checkbox
                  label="Generation Complete Alerts"
                  description="Notify when AI music generation is finished"
                  checked={notifications?.generationComplete}
                  onChange={(e) => handleNotificationChange('generationComplete', e?.target?.checked)}
                />

                <Checkbox
                  label="Marketing Emails"
                  description="Receive updates about new features and promotions"
                  checked={notifications?.marketingEmails}
                  onChange={(e) => handleNotificationChange('marketingEmails', e?.target?.checked)}
                />

                <Checkbox
                  label="Weekly Digest"
                  description="Get a summary of your music generation activity"
                  checked={notifications?.weeklyDigest}
                  onChange={(e) => handleNotificationChange('weeklyDigest', e?.target?.checked)}
                />

                <div className="pt-4 border-t border-border">
                  <Button
                    variant="default"
                    onClick={handleNotificationSave}
                    iconName="Bell"
                    iconPosition="left"
                  >
                    Save Preferences
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountSection;