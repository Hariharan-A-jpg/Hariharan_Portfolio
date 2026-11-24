import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import SpiderSwingScene from './SpiderSwingScene';

class ThreeErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.warn('Spider swing animation fallback:', error);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function SpiderSwingOverlay({
  isTriggered,
  onSwingComplete,
}) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
      style={{ touchAction: 'none' }}
    >
      <ThreeErrorBoundary>
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 2, 16], fov: 48 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            style={{ pointerEvents: 'none', width: '100%', height: '100%' }}
          >
            <SpiderSwingScene
              isTriggered={isTriggered}
              onSwingComplete={onSwingComplete}
            />
          </Canvas>
        </Suspense>
      </ThreeErrorBoundary>
    </div>
  );
}
