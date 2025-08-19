import React, { useState, useEffect, useCallback } from 'react';
import Header from '../../components/ui/Header';
import AudioPlayerBar from '../../components/ui/AudioPlayerBar';
import NotificationToast, { useNotifications } from '../../components/ui/NotificationToast';
import LoadingOverlay, { useLoadingOverlay } from '../../components/ui/LoadingOverlay';
import LibraryHeader from './components/LibraryHeader';
import FilterPanel from './components/FilterPanel';
import MusicCard from './components/MusicCard';
import PlaylistModal from './components/PlaylistModal';
import EmptyState from './components/EmptyState';
import Button from '../../components/ui/Button';


const MusicLibraryHistory = () => {
  const [tracks, setTracks] = useState([]);
  const [filteredTracks, setFilteredTracks] = useState([]);
  const [selectedTracks, setSelectedTracks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const { notifications, showSuccess, showError, showWarning, removeNotification } = useNotifications();
  const { loadingState, showLoading, hideLoading } = useLoadingOverlay();

  const [filters, setFilters] = useState({
    sortBy: 'newest',
    genre: 'all',
    duration: 'all',
    dateFrom: '',
    dateTo: '',
    favoritesOnly: false,
    downloaded: false,
    shared: false,
    inPlaylists: false,
    customTags: ''
  });

  // Mock data for tracks
  const mockTracks = [
    {
      id: 1,
      title: "Ethereal Dreams",
      genre: "ambient",
      duration: 245,
      createdAt: "2025-01-15T10:30:00Z",
      isFavorite: true,
      isPlaying: false,
      tags: ["dreamy", "atmospheric", "meditation"],
      downloaded: true,
      shared: false,
      playCount: 23
    },
    {
      id: 2,
      title: "Jazz Fusion Experiment",
      genre: "jazz",
      duration: 198,
      createdAt: "2025-01-14T15:45:00Z",
      isFavorite: false,
      isPlaying: false,
      tags: ["experimental", "fusion", "improvisation"],
      downloaded: false,
      shared: true,
      playCount: 15
    },
    {
      id: 3,
      title: "Electronic Pulse",
      genre: "electronic",
      duration: 312,
      createdAt: "2025-01-13T09:20:00Z",
      isFavorite: true,
      isPlaying: false,
      tags: ["energetic", "dance", "synthesizer"],
      downloaded: true,
      shared: true,
      playCount: 45
    },
    {
      id: 4,
      title: "Classical Variations",
      genre: "classical",
      duration: 420,
      createdAt: "2025-01-12T14:15:00Z",
      isFavorite: false,
      isPlaying: false,
      tags: ["orchestral", "baroque", "piano"],
      downloaded: false,
      shared: false,
      playCount: 8
    },
    {
      id: 5,
      title: "Rock Anthem",
      genre: "rock",
      duration: 267,
      createdAt: "2025-01-11T11:30:00Z",
      isFavorite: true,
      isPlaying: false,
      tags: ["powerful", "guitar", "drums"],
      downloaded: true,
      shared: false,
      playCount: 32
    },
    {
      id: 6,
      title: "Folk Melody",
      genre: "folk",
      duration: 189,
      createdAt: "2025-01-10T16:45:00Z",
      isFavorite: false,
      isPlaying: false,
      tags: ["acoustic", "storytelling", "traditional"],
      downloaded: false,
      shared: true,
      playCount: 12
    }
  ];

  // Mock playlists data
  const mockPlaylists = [
    { id: 1, name: "Favorites", trackCount: 12 },
    { id: 2, name: "Work Focus", trackCount: 8 },
    { id: 3, name: "Relaxation", trackCount: 15 },
    { id: 4, name: "Experimental", trackCount: 6 }
  ];

  // Initialize tracks
  useEffect(() => {
    const loadTracks = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTracks(mockTracks);
      setFilteredTracks(mockTracks);
      setIsLoading(false);
    };

    loadTracks();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = [...tracks];

    // Search filter
    if (searchQuery) {
      filtered = filtered?.filter(track =>
        track?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        track?.genre?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        track?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    // Genre filter
    if (filters?.genre !== 'all') {
      filtered = filtered?.filter(track => track?.genre === filters?.genre);
    }

    // Duration filter
    if (filters?.duration !== 'all') {
      filtered = filtered?.filter(track => {
        switch (filters?.duration) {
          case 'short':
            return track?.duration < 120;
          case 'medium':
            return track?.duration >= 120 && track?.duration <= 300;
          case 'long':
            return track?.duration > 300;
          default:
            return true;
        }
      });
    }

    // Date range filter
    if (filters?.dateFrom) {
      filtered = filtered?.filter(track => 
        new Date(track.createdAt) >= new Date(filters.dateFrom)
      );
    }
    if (filters?.dateTo) {
      filtered = filtered?.filter(track => 
        new Date(track.createdAt) <= new Date(filters.dateTo)
      );
    }

    // Additional filters
    if (filters?.favoritesOnly) {
      filtered = filtered?.filter(track => track?.isFavorite);
    }
    if (filters?.downloaded) {
      filtered = filtered?.filter(track => track?.downloaded);
    }
    if (filters?.shared) {
      filtered = filtered?.filter(track => track?.shared);
    }

    // Custom tags filter
    if (filters?.customTags) {
      const tags = filters?.customTags?.toLowerCase()?.split(',')?.map(tag => tag?.trim());
      filtered = filtered?.filter(track =>
        tags?.some(tag => track?.tags?.some(trackTag => trackTag?.toLowerCase()?.includes(tag)))
      );
    }

    // Sort
    filtered?.sort((a, b) => {
      switch (filters?.sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'alphabetical':
          return a?.title?.localeCompare(b?.title);
        case 'duration-long':
          return b?.duration - a?.duration;
        case 'duration-short':
          return a?.duration - b?.duration;
        case 'most-played':
          return b?.playCount - a?.playCount;
        default:
          return 0;
      }
    });

    setFilteredTracks(filtered);
  }, [tracks, searchQuery, filters]);

  const handleTrackSelect = (trackId, selected) => {
    if (selected) {
      setSelectedTracks([...selectedTracks, trackId]);
    } else {
      setSelectedTracks(selectedTracks?.filter(id => id !== trackId));
    }
  };

  const handleSelectAll = () => {
    if (selectedTracks?.length === filteredTracks?.length) {
      setSelectedTracks([]);
    } else {
      setSelectedTracks(filteredTracks?.map(track => track?.id));
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      sortBy: 'newest',
      genre: 'all',
      duration: 'all',
      dateFrom: '',
      dateTo: '',
      favoritesOnly: false,
      downloaded: false,
      shared: false,
      inPlaylists: false,
      customTags: ''
    });
    setSearchQuery('');
  };

  const handlePlay = (track) => {
    setTracks(prev => prev?.map(t => ({
      ...t,
      isPlaying: t?.id === track?.id ? !t?.isPlaying : false
    })));
    showSuccess(`${track?.isPlaying ? 'Paused' : 'Playing'}: ${track?.title}`);
  };

  const handleDownload = async (track) => {
    showLoading({
      type: 'download',
      title: 'Downloading Track',
      message: `Preparing ${track?.title} for download...`,
      progress: 0
    });

    // Simulate download progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      loadingState.progress = i;
    }

    hideLoading();
    showSuccess(`${track?.title} downloaded successfully!`);
    
    // Update track as downloaded
    setTracks(prev => prev?.map(t => 
      t?.id === track?.id ? { ...t, downloaded: true } : t
    ));
  };

  const handleShare = (track) => {
    // Simulate sharing
    navigator.clipboard?.writeText(`Check out this AI-generated track: ${track?.title}`);
    showSuccess(`Share link copied for: ${track?.title}`);
    
    // Update track as shared
    setTracks(prev => prev?.map(t => 
      t?.id === track?.id ? { ...t, shared: true } : t
    ));
  };

  const handleDelete = (track) => {
    if (window.confirm(`Are you sure you want to delete "${track?.title}"?`)) {
      setTracks(prev => prev?.filter(t => t?.id !== track?.id));
      setSelectedTracks(prev => prev?.filter(id => id !== track?.id));
      showSuccess(`${track?.title} deleted successfully`);
    }
  };

  const handleToggleFavorite = (track) => {
    setTracks(prev => prev?.map(t => 
      t?.id === track?.id ? { ...t, isFavorite: !t?.isFavorite } : t
    ));
    showSuccess(`${track?.title} ${track?.isFavorite ? 'removed from' : 'added to'} favorites`);
  };

  const handleBulkAction = async (action) => {
    const selectedTrackObjects = tracks?.filter(track => selectedTracks?.includes(track?.id));
    
    switch (action) {
      case 'download':
        showLoading({
          type: 'download',
          title: 'Bulk Download',
          message: `Downloading ${selectedTracks?.length} tracks...`,
          canCancel: true
        });
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        hideLoading();
        showSuccess(`${selectedTracks?.length} tracks downloaded successfully!`);
        break;
        
      case 'playlist':
        setIsPlaylistModalOpen(true);
        break;
        
      case 'delete':
        if (window.confirm(`Delete ${selectedTracks?.length} selected tracks?`)) {
          setTracks(prev => prev?.filter(t => !selectedTracks?.includes(t?.id)));
          setSelectedTracks([]);
          showSuccess(`${selectedTracks?.length} tracks deleted`);
        }
        break;
    }
  };

  const handleCreatePlaylist = (playlistData) => {
    showSuccess(`Playlist "${playlistData?.name}" created with ${playlistData?.tracks?.length} tracks`);
    setSelectedTracks([]);
  };

  const handleAddToPlaylist = (playlistIds, trackIds) => {
    showSuccess(`${trackIds?.length} tracks added to ${playlistIds?.length} playlist(s)`);
    setSelectedTracks([]);
  };

  const hasActiveFilters = () => {
    return searchQuery || 
           filters?.genre !== 'all' || 
           filters?.duration !== 'all' ||
           filters?.dateFrom || 
           filters?.dateTo ||
           filters?.favoritesOnly ||
           filters?.downloaded ||
           filters?.shared ||
           filters?.inPlaylists ||
           filters?.customTags;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <LoadingOverlay
          isVisible={true}
          title="Loading Library"
          message="Fetching your music collection..."
          type="default"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        {/* Filter Sidebar - Desktop */}
        <div className="hidden md:block w-80 flex-shrink-0">
          <FilterPanel
            isOpen={true}
            onClose={() => {}}
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <LibraryHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
            isFilterOpen={isFilterOpen}
            totalTracks={tracks?.length}
            selectedCount={selectedTracks?.length}
            onBulkAction={handleBulkAction}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {/* Mobile Filter Panel */}
          <FilterPanel
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />

          {/* Content Area */}
          <div className="p-4">
            {filteredTracks?.length === 0 ? (
              <EmptyState 
                hasFilters={hasActiveFilters()} 
                onClearFilters={handleClearFilters}
              />
            ) : (
              <>
                {/* Select All - Desktop */}
                {filteredTracks?.length > 0 && (
                  <div className="hidden md:flex items-center justify-between mb-4 p-3 bg-muted/30 rounded-lg">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedTracks?.length === filteredTracks?.length}
                        onChange={handleSelectAll}
                        className="rounded border-border"
                      />
                      <span className="text-sm text-foreground">
                        Select All ({filteredTracks?.length})
                      </span>
                    </label>
                    
                    <div className="text-sm text-muted-foreground">
                      Showing {filteredTracks?.length} of {tracks?.length} tracks
                    </div>
                  </div>
                )}

                {/* Tracks Grid/List */}
                <div className={`
                  ${viewMode === 'grid' ?'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4' :'space-y-3'
                  }
                `}>
                  {filteredTracks?.map((track) => (
                    <MusicCard
                      key={track?.id}
                      track={track}
                      isSelected={selectedTracks?.includes(track?.id)}
                      onSelect={handleTrackSelect}
                      onPlay={handlePlay}
                      onDownload={handleDownload}
                      onShare={handleShare}
                      onDelete={handleDelete}
                      onAddToPlaylist={() => {
                        setSelectedTracks([track?.id]);
                        setIsPlaylistModalOpen(true);
                      }}
                      onToggleFavorite={handleToggleFavorite}
                      viewMode={viewMode}
                    />
                  ))}
                </div>

                {/* Load More - if implementing pagination */}
                {hasMore && filteredTracks?.length >= 20 && (
                  <div className="flex justify-center mt-8">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(prev => prev + 1)}
                    >
                      Load More Tracks
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      {/* Playlist Modal */}
      <PlaylistModal
        isOpen={isPlaylistModalOpen}
        onClose={() => setIsPlaylistModalOpen(false)}
        selectedTracks={selectedTracks}
        existingPlaylists={mockPlaylists}
        onCreatePlaylist={handleCreatePlaylist}
        onAddToPlaylist={handleAddToPlaylist}
      />
      {/* Audio Player Bar */}
      <AudioPlayerBar isVisible={tracks?.some(track => track?.isPlaying)} />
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

export default MusicLibraryHistory;