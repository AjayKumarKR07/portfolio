import { lazy, Suspense } from 'react';

const Ambient3DScene = lazy(() => import('./Ambient3DScene'));

export function SceneBackdrop() {
  return (
    <>
      <div aria-hidden="true" className="editorial-grid pointer-events-none fixed inset-0 z-0" />
      <div aria-hidden="true" className="editorial-noise pointer-events-none fixed inset-0 z-0" />
      <Suspense fallback={null}>
        <Ambient3DScene />
      </Suspense>
    </>
  );
}
