export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 border-[3px] border-white/10 rounded-full" />
        <div className="absolute inset-0 border-[3px] border-transparent border-t-netflix rounded-full animate-spin" />
      </div>
      <p className="text-[#808080] text-sm">{text}</p>
    </div>
  );
}
