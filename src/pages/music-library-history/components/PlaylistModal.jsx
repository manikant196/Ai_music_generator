import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const PlaylistModal = ({ 
  isOpen, 
  onClose, 
  selectedTracks, 
  existingPlaylists,
  onCreatePlaylist,
  onAddToPlaylist 
}) => {
  const [activeTab, setActiveTab] = useState('existing');
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [newPlaylistDescription, setNewPlaylistDescription] = useState('');
  const [selectedPlaylists, setSelectedPlaylists] = useState([]);

  const handlePlaylistSelect = (playlistId, checked) => {
    if (checked) {
      setSelectedPlaylists([...selectedPlaylists, playlistId]);
    } else {
      setSelectedPlaylists(selectedPlaylists?.filter(id => id !== playlistId));
    }
  };

  const handleCreatePlaylist = () => {
    if (!newPlaylistName?.trim()) return;
    
    onCreatePlaylist({
      name: newPlaylistName,
      description: newPlaylistDescription,
      tracks: selectedTracks
    });
    
    setNewPlaylistName('');
    setNewPlaylistDescription('');
    onClose();
  };

  const handleAddToExisting = () => {
    if (selectedPlaylists?.length === 0) return;
    
    onAddToPlaylist(selectedPlaylists, selectedTracks);
    setSelectedPlaylists([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-md mx-4 bg-card border border-border rounded-xl shadow-large">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            Add to Playlist
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Selected Tracks Info */}
        <div className="px-6 py-4 bg-muted/30">
          <p className="text-sm text-muted-foreground">
            Adding {selectedTracks?.length} track{selectedTracks?.length > 1 ? 's' : ''} to playlist
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('existing')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === 'existing' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Existing Playlists
          </button>
          <button
            onClick={() => setActiveTab('new')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === 'new' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Create New
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'existing' ? (
            <div className="space-y-4">
              {existingPlaylists?.length === 0 ? (
                <div className="text-center py-8">
                  <Icon name="Music" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                  <p className="text-muted-foreground">No playlists found</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab('new')}
                    className="mt-4"
                  >
                    Create Your First Playlist
                  </Button>
                </div>
              ) : (
                <>
                  <div className="max-h-64 overflow-y-auto space-y-3">
                    {existingPlaylists?.map((playlist) => (
                      <div
                        key={playlist?.id}
                        className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50"
                      >
                        <Checkbox
                          checked={selectedPlaylists?.includes(playlist?.id)}
                          onChange={(e) => handlePlaylistSelect(playlist?.id, e?.target?.checked)}
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground truncate">
                            {playlist?.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {playlist?.trackCount} tracks
                          </p>
                        </div>
                        
                        <Icon name="Music" size={20} color="var(--color-muted-foreground)" />
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex space-x-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={onClose}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="default"
                      onClick={handleAddToExisting}
                      disabled={selectedPlaylists?.length === 0}
                      className="flex-1"
                    >
                      Add to Selected
                    </Button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <Input
                label="Playlist Name"
                placeholder="Enter playlist name"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e?.target?.value)}
                required
              />
              
              <Input
                label="Description (Optional)"
                placeholder="Describe your playlist"
                value={newPlaylistDescription}
                onChange={(e) => setNewPlaylistDescription(e?.target?.value)}
              />
              
              <div className="flex space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  onClick={handleCreatePlaylist}
                  disabled={!newPlaylistName?.trim()}
                  className="flex-1"
                >
                  <Icon name="Plus" size={16} className="mr-2" />
                  Create Playlist
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaylistModal;