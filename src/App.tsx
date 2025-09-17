import React, { useState } from "react";
import { Header } from "./components/Header";
import { Landing } from "./components/Landing";
import { Community } from "./components/Community";
import { ProfileBuilder } from "./components/ProfileBuilder";
import { PathPicker } from "./components/PathPicker";
// import { Workspace } from "./components/Workspace"; // Temporarily commented out
import { GlobalParticleSystem } from "./components/GlobalParticleSystem";
import { ProfileProvider } from "./components/ProfileContext";
import { useAuth } from "./hooks/useAuth";
import { redirectToLogin } from "./lib/authUtils";

type AppState =
  | "landing"
  | "community"
  | "profile-builder"
  | "path-picker"
  | "workspace";
type PathType =
  | "work-problem"
  | "skills-passion"
  | "existing-idea";

export default function App() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] =
    useState<AppState>("landing");
  const [selectedPath, setSelectedPath] =
    useState<PathType | null>(null);
  const [hasCompletedProfile, setHasCompletedProfile] =
    useState(false);

  const handleNavigate = (
    view: string,
    skipProfileCheck?: boolean,
  ) => {
    if (
      view === "workspace" &&
      !hasCompletedProfile &&
      !skipProfileCheck
    ) {
      // If trying to go to workspace without profile, go through profile builder first
      setCurrentView("profile-builder");
    } else {
      setCurrentView(view as AppState);
    }
  };

  const handleStartFree = () => {
    setCurrentView("profile-builder");
  };

  const handleProfileComplete = () => {
    setHasCompletedProfile(true);
    setCurrentView("path-picker");
  };

  const handleBackToLanding = () => {
    setCurrentView("landing");
  };

  const handleSelectPath = (path: PathType) => {
    setSelectedPath(path);
    setCurrentView("workspace");
  };

  const handleDirectWorkspaceAccess = () => {
    // Show path picker for quick access instead of setting a default
    setCurrentView("path-picker");
  };

  const renderContent = () => {
    switch (currentView) {
      case "landing":
        return (
          <Landing
            onStartFree={isAuthenticated ? handleStartFree : redirectToLogin}
            onNavigateToWorkspace={isAuthenticated ? handleDirectWorkspaceAccess : redirectToLogin}
          />
        );

      case "community":
        return <Community />;

      case "profile-builder":
        return (
          <ProfileBuilder
            onComplete={handleProfileComplete}
            onBack={handleBackToLanding}
          />
        );

      case "path-picker":
        return <PathPicker onSelectPath={handleSelectPath} />;

      case "workspace":
        // Temporarily return PathPicker until Workspace component is available
        return <PathPicker onSelectPath={handleSelectPath} />;

      default:
        return <Landing onStartFree={handleStartFree} />;
    }
  };

  // Show header for all views except landing
  const showHeader = currentView !== "landing";

  // Get page-specific styling
  const getPageClass = () => {
    switch (currentView) {
      case "community":
        return "community-page";
      case "workspace":
        return "workspace-page";
      case "path-picker":
        return "path-picker-page";
      case "profile-builder":
        return "profile-builder-page";
      default:
        return "landing-page";
    }
  };

  // Landing page needs different layout for scrolling
  if (currentView === "landing") {
    return (
      <ProfileProvider>
        <div
          className={`min-h-screen w-full bg-background ${getPageClass()} relative`}
        >
          <GlobalParticleSystem />
          <div className="relative z-20">{renderContent()}</div>
        </div>
      </ProfileProvider>
    );
  }

  return (
    <ProfileProvider>
      <div
        className={`h-screen w-full bg-background overflow-hidden ${getPageClass()} relative`}
      >
        <GlobalParticleSystem />
        {showHeader && (
          <div className="relative z-30">
            <Header
              currentView={currentView}
              onNavigate={handleNavigate}
            />
          </div>
        )}
        <div
          className={`${showHeader ? "h-[calc(100vh-3rem)]" : "h-screen"} relative z-20 ${currentView === "workspace" ? "overflow-hidden" : "overflow-y-auto"}`}
        >
          {renderContent()}
        </div>
      </div>
    </ProfileProvider>
  );
}