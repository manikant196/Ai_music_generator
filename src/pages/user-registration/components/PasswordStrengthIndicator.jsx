import React from 'react';
import Icon from '../../../components/AppIcon';

const PasswordStrengthIndicator = ({ password, isVisible }) => {
  if (!isVisible || !password) return null;

  const calculateStrength = (pwd) => {
    let score = 0;
    const checks = {
      length: pwd?.length >= 8,
      lowercase: /[a-z]/?.test(pwd),
      uppercase: /[A-Z]/?.test(pwd),
      numbers: /\d/?.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/?.test(pwd)
    };

    Object.values(checks)?.forEach(check => {
      if (check) score++;
    });

    return { score, checks };
  };

  const { score, checks } = calculateStrength(password);
  
  const getStrengthInfo = () => {
    if (score <= 2) return { label: 'Weak', color: 'bg-error', textColor: 'text-error' };
    if (score <= 3) return { label: 'Fair', color: 'bg-warning', textColor: 'text-warning' };
    if (score <= 4) return { label: 'Good', color: 'bg-primary', textColor: 'text-primary' };
    return { label: 'Strong', color: 'bg-success', textColor: 'text-success' };
  };

  const strengthInfo = getStrengthInfo();

  return (
    <div className="mt-2 space-y-2">
      {/* Strength Bar */}
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5]?.map((level) => (
          <div
            key={level}
            className={`h-1 flex-1 rounded-full transition-colors duration-200 ${
              level <= score ? strengthInfo?.color : 'bg-muted'
            }`}
          />
        ))}
      </div>
      {/* Strength Label */}
      <div className="flex items-center justify-between">
        <span className={`text-xs font-medium ${strengthInfo?.textColor}`}>
          Password strength: {strengthInfo?.label}
        </span>
        <span className="text-xs text-muted-foreground">
          {score}/5
        </span>
      </div>
      {/* Requirements Checklist */}
      <div className="space-y-1 text-xs">
        {[
          { key: 'length', label: 'At least 8 characters' },
          { key: 'lowercase', label: 'One lowercase letter' },
          { key: 'uppercase', label: 'One uppercase letter' },
          { key: 'numbers', label: 'One number' },
          { key: 'special', label: 'One special character' }
        ]?.map((requirement) => (
          <div key={requirement?.key} className="flex items-center space-x-2">
            <Icon
              name={checks?.[requirement?.key] ? "CheckCircle" : "Circle"}
              size={12}
              color={checks?.[requirement?.key] ? "var(--color-success)" : "var(--color-muted-foreground)"}
            />
            <span className={checks?.[requirement?.key] ? 'text-success' : 'text-muted-foreground'}>
              {requirement?.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;