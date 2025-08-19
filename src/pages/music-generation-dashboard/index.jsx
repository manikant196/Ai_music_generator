import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import AudioPlayerBar from '../../components/ui/AudioPlayerBar';
import NotificationToast, { useNotifications } from '../../components/ui/NotificationToast';
import LoadingOverlay, { useLoadingOverlay } from '../../components/ui/LoadingOverlay';
import GenerationCard from './components/GenerationCard';
import GenreSelector from './components/GenreSelector';
import ParameterControls from './components/ParameterControls';
import InstrumentSelector from './components/InstrumentSelector';
import RecentGenerations from './components/RecentGenerations';
import GenerationProgress from './components/GenerationProgress';

const MusicGenerationDashboard = () => {
  const navigate = useNavigate();
  const { notifications, showSuccess, showError, showInfo, removeNotification } = useNotifications();
  const { loadingState, showGeneration, hideLoading } = useLoadingOverlay();

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState({
    isVisible: false,
    progress: 0,
    stage: 'initializing',
    estimatedTime: null
  });

  // Parameter state
  const [selectedGenres, setSelectedGenres] = useState(['electronic']);
  const [selectedInstruments, setSelectedInstruments] = useState(['piano', 'synthesizer', 'drums']);
  const [parameters, setParameters] = useState({
    tempo: 120,
    duration: 180,
    keySignature: 'C',
    complexity: 'moderate',
    moods: ['Uplifting', 'Energetic'],
    includeIntroOutro: true,
    includeBridge: false,
    dynamicTempo: false,
    highQuality: false,
    stereoOutput: true
  });
  const [parametersExpanded, setParametersExpanded] = useState(false);

  // Audio state
  const [currentlyPlaying, setCurrentlyPlaying] = useState(null);
  const [audioPlayerVisible, setAudioPlayerVisible] = useState(false);

  // Mock recent generations data
  const [recentGenerations] = useState([
    {
      id: 'gen-001',
      title: 'Ambient Electronic Journey',
      genre: 'electronic',
      duration: 240,
      tempo: 110,
      createdAt: new Date(Date.now() - 3600000),
      progress: 65
    },
    {
      id: 'gen-002',
      title: 'Classical Piano Meditation',
      genre: 'classical',
      duration: 180,
      tempo: 80,
      createdAt: new Date(Date.now() - 7200000),
      progress: 0
    },
    {
      id: 'gen-003',
      title: 'Jazz Fusion Experiment',
      genre: 'jazz',
      duration: 300,
      tempo: 125,
      createdAt: new Date(Date.now() - 10800000),
      progress: 0
    },
    {
      id: 'gen-004',
      title: 'Rock Energy Burst',
      genre: 'rock',
      duration: 210,
      tempo: 140,
      createdAt: new Date(Date.now() - 14400000),
      progress: 0
    }
  ]);

  // Simulate generation process
  const simulateGeneration = async (template) => {
    const stages = ['initializing', 'analyzing', 'composing', 'arranging', 'mixing', 'finalizing'];
    let currentStageIndex = 0;
    let progress = 0;

    setGenerationProgress({
      isVisible: true,
      progress: 0,
      stage: stages?.[0],
      estimatedTime: '45-60 seconds'
    });

    const progressInterval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      
      if (progress >= 100) {
        progress = 100;
        clearInterval(progressInterval);
        
        setTimeout(() => {
          setGenerationProgress(prev => ({ ...prev, isVisible: false }));
          setIsGenerating(false);
          showSuccess('Music generated successfully!', {
            title: 'Generation Complete',
            actions: [
              {
                label: 'Play Now',
                onClick: () => handlePlay('new-generation'),
                variant: 'default'
              },
              {
                label: 'Edit',
                onClick: () => navigate('/audio-playback-editor'),
                variant: 'outline'
              }
            ]
          });
          setAudioPlayerVisible(true);
        }, 1000);
        return;
      }

      // Update stage based on progress
      const newStageIndex = Math.floor((progress / 100) * stages?.length);
      if (newStageIndex !== currentStageIndex && newStageIndex < stages?.length) {
        currentStageIndex = newStageIndex;
      }

      setGenerationProgress(prev => ({
        ...prev,
        progress,
        stage: stages?.[currentStageIndex],
        estimatedTime: `${Math.max(1, Math.ceil((100 - progress) * 0.6))} seconds`
      }));
    }, 800);

    return progressInterval;
  };

  const handleGenerate = async (template) => {
    if (selectedGenres?.length === 0) {
      showError('Please select at least one genre to generate music.');
      return;
    }

    if (selectedInstruments?.length === 0) {
      showError('Please select at least one instrument for your composition.');
      return;
    }

    setIsGenerating(true);
    showInfo('Starting music generation...', {
      title: 'Generation Started'
    });

    try {
      await simulateGeneration(template);
    } catch (error) {
      setIsGenerating(false);
      setGenerationProgress(prev => ({ ...prev, isVisible: false }));
      showError('Failed to generate music. Please try again.');
    }
  };

  const handleCancelGeneration = () => {
    setGenerationProgress(prev => ({ ...prev, isVisible: false }));
    setIsGenerating(false);
    showInfo('Music generation cancelled.');
  };

  const handlePlay = (generationId) => {
    if (currentlyPlaying === generationId) {
      setCurrentlyPlaying(null);
      setAudioPlayerVisible(false);
    } else {
      setCurrentlyPlaying(generationId);
      setAudioPlayerVisible(true);
    }
  };

  const handleDownload = (generationId) => {
    showInfo('Preparing download...', {
      title: 'Download Started',
      progress: 0
    });

    // Simulate download progress
    let progress = 0;
    const downloadInterval = setInterval(() => {
      progress += Math.random() * 20 + 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(downloadInterval);
        showSuccess('Download completed successfully!');
      }
    }, 500);
  };

  const handleEdit = (generationId) => {
    navigate('/audio-playback-editor', { 
      state: { generationId } 
    });
  };

  const handleGenreChange = (genres) => {
    setSelectedGenres(genres);
  };

  const handleInstrumentChange = (instruments) => {
    setSelectedInstruments(instruments);
  };

  const handleParameterChange = (newParameters) => {
    setParameters(newParameters);
  };

  const toggleParametersExpanded = () => {
    setParametersExpanded(!parametersExpanded);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 pb-24">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Music Generation Dashboard
          </h1>
          <p className="text-muted-foreground">
            Create original compositions with AI-powered music generation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Generation Area */}
          <div className="lg:col-span-8 space-y-6">
            <GenerationCard 
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />

            <GenreSelector
              selectedGenres={selectedGenres}
              onGenreChange={handleGenreChange}
            />

            <ParameterControls
              parameters={parameters}
              onParameterChange={handleParameterChange}
              isExpanded={parametersExpanded}
              onToggleExpanded={toggleParametersExpanded}
            />

            <InstrumentSelector
              selectedInstruments={selectedInstruments}
              onInstrumentChange={handleInstrumentChange}
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <RecentGenerations
              generations={recentGenerations}
              onPlay={handlePlay}
              onDownload={handleDownload}
              onEdit={handleEdit}
              currentlyPlaying={currentlyPlaying}
            />
          </div>
        </div>
      </main>
      {/* Generation Progress Modal */}
      <GenerationProgress
        isVisible={generationProgress?.isVisible}
        progress={generationProgress?.progress}
        stage={generationProgress?.stage}
        estimatedTime={generationProgress?.estimatedTime}
        onCancel={handleCancelGeneration}
      />
      {/* Audio Player */}
      <AudioPlayerBar isVisible={audioPlayerVisible} />
      {/* Notifications */}
      <NotificationToast
        notifications={notifications}
        onDismiss={removeNotification}
        position="top-right"
      />
      {/* Loading Overlay */}
      <LoadingOverlay {...loadingState} />
    </div>
  );
};

export default MusicGenerationDashboard;