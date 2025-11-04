import type { TopNavProps } from "./types";

const TopNav = ({ title }: TopNavProps) => (
  <header className="sticky top-0 z-999 flex flex-col  ">
    <div className="flex h-12 items-center justify-between px-3 text-sm text-slate-600">
      <div className="flex items-center gap-3">
        <button className="flex h-8 w-8 items-center justify-center transition hover:text-indigo-600">
          <img src="/images/bars.svg" alt="Menu" className="w-6 h-6" />
        </button>
        <button className="flex items-center gap-1 rounded px-3 py-1 font-semibold transition hover:text-indigo-600">
          Godfather
          <span className="text-xs text-slate-400">▾</span>
        </button>
        <div className="flex items-center gap-1  px-2 py-1 text-xs font-semibold tracking-wide border border-[#EAEAEC] rounded-lg">
          <img src="/images/vectorpen.svg" alt="Draft" className="w-6 h-6" />
          <span>Draft</span>
        </div>
        <div className="flex items-center gap-1 rounded bg-slate-800 px-3 py-1 text-xs font-semibold tracking-wide text-white">
          <img src="/images/layout.svg" alt="Board" className="w-6 h-6" />
          <span>Board</span>
        </div>
        <div className="h-4 w-px bg-slate-300" />
        <button className="rounded px-3 py-1 text-sm font-medium text-slate-600 transition border border-[#EAEAEC]">
          {title}
        </button>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex h-8 w-fit items-center justify-center transition">
          <img
            src="/images/message-middle.svg"
            alt="Message"
            className="w-6 h-6"
          />
        </button>

        <button className="flex h-8 w-fit items-center justify-center transition hover:text-indigo-600">
          <img
            src="/images/secondlayout.svg"
            alt="Settings"
            className="w-6 h-6"
          />
        </button>
        <button className="flex h-8 w-fit items-center justify-center transition hover:text-indigo-600">
          <img src="/images/sparkle.svg" alt="Layout" className="w-6 h-6" />
        </button>
      </div>
    </div>
  </header>
);

export default TopNav;
