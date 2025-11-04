const LoadingScreen = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4 bg-white text-slate-500">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-500" />
      <p className="text-sm font-medium">Preparing your workspace…</p>
    </div>
  );
};

export default LoadingScreen;

