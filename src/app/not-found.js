export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#0b1120]">
      <span className="loading loading-spinner loading-lg text-sky-400" />
      <p className="text-sm text-slate-400">Loading PixelMart...</p>
    </div>
  );
}