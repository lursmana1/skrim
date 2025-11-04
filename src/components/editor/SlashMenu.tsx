import React, { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Editor } from "@tiptap/react";

export type SlashMenuItem = {
  id: string;
  title: string;
  command: ({ chain }: { chain: any }) => any;
};

export type SlashMenuProps = {
  items: SlashMenuItem[];
  query?: string;
  range: { from: number; to: number };
  clientRect: (() => DOMRect) | null;
  editor: Editor;
  command: (props: {
    editor: Editor;
    range: { from: number; to: number };
    props: SlashMenuItem | null;
    event?: KeyboardEvent;
  }) => void;
};

const SlashMenu = React.forwardRef<
  { onKeyDown: (props: { event: KeyboardEvent }) => boolean },
  SlashMenuProps
>(function SlashMenuInner(props, ref) {
  const {
    items: initialItems = [],
    query = "",
    range,
    editor,
    command,
  } = props;

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [items, setItems] = useState<SlashMenuItem[]>(initialItems);
  const listRef = useRef<HTMLDivElement | null>(null);

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      const e = event;

      if (e.key === "ArrowDown") {
        setSelectedIndex((s) => (s + 1) % items.length);
        return true;
      }

      if (e.key === "ArrowUp") {
        setSelectedIndex((s) => (s - 1 + items.length) % items.length);
        return true;
      }

      if (e.key === "Enter") {
        const item = items[selectedIndex];
        if (item) {
          command({ editor, range, props: item });
        }
        return true;
      }

      if (e.key === "Escape") {
        command({ editor, range, props: null, event });
        return true;
      }

      return false;
    },
  }));

  useEffect(() => {
    const q = (query || "").trim().toLowerCase();
    if (!q) {
      setItems(initialItems);
      setSelectedIndex(0);
      return;
    }

    const filtered = initialItems.filter((i) =>
      i.title.toLowerCase().includes(q)
    );
    setItems(filtered.length ? filtered : initialItems);
    setSelectedIndex(0);
  }, [query, initialItems]);

  useEffect(() => {
    const el = listRef.current?.children[selectedIndex] as
      | HTMLElement
      | undefined;
    if (el) el.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  if (!items || items.length === 0) return null;

  return (
    <div
      className="min-w-[240px] max-h-[320px] overflow-auto rounded-md border border-[#ecebfd] bg-white shadow-[0_8px_24px_rgba(79,70,229,0.2)] p-1"
      role="listbox"
    >
      <div ref={listRef}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              command({ editor, range, props: item });
            }}
            className={`w-full text-left px-3 py-2 rounded-md transition ${
              idx === selectedIndex
                ? "bg-[#f4f2ff] text-[#4f46e5]"
                : "hover:bg-[#f7f6ff] text-[#5a5e78]"
            }`}
          >
            <div className="font-medium">{item.title}</div>
          </button>
        ))}
      </div>
    </div>
  );
});

export default SlashMenu;
