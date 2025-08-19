import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GenerationCard = ({ onGenerate, isGenerating }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const quickStartTemplates = [
    {
      id: 'ambient-chill',
      name: 'Ambient Chill',
      description: 'Relaxing atmospheric soundscapes',
      icon: 'Cloud',
      genre: 'ambient',
      tempo: 70,
      duration: 180
    },
    {
      id: 'upbeat-electronic',
      name: 'Upbeat Electronic',
      description: 'Energetic electronic dance music',
      icon: 'Zap',
      genre: 'electronic',
      tempo: 128,
      duration: 240
    },
    {
      id: 'classical-piano',
      name: 'Classical Piano',
      description: 'Elegant piano compositions',
      icon: 'Music2',
      genre: 'classical',
      tempo: 90,
      duration: 300
    },
    {
      id: 'jazz-fusion',
      name: 'Jazz Fusion',
      description: 'Smooth jazz with modern elements',
      icon: 'Music4',
      genre: 'jazz',
      tempo: 110,
      duration: 270
    }
  ];

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
  };

  const handleQuickGenerate = () => {
    if (selectedTemplate) {
      onGenerate(selectedTemplate);
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-medium p-6 mb-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Wand2" size={24} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Generate Music</h2>
          <p className="text-sm text-muted-foreground">Create original compositions with AI</p>
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-foreground mb-3">Quick Start Templates</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickStartTemplates?.map((template) => (
            <div
              key={template?.id}
              onClick={() => handleTemplateSelect(template)}
              className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                selectedTemplate?.id === template?.id
                  ? 'border-primary bg-primary/5 shadow-small'
                  : 'border-border hover:border-primary/50 hover:bg-muted/30'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  selectedTemplate?.id === template?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  <Icon name={template?.icon} size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-foreground mb-1">
                    {template?.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-2">
                    {template?.description}
                  </p>
                  <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                    <span>{template?.tempo} BPM</span>
                    <span>•</span>
                    <span>{Math.floor(template?.duration / 60)}:{(template?.duration % 60)?.toString()?.padStart(2, '0')}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-border">
          <Button
            variant="default"
            size="lg"
            fullWidth
            onClick={handleQuickGenerate}
            disabled={!selectedTemplate || isGenerating}
            loading={isGenerating}
            iconName="Sparkles"
            iconPosition="left"
          >
            {isGenerating ? 'Generating...' : 'Generate Music'}
          </Button>
          
          {selectedTemplate && (
            <div className="mt-3 p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Selected: {selectedTemplate?.name}</span>
                <span>Est. time: 30-60 seconds</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GenerationCard;