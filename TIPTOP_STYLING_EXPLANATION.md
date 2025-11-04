# TipTap Complete Documentation & Learning Guide

## 📚 Table of Contents

1. [Introduction](#introduction)
2. [Core Concepts](#core-concepts)
3. [Package Overview](#package-overview)
4. [Styling Guide](#styling-guide)
5. [Extension Configuration](#extension-configuration)
6. [Common Extensions](#common-extensions)
7. [Commands & API](#commands--api)
8. [Best Practices](#best-practices)

---

## Introduction

**TipTap** is a headless wrapper around [ProseMirror](https://ProseMirror.net) – a toolkit for building rich text WYSIWYG editors, which is already in use at many well-known companies such as _New York Times_, _The Guardian_ or _Atlassian_.

### Official Documentation

- Website: https://tiptap.dev
- API Reference: https://tiptap.dev/api
- GitHub: https://github.com/ueberdosis/tiptap

### Key Packages

- **@tiptap/core** - Core editor functionality
- **@tiptap/react** - React bindings
- **@tiptap/starter-kit** - Pre-configured bundle of common extensions
- **@tiptap/extension-\*** - Individual extension packages

---

## Core Concepts

### Headless Architecture

TipTap is **headless**, meaning:

- ✅ Provides editor functionality (commands, keyboard shortcuts, etc.)
- ✅ Outputs semantic HTML structure
- ✅ Includes basic ProseMirror styles (cursor, selection)
- ❌ **Does NOT provide default content styling**

You must provide all CSS for headings, lists, paragraphs, etc.

### ProseMirror Integration

TipTap renders content inside a `.ProseMirror` container. All your CSS should target elements within this container.

---

## Package Overview

### @tiptap/core

The core package providing:

- Editor class and base functionality
- Extension system
- Command system
- HTML/JSON serialization
- Event system

**Base Styles Provided:**

```css
/* Only basic ProseMirror functionality */
.ProseMirror {
  position: relative;
  word-wrap: break-word;
  white-space: pre-wrap;
}

/* Gap cursor, selection, etc. */
.ProseMirror-gapcursor {
  ...;
}
```

**No content styling** (headings, lists, etc.) is provided.

### @tiptap/react

React bindings for TipTap:

- `useEditor()` hook
- `<EditorContent />` component
- React-specific extensions

### @tiptap/starter-kit

Pre-configured bundle including:

- Document
- Paragraph
- Heading
- BulletList
- OrderedList
- ListItem
- Bold
- Italic
- Strike
- Code
- Blockquote
- HardBreak
- History (Undo/Redo)
- Dropcursor
- Gapcursor

---

## Styling Guide

### Why Custom CSS is Required

1. **Tailwind Reset**: Tailwind's `@tailwind base` resets all default browser styles
2. **Headless Design**: TipTap intentionally doesn't include styling
3. **Framework Agnostic**: Works with any CSS framework

### Approach 1: Direct Element Styling

Target HTML elements directly within `.ProseMirror`:

```css
/* Headings */
.mytiptap-editor .ProseMirror h1 {
  font-size: 2.25rem;
  font-weight: 700;
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.mytiptap-editor .ProseMirror h2 {
  font-size: 1.875rem;
  font-weight: 600;
  margin-top: 1.75rem;
  margin-bottom: 0.875rem;
}

/* Lists */
.mytiptap-editor .ProseMirror ul,
.mytiptap-editor .ProseMirror ol {
  padding-left: 1.5rem !important;
  margin-top: 0.75rem;
  margin-bottom: 0.75rem;
  list-style-position: outside !important;
}

.mytiptap-editor .ProseMirror ul {
  list-style-type: disc !important;
}

.mytiptap-editor .ProseMirror ol {
  list-style-type: decimal !important;
}

.mytiptap-editor .ProseMirror li {
  display: list-item !important;
  margin-top: 0.25rem;
  margin-bottom: 0.25rem;
}
```

### Approach 2: HTMLAttributes + CSS Classes

Configure extensions to add custom classes, then style those classes:

```typescript
const editor = useEditor({
  extensions: [
    StarterKit.configure({
      heading: {
        HTMLAttributes: {
          class: "prose-heading prose-h1",
        },
      },
      bulletList: {
        HTMLAttributes: {
          class: "prose-list prose-list-bullet",
        },
      },
    }),
  ],
});
```

```css
.prose-heading.prose-h1 {
  font-size: 2.25rem;
  font-weight: 700;
}

.prose-list-bullet {
  list-style-type: disc;
  padding-left: 1.5rem;
}
```

**Note**: HTMLAttributes just adds classes - you still need to write the CSS!

---

## Extension Configuration

### Basic Configuration

```typescript
import StarterKit from "@tiptap/starter-kit";
import Heading from "@tiptap/extension-heading";

const editor = useEditor({
  extensions: [
    StarterKit.configure({
      heading: {
        levels: [1, 2, 3], // Only allow h1-h3
        HTMLAttributes: {
          class: "heading",
        },
      },
    }),
  ],
});
```

### Extension Options

Most extensions support:

- **HTMLAttributes**: Add custom classes/attributes
- **levels** (for Heading): Which heading levels to allow [1-6]
- **keepMarks**: Preserve marks when splitting
- **keepAttributes**: Preserve attributes when splitting

### Full Example

```typescript
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Typography from "@tiptap/extension-typography";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";

const editor = useEditor({
  extensions: [
    StarterKit.configure({
      heading: {
        levels: [1, 2, 3, 4, 5, 6],
        HTMLAttributes: {
          class: "prose-heading",
        },
      },
      bulletList: {
        HTMLAttributes: {
          class: "prose-list",
        },
      },
      orderedList: {
        HTMLAttributes: {
          class: "prose-list prose-ordered",
        },
      },
    }),
    TaskList,
    TaskItem.configure({ nested: true }),
    Typography,
    Link.configure({
      openOnClick: false,
      HTMLAttributes: {
        class: "text-blue-600 underline",
      },
    }),
    Image,
    Underline,
  ],
});
```

---

## Common Extensions

### Heading Extension

```typescript
import Heading from "@tiptap/extension-heading";

Heading.configure({
  levels: [1, 2, 3, 4, 5, 6],
  HTMLAttributes: {
    class: "heading",
  },
});
```

**Options:**

- `levels`: Array of heading levels [1-6]
- `HTMLAttributes`: Custom attributes/classes

**Commands:**

```typescript
editor.commands.setHeading({ level: 1 });
editor.commands.toggleHeading({ level: 2 });
```

**Keyboard Shortcuts:**

- `Cmd/Ctrl + Alt + 1-6`: Toggle heading level

### Bullet List Extension

```typescript
import BulletList from "@tiptap/extension-bullet-list";

BulletList.configure({
  HTMLAttributes: {
    class: "bullet-list",
  },
  keepMarks: false,
  keepAttributes: false,
});
```

**Options:**

- `itemTypeName`: Node name for list items (default: 'listItem')
- `HTMLAttributes`: Custom attributes/classes
- `keepMarks`: Preserve marks when splitting
- `keepAttributes`: Preserve attributes when splitting

**Commands:**

```typescript
editor.commands.toggleBulletList();
```

**Keyboard Shortcuts:**

- `Cmd/Ctrl + Shift + 8`: Toggle bullet list
- `-` or `*` at line start: Create bullet list

**Input Rules:**

- Type `- `, `+ `, or `* ` at line start to create a bullet list

### Typography Extension

```typescript
import Typography from "@tiptap/extension-typography";

Typography.configure({});
```

**Features:**

- Converts quotes to smart quotes (`"` → `"` and `"`)
- Converts dashes to em/en dashes (`--` → `–`, `---` → `—`)
- Converts three dots to ellipsis (`...` → `…`)

No configuration needed - just add it to extensions.

### Link Extension

```typescript
import Link from "@tiptap/extension-link";

Link.configure({
  openOnClick: false,
  HTMLAttributes: {
    class: "link",
  },
  autolink: true,
  protocols: ["http", "https", "mailto"],
});
```

**Options:**

- `openOnClick`: Open link on click (default: true)
- `HTMLAttributes`: Custom attributes/classes
- `autolink`: Auto-detect links
- `protocols`: Allowed URL protocols

**Commands:**

```typescript
editor.commands.setLink({ href: "https://example.com" });
editor.commands.toggleLink({ href: "https://example.com" });
editor.commands.unsetLink();
```

### Image Extension

```typescript
import Image from "@tiptap/extension-image";

Image.configure({
  inline: false,
  allowBase64: false,
  HTMLAttributes: {
    class: "image",
  },
});
```

**Options:**

- `inline`: Render as inline element
- `allowBase64`: Allow base64 images
- `HTMLAttributes`: Custom attributes/classes

**Commands:**

```typescript
editor.commands.setImage({ src: "https://example.com/image.jpg" });
```

### Task List & Task Item

```typescript
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";

TaskList.configure({
  HTMLAttributes: {
    class: "task-list",
  },
});

TaskItem.configure({
  nested: true,
  HTMLAttributes: {
    class: "task-item",
  },
});
```

**TaskItem Options:**

- `nested`: Allow nested task lists
- `HTMLAttributes`: Custom attributes/classes

**Commands:**

```typescript
editor.commands.toggleTaskList();
```

---

## Commands & API

### Common Commands

```typescript
// Headings
editor.commands.setHeading({ level: 1 });
editor.commands.toggleHeading({ level: 2 });

// Lists
editor.commands.toggleBulletList();
editor.commands.toggleOrderedList();
editor.commands.toggleTaskList();

// Formatting
editor.commands.toggleBold();
editor.commands.toggleItalic();
editor.commands.toggleStrike();
editor.commands.toggleCode();
editor.commands.toggleUnderline();

// Content
editor.commands.setContent("<p>Hello</p>");
editor.commands.insertContent("<p>World</p>");
editor.commands.clearContent();

// History
editor.commands.undo();
editor.commands.redo();

// Focus
editor.commands.focus();
editor.commands.blur();
editor.commands.focus("end");
editor.commands.focus("start");
```

### Chain Commands

```typescript
editor.chain().focus().toggleBold().toggleHeading({ level: 1 }).run();

editor
  .chain()
  .setContent("<p>Hello</p>")
  .focus("end")
  .insertContent("<p>World</p>")
  .run();
```

### Getting Content

```typescript
// HTML
const html = editor.getHTML();

// JSON
const json = editor.getJSON();

// Text
const text = editor.getText();

// Check if empty
const isEmpty = editor.isEmpty;
```

### Events

```typescript
editor.on("update", ({ editor }) => {
  console.log("Content updated:", editor.getHTML());
});

editor.on("selectionUpdate", ({ editor }) => {
  console.log("Selection changed");
});

editor.on("focus", () => {
  console.log("Editor focused");
});

editor.on("blur", () => {
  console.log("Editor blurred");
});
```

---

## Best Practices

### 1. Styling

✅ **DO:**

- Write CSS targeting `.ProseMirror` elements
- Use specific selectors to avoid conflicts
- Place styles outside `@layer base` to override Tailwind reset
- Use `!important` for list styles if needed

❌ **DON'T:**

- Expect TipTap to provide default styles
- Assume browser defaults will work (Tailwind resets them)

### 2. Extension Configuration

✅ **DO:**

- Configure extensions with `HTMLAttributes` for better organization
- Use TypeScript for type safety
- Only include extensions you need

❌ **DON'T:**

- Add unused extensions (they add bundle size)
- Forget to style custom classes added via HTMLAttributes

### 3. Performance

✅ **DO:**

- Debounce content updates if saving to server
- Use `editor.isEmpty` to conditionally render UI
- Clean up event listeners in React useEffect

❌ **DON'T:**

- Update state on every keystroke
- Create new editor instances unnecessarily

### 4. Accessibility

✅ **DO:**

- Use semantic HTML (TipTap provides this)
- Ensure proper focus management
- Test keyboard navigation

### Example: React Integration

```typescript
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect } from "react";

function MyEditor() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p>Hello World!</p>",
    autofocus: "start",
    onUpdate: ({ editor }) => {
      // Debounce this in production
      console.log(editor.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;

    // Cleanup on unmount
    return () => {
      editor.destroy();
    };
  }, [editor]);

  if (!editor) {
    return <div>Loading editor...</div>;
  }

  return (
    <div className="mytiptap-editor">
      <EditorContent editor={editor} />
    </div>
  );
}
```

---

## Summary

### Key Takeaways

1. **TipTap is Headless**: No default content styling - you must provide CSS
2. **HTMLAttributes**: Extensions support `HTMLAttributes` to add classes, but you still need CSS
3. **ProseMirror Container**: Content renders inside `.ProseMirror` - target CSS there
4. **Framework Agnostic**: Works with any CSS framework (Tailwind, Bootstrap, etc.)
5. **Extension System**: Highly modular - only include what you need

### Quick Reference

**Install:**

```bash
npm install @tiptap/react @tiptap/starter-kit
```

**Basic Setup:**

```typescript
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const editor = useEditor({
  extensions: [StarterKit],
});
```

**Styling:**

```css
/* You must provide all content styling */
.mytiptap-editor .ProseMirror h1 {
  ...;
}
.mytiptap-editor .ProseMirror ul {
  ...;
}
```

---

## Resources

- **Official Docs**: https://tiptap.dev
- **API Reference**: https://tiptap.dev/api
- **Examples**: https://tiptap.dev/examples
- **GitHub**: https://github.com/ueberdosis/tiptap
- **ProseMirror Docs**: https://ProseMirror.net

---

## License

TipTap is open sourced software licensed under the [MIT license](https://github.com/ueberdosis/tiptap/blob/main/LICENSE.md).
