function Spinner({ message = "Loading…", size = 10 }) {
  const px = size * 4; // convert to px for h/w
  return (
    <div className="flex flex-col items-center justify-center py-6">
      <div
        className="animate-spin rounded-full"
        style={{ width: px, height: px, borderTop: `${Math.max(2, Math.round(size/2))}px solid rgba(77,183,189,1)`, borderBottom: `${Math.max(2, Math.round(size/2))}px solid rgba(203,213,225,1)`, borderLeft: `${Math.max(2, Math.round(size/2))}px solid rgba(203,213,225,1)`, borderRight: `${Math.max(2, Math.round(size/2))}px solid rgba(203,213,225,1)` }}
      />
      <span className="mt-3 text-slate-700 text-sm">{message}</span>
    </div>
  );
}

export { Spinner };
export default Spinner;