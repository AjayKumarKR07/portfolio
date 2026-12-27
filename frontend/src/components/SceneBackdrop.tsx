export function SceneBackdrop() {
  return (
    <>
      <div aria-hidden="true" className="editorial-grid pointer-events-none fixed inset-0 z-0" />
      <div aria-hidden="true" className="editorial-noise pointer-events-none fixed inset-0 z-0" />
    </>
  );
}
