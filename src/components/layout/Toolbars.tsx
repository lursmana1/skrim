type ToolbarsProps = {
  title: string;
  onUndo: () => void;
  onRedo: () => void;
  onMoreOptions: () => void;
  onTogglePin: () => void;
  onToggleFocus: () => void;
  isPinned: boolean;
  isFocusMode: boolean;
  isMoreMenuOpen: boolean;
  canUndo?: boolean;
  canRedo?: boolean;
};

const Toolbars = ({
  title,
  onUndo,
  onRedo,
  onMoreOptions,
  onTogglePin,
  onToggleFocus,
  isPinned,
  isFocusMode,
  isMoreMenuOpen,
  canUndo = true,
  canRedo = true,
}: ToolbarsProps) => {
  return (
    <div className="flex h-12 items-center justify-between px-3 text-slate-500 border-b border-[#EAEAEC]">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          className={`flex h-9 w-9 items-center justify-center transition ${
            canUndo
              ? "hover:text-indigo-600 cursor-pointer"
              : "cursor-not-allowed"
          }`}
          aria-label="Undo"
        >
          <img
            src={canUndo ? "/images/undo.svg" : "/images/undo-inactive.svg"}
            alt="Undo"
            className="w-6 h-6"
          />
        </button>
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          className={`flex h-9 w-9 items-center justify-center transition ${
            canRedo
              ? "hover:text-indigo-600 cursor-pointer"
              : "cursor-not-allowed"
          }`}
          aria-label="Redo"
        >
          <img
            src={canRedo ? "/images/redo-active.svg" : "/images/redo.svg"}
            alt="Redo"
            className="w-6 h-6"
          />
        </button>
        <span className="ml-4 text-sm font-semibold text-slate-600">
          {title}
        </span>
      </div>
      <div
        className="relative flex items-center gap-3 text-slate-500"
        data-more-menu="true"
      >
        <button type="button" onClick={onMoreOptions}>
          <img
            src="/images/dotsHorisontal.svg"
            alt="More"
            className="w-6 h-6"
          />
        </button>
        {isMoreMenuOpen ? (
          <div className="absolute right-0 top-[calc(100%+0.75rem)] z-30 w-48 rounded-2xl border border-[#ecebfd] bg-white shadow-[0_18px_40px_-20px_rgba(79,70,229,0.35)]">
            <ul className="divide-y divide-[#f1f2ff] text-sm text-[#5a5e78]">
              {[
                { label: "Duplicate", id: "duplicate" },
                { label: "Version History", id: "history" },
                { label: "Share Settings", id: "share" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 px-4 py-3 text-left transition hover:bg-[#f7f6ff]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <button type="button" onClick={onTogglePin}>
          <img
            src="/images/pinActive.svg"
            alt={isPinned ? "Unpin document" : "Pin document"}
            className="w-6 h-6"
          />
        </button>
        <button type="button" onClick={onToggleFocus}>
          <img
            src="/images/arrowminimize.svg"
            alt={isFocusMode ? "Exit focus mode" : "Enter focus mode"}
            className="w-6 h-6"
          />
        </button>
      </div>
    </div>
  );
};

export default Toolbars;
