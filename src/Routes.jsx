import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import MusicLibraryHistory from './pages/music-library-history';
import AudioPlaybackEditor from './pages/audio-playback-editor';
import UserProfileSettings from './pages/user-profile-settings';
import UserRegistration from './pages/user-registration';
import MusicGenerationDashboard from './pages/music-generation-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AudioPlaybackEditor />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/music-library-history" element={<MusicLibraryHistory />} />
        <Route path="/audio-playback-editor" element={<AudioPlaybackEditor />} />
        <Route path="/user-profile-settings" element={<UserProfileSettings />} />
        <Route path="/user-registration" element={<UserRegistration />} />
        <Route path="/music-generation-dashboard" element={<MusicGenerationDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
