import { Info } from "lucide-react";

export default function Tooltip({ text }) {
  return (
    <div className="relative flex items-center group cursor-help ml-2">
      <Info size={16} className="text-cyan-500/70 hover:text-cyan-400 transition-colors" />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 p-2 bg-slate-900 border border-cyan-500/50 rounded-md text-xs text-cyan-50 text-center z-50 shadow-lg shadow-cyan-900/50">
        {text}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-cyan-500/50"></div>
      </div>
    </div>
  );
}
