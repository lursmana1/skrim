import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer, type NodeViewProps } from "@tiptap/react";

import { DynamicComponent } from "../DinamycComponent";

const DynamicComponentView = ({ deleteNode }: NodeViewProps) => {
  const handleDelete = () => {
    deleteNode();
  };

  return (
    <div className="dynamic-component">
      <DynamicComponent />
      <button
        type="button"
        onClick={handleDelete}
        className="mt-2 rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600 transition"
        aria-label="Delete component"
      >
        Delete
      </button>
    </div>
  );
};

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    dynamicComponent: {
      insertDynamicComponent: () => ReturnType;
    };
  }
}

export const DynamicComponentExtension = Node.create({
  name: "dynamicComponent",
  group: "block",
  atom: true,
  selectable: true,
  parseHTML() {
    return [{ tag: "dynamic-component" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["dynamic-component", mergeAttributes(HTMLAttributes)];
  },
  addCommands() {
    return {
      insertDynamicComponent:
        () =>
        ({ commands }) =>
          commands.insertContent({ type: this.name }),
    };
  },
  addNodeView() {
    return ReactNodeViewRenderer(DynamicComponentView);
  },
});
