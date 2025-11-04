import type { Editor as TiptapEditor } from "@tiptap/core";
import { useCallback, useEffect, useRef, useState } from "react";
import { useEditor } from "@tiptap/react";
import Placeholder from "@tiptap/extension-placeholder";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import StarterKit from "@tiptap/starter-kit";
import Typography from "@tiptap/extension-typography";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import "./index.css";
import HeroPanel from "./components/editor/HeroPanel";
import LoadingScreen from "./components/LoadingScreen";
import TopNav from "./components/layout/TopNav";
import {
  PROMPT_SHORTCUTS,
  SECONDARY_ACTIONS,
  TEMPLATES,
} from "./constants/editorTemplates";
import { DynamicComponentExtension } from "./extensions/DynamicComponent";
import SlashSuggestion from "./extensions/SlashSuggestion";
import type { PromptAction, SecondaryAction } from "./types/editor";
import Toolbars from "./components/layout/Toolbars";

const useDebounced = (delay: number) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debounced = useCallback(
    (fn: () => void) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(fn, delay);
    },
    [delay]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return debounced;
};

function App() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const debounce = useDebounced(350);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3, 4, 5, 6] },
        bulletList: {},
        orderedList: {},
        paragraph: {},
      }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Placeholder.configure({ placeholder: 'Write, or "/" for commands' }),
      Typography,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-blue-600 underline",
        },
      }),
      Image,
      Underline,
      DynamicComponentExtension,
      SlashSuggestion,
    ],
    autofocus: "start",
    content: "",
  });

  useEffect(() => {
    if (!editor) return;

    const handleUpdate = ({ editor: instance }: { editor: TiptapEditor }) => {
      debounce(() => {
        // Content updated - ready for auto-save or other features
        // const html = instance.getHTML();
        // const json = instance.getJSON();
      });
      setHeroVisible(instance.isEmpty);
      setCanUndo(instance.can().undo());
      setCanRedo(instance.can().redo());
    };

    const checkHistory = () => {
      setCanUndo(editor.can().undo());
      setCanRedo(editor.can().redo());
    };

    editor.on("update", handleUpdate);
    editor.on("transaction", checkHistory);
    setHeroVisible(editor.isEmpty);
    checkHistory();

    return () => {
      editor.off("update", handleUpdate);
      editor.off("transaction", checkHistory);
    };
  }, [editor, debounce]);

  const insertTodo = useCallback(() => {
    if (!editor) return;

    editor
      .chain()
      .focus()
      .insertContent({
        type: "taskList",
        content: [
          {
            type: "taskItem",
            attrs: { checked: false },
            content: [
              {
                type: "paragraph",
                content: [{ type: "text", text: "New task" }],
              },
            ],
          },
        ],
      })
      .run();
  }, [editor]);

  const handlePromptClick = useCallback(
    (action: PromptAction) => {
      if (!editor) return;

      if (action === "askAI") {
        alert("Ask AI");
        return;
      }

      if (action === "makeResearch") {
        alert("Make research");
        return;
      }

      if (action === "createTodo") {
        insertTodo();
      }
    },
    [editor, insertTodo]
  );

  const handleTemplateSelect = useCallback(
    (templateId: string) => {
      if (!editor) return;
      const template = TEMPLATES.find((entry) => entry.id === templateId);
      if (!template) return;
      editor.commands.setContent(template.content);
      editor.commands.focus("end");
      setTemplatesOpen(false);
    },
    [editor]
  );

  const handleImport = useCallback(
    async (file: File) => {
      if (!editor) return;
      const text = await file.text();
      editor.chain().focus().setContent(text).run();
    },
    [editor]
  );

  const handleSecondaryClick = useCallback((action: SecondaryAction) => {
    if (action === "templates") {
      setTemplatesOpen((state) => !state);
      return;
    }

    fileInputRef.current?.click();
  }, []);

  const handleMoreOptions = useCallback(() => {
    setShowMoreMenu((state) => !state);
  }, []);

  const handleTogglePin = useCallback(() => {
    setShowMoreMenu(false);
    setIsPinned((state) => !state);
  }, []);

  const handleToggleFocus = useCallback(() => {
    setIsFocusMode((state) => !state);
    setShowMoreMenu(false);
  }, []);

  useEffect(() => {
    if (!showMoreMenu) {
      return;
    }

    const handleClickAway = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-more-menu="true"]')) {
        return;
      }
      setShowMoreMenu(false);
    };

    document.addEventListener("mousedown", handleClickAway);
    return () => {
      document.removeEventListener("mousedown", handleClickAway);
    };
  }, [showMoreMenu]);

  if (!editor) {
    return <LoadingScreen />;
  }

  return (
    <div className="flex flex-col m-1">
      <TopNav title="Untitled Doc" />

      <main className="flex flex-1 justify-center bg-white -mt-px">
        <div className="w-full border border-[#EAEAEC] rounded-xl">
          <Toolbars
            title="Untitled Doc"
            onUndo={() => editor.chain().focus().undo().run()}
            onRedo={() => editor.chain().focus().redo().run()}
            onMoreOptions={handleMoreOptions}
            onTogglePin={handleTogglePin}
            onToggleFocus={handleToggleFocus}
            isPinned={isPinned}
            isFocusMode={isFocusMode}
            isMoreMenuOpen={showMoreMenu}
            canUndo={canUndo}
            canRedo={canRedo}
          />
          <div>
            <div className="space-y-12 py-12 ">
              <HeroPanel
                showPrompts={heroVisible && !isFocusMode}
                prompts={PROMPT_SHORTCUTS}
                secondary={SECONDARY_ACTIONS}
                templates={TEMPLATES}
                templatesOpen={templatesOpen}
                onPromptClick={handlePromptClick}
                onSecondaryClick={handleSecondaryClick}
                onTemplateSelect={handleTemplateSelect}
                isPinned={isPinned}
                editor={editor}
              />
            </div>
          </div>
        </div>
      </main>

      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.doc,.docx"
        className="hidden"
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (file) {
            await handleImport(file);
            event.target.value = "";
          }
        }}
      />
    </div>
  );
}

export default App;
