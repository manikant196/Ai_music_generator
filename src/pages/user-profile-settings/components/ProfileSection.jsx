import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ProfileSection = ({ isExpanded, onToggle }) => {
  const [profileData, setProfileData] = useState({
    displayName: "John Doe",
    email: "john.doe@example.com",
    bio: "Music enthusiast and AI composition explorer. Creating unique soundscapes with artificial intelligence.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState(profileData);

  const handleInputChange = (field, value) => {
    setTempData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setProfileData(tempData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(profileData);
    setIsEditing(false);
  };

  const handleAvatarUpload = () => {
    // Mock avatar upload functionality
    console.log('Avatar upload clicked');
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-small">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name="User" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Profile Information</h3>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          color="var(--color-muted-foreground)" 
        />
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-border">
          <div className="space-y-6 mt-6">
            {/* Avatar Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-muted">
                  <Image
                    src={profileData?.avatar}
                    alt="Profile Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={handleAvatarUpload}
                  className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0"
                >
                  <Icon name="Camera" size={14} />
                </Button>
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-foreground mb-1">Profile Picture</h4>
                <p className="text-xs text-muted-foreground mb-3">
                  Upload a profile picture to personalize your account
                </p>
                <Button variant="outline" size="sm" onClick={handleAvatarUpload}>
                  <Icon name="Upload" size={16} className="mr-2" />
                  Change Avatar
                </Button>
              </div>
            </div>

            {/* Profile Form */}
            <div className="space-y-4">
              <Input
                label="Display Name"
                type="text"
                value={isEditing ? tempData?.displayName : profileData?.displayName}
                onChange={(e) => handleInputChange('displayName', e?.target?.value)}
                disabled={!isEditing}
                placeholder="Enter your display name"
              />

              <Input
                label="Email Address"
                type="email"
                value={isEditing ? tempData?.email : profileData?.email}
                onChange={(e) => handleInputChange('email', e?.target?.value)}
                disabled={!isEditing}
                placeholder="Enter your email address"
                description="Used for account notifications and password recovery"
              />

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Bio</label>
                <textarea
                  value={isEditing ? tempData?.bio : profileData?.bio}
                  onChange={(e) => handleInputChange('bio', e?.target?.value)}
                  disabled={!isEditing}
                  placeholder="Tell us about your musical interests..."
                  rows={3}
                  className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  Share your musical background and interests with the community
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
              {!isEditing ? (
                <Button
                  variant="default"
                  onClick={() => setIsEditing(true)}
                  iconName="Edit3"
                  iconPosition="left"
                >
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button
                    variant="default"
                    onClick={handleSave}
                    iconName="Check"
                    iconPosition="left"
                  >
                    Save Changes
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                    iconName="X"
                    iconPosition="left"
                  >
                    Cancel
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileSection;