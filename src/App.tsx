import React, { Suspense, lazy } from 'react';
import { LoadingScreen } from './ui/LoadingScreen';
import { HudOverlay } from './ui/HudOverlay';
import { MobileControls } from './ui/MobileControls';
import { PanelContainer } from './ui/panels/PanelContainer';
import { CommandPalette } from './ui/CommandPalette';
import { Fallback2DView } from './ui/Fallback2DView';
import { useWorkspaceStore } from './store/useWorkspaceStore';

const WorkspaceCanvas = lazy(() =>
  import('./scene/WorkspaceCanvas').then((m) => ({ default: m.WorkspaceCanvas }))
);

export const App: React.FC = () => {
  const mode2D = useWorkspaceStore((s) => s.mode2D);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#080b12]">
      {mode2D ? (
        <Fallback2DView />
      ) : (
        <>
          <Suspense fallback={null}>
            <WorkspaceCanvas />
          </Suspense>
          <HudOverlay />
          <MobileControls />
          <PanelContainer />
        </>
      )}
      <CommandPalette />
      <LoadingScreen />
    </div>
  );
};

export default App;
