import { EditorContent } from "@tiptap/react";
import type { HeroPanelProps } from "./types";

const HeroPanel = ({
  showPrompts,
  prompts,
  secondary,
  templates,
  templatesOpen,
  onPromptClick,
  onSecondaryClick,
  onTemplateSelect,
  isPinned = false,
  editor,
}: HeroPanelProps) => {
  if (!editor) {
    return null;
  }

  return (
    <div className="space-y-12 flex flex-col items-center justify-center w-full">
      <div className="space-y-3">
        <h1 className="text-[28px] font-inter font-semibold text-[#232336]">
          Untitled doc
        </h1>
        {isPinned ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#ecebfd] bg-[#f4f2ff] px-3 py-1 text-xs font-medium uppercase tracking-[0.35em] text-[#5a5e78]">
            <img src="/images/pinActive.svg" alt="Pinned" className="w-3 h-3" />
            Pinned
          </span>
        ) : null}
        <EditorContent
          editor={editor}
          className="max-w-none text-[#1f2132] mytiptap-editor font-inter"
        />
      </div>

      {showPrompts ? (
        <div className="space-y-12 ">
          <div className="space-y-4">
            <h2 className="text-[13px] font-semibold uppercase text-[#c5c7dc]">
              AI Prompts &amp; Shortcuts
            </h2>
            <div className="space-y-5">
              {prompts.map(({ label, action, icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onPromptClick(action)}
                  className="flex items-center gap-2"
                >
                  <img
                    src={icon}
                    alt={label}
                    className="w-6 h-6 object-contain"
                  />
                  <span className="flex flex-col gap-1">
                    <span className="text-lg font-semibold text-[#1f2132]">
                      {label}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-[13px] font-semibold uppercase text-[#c5c7dc]">
              Other Options
            </h2>
            <div className="space-y-4">
              {secondary.map(({ label, action, icon }) => (
                <div key={label} className="relative">
                  <button
                    type="button"
                    onClick={() => onSecondaryClick(action)}
                    className="flex items-center gap-2"
                  >
                    <span className="flex items-center gap-3 text-lg text-[#4b4f68]">
                      <img
                        src={icon}
                        alt={label}
                        className="w-6 h-6 object-contain"
                      />
                      {label}
                    </span>
                  </button>

                  {action === "templates" && templatesOpen ? (
                    <div className="absolute left-0 top-[calc(100%+1rem)] z-20 w-full rounded-[26px] border border-[#ecebfd] bg-white text-left shadow-[0_28px_55px_-25px_rgba(79,70,229,0.38)]">
                      <ul className="divide-y divide-[#f1f2ff] text-sm text-[#5a5e78]">
                        {templates.map((template) => (
                          <li key={template.id}>
                            <button
                              type="button"
                              onClick={() => onTemplateSelect(template.id)}
                              className="flex w-full flex-col gap-1 px-7 py-4 text-left transition hover:bg-[#f7f6ff]"
                            >
                              <span className="font-medium text-[#1f2132]">
                                {template.name}
                              </span>
                              <span className="text-xs text-[#8d90a7]">
                                Quickly load the {template.name.toLowerCase()}{" "}
                                structure.
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default HeroPanel;
