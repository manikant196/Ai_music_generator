import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubscriptionSection = ({ isExpanded, onToggle }) => {
  const [currentPlan] = useState({
    name: 'Pro Plan',
    price: '$19.99',
    period: 'month',
    status: 'active',
    nextBilling: '2025-09-18',
    generationsUsed: 847,
    generationsLimit: 1000,
    storageUsed: 2.3,
    storageLimit: 10
  });

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'month',
      features: [
        '50 generations per month',
        '1 GB storage',
        'Basic audio quality',
        'Standard instruments',
        'Community support'
      ],
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$19.99',
      period: 'month',
      features: [
        '1,000 generations per month',
        '10 GB storage',
        'High-quality audio',
        'All instruments & genres',
        'Priority support',
        'Advanced AI models',
        'Export in multiple formats'
      ],
      popular: true
    },
    {
      id: 'studio',
      name: 'Studio',
      price: '$49.99',
      period: 'month',
      features: [
        'Unlimited generations',
        '100 GB storage',
        'Lossless audio quality',
        'Custom AI training',
        'API access',
        'White-label options',
        'Dedicated support',
        'Commercial licensing'
      ],
      popular: false
    }
  ];

  const handleUpgrade = (planId) => {
    console.log('Upgrading to plan:', planId);
  };

  const handleCancelSubscription = () => {
    console.log('Cancel subscription requested');
  };

  const handleDownloadInvoices = () => {
    console.log('Download invoices requested');
  };

  const getUsagePercentage = (used, limit) => {
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return 'var(--color-error)';
    if (percentage >= 75) return 'var(--color-warning)';
    return 'var(--color-success)';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-small">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name="CreditCard" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Subscription & Billing</h3>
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
            {/* Current Plan Status */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Current Plan</h4>
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h5 className="text-lg font-semibold text-foreground">{currentPlan?.name}</h5>
                    <p className="text-sm text-muted-foreground">
                      {currentPlan?.price}/{currentPlan?.period} • Next billing: {new Date(currentPlan.nextBilling)?.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                    <span className="text-sm font-medium text-success capitalize">{currentPlan?.status}</span>
                  </div>
                </div>

                {/* Usage Metrics */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-foreground">Generations Used</span>
                      <span className="text-muted-foreground">
                        {currentPlan?.generationsUsed?.toLocaleString()} / {currentPlan?.generationsLimit?.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${getUsagePercentage(currentPlan?.generationsUsed, currentPlan?.generationsLimit)}%`,
                          backgroundColor: getUsageColor(getUsagePercentage(currentPlan?.generationsUsed, currentPlan?.generationsLimit))
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-foreground">Storage Used</span>
                      <span className="text-muted-foreground">
                        {currentPlan?.storageUsed} GB / {currentPlan?.storageLimit} GB
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${getUsagePercentage(currentPlan?.storageUsed, currentPlan?.storageLimit)}%`,
                          backgroundColor: getUsageColor(getUsagePercentage(currentPlan?.storageUsed, currentPlan?.storageLimit))
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Available Plans */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Available Plans</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {plans?.map((plan) => (
                  <div
                    key={plan?.id}
                    className={`relative p-4 border rounded-lg ${
                      plan?.popular 
                        ? 'border-primary bg-primary/5' :'border-border bg-card'
                    }`}
                  >
                    {plan?.popular && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                          Most Popular
                        </span>
                      </div>
                    )}

                    <div className="text-center mb-4">
                      <h5 className="text-lg font-semibold text-foreground">{plan?.name}</h5>
                      <div className="mt-2">
                        <span className="text-2xl font-bold text-foreground">{plan?.price}</span>
                        <span className="text-sm text-muted-foreground">/{plan?.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {plan?.features?.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm">
                          <Icon name="Check" size={14} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      variant={plan?.id === 'pro' ? "default" : "outline"}
                      fullWidth
                      onClick={() => handleUpgrade(plan?.id)}
                      disabled={plan?.id === 'pro'}
                    >
                      {plan?.id === 'pro' ? 'Current Plan' : 'Upgrade'}
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Billing Actions */}
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">Billing Management</h4>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  onClick={handleDownloadInvoices}
                  iconName="Download"
                  iconPosition="left"
                >
                  Download Invoices
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleCancelSubscription}
                  iconName="X"
                  iconPosition="left"
                >
                  Cancel Subscription
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionSection;