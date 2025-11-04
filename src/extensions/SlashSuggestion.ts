import { Extension } from "@tiptap/core";
import Suggestion from "@tiptap/suggestion";
import { createRoot } from "react-dom/client";
import SlashMenu, {
  type SlashMenuProps,
  type SlashMenuItem,
} from "../components/editor/SlashMenu";
import React, { forwardRef } from "react";
import type { Editor } from "@tiptap/react";

type SlashMenuRef = {
  onKeyDown: (props: { event: KeyboardEvent }) => boolean;
};

// Wrapper component to properly handle ref forwarding
const SlashMenuWrapper = forwardRef<SlashMenuRef, SlashMenuProps>(
  function SlashMenuWrapper(props, ref) {
    return React.createElement(SlashMenu, { ...props, ref });
  }
);

const SlashSuggestion = Extension.create({
  name: "slash-suggestion",

  addOptions() {
    return {
      suggestion: {
        char: "/",
        startOfLine: true,
        command: ({
          editor,
          range,
          props,
        }: {
          editor: Editor;
          range: { from: number; to: number };
          props: SlashMenuItem | null;
        }) => {
          if (!props || !props.command) {
            // If props is null (Escape), just delete the slash
            editor
              .chain()
              .focus()
              .deleteRange({ from: range.from, to: range.to })
              .run();
            return;
          }

          // Delete the slash and execute command in one chain
          const chain = editor
            .chain()
            .focus()
            .deleteRange({ from: range.from, to: range.to });

          // Execute the item's command function which returns a chain
          const result = props.command({ chain });

          // If the command returned a chain, run it; otherwise run the current chain
          if (result && typeof result.run === "function") {
            result.run();
          } else {
            chain.run();
          }
        },

        items: ({ query }: { query: string }) => {
          const options = [
            {
              id: "paragraph",
              title: "Paragraph",
              command: ({ chain }: { chain: any }) =>
                chain.clearNodes().setParagraph(),
            },
            {
              id: "heading1",
              title: "Heading 1",
              command: ({ chain }: { chain: any }) =>
                chain.clearNodes().toggleHeading({ level: 1 }),
            },
            {
              id: "heading2",
              title: "Heading 2",
              command: ({ chain }: { chain: any }) =>
                chain.clearNodes().toggleHeading({ level: 2 }),
            },
            {
              id: "heading3",
              title: "Heading 3",
              command: ({ chain }: { chain: any }) =>
                chain.clearNodes().toggleHeading({ level: 3 }),
            },
            {
              id: "bulletList",
              title: "Bullet list",
              command: ({ chain }: { chain: any }) => chain.toggleBulletList(),
            },
            {
              id: "numberedList",
              title: "Numbered list",
              command: ({ chain }: { chain: any }) => chain.toggleOrderedList(),
            },
            {
              id: "todo",
              title: "To-do",
              command: ({ chain }: { chain: any }) =>
                chain.insertContent({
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
                }),
            },
            {
              id: "quote",
              title: "Quote",
              command: ({ chain }: { chain: any }) => chain.setBlockquote(),
            },
          ];

          if (!query) return options;

          const q = query.toLowerCase();
          return options.filter((o) => o.title.toLowerCase().includes(q));
        },
      },
    };
  },

  addProseMirrorPlugins() {
    const editor = this.editor;
    const suggestionOptions = this.options.suggestion;

    return [
      Suggestion({
        editor: editor,
        ...suggestionOptions,
        render: () => {
          let container: HTMLDivElement | null = null;
          let root: ReturnType<typeof createRoot> | null = null;
          let updatePosition: (() => void) | null = null;
          let currentProps: SlashMenuProps | null = null;
          let menuRef: SlashMenuRef | null = null;

          return {
            onStart: (props: {
              items: SlashMenuItem[];
              query: string;
              range: { from: number; to: number };
              clientRect: () => DOMRect;
            }) => {
              // Create container for the menu
              container = document.createElement("div");
              container.style.position = "absolute";
              container.style.zIndex = "9999";
              container.style.pointerEvents = "auto";
              document.body.appendChild(container);

              // Create React root
              root = createRoot(container);

              // Position function
              updatePosition = () => {
                if (!container || !currentProps?.clientRect) return;
                const rect = currentProps.clientRect();
                container.style.top = `${rect.bottom + window.scrollY}px`;
                container.style.left = `${rect.left + window.scrollX}px`;
              };

              // Store props
              currentProps = {
                items: props.items,
                query: props.query,
                range: props.range,
                clientRect: props.clientRect,
                editor: editor,
                command: (commandProps: {
                  editor: Editor;
                  range: { from: number; to: number };
                  props: SlashMenuItem | null;
                  event?: KeyboardEvent;
                }) => {
                  suggestionOptions.command({
                    editor: editor,
                    range: commandProps.range,
                    props: commandProps.props,
                  });
                },
              };

              // Initial position
              updatePosition();

              // Render the component with ref callback
              root.render(
                React.createElement(SlashMenuWrapper, {
                  ...currentProps,
                  ref: (ref: SlashMenuRef | null) => {
                    menuRef = ref;
                  },
                })
              );
            },

            onUpdate(props: {
              items: SlashMenuItem[];
              query: string;
              range: { from: number; to: number };
              clientRect: () => DOMRect;
            }) {
              if (!container || !root) return;

              // Update props
              currentProps = {
                items: props.items,
                query: props.query,
                range: props.range,
                clientRect: props.clientRect,
                editor: editor,
                command: (commandProps: {
                  editor: Editor;
                  range: { from: number; to: number };
                  props: SlashMenuItem | null;
                  event?: KeyboardEvent;
                }) => {
                  suggestionOptions.command({
                    editor: editor,
                    range: commandProps.range,
                    props: commandProps.props,
                  });
                },
              };

              // Update position
              if (props.clientRect && updatePosition) {
                const rect = props.clientRect();
                if (container) {
                  container.style.top = `${rect.bottom + window.scrollY}px`;
                  container.style.left = `${rect.left + window.scrollX}px`;
                }
              }

              // Re-render with updated props
              root.render(
                React.createElement(SlashMenuWrapper, {
                  ...currentProps,
                  ref: (ref: SlashMenuRef | null) => {
                    menuRef = ref;
                  },
                })
              );
            },

            onKeyDown(props: { event: KeyboardEvent }) {
              // Handle keyboard navigation through the menu ref
              if (menuRef?.onKeyDown) {
                return menuRef.onKeyDown(props);
              }
              return false;
            },

            onExit() {
              if (root) {
                root.unmount();
                root = null;
              }

              if (container && container.parentNode) {
                container.parentNode.removeChild(container);
                container = null;
              }

              currentProps = null;
              updatePosition = null;
              menuRef = null;
            },
          };
        },
      }),
    ];
  },
});

export default SlashSuggestion;
